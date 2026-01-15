import React, { useState, useEffect } from 'react';
import { Filter, ChevronDown, Plane } from 'lucide-react';
import destinationService from '../../../services/destinationService';

interface FilterSidebarProps {
  onFilterChange: (filters: any) => void;
}

interface Destination {
  destination_id: number;
  name: string;
}

export const FilterSidebar: React.FC<FilterSidebarProps> = ({ onFilterChange }) => {
  const [priceRange, setPriceRange] = useState(20000000);
  const [selectedDestination, setSelectedDestination] = useState<number | undefined>();
  const [destinations, setDestinations] = useState<Destination[]>([]);
  const [selectedCategories, setSelectedCategories] = useState<number[]>([]);

  useEffect(() => {
    fetchDestinations();
  }, []);

  const fetchDestinations = async () => {
    try {
      const response = await destinationService.getAllDestinations();
      if (response.success) {
        setDestinations(response.data);
      }
    } catch (error) {
      console.error('Error fetching destinations:', error);
    }
  };

  const handleApplyFilters = () => {
    onFilterChange({
      destination_id: selectedDestination,
      max_price: priceRange,
      category_id: selectedCategories.length > 0 ? selectedCategories[0] : undefined,
    });
  };

  const handleClearFilters = () => {
    setSelectedDestination(undefined);
    setPriceRange(20000000);
    setSelectedCategories([]);
    onFilterChange({});
  };

  const handleCategoryChange = (categoryId: number) => {
    setSelectedCategories(prev => 
      prev.includes(categoryId) 
        ? prev.filter(id => id !== categoryId)
        : [...prev, categoryId]
    );
  };

  return (
    <aside className="lg:col-span-3 space-y-6">
      <div className="bg-white dark:bg-[#1a2632] p-5 rounded-xl shadow-sm border border-gray-100 dark:border-gray-800">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-bold text-[#111418] dark:text-white flex items-center gap-2">
            <Filter className="w-5 h-5 text-primary" />
            Bộ lọc tìm kiếm
          </h3>
          <button 
            onClick={handleClearFilters}
            className="text-xs text-[#617589] hover:text-primary underline"
          >
            Xóa lọc
          </button>
        </div>

        <div className="mb-6">
          <label className="block text-sm font-bold text-[#111418] dark:text-white mb-2">
            Điểm đến
          </label>
          <div className="relative">
            <select 
              value={selectedDestination || ''}
              onChange={(e) => setSelectedDestination(e.target.value ? Number(e.target.value) : undefined)}
              className="w-full bg-[#f0f2f4] dark:bg-[#2a3642] border-none rounded-lg py-3 pl-4 pr-10 text-sm font-medium text-[#111418] dark:text-white focus:ring-2 focus:ring-primary appearance-none"
            >
              <option value="">Tất cả địa điểm</option>
              {destinations.map((dest) => (
                <option key={dest.destination_id} value={dest.destination_id}>
                  {dest.name}
                </option>
              ))}
            </select>
            <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-[#617589]">
              <ChevronDown className="w-5 h-5" />
            </div>
          </div>
        </div>

        <div className="mb-6">
          <label className="block text-sm font-bold text-[#111418] dark:text-white mb-3">
            Ngân sách (VNĐ)
          </label>
          <input
            type="range"
            min="0"
            max="20000000"
            value={priceRange}
            onChange={(e) => setPriceRange(Number(e.target.value))}
            className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-primary"
          />
          <div className="flex justify-between text-xs text-[#617589] mt-2 font-medium">
            <span>0đ</span>
            <span>20.000.000đ+</span>
          </div>
        </div>

        <div className="mb-6">
          <label className="block text-sm font-bold text-[#111418] dark:text-white mb-3">
            Loại hình Tour
          </label>
          <div className="space-y-3">
            <label className="flex items-center gap-3 cursor-pointer group">
              <input
                type="checkbox"
                checked={selectedCategories.includes(1)}
                onChange={() => handleCategoryChange(1)}
                className="rounded border-gray-300 text-primary focus:ring-primary w-5 h-5 bg-[#f0f2f4] dark:bg-[#2a3642] dark:border-gray-600"
              />
              <span className="text-sm text-[#111418] dark:text-gray-300 group-hover:text-primary transition-colors">
                Du lịch nghỉ dưỡng
              </span>
            </label>
            <label className="flex items-center gap-3 cursor-pointer group">
              <input
                type="checkbox"
                checked={selectedCategories.includes(2)}
                onChange={() => handleCategoryChange(2)}
                className="rounded border-gray-300 text-primary focus:ring-primary w-5 h-5 bg-[#f0f2f4] dark:bg-[#2a3642] dark:border-gray-600"
              />
              <span className="text-sm text-[#111418] dark:text-gray-300 group-hover:text-primary transition-colors">
                Khám phá văn hóa
              </span>
            </label>
            <label className="flex items-center gap-3 cursor-pointer group">
              <input
                type="checkbox"
                checked={selectedCategories.includes(3)}
                onChange={() => handleCategoryChange(3)}
                className="rounded border-gray-300 text-primary focus:ring-primary w-5 h-5 bg-[#f0f2f4] dark:bg-[#2a3642] dark:border-gray-600"
              />
              <span className="text-sm text-[#111418] dark:text-gray-300 group-hover:text-primary transition-colors">
                Tour mạo hiểm
              </span>
            </label>
            <label className="flex items-center gap-3 cursor-pointer group">
              <input
                type="checkbox"
                checked={selectedCategories.includes(4)}
                onChange={() => handleCategoryChange(4)}
                className="rounded border-gray-300 text-primary focus:ring-primary w-5 h-5 bg-[#f0f2f4] dark:bg-[#2a3642] dark:border-gray-600"
              />
              <span className="text-sm text-[#111418] dark:text-gray-300 group-hover:text-primary transition-colors">
                Team Building
              </span>
            </label>
          </div>
        </div>

        <button 
          onClick={handleApplyFilters}
          className="w-full bg-primary hover:bg-blue-600 text-white font-bold py-3 rounded-lg transition-all shadow-md hover:shadow-lg"
        >
          Áp dụng bộ lọc
        </button>
      </div>

      <div className="bg-gradient-to-br from-primary to-blue-400 rounded-xl p-6 text-white text-center shadow-lg relative overflow-hidden">
        <div className="absolute top-0 right-0 opacity-10 transform translate-x-1/4 -translate-y-1/4">
          <Plane className="w-36 h-36" />
        </div>
        <h4 className="text-xl font-bold mb-2 relative z-10">Ưu đãi mùa hè</h4>
        <p className="text-sm opacity-90 mb-4 relative z-10">
          Giảm giá lên đến 30% cho các tour biển đảo.
        </p>
        <button className="bg-white text-primary text-sm font-bold px-4 py-2 rounded-lg hover:bg-gray-50 transition-colors w-full relative z-10">
          Xem ngay
        </button>
      </div>
    </aside>
  );
};
