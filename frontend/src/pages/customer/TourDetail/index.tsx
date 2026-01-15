import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { CustomerLayout } from '../../../layouts/CustomerLayout';
import tourService, { Tour } from '../../../services/tourService';
import { getTourImageUrl } from '../../../utils/imageHelpers';
import { useAuth } from '../../../hooks/useAuth';

interface Review {
  id: number;
  name: string;
  date: string;
  rating: number;
  comment: string;
  avatar: string;
  images?: string[];
}

const TourDetailPage = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  const [tour, setTour] = useState<Tour | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [guestCount, setGuestCount] = useState(2);
  const [selectedDate, setSelectedDate] = useState('');
  const [showLoginModal, setShowLoginModal] = useState(false);

  useEffect(() => {
    if (id) {
      fetchTourDetail(Number(id));
    }
  }, [id]);

  const fetchTourDetail = async (tourId: number) => {
    try {
      setLoading(true);
      setError(null);
      const response = await tourService.getTourById(tourId);
      if (response.success) {
        setTour(response.data);
      }
    } catch (err: any) {
      console.error('Error fetching tour detail:', err);
      setError(err.response?.data?.message || 'Không thể tải thông tin tour');
    } finally {
      setLoading(false);
    }
  };

  const handleBookNow = () => {
    if (!tour) return;

    if (!selectedDate) {
      alert('Vui lòng chọn ngày khởi hành');
      return;
    }

    // Check if user is logged in by checking token in localStorage
    const token = localStorage.getItem('token');
    if (!token) {
      setShowLoginModal(true);
      return;
    }

    // Calculate return date based on duration
    const departureDate = new Date(selectedDate);
    const returnDate = new Date(departureDate);
    returnDate.setDate(returnDate.getDate() + tour.duration_days - 1);

    // Navigate to checkout with booking data
    navigate('/checkout', {
      state: {
        tourId: tour.tour_id,
        tourTitle: tour.title,
        tourImage: getTourImageUrl(tour.featured_image),
        scheduleId: undefined, // Will need to get from schedule selection
        departureDate: selectedDate,
        returnDate: returnDate.toISOString().split('T')[0],
        duration: `${tour.duration_days} Ngày ${tour.duration_nights} Đêm`,
        numAdults: guestCount,
        numChildren: 0,
        numInfants: 0,
        priceAdult: tour.price_adult,
        priceChild: tour.price_child || 0,
        priceInfant: tour.price_infant || 0,
        totalAmount: totalPrice,
      }
    });
  };

  const reviews: Review[] = [
    {
      id: 1,
      name: 'Nguyễn Văn An',
      date: 'Tháng 10, 2023',
      rating: 5,
      comment: 'Chuyến đi tuyệt vời! Du thuyền rất sạch sẽ, nhân viên thân thiện. Đồ ăn ngon, đặc biệt là bữa tối BBQ. Cảnh Vịnh Hạ Long thì không có gì để chê, quá đẹp. Hướng dẫn viên Tuấn rất nhiệt tình và vui tính.',
      avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBIDZ2thGMOyAuTHUes1EuwtVyXaug5OdybBxI2IkSbn6BAf54zb9J4svhXfAVrCagiCBIrvB86wwTtC1zA-QuTmUyWIWtTMvaHoSAJpWO4X3-Wwu9gDAFEs42O7rbw8C4DTzgl3KY2ykmxNRncJTXUjE-dhQwgPpvbQ63f9iQ0cC_Vm_bNG4_c6HGgb5xcAX40IK-ekjwQEBhpxP82F3kWHiSeuREjb70eewLY8ChJ97a4rLxvFCO-Kf9UFy9KEYksNnS8sVTBWqiE',
      images: [
        'https://lh3.googleusercontent.com/aida-public/AB6AXuDkgQ3_-jW564OzClDX9MTlHhyC_4QJLcPI-sktqBuHEqQUTeWBcpBTaB60GgfsLwAb2g2xbwSEkEiJzf_hedqw9SGHTxDuJm4bgnZr33XM53kpLILWXZ8THxC9CnJ7-9Bn9pza6V99odX4Sn4VYaFRTBotcqVLA90ZnyO81Zecz_wEoY9fzqggz9-JUXcipGbqXKBB0ldLQ4OPv4VgLHcdFhPC4XJ13MiJG09RkE1Rr2TRSlnUK76Hxa3AA6IPghOv0XEhczxfk27g',
        'https://lh3.googleusercontent.com/aida-public/AB6AXuC71nlEIFjKZxYjmHvpGvRyf_bkogh1EBwULcGf-0V57LMCw3N0ybbfdjAqXRc0_PNPasRW7VVZDSX1_gjNsKUS-s7_ecVWicIRyOUXQU9CaLLBZi9V2w2-x-VDQjP2ouD3Ur3xOGacM0Fk2AzcEpNzOMn1upEF-Js7QrYocIaNoRPEmcYRVtP-F0xNxpxt5baPpbdkPBZmIaz9aiiDQITUfzuE6xRU64KVeZKsjZkYEe5HgyDkZVnP0dxiBPEUx0rAk5RUH_CaxZRX'
      ]
    },
    {
      id: 2,
      name: 'Sarah Jenkins',
      date: 'Tháng 9, 2023',
      rating: 4,
      comment: 'Amazing experience. The cabin was luxurious with a private balcony. Kayaking was fun but a bit crowded. Overall highly recommended for anyone visiting Vietnam.',
      avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAz6rsW60EMCbRiRQ9CMqd87vPvg0yheKudHjvST4ywXRytEWe2Cfb-6049CwoUTj44BcCXndmTAJfrBQoGISTlrgUKVYHsrmqmbiC0X2KnbEfHnzOl2oWxkh8HugL08O6OVz-f9p9A5iiczoTY76uE1h6qQ2OGdxBejZ8PqEe7Yw-6MSQ95VlkRlhNJrtGhCDQGkWaRFvtT3eXY_HKkmjerSz6DXDyHfAj9tkmOIhOA3fjZUjTLjLAlr_uLqg5KhiOV-xDj6Th8IeH'
    }
  ];

  if (loading) {
    return (
      <CustomerLayout>
        <div className="flex justify-center items-center min-h-screen">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
        </div>
      </CustomerLayout>
    );
  }

  if (error || !tour) {
    return (
      <CustomerLayout>
        <div className="flex flex-col items-center justify-center min-h-screen px-4">
          <div className="bg-red-50 border border-red-200 text-red-700 px-6 py-4 rounded-lg max-w-md">
            <p className="font-bold mb-2">Lỗi</p>
            <p>{error || 'Không tìm thấy tour'}</p>
          </div>
          <button
            onClick={() => navigate('/tours')}
            className="mt-4 text-primary font-bold hover:underline"
          >
            Quay lại danh sách tour
          </button>
        </div>
      </CustomerLayout>
    );
  }

  const tourImages = tour.images && tour.images.length > 0
    ? tour.images.sort((a, b) => a.display_order - b.display_order).map(img => getTourImageUrl(img.image_url))
    : [getTourImageUrl(tour.featured_image)];

  const pricePerPerson = tour.price_adult;
  const originalPrice = tour.discount_percentage && tour.discount_percentage > 0
    ? tour.price_adult / (1 - tour.discount_percentage / 100)
    : undefined;
  const totalPrice = pricePerPerson * guestCount;

  return (
    <CustomerLayout>
      <div className="px-4 md:px-10 lg:px-40 py-5">
        <div className="max-w-[1200px] mx-auto">
          {/* Page Heading */}
          <div className="flex flex-col gap-2 px-4 pt-2 pb-4">
            <h1 className="text-gray-900 dark:text-white text-3xl md:text-4xl font-black leading-tight tracking-[-0.033em]">
              {tour.title}
            </h1>
            <div className="flex flex-wrap items-center gap-4 text-sm text-gray-600 dark:text-gray-400">
              <div className="flex items-center gap-1">
                <svg className="w-5 h-5 text-yellow-500 fill-current" viewBox="0 0 24 24">
                  <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
                </svg>
                <span className="font-bold text-gray-900 dark:text-white">4.8</span>
                <span>(120 đánh giá)</span>
              </div>
              <div className="w-1 h-1 rounded-full bg-gray-300"></div>
              <div className="flex items-center gap-1">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
                </svg>
                <span>{tour.destination_name || 'Việt Nam'}</span>
              </div>
            </div>
          </div>

          {/* Image Grid */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-3 px-4 mb-8 h-[300px] md:h-[480px]">
            <div className="md:col-span-2 md:row-span-2 relative group cursor-pointer overflow-hidden rounded-xl">
              <div
                className="w-full h-full bg-center bg-no-repeat bg-cover transition-transform duration-500 group-hover:scale-105"
                style={{ backgroundImage: `url("${tourImages[0]}")` }}
              />
              <div className="absolute inset-0 bg-black/10 group-hover:bg-black/0 transition-colors"></div>
            </div>
            {tourImages.slice(1).map((img, idx) => (
              <div key={idx} className="relative group cursor-pointer overflow-hidden rounded-xl hidden md:block">
                <div
                  className="w-full h-full bg-center bg-no-repeat bg-cover transition-transform duration-500 group-hover:scale-105"
                  style={{ backgroundImage: `url("${img}")` }}
                />
                {idx === 3 && (
                  <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
                    <span className="text-white font-bold text-lg flex items-center gap-2">
                      <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M4 11h5V5H4v6zm0 7h5v-6H4v6zm6 0h5v-6h-5v6zm6 0h5v-6h-5v6zm-6-7h5V5h-5v6zm6-6v6h5V5h-5z" />
                      </svg>
                      Xem tất cả ảnh
                    </span>
                  </div>
                )}
              </div>
            ))}
          </div>
          {/* Main Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 px-4">
            {/* Left Column: Content */}
            <div className="lg:col-span-2 flex flex-col gap-10">
              {/* Quick Info Bar */}
              <div className="flex flex-wrap gap-6 p-5 bg-white dark:bg-[#1a222c] rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-blue-50 dark:bg-blue-900/30 flex items-center justify-center text-primary">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zM12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8zm.5-13H11v6l5.25 3.15.75-1.23-4.5-2.67z" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-xs text-gray-600 dark:text-gray-400 font-medium">Thời gian</p>
                    <p className="text-sm font-bold text-gray-900 dark:text-white">{tour.duration_days} Ngày {tour.duration_nights} Đêm</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-blue-50 dark:bg-blue-900/30 flex items-center justify-center text-primary">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5c-1.66 0-3 1.34-3 3s1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5C6.34 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-xs text-gray-600 dark:text-gray-400 font-medium">Nhóm khách</p>
                    <p className="text-sm font-bold text-gray-900 dark:text-white">Tối đa {tour.max_participants} người</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-blue-50 dark:bg-blue-900/30 flex items-center justify-center text-primary">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12.87 15.07l-2.54-2.51.03-.03c1.74-1.94 2.98-4.17 3.71-6.53H17V4h-7V2H8v2H1v1.99h11.17C11.5 7.92 10.44 9.75 9 11.35 8.07 10.32 7.3 9.19 6.69 8h-2c.73 1.63 1.73 3.17 2.98 4.56l-5.09 5.02L4 19l5-5 3.11 3.11.76-2.04zM18.5 10h-2L12 22h2l1.12-3h4.75L21 22h2l-4.5-12zm-2.62 7l1.62-4.33L19.12 17h-3.24z" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-xs text-gray-600 dark:text-gray-400 font-medium">Ngôn ngữ</p>
                    <p className="text-sm font-bold text-gray-900 dark:text-white">Việt, Anh</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-blue-50 dark:bg-blue-900/30 flex items-center justify-center text-primary">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M4 16c0 .88.39 1.67 1 2.22V20c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-1h8v1c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-1.78c.61-.55 1-1.34 1-2.22V6c0-3.5-3.58-4-8-4s-8 .5-8 4v10zm3.5 1c-.83 0-1.5-.67-1.5-1.5S6.67 14 7.5 14s1.5.67 1.5 1.5S8.33 17 7.5 17zm9 0c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5zm1.5-6H6V6h12v5z" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-xs text-gray-600 dark:text-gray-400 font-medium">Di chuyển</p>
                    <p className="text-sm font-bold text-gray-900 dark:text-white">Xe Limousine</p>
                  </div>
                </div>
              </div>

              {/* Description */}
              <div className="flex flex-col gap-4">
                <h3 className="text-xl font-bold text-gray-900 dark:text-white">Tổng quan</h3>
                <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                  {tour.description}
                </p>
              </div>
              {/* Itinerary */}
              <div className="flex flex-col gap-6">
                <h3 className="text-xl font-bold text-gray-900 dark:text-white">Lịch trình chi tiết</h3>
                <div className="relative pl-4 border-l-2 border-gray-200 dark:border-gray-700 ml-3 space-y-8">
                  {/* Day 1 */}
                  <div className="relative pl-6">
                    <div className="absolute -left-[25px] top-0 w-6 h-6 rounded-full bg-primary border-4 border-white dark:border-[#101922]"></div>
                    <h4 className="text-lg font-bold text-gray-900 dark:text-white mb-2">Ngày 1: Hà Nội - Vịnh Hạ Long - Hang Sửng Sốt</h4>
                    <ul className="space-y-3 text-gray-600 dark:text-gray-300 list-disc pl-4 marker:text-primary">
                      <li><span className="font-bold text-gray-900 dark:text-white">08:00:</span> Xe đón quý khách tại khu vực Phố Cổ Hà Nội, khởi hành đi Hạ Long.</li>
                      <li><span className="font-bold text-gray-900 dark:text-white">12:00:</span> Đến cảng Tuần Châu, làm thủ tục check-in lên du thuyền. Thưởng thức đồ uống chào mừng.</li>
                      <li><span className="font-bold text-gray-900 dark:text-white">13:00:</span> Dùng bữa trưa buffet trong khi du thuyền di chuyển qua các hòn đảo nổi tiếng.</li>
                      <li><span className="font-bold text-gray-900 dark:text-white">15:00:</span> Khám phá Hang Sửng Sốt - hang động đẹp và lớn nhất Vịnh Hạ Long.</li>
                      <li><span className="font-bold text-gray-900 dark:text-white">19:00:</span> Ăn tối và tham gia hoạt động câu mực đêm hoặc hát karaoke.</li>
                    </ul>
                  </div>

                  {/* Day 2 */}
                  <div className="relative pl-6">
                    <div className="absolute -left-[25px] top-0 w-6 h-6 rounded-full bg-white dark:bg-[#1a222c] border-4 border-primary"></div>
                    <h4 className="text-lg font-bold text-gray-900 dark:text-white mb-2">Ngày 2: Đảo Titop - Chèo Kayak - Làng Chài</h4>
                    <ul className="space-y-3 text-gray-600 dark:text-gray-300 list-disc pl-4 marker:text-primary">
                      <li><span className="font-bold text-gray-900 dark:text-white">06:00:</span> Tập Thái Cực Quyền trên boong tàu và ngắm bình minh.</li>
                      <li><span className="font-bold text-gray-900 dark:text-white">08:30:</span> Chuyển sang tàu ngày để đi sâu vào vịnh, thăm Làng Chài Cửa Vạn.</li>
                      <li><span className="font-bold text-gray-900 dark:text-white">10:30:</span> Trải nghiệm chèo thuyền Kayak hoặc đi đò nan.</li>
                      <li><span className="font-bold text-gray-900 dark:text-white">15:00:</span> Leo núi tại Đảo Titop để ngắm toàn cảnh vịnh từ trên cao hoặc tắm biển.</li>
                      <li><span className="font-bold text-gray-900 dark:text-white">17:30:</span> Tiệc trà chiều (Sunset Party) trên boong tàu.</li>
                    </ul>
                  </div>

                  {/* Day 3 */}
                  <div className="relative pl-6">
                    <div className="absolute -left-[25px] top-0 w-6 h-6 rounded-full bg-white dark:bg-[#1a222c] border-4 border-primary"></div>
                    <h4 className="text-lg font-bold text-gray-900 dark:text-white mb-2">Ngày 3: Vịnh Hạ Long - Hà Nội</h4>
                    <ul className="space-y-3 text-gray-600 dark:text-gray-300 list-disc pl-4 marker:text-primary">
                      <li><span className="font-bold text-gray-900 dark:text-white">07:00:</span> Ăn sáng nhẹ. Thăm quan Hang Luồn.</li>
                      <li><span className="font-bold text-gray-900 dark:text-white">09:30:</span> Làm thủ tục trả phòng, thanh toán các chi phí phát sinh.</li>
                      <li><span className="font-bold text-gray-900 dark:text-white">11:00:</span> Bữa trưa sớm tại nhà hàng trên tàu.</li>
                      <li><span className="font-bold text-gray-900 dark:text-white">12:30:</span> Xe đón quý khách trở về Hà Nội. Kết thúc hành trình.</li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* Inclusions / Exclusions */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">Dịch vụ bao gồm</h3>
                  <ul className="space-y-3">
                    <li className="flex items-start gap-3 text-gray-600 dark:text-gray-300">
                      <svg className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
                      </svg>
                      <span>Xe Limousine đưa đón khứ hồi Hà Nội - Hạ Long</span>
                    </li>
                    <li className="flex items-start gap-3 text-gray-600 dark:text-gray-300">
                      <svg className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
                      </svg>
                      <span>Phòng nghỉ hạng sang view biển (2 người/phòng)</span>
                    </li>
                    <li className="flex items-start gap-3 text-gray-600 dark:text-gray-300">
                      <svg className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
                      </svg>
                      <span>Các bữa ăn theo chương trình (3 trưa, 2 tối, 2 sáng)</span>
                    </li>
                    <li className="flex items-start gap-3 text-gray-600 dark:text-gray-300">
                      <svg className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
                      </svg>
                      <span>Vé tham quan, phí ngủ đêm, bảo hiểm du lịch</span>
                    </li>
                    <li className="flex items-start gap-3 text-gray-600 dark:text-gray-300">
                      <svg className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
                      </svg>
                      <span>Hướng dẫn viên tiếng Việt/Anh nhiệt tình</span>
                    </li>
                  </ul>
                </div>
                <div>
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">Không bao gồm</h3>
                  <ul className="space-y-3">
                    <li className="flex items-start gap-3 text-gray-600 dark:text-gray-300">
                      <svg className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12 2C6.47 2 2 6.47 2 12s4.47 10 10 10 10-4.47 10-10S17.53 2 12 2zm5 13.59L15.59 17 12 13.41 8.41 17 7 15.59 10.59 12 7 8.41 8.41 7 12 10.59 15.59 7 17 8.41 13.41 12 17 15.59z" />
                      </svg>
                      <span>Đồ uống trong các bữa ăn</span>
                    </li>
                    <li className="flex items-start gap-3 text-gray-600 dark:text-gray-300">
                      <svg className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12 2C6.47 2 2 6.47 2 12s4.47 10 10 10 10-4.47 10-10S17.53 2 12 2zm5 13.59L15.59 17 12 13.41 8.41 17 7 15.59 10.59 12 7 8.41 8.41 7 12 10.59 15.59 7 17 8.41 13.41 12 17 15.59z" />
                      </svg>
                      <span>Tiền típ cho hướng dẫn viên và lái xe</span>
                    </li>
                    <li className="flex items-start gap-3 text-gray-600 dark:text-gray-300">
                      <svg className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12 2C6.47 2 2 6.47 2 12s4.47 10 10 10 10-4.47 10-10S17.53 2 12 2zm5 13.59L15.59 17 12 13.41 8.41 17 7 15.59 10.59 12 7 8.41 8.41 7 12 10.59 15.59 7 17 8.41 13.41 12 17 15.59z" />
                      </svg>
                      <span>Chi phí cá nhân khác (giặt ủi, điện thoại...)</span>
                    </li>
                    <li className="flex items-start gap-3 text-gray-600 dark:text-gray-300">
                      <svg className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12 2C6.47 2 2 6.47 2 12s4.47 10 10 10 10-4.47 10-10S17.53 2 12 2zm5 13.59L15.59 17 12 13.41 8.41 17 7 15.59 10.59 12 7 8.41 8.41 7 12 10.59 15.59 7 17 8.41 13.41 12 17 15.59z" />
                      </svg>
                      <span>Thuế VAT (nếu lấy hóa đơn)</span>
                    </li>
                  </ul>
                </div>
              </div>
              {/* Reviews Section */}
              <div className="flex flex-col gap-6">
                <h3 className="text-xl font-bold text-gray-900 dark:text-white">Đánh giá từ khách hàng</h3>

                {/* Rating Summary */}
                <div className="bg-gray-50 dark:bg-[#1a222c] rounded-xl p-6 flex flex-wrap gap-8 items-center border border-gray-200 dark:border-gray-700">
                  <div className="flex flex-col items-center gap-1 min-w-[120px]">
                    <p className="text-gray-900 dark:text-white text-5xl font-black leading-tight tracking-[-0.033em]">4.8</p>
                    <div className="flex gap-0.5 text-yellow-500">
                      {[...Array(5)].map((_, i) => (
                        <svg key={i} className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                          <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
                        </svg>
                      ))}
                    </div>
                    <p className="text-gray-600 dark:text-gray-400 text-sm mt-1">120 đánh giá</p>
                  </div>
                  <div className="flex-1 min-w-[200px] flex flex-col gap-2">
                    {[
                      { star: 5, percent: 80 },
                      { star: 4, percent: 12 },
                      { star: 3, percent: 5 },
                      { star: 2, percent: 2 },
                      { star: 1, percent: 1 }
                    ].map((item) => (
                      <div key={item.star} className="flex items-center gap-3 text-sm">
                        <span className="font-medium w-3 text-gray-900 dark:text-white">{item.star}</span>
                        <div className="flex h-2 flex-1 overflow-hidden rounded-full bg-gray-300 dark:bg-gray-700">
                          <div className="rounded-full bg-yellow-500" style={{ width: `${item.percent}%` }}></div>
                        </div>
                        <span className="text-gray-600 dark:text-gray-400 w-8 text-right">{item.percent}%</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Comment List */}
                <div className="flex flex-col gap-6 mt-4">
                  {reviews.map((review) => (
                    <div key={review.id} className="flex gap-4 border-b border-gray-200 dark:border-gray-700 pb-6">
                      <div
                        className="w-10 h-10 rounded-full bg-gray-200 bg-center bg-cover flex-shrink-0"
                        style={{ backgroundImage: `url("${review.avatar}")` }}
                      />
                      <div className="flex-1">
                        <div className="flex justify-between items-start">
                          <div>
                            <h5 className="font-bold text-gray-900 dark:text-white">{review.name}</h5>
                            <p className="text-xs text-gray-600 dark:text-gray-400">{review.date}</p>
                          </div>
                          <div className="flex text-yellow-500">
                            {[...Array(5)].map((_, i) => (
                              <svg key={i} className={`w-4 h-4 ${i < review.rating ? 'fill-current' : 'fill-gray-300'}`} viewBox="0 0 24 24">
                                <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
                              </svg>
                            ))}
                          </div>
                        </div>
                        <p className="mt-2 text-gray-900 dark:text-gray-200 text-sm leading-relaxed">
                          {review.comment}
                        </p>
                        {review.images && (
                          <div className="flex gap-2 mt-3">
                            {review.images.map((img, idx) => (
                              <div
                                key={idx}
                                className="w-20 h-20 rounded-lg bg-gray-200 bg-cover bg-center cursor-pointer"
                                style={{ backgroundImage: `url("${img}")` }}
                              />
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                  <button className="self-start text-primary font-bold text-sm hover:underline">
                    Xem thêm 118 đánh giá
                  </button>
                </div>
              </div>
            </div>
            {/* Right Column: Sticky Booking Widget */}
            <div className="lg:col-span-1">
              <div className="sticky top-24 flex flex-col gap-4 bg-white dark:bg-[#1a222c] rounded-xl border border-gray-200 dark:border-gray-700 p-6 shadow-lg">
                <div className="flex justify-between items-end border-b border-gray-200 dark:border-gray-700 pb-4">
                  <div className="flex flex-col">
                    {originalPrice && (
                      <span className="text-gray-600 dark:text-gray-400 text-sm line-through">
                        {originalPrice.toLocaleString('vi-VN')} đ
                      </span>
                    )}
                    <span className="text-2xl font-black text-primary">
                      {pricePerPerson.toLocaleString('vi-VN')} đ
                    </span>
                  </div>
                  {tour.discount_percentage && tour.discount_percentage > 0 && (
                    <span className="bg-red-50 text-red-600 text-xs font-bold px-2 py-1 rounded">
                      -{tour.discount_percentage}%
                    </span>
                  )}
                </div>

                <form className="flex flex-col gap-4 mt-2">
                  <div className="flex flex-col gap-1">
                    <label className="text-xs font-bold text-gray-900 dark:text-white uppercase tracking-wider">
                      Ngày khởi hành
                    </label>
                    <input
                      className="w-full bg-gray-100 dark:bg-[#101922] border-none rounded-lg h-12 px-4 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary outline-none"
                      placeholder="Chọn ngày"
                      type="date"
                      value={selectedDate}
                      onChange={(e) => setSelectedDate(e.target.value)}
                    />
                  </div>

                  <div className="flex flex-col gap-1">
                    <label className="text-xs font-bold text-gray-900 dark:text-white uppercase tracking-wider">
                      Số lượng khách
                    </label>
                    <div className="flex items-center justify-between bg-gray-100 dark:bg-[#101922] rounded-lg h-12 px-4">
                      <button
                        className="w-8 h-8 rounded hover:bg-gray-200 dark:hover:bg-gray-700 flex items-center justify-center text-gray-900 dark:text-white"
                        type="button"
                        onClick={() => setGuestCount(Math.max(1, guestCount - 1))}
                      >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 12H4" />
                        </svg>
                      </button>
                      <span className="font-bold text-gray-900 dark:text-white">{guestCount} Người lớn</span>
                      <button
                        className="w-8 h-8 rounded hover:bg-gray-200 dark:hover:bg-gray-700 flex items-center justify-center text-gray-900 dark:text-white"
                        type="button"
                        onClick={() => setGuestCount(Math.min(tour.max_participants, guestCount + 1))}
                      >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                        </svg>
                      </button>
                    </div>
                  </div>

                  <div className="flex justify-between items-center py-2">
                    <span className="text-gray-900 dark:text-white font-medium">Tổng cộng</span>
                    <span className="text-xl font-bold text-gray-900 dark:text-white">
                      {totalPrice.toLocaleString('vi-VN')} đ
                    </span>
                  </div>

                  <button
                    className="w-full h-12 bg-primary hover:bg-blue-600 text-white font-bold rounded-lg text-lg shadow-lg shadow-blue-500/30 transition-all transform active:scale-95 flex items-center justify-center gap-2"
                    type="button"
                    onClick={handleBookNow}
                  >
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M7 2v11h3v9l7-12h-4l4-8z" />
                    </svg>
                    Đặt Tour Ngay
                  </button>

                  <button
                    className="w-full h-10 bg-transparent border border-gray-300 dark:border-gray-600 text-gray-900 dark:text-white font-bold rounded-lg text-sm hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
                    type="button"
                  >
                    Liên hệ tư vấn
                  </button>
                </form>

                <div className="flex items-center gap-2 justify-center mt-2 text-gray-600 dark:text-gray-400 text-xs">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4zm-2 16l-4-4 1.41-1.41L10 14.17l6.59-6.59L18 9l-8 8z" />
                  </svg>
                  <span>Thanh toán an toàn & bảo mật</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Login Modal */}
      {showLoginModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-2xl max-w-md w-full p-8 relative">
            <button
              onClick={() => setShowLoginModal(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>

            <div className="text-center mb-6">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-primary" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                Cần đăng nhập
              </h3>
              <p className="text-gray-600 dark:text-gray-400">
                Bạn cần đăng nhập để đặt tour. Vui lòng đăng nhập hoặc tạo tài khoản mới.
              </p>
            </div>

            <div className="space-y-3">
              <button
                onClick={() => navigate('/login', { state: { from: `/tours/${id}` } })}
                className="w-full bg-primary hover:bg-blue-600 text-white font-bold h-12 rounded-xl transition-colors flex items-center justify-center gap-2"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M11 7L9.6 8.4l2.6 2.6H2v2h10.2l-2.6 2.6L11 17l5-5-5-5zm9 12h-8v2h8c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2h-8v2h8v14z" />
                </svg>
                Đăng nhập
              </button>
              <button
                onClick={() => setShowLoginModal(false)}
                className="w-full bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 text-gray-900 dark:text-white font-bold h-12 rounded-xl transition-colors"
              >
                Hủy
              </button>
            </div>
          </div>
        </div>
      )}
    </CustomerLayout>
  );
};

export default TourDetailPage;
