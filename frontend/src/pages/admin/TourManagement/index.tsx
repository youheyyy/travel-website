import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import tourAdminService from '../../../services/tourAdminService';
import categoryService from '../../../services/categoryService';
import destinationService from '../../../services/destinationService';
import { Tour, TourCategory, Destination } from '../../../types/tour.types';

const TourManagement: React.FC = () => {
    const navigate = useNavigate();
    const [tours, setTours] = useState<Tour[]>([]);
    const [categories, setCategories] = useState<TourCategory[]>([]);
    const [destinations, setDestinations] = useState<Destination[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    // Filters
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedStatus, setSelectedStatus] = useState<string>('');
    const [selectedCategory, setSelectedCategory] = useState<string>('');
    const [selectedDestination, setSelectedDestination] = useState<string>('');
    const [viewMode, setViewMode] = useState<'list' | 'grid'>('list');

    // Pagination
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 5;

    useEffect(() => {
        loadData();
    }, [selectedStatus, selectedCategory, selectedDestination]);

    const loadData = async () => {
        try {
            setLoading(true);
            setError(null);

            const filters: any = {};
            if (selectedStatus) filters.status = selectedStatus;
            if (selectedCategory) filters.category_id = parseInt(selectedCategory);
            if (selectedDestination) filters.destination_id = parseInt(selectedDestination);
            if (searchTerm) filters.search = searchTerm;

            const [toursData, categoriesData, destinationsData] = await Promise.all([
                tourAdminService.getAllTours(filters),
                categoryService.getAllCategories(),
                destinationService.getAllDestinations(),
            ]);

            setTours(Array.isArray(toursData) ? toursData : (toursData.data || []));
            setCategories(Array.isArray(categoriesData) ? categoriesData : (categoriesData.data || []));
            setDestinations(Array.isArray(destinationsData) ? destinationsData : (destinationsData.data || []));
        } catch (err: any) {
            setError(err.message || 'Không thể tải dữ liệu');
            console.error('Error loading data:', err);
        } finally {
            setLoading(false);
        }
    };

    const handleSearch = () => {
        setCurrentPage(1);
        loadData();
    };

    const handleDelete = async (id: number) => {
        if (!window.confirm('Bạn có chắc chắn muốn xóa tour này?')) {
            return;
        }

        try {
            await tourAdminService.deleteTour(id);
            alert('Xóa tour thành công!');
            loadData();
        } catch (err: any) {
            alert(err.message || 'Không thể xóa tour');
        }
    };

    const getStatusBadge = (status: string) => {
        const badges: any = {
            draft: { label: 'Đã ẩn', className: 'bg-gray-100 text-gray-600', dot: 'bg-gray-400' },
            published: { label: 'Đang hiện', className: 'bg-green-50 text-green-600', dot: 'bg-green-500' },
            archived: { label: 'Hết chỗ', className: 'bg-red-50 text-red-600', dot: 'bg-red-500' },
        };
        const badge = badges[status] || { label: status, className: 'bg-gray-100 text-gray-600', dot: 'bg-gray-400' };
        return (
            <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium ${badge.className}`}>
                <span className={`w-1.5 h-1.5 rounded-full ${badge.dot}`}></span>
                {badge.label}
            </span>
        );
    };

    const formatPrice = (price: number) => {
        return new Intl.NumberFormat('vi-VN').format(price) + 'đ';
    };

    // Pagination
    const totalPages = Math.ceil(tours.length / itemsPerPage);
    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    const currentTours = tours.slice(startIndex, endIndex);

    const renderPagination = () => {
        const pages = [];
        const maxVisiblePages = 5;

        if (totalPages <= maxVisiblePages) {
            for (let i = 1; i <= totalPages; i++) {
                pages.push(i);
            }
        } else {
            if (currentPage <= 3) {
                pages.push(1, 2, 3, '...', totalPages);
            } else if (currentPage >= totalPages - 2) {
                pages.push(1, '...', totalPages - 2, totalPages - 1, totalPages);
            } else {
                pages.push(1, '...', currentPage - 1, currentPage, currentPage + 1, '...', totalPages);
            }
        }

        return pages;
    };

    if (loading) {
        return (
            <div className="flex items-center justify-center min-h-screen">
                <div className="text-lg text-gray-600">Đang tải...</div>
            </div>
        );
    }

    return (
        <div className="p-8 bg-white min-h-screen">
            {/* Header */}
            <div className="mb-6">
                <h1 className="text-3xl font-bold text-gray-900 mb-2">Quản lý Danh sách Tour</h1>
                <p className="text-gray-500 text-sm">
                    Quản lý, cập nhật thông tin và theo dõi tình trạng các gói du lịch trên toàn hệ thống.
                </p>
            </div>

            {error && (
                <div className="bg-red-50 border-l-4 border-red-500 text-red-700 p-4 mb-4 rounded">
                    {error}
                </div>
            )}

            {/* Search and Filters */}
            <div className="mb-6 flex gap-3 items-center">
                <div className="flex-1 relative">
                    <i className="fas fa-search absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"></i>
                    <input
                        type="text"
                        placeholder="Tìm kiếm theo tên tour, mã tour hoặc địa danh..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
                        className="w-full pl-11 pr-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                </div>

                <div className="relative">
                    <button className="flex items-center gap-2 px-4 py-3 border border-gray-200 rounded-lg hover:bg-gray-50 transition">
                        <i className="fas fa-sliders-h text-gray-600"></i>
                        <span className="text-sm font-medium text-gray-700">Tất cả trạng thái</span>
                        <i className="fas fa-chevron-down text-gray-400 text-xs"></i>
                    </button>
                </div>

                <button
                    onClick={() => setViewMode('list')}
                    className={`p-3 border rounded-lg transition ${viewMode === 'list' ? 'bg-blue-50 border-blue-500 text-blue-600' : 'border-gray-200 text-gray-600 hover:bg-gray-50'}`}
                    title="Dạng hiển thị">
                    <i className="fas fa-eye"></i>
                </button>

                <button
                    onClick={() => setViewMode('grid')}
                    className={`p-3 border rounded-lg transition ${viewMode === 'grid' ? 'bg-blue-50 border-blue-500 text-blue-600' : 'border-gray-200 text-gray-600 hover:bg-gray-50'}`}
                    title="Đã ẩn">
                    <i className="fas fa-eye-slash"></i>
                </button>

                <button className="p-3 border border-gray-200 rounded-lg text-gray-600 hover:bg-gray-50 transition" title="Hết chỗ">
                    <i className="fas fa-ban"></i>
                </button>

                <button
                    onClick={() => navigate('/admin/tours/create')}
                    className="flex items-center gap-2 px-5 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition shadow-sm">
                    <i className="fas fa-plus"></i>
                    <span className="font-medium">Thêm tour mới</span>
                </button>
            </div>

            {/* Tours List */}
            <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
                {/* Table Header */}
                <div className="grid grid-cols-12 gap-4 px-6 py-4 bg-gray-50 border-b border-gray-200 text-xs font-semibold text-gray-600 uppercase tracking-wider">
                    <div className="col-span-4">Tên Tour Du Lịch</div>
                    <div className="col-span-2">Giá Niêm Yết</div>
                    <div className="col-span-2">Trạng Thái</div>
                    <div className="col-span-2">Chỗ Trống</div>
                    <div className="col-span-2 text-right">Thao Tác</div>
                </div>

                {/* Table Body */}
                <div className="divide-y divide-gray-100">
                    {currentTours.length === 0 ? (
                        <div className="px-6 py-12 text-center text-gray-500">
                            Không có tour nào
                        </div>
                    ) : (
                        currentTours.map((tour) => (
                            <div key={tour.tour_id} className="grid grid-cols-12 gap-4 px-6 py-4 hover:bg-gray-50 transition items-center">
                                {/* Tour Info */}
                                <div className="col-span-4 flex items-center gap-4">
                                    <img
                                        src={tour.featured_image || 'https://via.placeholder.com/60'}
                                        alt={tour.title}
                                        className="w-14 h-14 rounded-lg object-cover flex-shrink-0"
                                    />
                                    <div className="min-w-0">
                                        <h3 className="font-semibold text-gray-900 text-sm mb-0.5 truncate">
                                            {tour.title}
                                        </h3>
                                        <p className="text-xs text-gray-500">
                                            {tour.tour_code} • {tour.duration_days} Ngày {tour.duration_nights} Đêm
                                        </p>
                                    </div>
                                </div>

                                {/* Price */}
                                <div className="col-span-2">
                                    <p className="text-blue-600 font-semibold text-sm">
                                        {formatPrice(tour.price_adult)}
                                    </p>
                                </div>

                                {/* Status */}
                                <div className="col-span-2">
                                    {getStatusBadge(tour.status)}
                                </div>

                                {/* Capacity */}
                                <div className="col-span-2">
                                    <p className="text-sm font-medium text-gray-900">
                                        {tour.max_participants - (tour.min_participants || 0)}/{tour.max_participants}
                                    </p>
                                </div>

                                {/* Actions */}
                                <div className="col-span-2 flex justify-end gap-2">
                                    <button
                                        onClick={() => navigate(`/admin/tours/${tour.tour_id}/edit`)}
                                        className="p-2 text-gray-600 hover:text-blue-600 hover:bg-blue-50 rounded transition"
                                        title="Chỉnh sửa">
                                        <i className="fas fa-edit"></i>
                                    </button>
                                    <button
                                        onClick={() => handleDelete(tour.tour_id)}
                                        className="p-2 text-gray-600 hover:text-red-600 hover:bg-red-50 rounded transition"
                                        title="Xóa">
                                        <i className="fas fa-trash"></i>
                                    </button>
                                </div>
                            </div>
                        ))
                    )}
                </div>

                {/* Pagination */}
                {totalPages > 1 && (
                    <div className="px-6 py-4 border-t border-gray-200 flex items-center justify-between">
                        <p className="text-sm text-gray-600">
                            Hiện thị {startIndex + 1} - {Math.min(endIndex, tours.length)} trong tổng số {tours.length} tour
                        </p>

                        <div className="flex items-center gap-1">
                            <button
                                onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                                disabled={currentPage === 1}
                                className="p-2 rounded hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed transition">
                                <i className="fas fa-chevron-left text-sm text-gray-600"></i>
                            </button>

                            {renderPagination().map((page, index) => (
                                page === '...' ? (
                                    <span key={`ellipsis-${index}`} className="px-3 py-2 text-gray-400">...</span>
                                ) : (
                                    <button
                                        key={page}
                                        onClick={() => setCurrentPage(page as number)}
                                        className={`min-w-[36px] h-9 rounded font-medium text-sm transition ${currentPage === page
                                                ? 'bg-blue-600 text-white'
                                                : 'text-gray-700 hover:bg-gray-100'
                                            }`}>
                                        {page}
                                    </button>
                                )
                            ))}

                            <button
                                onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
                                disabled={currentPage === totalPages}
                                className="p-2 rounded hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed transition">
                                <i className="fas fa-chevron-right text-sm text-gray-600"></i>
                            </button>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default TourManagement;
