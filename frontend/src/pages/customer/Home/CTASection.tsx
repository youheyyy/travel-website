import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import promotionService, { Promotion } from '../../../services/promotionService';

export const CTASection: React.FC = () => {
  const navigate = useNavigate();
  const [promotion, setPromotion] = useState<Promotion | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchActivePromotion = async () => {
      try {
        setLoading(true);
        const response = await promotionService.getActivePromotions();
        if (response.success && response.data.length > 0) {
          // Get the first active promotion
          setPromotion(response.data[0]);
        }
      } catch (err) {
        console.error('Error fetching promotions:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchActivePromotion();
  }, []);

  const handleViewDetails = () => {
    navigate('/promotions');
  };

  // Default content if no promotion is available
  const defaultContent = {
    title: 'Khuyến mãi Hè 2024',
    description: 'Giảm giá lên đến 20% cho tất cả các tour đặt trước ngày 30/6. Đừng bỏ lỡ cơ hội khám phá thế giới với chi phí tiết kiệm nhất.',
    image: 'https://images.unsplash.com/photo-1530789253388-582c481c54b0?w=600&h=600&fit=crop',
    badge: 'Summer 2024',
  };

  const content = promotion ? {
    title: promotion.title,
    description: promotion.description,
    image: promotion.image_url || defaultContent.image,
    badge: promotion.promotion_code,
  } : defaultContent;

  if (loading) {
    return null; // Or return a skeleton loader
  }

  return (
    <section className="w-full px-4 md:px-10 lg:px-40 py-12 bg-slate-50 border-t border-slate-200">
      <div className="flex flex-col max-w-[1200px] mx-auto w-full">
        <div className="flex flex-col md:flex-row rounded-2xl overflow-hidden bg-primary shadow-2xl">
          <div className="flex-1 p-8 md:p-16 flex flex-col justify-center gap-6">
            <div className="flex flex-col gap-3 text-left">
              <span className="inline-block px-3 py-1 bg-white/20 text-white rounded-full text-sm font-bold w-fit">
                {content.badge}
              </span>
              <h2 className="text-white text-3xl md:text-4xl font-black leading-tight">
                {content.title}
              </h2>
              <p className="text-white/90 text-lg font-normal leading-relaxed max-w-[500px]">
                {content.description}
              </p>
            </div>
            <div className="flex gap-4">
              <button 
                onClick={handleViewDetails}
                className="cursor-pointer items-center justify-center overflow-hidden rounded-lg h-12 px-8 bg-white text-primary text-base font-bold leading-normal hover:bg-slate-100 transition-colors shadow-lg"
              >
                Xem chi tiết
              </button>
            </div>
          </div>
          <div
            className="flex-1 min-h-[300px] md:min-h-auto bg-cover bg-center"
            style={{
              backgroundImage: `url("${content.image}")`,
            }}
          />
        </div>
      </div>
    </section>
  );
};
