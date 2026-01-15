import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Calendar, Star, ArrowRight } from 'lucide-react';
import { getTourImageUrl } from '../../utils/imageHelpers';

interface Tour {
  tour_id?: number;
  id?: number;
  title: string;
  featured_image?: string;
  image?: string;
  rating?: number;
  duration_days?: number;
  duration_nights?: number;
  duration?: string;
  price_adult?: number;
  originalPrice?: string;
  currentPrice?: string;
  discount_percentage?: number;
}

interface TourCardProps {
  tour: Tour;
}

export const TourCard: React.FC<TourCardProps> = ({ tour }) => {
  const navigate = useNavigate();
  const imageUrl = getTourImageUrl(tour.featured_image || tour.image);
  const rating = tour.rating || 4.5;
  const duration = tour.duration || `${tour.duration_days || 3} ngày ${tour.duration_nights || 2} đêm`;
  const tourId = tour.tour_id || tour.id;
  
  // Debug log
  console.log('TourCard - featured_image:', tour.featured_image);
  console.log('TourCard - image:', tour.image);
  console.log('TourCard - final imageUrl:', imageUrl);

  const handleClick = () => {
    if (tourId) {
      navigate(`/tour-detail/${tourId}`);
    }
  };

  const handleBookNow = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (tourId) {
      navigate(`/booking/${tourId}`);
    }
  };
  
  return (
    <div 
      onClick={handleClick}
      className="group flex flex-col rounded-xl overflow-hidden bg-white shadow-sm border border-slate-100 hover:shadow-xl transition-all hover:-translate-y-1 cursor-pointer"
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-gray-200">
        <img 
          src={imageUrl}
          alt={tour.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          onError={(e) => {
            console.error('TourCard image failed:', imageUrl);
            e.currentTarget.style.display = 'none';
            if (e.currentTarget.parentElement) {
              e.currentTarget.parentElement.style.backgroundImage = 
                'linear-gradient(135deg, #137fec 0%, #0b63b8 100%)';
            }
          }}
          onLoad={() => {
            console.log('TourCard image loaded:', imageUrl);
          }}
        />
        <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm px-2 py-1 rounded text-xs font-bold text-slate-900 z-10 flex items-center gap-1">
          <Star className="text-yellow-500 fill-yellow-500" size={14} />
          {rating}
        </div>
      </div>
      <div className="p-4 flex flex-col flex-1 gap-3">
        <h3 className="text-lg font-bold text-slate-900 line-clamp-2 group-hover:text-primary transition-colors">
          {tour.title}
        </h3>
        <div className="flex items-center gap-2 text-slate-500 text-sm">
          <Calendar size={18} />
          {duration}
        </div>
        <div className="mt-auto pt-3 border-t border-slate-100 flex items-center justify-between">
          <div className="flex flex-col">
            {tour.originalPrice && (
              <span className="text-xs text-slate-500 line-through">{tour.originalPrice}</span>
            )}
            <span className="text-primary font-bold text-lg">
              {tour.currentPrice || `${tour.price_adult?.toLocaleString('vi-VN')}đ`}
            </span>
          </div>
          <button 
            onClick={handleBookNow}
            className="bg-primary/10 text-primary hover:bg-primary hover:text-white rounded-lg p-2 transition-colors"
          >
            <ArrowRight size={20} />
          </button>
        </div>
      </div>
    </div>
  );
};
