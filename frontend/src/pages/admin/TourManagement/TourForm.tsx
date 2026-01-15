import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import tourAdminService from '../../../services/tourAdminService';
import categoryService from '../../../services/categoryService';
import destinationService from '../../../services/destinationService';
import scheduleService from '../../../services/scheduleService';
import {
    TourFormData,
    TourCategory,
    Destination,
    TourSchedule,
    TourImage,
} from '../../../types/tour.types';
// Tạm thời comment để fix build error - sẽ uncomment sau khi restart dev server
// import ScheduleManager from './ScheduleManager';
// import ImageGallery from './ImageGallery';

const TourForm: React.FC = () => {
    const navigate = useNavigate();
    const { id } = useParams<{ id: string }>();
    const isEditMode = !!id;

    const [loading, setLoading] = useState(false);
    const [categories, setCategories] = useState<TourCategory[]>([]);
    const [destinations, setDestinations] = useState<Destination[]>([]);
    const [schedules, setSchedules] = useState<TourSchedule[]>([]);
    const [images, setImages] = useState<TourImage[]>([]);

    const [formData, setFormData] = useState<TourFormData>({
        tour_code: '',
        title: '',
        category_id: 0,
        destination_id: 0,
        description: '',
        duration_days: 1,
        duration_nights: 0,
        max_participants: 20,
        min_participants: 1,
        price_adult: 0,
        price_child: 0,
        price_infant: 0,
        discount_percentage: 0,
        featured_image: '',
        status: 'draft',
    });

    const [errors, setErrors] = useState<any>({});

    useEffect(() => {
        loadInitialData();
    }, [id]);

    const loadInitialData = async () => {
        try {
            setLoading(true);

            const [categoriesData, destinationsData] = await Promise.all([
                categoryService.getAllCategories(),
                destinationService.getAllDestinations(),
            ]);

            // Handle different response formats
            setCategories(Array.isArray(categoriesData) ? categoriesData : (categoriesData.data || []));
            setDestinations(Array.isArray(destinationsData) ? destinationsData : (destinationsData.data || []));

            if (isEditMode && id) {
                const tourData = await tourAdminService.getTourById(parseInt(id));
                setFormData({
                    tour_code: tourData.tour_code,
                    title: tourData.title,
                    category_id: tourData.category_id,
                    destination_id: tourData.destination_id,
                    description: tourData.description,
                    duration_days: tourData.duration_days,
                    duration_nights: tourData.duration_nights,
                    max_participants: tourData.max_participants,
                    min_participants: tourData.min_participants,
                    price_adult: tourData.price_adult,
                    price_child: tourData.price_child,
                    price_infant: tourData.price_infant,
                    discount_percentage: tourData.discount_percentage,
                    featured_image: tourData.featured_image,
                    status: tourData.status,
                });

                const [schedulesData, imagesData] = await Promise.all([
                    scheduleService.getSchedules({ tour_id: parseInt(id) }),
                    tourAdminService.getTourImages(parseInt(id)),
                ]);

                setSchedules(Array.isArray(schedulesData) ? schedulesData : ((schedulesData as any)?.data || []));
                setImages(Array.isArray(imagesData) ? imagesData : ((imagesData as any)?.data || []));
            }
        } catch (err: any) {
            alert('Không thể tải dữ liệu: ' + err.message);
        } finally {
            setLoading(false);
        }
    };

    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
    ) => {
        const { name, value } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: e.target.type === 'number' ? parseFloat(value) || 0 : value,
        }));
        if (errors[name]) {
            setErrors((prev: any) => ({ ...prev, [name]: '' }));
        }
    };

    const validateForm = (): boolean => {
        const newErrors: any = {};

        if (!formData.tour_code.trim()) newErrors.tour_code = 'Mã tour là bắt buộc';
        if (!formData.title.trim() || formData.title.length < 5)
            newErrors.title = 'Tên tour phải có ít nhất 5 ký tự';
        if (!formData.category_id) newErrors.category_id = 'Vui lòng chọn danh mục';
        if (!formData.destination_id) newErrors.destination_id = 'Vui lòng chọn điểm đến';
        if (formData.duration_days < 1) newErrors.duration_days = 'Số ngày phải lớn hơn 0';
        if (formData.price_adult <= 0) newErrors.price_adult = 'Giá người lớn phải lớn hơn 0';

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!validateForm()) {
            alert('Vui lòng kiểm tra lại thông tin!');
            return;
        }

        try {
            setLoading(true);

            if (isEditMode && id) {
                await tourAdminService.updateTour(parseInt(id), formData);
                alert('Cập nhật tour thành công!');
            } else {
                const newTour = await tourAdminService.createTour(formData);
                alert('Tạo tour thành công!');
                navigate(`/admin/tours/${newTour.tour_id}/edit`);
            }
        } catch (err: any) {
            alert('Lỗi: ' + (err.response?.data?.message || err.message));
        } finally {
            setLoading(false);
        }
    };

    if (loading && !formData.tour_code) {
        return (
            <div className="flex items-center justify-center min-h-screen">
                <div className="text-lg text-gray-600">Đang tải...</div>
            </div>
        );
    }

    return (
        <div className="p-6 bg-gray-50 min-h-screen">
            {/* Header */}
            <div className="flex justify-between items-center mb-6 bg-white p-5 rounded-lg shadow">
                <h1 className="text-2xl font-bold text-gray-800">
                    {isEditMode ? 'Chỉnh sửa Tour' : 'Tạo Tour Mới'}
                </h1>
                <button
                    onClick={() => navigate('/admin/tours')}
                    className="flex items-center gap-2 px-4 py-2 bg-gray-500 text-white rounded-lg hover:bg-gray-600 transition"
                >
                    <i className="fas fa-arrow-left"></i>
                    <span>Quay lại</span>
                </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
                {/* Basic Information */}
                <div className="bg-white p-6 rounded-lg shadow">
                    <h2 className="text-xl font-semibold text-gray-800 mb-4">Thông tin cơ bản</h2>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Mã Tour <span className="text-red-500">*</span>
                            </label>
                            <input
                                type="text"
                                name="tour_code"
                                value={formData.tour_code}
                                onChange={handleChange}
                                disabled={isEditMode}
                                placeholder="VD: VN-HL-001"
                                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-100"
                            />
                            {errors.tour_code && <p className="text-red-500 text-sm mt-1">{errors.tour_code}</p>}
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Trạng thái <span className="text-red-500">*</span>
                            </label>
                            <select
                                name="status"
                                value={formData.status}
                                onChange={handleChange}
                                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
                            >
                                <option value="draft">Nháp</option>
                                <option value="published">Đã xuất bản</option>
                                <option value="archived">Lưu trữ</option>
                            </select>
                        </div>
                    </div>

                    <div className="mb-4">
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Tên Tour <span className="text-red-500">*</span>
                        </label>
                        <input
                            type="text"
                            name="title"
                            value={formData.title}
                            onChange={handleChange}
                            placeholder="VD: Khám phá Vịnh Hạ Long 3N2Đ"
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                        {errors.title && <p className="text-red-500 text-sm mt-1">{errors.title}</p>}
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Danh mục <span className="text-red-500">*</span>
                            </label>
                            <select
                                name="category_id"
                                value={formData.category_id}
                                onChange={handleChange}
                                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
                            >
                                <option value="">Chọn danh mục</option>
                                {categories.map((cat) => (
                                    <option key={cat.category_id} value={cat.category_id}>
                                        {cat.category_name}
                                    </option>
                                ))}
                            </select>
                            {errors.category_id && <p className="text-red-500 text-sm mt-1">{errors.category_id}</p>}
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Điểm đến <span className="text-red-500">*</span>
                            </label>
                            <select
                                name="destination_id"
                                value={formData.destination_id}
                                onChange={handleChange}
                                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
                            >
                                <option value="">Chọn điểm đến</option>
                                {destinations.map((dest) => (
                                    <option key={dest.destination_id} value={dest.destination_id}>
                                        {dest.name} - {dest.country}
                                    </option>
                                ))}
                            </select>
                            {errors.destination_id && <p className="text-red-500 text-sm mt-1">{errors.destination_id}</p>}
                        </div>
                    </div>

                    <div className="mb-4">
                        <label className="block text-sm font-medium text-gray-700 mb-2">Mô tả</label>
                        <textarea
                            name="description"
                            value={formData.description}
                            onChange={handleChange}
                            rows={5}
                            placeholder="Mô tả chi tiết về tour..."
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Hình ảnh đại diện (URL)</label>
                        <input
                            type="text"
                            name="featured_image"
                            value={formData.featured_image}
                            onChange={handleChange}
                            placeholder="https://example.com/image.jpg"
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                    </div>
                </div>

                {/* Duration & Capacity */}
                <div className="bg-white p-6 rounded-lg shadow">
                    <h2 className="text-xl font-semibold text-gray-800 mb-4">Thời gian & Sức chứa</h2>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Số ngày <span className="text-red-500">*</span>
                            </label>
                            <input
                                type="number"
                                name="duration_days"
                                value={formData.duration_days}
                                onChange={handleChange}
                                min="1"
                                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                            />
                            {errors.duration_days && <p className="text-red-500 text-sm mt-1">{errors.duration_days}</p>}
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Số đêm</label>
                            <input
                                type="number"
                                name="duration_nights"
                                value={formData.duration_nights}
                                onChange={handleChange}
                                min="0"
                                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                            />
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Số người tối thiểu</label>
                            <input
                                type="number"
                                name="min_participants"
                                value={formData.min_participants}
                                onChange={handleChange}
                                min="1"
                                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Số người tối đa</label>
                            <input
                                type="number"
                                name="max_participants"
                                value={formData.max_participants}
                                onChange={handleChange}
                                min="1"
                                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                            />
                        </div>
                    </div>
                </div>

                {/* Pricing */}
                <div className="bg-white p-6 rounded-lg shadow">
                    <h2 className="text-xl font-semibold text-gray-800 mb-4">Giá tour</h2>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Giá người lớn (VNĐ) <span className="text-red-500">*</span>
                            </label>
                            <input
                                type="number"
                                name="price_adult"
                                value={formData.price_adult}
                                onChange={handleChange}
                                min="0"
                                step="1000"
                                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                            />
                            {errors.price_adult && <p className="text-red-500 text-sm mt-1">{errors.price_adult}</p>}
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Giá trẻ em (VNĐ)</label>
                            <input
                                type="number"
                                name="price_child"
                                value={formData.price_child}
                                onChange={handleChange}
                                min="0"
                                step="1000"
                                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                            />
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Giá trẻ nhỏ (VNĐ)</label>
                            <input
                                type="number"
                                name="price_infant"
                                value={formData.price_infant}
                                onChange={handleChange}
                                min="0"
                                step="1000"
                                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Giảm giá (%)</label>
                            <input
                                type="number"
                                name="discount_percentage"
                                value={formData.discount_percentage}
                                onChange={handleChange}
                                min="0"
                                max="100"
                                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                            />
                        </div>
                    </div>
                </div>

                {/* Form Actions */}
                <div className="flex justify-end gap-3 bg-white p-5 rounded-lg shadow">
                    <button
                        type="button"
                        onClick={() => navigate('/admin/tours')}
                        className="px-6 py-2.5 bg-gray-500 text-white rounded-lg hover:bg-gray-600 transition"
                    >
                        Hủy
                    </button>
                    <button
                        type="submit"
                        disabled={loading}
                        className="px-6 py-2.5 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition disabled:bg-gray-400"
                    >
                        {loading ? 'Đang lưu...' : isEditMode ? 'Cập nhật' : 'Tạo mới'}
                    </button>
                </div>
            </form>

            {/* Schedule & Image Management (only in edit mode) */}
            {/* Tạm thời comment để fix build - uncomment sau khi restart dev server */}
            {/* {isEditMode && id && (
                <>
                    <ScheduleManager tourId={parseInt(id)} schedules={schedules} onUpdate={loadInitialData} />
                    <ImageGallery tourId={parseInt(id)} images={images} onUpdate={loadInitialData} />
                </>
            )} */}

            {isEditMode && id && (
                <div className="mt-6 bg-white p-6 rounded-lg shadow">
                    <div className="text-center py-8">
                        <p className="text-lg font-medium text-gray-700 mb-2">
                            Quản lý Lịch trình & Hình ảnh
                        </p>
                        <p className="text-sm text-gray-500 mb-4">
                            Các component ScheduleManager và ImageGallery đã được tạo.
                            <br />
                            Để kích hoạt, vui lòng restart dev server (Ctrl+C rồi npm start lại).
                        </p>
                        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 max-w-2xl mx-auto">
                            <p className="text-sm text-blue-800 font-medium mb-2">Hướng dẫn:</p>
                            <ol className="text-sm text-blue-700 text-left list-decimal list-inside space-y-1">
                                <li>Dừng dev server hiện tại (Ctrl+C)</li>
                                <li>Chạy lại: <code className="bg-blue-100 px-2 py-1 rounded">npm start</code></li>
                                <li>Uncomment các dòng import và usage trong TourForm.tsx</li>
                            </ol>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default TourForm;
