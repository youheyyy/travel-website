import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { CustomerLayout } from '../../../layouts/CustomerLayout';
import { FilterSidebar } from './FilterSidebar';
import { TourCard } from '../Tours/TourCard';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import tourService, { Tour } from '../../../services/tourService';

interface FilterState {
  destination_id?: number;
  category_id?: number;
  min_price?: number;
  max_price?: number;
  search?: string;
}

const ToursPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const [tours, setTours] = useState<Tour[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [filters, setFilters] = useState<FilterState>({});
  const [sortBy, setSortBy] = useState('popular');
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  useEffect(() => {
    // Get search params from URL
    const destination = searchParams.get('destination');
    const search = searchParams.get('q');
    
    if (destination) {
      setFilters(prev => ({ ...prev, search: destination }));
    }
    if (search) {
      setFilters(prev => ({ ...prev, search }));
    }
  }, [searchParams]);

  useEffect(() => {
    fetchTours();
  }, [filters, sortBy, currentPage]);

  const fetchTours = async () => {
    try {
      setLoading(true);
      setError(null);
      
      const response = await tourService.getAllTours({
        status: 'published',
        ...filters,
        limit: 10,
      });

      if (response.success) {
        setTours(response.data);
        // Calculate total pages (assuming 10 items per page)
        setTotalPages(Math.ceil(response.data.length / 10));
      }
    } catch (err: any) {
      console.error('Error fetching tours:', err);
      setError(err.response?.data?.message || 'Không thể tải danh sách tour');
    } finally {
      setLoading(false);
    }
  };

  const handleFilterChange = (newFilters: FilterState) => {
    setFilters(newFilters);
    setCurrentPage(1);
  };

  const handleSortChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setSortBy(e.target.value);
  };

  return (
    <CustomerLayout>
      {/* Hero Section */}
      <div className="relative bg-white dark:bg-[#1a2632]">
        <div
          className="w-full h-[300px] bg-cover bg-center relative flex items-center justify-center"
          style={{
            backgroundImage: 'linear-gradient(rgba(0, 0, 0, 0.4), rgba(0, 0, 0, 0.6)), url("https://lh3.googleusercontent.com/aida-public/AB6AXuDHrBy_fb0ZUjSVtd7DSN5vH2MORhFaHIq5ylYfViNsaH5CAiRClnfcXahBuYeQGISlA7VUwdL0SwGpg6VRDNQz5YdWQvdrMqGktOsCZemGvjwuwyYNYASGMj_YwS6S_UNkOUnC7P01dzEtB-qo9KdBaLWZSbAfBDFguj21LVjW3j4bCqO0yulDdkTRglmn8D9FN30EnsxkWIdQiNiXrUq1vks7cvt0v45D771F2kJ-rdbn2RrODqYPxYvNjmPCOtH2y7Zz1Tcv9gam")',
          }}
        >
          <div className="text-center z-10 px-4">
            <h1 className="text-white text-3xl md:text-5xl font-black mb-4 tracking-tight">
              Khám phá Việt Nam tươi đẹp
            </h1>
            <p className="text-white/90 text-lg md:text-xl font-medium">
              Hơn 500+ tour du lịch đang chờ đón bạn
            </p>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="flex-grow bg-background-light dark:bg-background-dark py-8 px-4 lg:px-40">
        <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8">
          <FilterSidebar onFilterChange={handleFilterChange} />

          {/* Tour List */}
          <div className="lg:col-span-9 flex flex-col gap-6">
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2">
              <h2 className="text-2xl font-bold text-[#111418] dark:text-white">
                Danh sách Tour nổi bật{' '}
                <span className="text-base font-normal text-[#617589] ml-2">
                  ({tours.length} kết quả)
                </span>
              </h2>
              <div className="flex items-center gap-3">
                <span className="text-sm text-[#617589] whitespace-nowrap">
                  Sắp xếp theo:
                </span>
                <select 
                  value={sortBy}
                  onChange={handleSortChange}
                  className="bg-white dark:bg-[#1a2632] border border-[#dbe0e6] dark:border-gray-700 rounded-lg text-sm font-medium py-2 pl-3 pr-8 focus:ring-primary focus:border-primary"
                >
                  <option value="popular">Phổ biến nhất</option>
                  <option value="price_asc">Giá thấp đến cao</option>
                  <option value="price_desc">Giá cao đến thấp</option>
                  <option value="rating">Đánh giá cao nhất</option>
                </select>
              </div>
            </div>

            {/* Loading State */}
            {loading && (
              <div className="flex justify-center items-center py-12">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
              </div>
            )}

            {/* Error State */}
            {error && (
              <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
                {error}
              </div>
            )}

            {/* Empty State */}
            {!loading && !error && tours.length === 0 && (
              <div className="text-center py-12">
                <p className="text-gray-500 text-lg">Không tìm thấy tour nào</p>
                <p className="text-gray-400 text-sm mt-2">Vui lòng thử lại với bộ lọc khác</p>
              </div>
            )}

            {/* Tour Cards */}
            {!loading && !error && tours.map((tour) => {
              const originalPrice = tour.discount_percentage && tour.discount_percentage > 0
                ? tour.price_adult / (1 - tour.discount_percentage / 100)
                : undefined;

              return (
                <TourCard 
                  key={tour.tour_id} 
                  tour={{
                    id: tour.tour_id,
                    image: tour.featured_image || '', // Để getTourImageUrl xử lý
                    location: tour.destination_name || 'Việt Nam',
                    title: tour.title,
                    rating: 4.8, // TODO: Get from reviews
                    reviews: 0, // TODO: Get from reviews
                    duration: `${tour.duration_days}N${tour.duration_nights}Đ`,
                    transport: 'Máy bay',
                    groupSize: `Nhóm ${tour.min_participants}-${tour.max_participants}`,
                    originalPrice: originalPrice,
                    price: tour.price_adult,
                    badge: tour.discount_percentage ? `-${tour.discount_percentage}%` : undefined,
                    badgeColor: 'bg-red-500',
                  }} 
                />
              );
            })}

            {/* Pagination */}
            {!loading && !error && tours.length > 0 && totalPages > 1 && (
              <div className="flex justify-center pt-6">
                <nav className="flex gap-2">
                  <button 
                    onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
                    disabled={currentPage === 1}
                    className="w-10 h-10 flex items-center justify-center rounded-lg border border-[#dbe0e6] dark:border-gray-700 bg-white dark:bg-[#1a2632] text-[#111418] dark:text-white hover:bg-gray-50 dark:hover:bg-gray-700 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  
                  {Array.from({ length: Math.min(5, totalPages) }, (_, i) => i + 1).map((page) => (
                    <button
                      key={page}
                      onClick={() => setCurrentPage(page)}
                      className={`w-10 h-10 flex items-center justify-center rounded-lg font-medium ${
                        currentPage === page
                          ? 'bg-primary text-white font-bold'
                          : 'border border-[#dbe0e6] dark:border-gray-700 bg-white dark:bg-[#1a2632] text-[#111418] dark:text-white hover:bg-gray-50 dark:hover:bg-gray-700'
                      }`}
                    >
                      {page}
                    </button>
                  ))}
                  
                  <button 
                    onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
                    disabled={currentPage === totalPages}
                    className="w-10 h-10 flex items-center justify-center rounded-lg border border-[#dbe0e6] dark:border-gray-700 bg-white dark:bg-[#1a2632] text-[#111418] dark:text-white hover:bg-gray-50 dark:hover:bg-gray-700 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </nav>
              </div>
            )}
          </div>
        </div>
      </main>
    </CustomerLayout>
  );
};

export default ToursPage;
