import React from 'react';
import { useNavigate } from 'react-router-dom';
import { MapPin, Star, Clock, Plane, Users, Ship, Hotel, UtensilsCrossed, Ticket } from 'lucide-react';
import { getTourImageUrl } from '../../../utils/imageHelpers';

interface TourCardProps {
  tour: {
    id: number;
    image: string;
    location: string;
    title: string;
    rating: number;
    reviews: number;
    duration: string;
    transport: string;
    groupSize?: string;
    amenities?: string[];
    originalPrice?: number;
    price: number;
    badge?: string;
    badgeColor?: string;
  };
}

export const TourCard: React.FC<TourCardProps> = ({ tour }) => {
  const navigate = useNavigate();
  const imageUrl = getTourImageUrl(tour.image);

  // Debug log
  console.log('Tour image input:', tour.image);
  console.log('Tour image URL:', imageUrl);

  const handleViewDetail = () => {
    navigate(`/tour-detail/${tour.id}`);
  };

  const getTransportIcon = (transport: string) => {
    if (transport.toLowerCase().includes('máy bay')) return <Plane className="w-4 h-4" />;
    if (transport.toLowerCase().includes('thuyền')) return <Ship className="w-4 h-4" />;
    return <Plane className="w-4 h-4" />;
  };

  const getAmenityIcon = (amenity: string) => {
    if (amenity.includes('Resort') || amenity.includes('Hotel')) return <Hotel className="w-4 h-4" />;
    if (amenity.includes('buffet') || amenity.includes('Ăn')) return <UtensilsCrossed className="w-4 h-4" />;
    if (amenity.includes('vui chơi') || amenity.includes('Vé')) return <Ticket className="w-4 h-4" />;
    return <Users className="w-4 h-4" />;
  };

  return (
    <div className="@container">
      <div className="group flex flex-col items-stretch justify-start rounded-xl @xl:flex-row @xl:items-stretch shadow-sm hover:shadow-md transition-shadow bg-white dark:bg-[#1a2632] overflow-hidden border border-gray-100 dark:border-gray-800">
        {/* Image Section with better error handling */}
        <div className="w-full @xl:w-[320px] min-h-[240px] relative overflow-hidden bg-gray-200">
          <img
            src={imageUrl}
            alt={tour.title}
            className="w-full h-full object-cover"
            onError={(e) => {
              console.error('Image failed to load:', imageUrl);
              // Fallback to gradient
              e.currentTarget.style.display = 'none';
              if (e.currentTarget.parentElement) {
                e.currentTarget.parentElement.style.backgroundImage =
                  'linear-gradient(135deg, #137fec 0%, #0b63b8 100%)';
              }
            }}
            onLoad={() => {
              console.log('Image loaded successfully:', imageUrl);
            }}
          />
          {tour.badge && (
            <div className={`absolute top-3 left-3 ${tour.badgeColor || 'bg-red-500'} text-white text-xs font-bold px-2 py-1 rounded z-10`}>
              {tour.badge}
            </div>
          )}
          <button className="absolute top-3 right-3 bg-black/40 hover:bg-red-500/80 p-2 rounded-full cursor-pointer transition-colors backdrop-blur-sm text-white flex items-center justify-center z-10">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
            </svg>
          </button>
        </div>

        <div className="flex w-full grow flex-col justify-between p-5 @xl:p-6">
          <div>
            <div className="flex justify-between items-start mb-2">
              <p className="text-[#617589] dark:text-gray-400 text-sm font-semibold uppercase tracking-wider flex items-center gap-1">
                <MapPin className="w-4 h-4 text-primary" />
                {tour.location}
              </p>
              <div className="flex items-center gap-1">
                <Star className="w-[18px] h-[18px] text-yellow-400 fill-yellow-400" />
                <span className="text-sm font-bold dark:text-white">{tour.rating}</span>
                <span className="text-xs text-[#617589]">({tour.reviews})</span>
              </div>
            </div>

            <h3 className="text-[#111418] dark:text-white text-xl font-bold leading-tight mb-3 group-hover:text-primary transition-colors cursor-pointer" onClick={handleViewDetail}>
              {tour.title}
            </h3>

            <div className="flex flex-wrap gap-4 mb-4">
              <div className="flex items-center gap-2 bg-[#f0f2f4] dark:bg-[#2a3642] px-3 py-1.5 rounded text-xs font-medium text-[#111418] dark:text-gray-300">
                <Clock className="w-4 h-4" />
                {tour.duration}
              </div>
              <div className="flex items-center gap-2 bg-[#f0f2f4] dark:bg-[#2a3642] px-3 py-1.5 rounded text-xs font-medium text-[#111418] dark:text-gray-300">
                {getTransportIcon(tour.transport)}
                {tour.transport}
              </div>
              {tour.groupSize && (
                <div className="flex items-center gap-2 bg-[#f0f2f4] dark:bg-[#2a3642] px-3 py-1.5 rounded text-xs font-medium text-[#111418] dark:text-gray-300">
                  <Users className="w-4 h-4" />
                  {tour.groupSize}
                </div>
              )}
              {tour.amenities && tour.amenities.map((amenity, index) => (
                <div key={index} className="flex items-center gap-2 bg-[#f0f2f4] dark:bg-[#2a3642] px-3 py-1.5 rounded text-xs font-medium text-[#111418] dark:text-gray-300">
                  {getAmenityIcon(amenity)}
                  {amenity}
                </div>
              ))}
            </div>
          </div>

          <div className="flex items-end justify-between border-t border-[#f0f2f4] dark:border-gray-700 pt-4 mt-2">
            <div className="flex flex-col">
              {tour.originalPrice && (
                <span className="text-sm text-[#617589] line-through">
                  {tour.originalPrice.toLocaleString('vi-VN')} đ
                </span>
              )}
              <span className="text-primary text-xl font-bold">
                {tour.price.toLocaleString('vi-VN')} đ
              </span>
              <span className="text-xs text-[#617589]">/ khách</span>
            </div>
            <button
              onClick={handleViewDetail}
              className="flex cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 px-6 bg-primary hover:bg-blue-600 text-white text-sm font-bold transition-all shadow-sm hover:shadow-md"
            >
              Xem chi tiết
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
