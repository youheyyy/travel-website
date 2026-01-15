import { useState, useEffect } from 'react';
import { ArrowRight } from 'lucide-react';
import { TourCard } from '../../../components/customer/TourCard';
import tourService, { Tour } from '../../../services/tourService';

export const FeaturedTours: React.FC = () => {
  const [tours, setTours] = useState<Tour[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchFeaturedTours = async () => {
      try {
        setLoading(true);
        const response = await tourService.getFeaturedTours(8);
        if (response.success) {
          setTours(response.data);
        }
      } catch (err: any) {
        console.error('Error fetching featured tours:', err);
        setError(err.response?.data?.message || 'Không thể tải danh sách tour');
      } finally {
        setLoading(false);
      }
    };

    fetchFeaturedTours();
  }, []);

  // Transform API data to match TourCard props
  const transformedTours = tours.map((tour) => ({
    id: tour.tour_id,
    title: tour.title,
    featured_image: tour.featured_image, // Giữ nguyên để TourCard xử lý
    rating: 4.8, // TODO: Get from reviews
    duration: `${tour.duration_days} ngày ${tour.duration_nights} đêm`,
    originalPrice: tour.discount_percentage && tour.discount_percentage > 0
      ? `${(tour.price_adult / (1 - tour.discount_percentage / 100)).toLocaleString('vi-VN')} đ`
      : undefined,
    currentPrice: `${tour.price_adult.toLocaleString('vi-VN')} đ`,
  }));

  return (
    <>
      <section className="w-full px-4 md:px-10 lg:px-40 py-2 bg-white">
        <div className="flex flex-col max-w-[1200px] mx-auto w-full">
          <div className="flex items-center justify-between pb-6 pt-8">
            <h2 className="text-slate-900 text-2xl md:text-3xl font-bold leading-tight tracking-tight">
              Tour nổi bật
            </h2>
            <a className="text-primary font-bold hover:underline flex items-center gap-1" href="/tours">
              Xem tất cả <ArrowRight size={16} />
            </a>
          </div>
        </div>
      </section>

      <section className="w-full px-4 md:px-10 lg:px-40 pb-12 bg-white">
        <div className="flex flex-col max-w-[1200px] mx-auto w-full">
          {loading && (
            <div className="flex justify-center items-center py-12">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
            </div>
          )}

          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
              {error}
            </div>
          )}

          {!loading && !error && transformedTours.length === 0 && (
            <div className="text-center py-12 text-gray-500">
              Không có tour nào
            </div>
          )}

          {!loading && !error && transformedTours.length > 0 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {transformedTours.map((tour) => (
                <TourCard key={tour.id} tour={tour} />
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
};
