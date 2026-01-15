import { useState, useEffect } from 'react';
import { CustomerLayout } from '../../../layouts/CustomerLayout';
import promotionService from '../../../services/promotionService';
import { getTourImageUrl } from '../../../utils/imageHelpers';

interface Promotion {
  promotion_id: number;
  title: string;
  description: string;
  discount_type: 'percentage' | 'fixed_amount';
  discount_value: number;
  start_date: string;
  end_date: string;
  image_url?: string;
  status: 'active' | 'inactive' | 'expired';
}

const PromotionsPage = () => {
  const [selectedFilter, setSelectedFilter] = useState('all');
  const [sortBy, setSortBy] = useState('newest');
  const [promotions, setPromotions] = useState<Promotion[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchPromotions();
  }, [selectedFilter, sortBy]);

  const fetchPromotions = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await promotionService.getAllPromotions({
        status: selectedFilter === 'all' ? undefined : 'active',
      });

      if (response.success) {
        let filteredData = response.data;

        // Sort data
        if (sortBy === 'expiring') {
          filteredData = [...filteredData].sort((a, b) =>
            new Date(a.end_date).getTime() - new Date(b.end_date).getTime()
          );
        } else if (sortBy === 'price') {
          filteredData = [...filteredData].sort((a, b) => a.discount_value - b.discount_value);
        }

        setPromotions(filteredData);
      }
    } catch (err: any) {
      console.error('Error fetching promotions:', err);
      setError(err.response?.data?.message || 'Không thể tải danh sách khuyến mãi');
    } finally {
      setLoading(false);
    }
  };

  const filters = [
    { id: 'all', label: 'Tất cả' },
    { id: 'domestic', label: 'Trong nước' },
    { id: 'international', label: 'Quốc tế' },
    { id: 'lastminute', label: 'Giờ chót' },
    { id: 'combo', label: 'Combo tiết kiệm' }
  ];

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('vi-VN');
  };

  const isExpiringSoon = (endDate: string) => {
    const end = new Date(endDate);
    const now = new Date();
    const diffDays = Math.ceil((end.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));
    return diffDays <= 7 && diffDays > 0;
  };

  return (
    <CustomerLayout>
      {/* Hero Section */}
      <div className="relative flex min-h-[400px] lg:min-h-[500px] flex-col gap-6 items-center justify-center p-8 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.3) 0%, rgba(0, 0, 0, 0.6) 100%), url("https://lh3.googleusercontent.com/aida-public/AB6AXuDxDiYxRbAfvxo57fuKqcoj-cM3xPnIg_JydXBfK6PQJzadwBHqPWTpAkLaz8bPmuSCG_kmCXSWw4qo1bQgdiRw8wLdoRiF4GAK-1yfo43j2oyLQjB6-Q0dHqnafqWWS-uiBTsBqTukRDaAONLmAS-8hM2YqK7ZTcWfGQFO6H50JUjv-akr7iQQZsR9vOtLJ7MDorr_lRaufE-QjDUgivh0SoNRmJ4dcclEKyOD46nXr4GZSvJGoZMPQCXaX6LyscakZXV48Og0b63c")`
        }}>
        <div className="flex flex-col gap-4 text-center max-w-3xl">
          <span className="inline-block px-3 py-1 rounded-full bg-primary/90 text-white text-xs font-bold uppercase tracking-wider mx-auto">
            Ưu đãi đặc biệt tháng này
          </span>
          <h1 className="text-white text-4xl font-black leading-tight tracking-[-0.033em] md:text-5xl lg:text-6xl drop-shadow-lg">
            Mùa Hè Rực Rỡ - Giảm Đến 50%
          </h1>
          <h2 className="text-white/90 text-base font-medium leading-relaxed md:text-lg max-w-2xl mx-auto drop-shadow-md">
            Khám phá những bãi biển đẹp nhất hành tinh và tận hưởng kỳ nghỉ dưỡng sang trọng với mức giá không thể tin nổi.
          </h2>
        </div>
        <div className="flex flex-col sm:flex-row gap-4 mt-4">
          <button className="flex items-center justify-center rounded-lg h-12 px-8 bg-primary hover:bg-blue-600 text-white text-base font-bold shadow-lg shadow-blue-500/30 transition-all transform hover:scale-105">
            Săn Deal Ngay
          </button>
          <button className="flex items-center justify-center rounded-lg h-12 px-8 bg-white/10 backdrop-blur-md hover:bg-white/20 border border-white/30 text-white text-base font-bold transition-all">
            Xem Thể Lệ
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="px-4 md:px-10 lg:px-40 py-10">
        <div className="flex flex-col max-w-[1200px] mx-auto w-full">
          {/* Filters */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8">
            <div className="flex gap-2 overflow-x-auto pb-2 md:pb-0">
              {filters.map((filter) => (
                <button
                  key={filter.id}
                  onClick={() => setSelectedFilter(filter.id)}
                  className={`flex h-9 items-center justify-center rounded-lg px-5 text-sm font-medium whitespace-nowrap transition-colors ${selectedFilter === filter.id
                      ? 'bg-primary text-white shadow-sm'
                      : 'bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-900 dark:text-white hover:bg-gray-50 dark:hover:bg-gray-700'
                    }`}
                >
                  {filter.label}
                </button>
              ))}
            </div>
            <div className="flex items-center gap-2 self-end md:self-auto">
              <span className="text-sm text-gray-600 dark:text-gray-400 whitespace-nowrap">Sắp xếp theo:</span>
              <div className="relative">
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="appearance-none bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-900 dark:text-white text-sm rounded-lg pl-3 pr-8 py-2 focus:ring-primary focus:border-primary"
                >
                  <option value="newest">Mới nhất</option>
                  <option value="expiring">Sắp hết hạn</option>
                  <option value="price">Giá thấp nhất</option>
                </select>
                <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-600">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </div>
              </div>
            </div>
          </div>

          {/* Section Headline */}
          <div className="flex items-center gap-3 mb-6">
            <svg className="w-8 h-8 text-primary" fill="currentColor" viewBox="0 0 24 24">
              <path d="M13.5.67s.74 2.65.74 4.8c0 2.06-1.35 3.73-3.41 3.73-2.07 0-3.63-1.67-3.63-3.73l.03-.36C5.21 7.51 4 10.62 4 14c0 4.42 3.58 8 8 8s8-3.58 8-8C20 8.61 17.41 3.8 13.5.67zM11.71 19c-1.78 0-3.22-1.4-3.22-3.14 0-1.62 1.05-2.76 2.81-3.12 1.77-.36 3.6-1.21 4.62-2.58.39 1.29.59 2.65.59 4.04 0 2.65-2.15 4.8-4.8 4.8z" />
            </svg>
            <h2 className="text-gray-900 dark:text-white text-2xl font-bold leading-tight">
              Danh sách ưu đãi hot ({promotions.length} khuyến mãi)
            </h2>
          </div>

          {/* Loading State */}
          {loading && (
            <div className="flex justify-center items-center py-12">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
            </div>
          )}

          {/* Error State */}
          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-6">
              {error}
            </div>
          )}

          {/* Empty State */}
          {!loading && !error && promotions.length === 0 && (
            <div className="text-center py-12">
              <p className="text-gray-500 text-lg">Không có khuyến mãi nào</p>
              <p className="text-gray-400 text-sm mt-2">Vui lòng quay lại sau</p>
            </div>
          )}

          {/* Cards Grid */}
          {!loading && !error && promotions.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {promotions.map((promo) => {
                const expiringSoon = isExpiringSoon(promo.end_date);
                const badgeText = promo.discount_type === 'percentage'
                  ? `Giảm ${promo.discount_value}%`
                  : `Giảm ${promo.discount_value.toLocaleString('vi-VN')} đ`;

                return (
                  <div key={promo.promotion_id} className="group flex flex-col bg-white dark:bg-gray-800 rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 border border-gray-100 dark:border-gray-700">
                    <div className="relative h-56 w-full overflow-hidden">
                      <div className="absolute top-3 left-3 z-10 bg-red-500 text-white text-xs font-bold px-3 py-1 rounded-md shadow-md">
                        {badgeText}
                      </div>
                      {expiringSoon && (
                        <div className="absolute top-3 right-3 z-10 bg-orange-500 text-white text-xs font-medium px-2 py-1 rounded flex items-center gap-1">
                          <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zM12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8zm.5-13H11v6l5.25 3.15.75-1.23-4.5-2.67z" />
                          </svg>
                          Sắp hết hạn
                        </div>
                      )}
                      <div
                        className="w-full h-full bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                        style={{
                          backgroundImage: `url("${getTourImageUrl(promo.image_url)}")`
                        }}
                      />
                    </div>
                    <div className="flex flex-col p-5 flex-1">
                      <h3 className="text-gray-900 dark:text-white text-lg font-bold leading-tight mb-2 group-hover:text-primary transition-colors">
                        {promo.title}
                      </h3>
                      <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed mb-4 line-clamp-2">
                        {promo.description}
                      </p>
                      <div className="mt-auto pt-4 border-t border-gray-100 dark:border-gray-700">
                        <div className="flex items-center gap-2 mb-4 text-sm text-gray-600 dark:text-gray-400">
                          <svg className="w-4 h-4 text-orange-500" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M19 4h-1V2h-2v2H8V2H6v2H5c-1.11 0-1.99.9-1.99 2L3 20c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 16H5V10h14v10zM9 14H7v-2h2v2zm4 0h-2v-2h2v2zm4 0h-2v-2h2v2zm-8 4H7v-2h2v2zm4 0h-2v-2h2v2zm4 0h-2v-2h2v2z" />
                          </svg>
                          <span>HSD: {formatDate(promo.end_date)}</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <div className="flex flex-col">
                            <span className="text-lg font-bold text-red-500">{badgeText}</span>
                          </div>
                          <button className="h-9 px-4 rounded-lg bg-primary hover:bg-blue-600 text-white text-sm font-medium transition-colors">
                            Xem chi tiết
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* Pagination */}
          <div className="flex justify-center mt-12 gap-2">
            <button className="w-10 h-10 flex items-center justify-center rounded-lg bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <button className="w-10 h-10 flex items-center justify-center rounded-lg bg-primary text-white font-bold">1</button>
            <button className="w-10 h-10 flex items-center justify-center rounded-lg bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700">2</button>
            <button className="w-10 h-10 flex items-center justify-center rounded-lg bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700">3</button>
            <button className="w-10 h-10 flex items-center justify-center rounded-lg bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Newsletter Section */}
      <div className="w-full bg-primary/5 dark:bg-gray-900 py-16 px-4">
        <div className="max-w-[960px] mx-auto text-center">
          <div className="inline-flex items-center justify-center p-3 bg-primary/10 rounded-full mb-6 text-primary">
            <svg className="w-10 h-10" fill="currentColor" viewBox="0 0 24 24">
              <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" />
            </svg>
          </div>
          <h2 className="text-gray-900 dark:text-white text-3xl font-bold mb-4">Đừng bỏ lỡ ưu đãi hấp dẫn!</h2>
          <p className="text-gray-600 dark:text-gray-400 text-lg mb-8 max-w-xl mx-auto">
            Đăng ký để nhận thông báo về các mã giảm giá độc quyền và tour giá sốc ngay khi vừa ra mắt.
          </p>
          <form className="flex flex-col sm:flex-row gap-3 max-w-lg mx-auto">
            <input
              className="flex-1 h-12 px-4 rounded-lg border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:border-primary focus:ring-primary"
              placeholder="Địa chỉ email của bạn"
              type="email"
            />
            <button className="h-12 px-6 rounded-lg bg-primary hover:bg-blue-600 text-white font-bold transition-colors">
              Đăng ký nhận tin
            </button>
          </form>
        </div>
      </div>
    </CustomerLayout>
  );
};

export default PromotionsPage;
