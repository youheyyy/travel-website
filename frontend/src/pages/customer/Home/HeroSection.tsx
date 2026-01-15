import React, { useState } from 'react';
import { Search, Calendar } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export const HeroSection: React.FC = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [departureDate, setDepartureDate] = useState('');

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Build query params
    const params = new URLSearchParams();
    if (searchQuery) params.append('q', searchQuery);
    if (departureDate) params.append('date', departureDate);
    
    // Navigate to tours page with search params
    navigate(`/tours?${params.toString()}`);
  };

  return (
    <section className="w-full px-4 md:px-10 lg:px-40 py-8 md:py-12 bg-white">
      <div className="flex flex-col max-w-[1200px] mx-auto w-full">
        <div className="flex min-h-[560px] flex-col gap-6 bg-cover bg-center bg-no-repeat rounded-2xl items-center justify-center p-6 md:p-12 relative overflow-hidden shadow-lg"
          style={{
            backgroundImage: 'linear-gradient(rgba(0, 0, 0, 0.2) 0%, rgba(0, 0, 0, 0.5) 100%), url("https://images.unsplash.com/photo-1583417319070-4a69db38a482?w=1200&h=800&fit=crop")'
          }}>
          <div className="flex flex-col gap-4 text-center max-w-[800px] z-10">
            <h1 className="text-white text-4xl md:text-6xl font-black leading-tight tracking-tight drop-shadow-md">
              Khám phá vẻ đẹp Việt Nam
            </h1>
            <h2 className="text-white text-lg md:text-xl font-normal leading-normal drop-shadow-sm opacity-90">
              Trải nghiệm những chuyến đi tuyệt vời nhất cùng chúng tôi
            </h2>
          </div>

          {/* Search Box */}
          <form onSubmit={handleSearch} className="flex flex-col w-full max-w-[640px] z-10 mt-6">
            <div className="flex flex-col md:flex-row w-full items-stretch rounded-xl bg-white shadow-xl overflow-hidden p-2 gap-2">
              <div className="flex flex-1 items-center bg-transparent px-2">
                <Search className="text-slate-400 mx-2" size={20} />
                <input
                  className="w-full bg-transparent border-none text-slate-900 placeholder:text-slate-400 focus:ring-0 text-base h-12 outline-none"
                  placeholder="Bạn muốn đi đâu?"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
              <div className="flex items-center px-2 border-t md:border-t-0 md:border-l border-slate-100">
                <Calendar className="text-slate-400 mx-2" size={20} />
                <input
                  className="w-full md:w-40 bg-transparent border-none text-slate-900 placeholder:text-slate-400 focus:ring-0 text-base h-12 outline-none"
                  placeholder="Ngày đi"
                  type="date"
                  value={departureDate}
                  onChange={(e) => setDepartureDate(e.target.value)}
                />
              </div>
              <button 
                type="submit"
                className="flex items-center justify-center rounded-lg h-12 px-8 bg-primary hover:bg-primary-dark transition-colors text-white font-bold text-base shadow-md"
              >
                Tìm kiếm
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};
