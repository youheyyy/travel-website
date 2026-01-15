// ========================================
// FILE: src/types/index.ts
// ========================================
export interface Tour {
  id: number;
  title: string;
  image: string;
  rating: number;
  duration: string;
  originalPrice: string;
  currentPrice: string;
}

export interface NavItem {
  label: string;
  href: string;
  active?: boolean;
}

// ========================================
// FILE: src/components/Logo.tsx
// ========================================
import React from 'react';

interface LogoProps {
  className?: string;
}

export const Logo: React.FC<LogoProps> = ({ className = "size-8" }) => (
  <div className={`${className} text-primary`}>
    <svg className="w-full h-full" fill="none" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
      <path d="M6 6H42L36 24L42 42H6L12 24L6 6Z" fill="currentColor" />
    </svg>
  </div>
);

// ========================================
// FILE: src/components/TourCard.tsx
// ========================================
import React from 'react';
import { Calendar, Star, ArrowRight } from 'lucide-react';
import { Tour } from '../types';

interface TourCardProps {
  tour: Tour;
}

export const TourCard: React.FC<TourCardProps> = ({ tour }) => {
  return (
    <div className="group flex flex-col rounded-xl overflow-hidden bg-white shadow-sm border border-slate-100 hover:shadow-xl transition-all hover:-translate-y-1">
      <div className="relative aspect-[4/3] overflow-hidden">
        <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm px-2 py-1 rounded text-xs font-bold text-slate-900 z-10 flex items-center gap-1">
          <Star className="text-yellow-500 fill-yellow-500" size={14} />
          {tour.rating}
        </div>
        <div
          className="w-full h-full bg-cover bg-center transition-transform duration-500 group-hover:scale-110"
          style={{ backgroundImage: `url(${tour.image})` }}
        />
      </div>
      <div className="p-4 flex flex-col flex-1 gap-3">
        <h3 className="text-lg font-bold text-slate-900 line-clamp-2 group-hover:text-primary transition-colors">
          {tour.title}
        </h3>
        <div className="flex items-center gap-2 text-slate-500 text-sm">
          <Calendar size={18} />
          {tour.duration}
        </div>
        <div className="mt-auto pt-3 border-t border-slate-100 flex items-center justify-between">
          <div className="flex flex-col">
            <span className="text-xs text-slate-500 line-through">{tour.originalPrice}</span>
            <span className="text-primary font-bold text-lg">{tour.currentPrice}</span>
          </div>
          <button className="bg-primary/10 text-primary hover:bg-primary hover:text-white rounded-lg p-2 transition-colors">
            <ArrowRight size={20} />
          </button>
        </div>
      </div>
    </div>
  );
};

// ========================================
// FILE: src/components/Header.tsx
// ========================================
import React, { useState } from 'react';
import { Bell, Menu, X } from 'lucide-react';
import { Logo } from './Logo';
import { NavItem } from '../types';

export const Header: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems: NavItem[] = [
    { label: 'Trang chủ', href: '#', active: true },
    { label: 'Tour', href: '#' },
    { label: 'Khuyến mãi', href: '#' },
    { label: 'Blog', href: '#' },
    { label: 'Giới thiệu', href: '#' },
    { label: 'Liên hệ', href: '#' },
  ];

  return (
    <header className="sticky top-0 z-50 flex items-center justify-between whitespace-nowrap border-b border-slate-200 bg-white px-4 py-3 md:px-10 shadow-sm">
      <div className="flex items-center gap-4 text-slate-900">
        <Logo />
        <h2 className="text-lg font-bold leading-tight tracking-[-0.015em]">TravelLogo</h2>
      </div>

      {/* Desktop Navigation */}
      <nav className="hidden lg:flex flex-1 justify-center gap-8">
        <div className="flex items-center gap-6">
          {navItems.map((item) => (
            <a
              key={item.label}
              className={`text-sm font-${item.active ? 'bold' : 'medium'} leading-normal hover:text-primary transition-colors ${
                item.active ? 'text-slate-900' : 'text-slate-600'
              }`}
              href={item.href}
            >
              {item.label}
            </a>
          ))}
        </div>
      </nav>

      <div className="flex items-center gap-4">
        <button className="flex items-center justify-center rounded-full size-10 bg-slate-100 text-slate-900 hover:bg-slate-200 transition-colors">
          <Bell size={20} />
        </button>
        <div className="bg-gradient-to-br from-blue-400 to-blue-600 rounded-full size-10 border border-slate-200 shadow-sm" />
        
        {/* Mobile Menu Button */}
        <button 
          className="lg:hidden flex items-center justify-center rounded-full size-10 bg-slate-100 text-slate-900 hover:bg-slate-200 transition-colors"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="absolute top-full left-0 right-0 bg-white border-b border-slate-200 shadow-lg lg:hidden">
          <nav className="flex flex-col p-4 gap-2">
            {navItems.map((item) => (
              <a
                key={item.label}
                className={`text-sm font-${item.active ? 'bold' : 'medium'} py-2 px-4 rounded hover:bg-slate-100 transition-colors ${
                  item.active ? 'text-slate-900 bg-slate-50' : 'text-slate-600'
                }`}
                href={item.href}
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
};

// ========================================
// FILE: src/components/Footer.tsx
// ========================================
import React from 'react';
import { Logo } from './Logo';

export const Footer: React.FC = () => {
  return (
    <footer className="w-full bg-white border-t border-slate-200 pt-16 pb-8 px-4 md:px-10 lg:px-40">
      <div className="flex flex-col max-w-[1200px] mx-auto w-full">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand Column */}
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-2 text-slate-900">
              <Logo className="size-6" />
              <h3 className="text-lg font-bold">TravelLogo</h3>
            </div>
            <p className="text-slate-600 text-sm leading-relaxed">
              Chúng tôi cung cấp những trải nghiệm du lịch tuyệt vời nhất, kết nối bạn với vẻ đẹp của Việt Nam và thế giới.
            </p>
            <div className="flex gap-4 mt-2">
              <div className="size-8 rounded bg-slate-100 flex items-center justify-center text-slate-500 hover:bg-primary hover:text-white transition-colors cursor-pointer">
                <span className="text-sm">🌐</span>
              </div>
              <div className="size-8 rounded bg-slate-100 flex items-center justify-center text-slate-500 hover:bg-primary hover:text-white transition-colors cursor-pointer">
                <span className="text-sm">📷</span>
              </div>
              <div className="size-8 rounded bg-slate-100 flex items-center justify-center text-slate-500 hover:bg-primary hover:text-white transition-colors cursor-pointer">
                <span className="text-sm">✉️</span>
              </div>
            </div>
          </div>

          {/* Links Column 1 */}
          <div className="flex flex-col gap-4">
            <h4 className="text-slate-900 font-bold">Khám phá</h4>
            <div className="flex flex-col gap-2">
              <a className="text-slate-600 hover:text-primary text-sm transition-colors" href="#">Về chúng tôi</a>
              <a className="text-slate-600 hover:text-primary text-sm transition-colors" href="#">Blog du lịch</a>
              <a className="text-slate-600 hover:text-primary text-sm transition-colors" href="#">Tour trong nước</a>
              <a className="text-slate-600 hover:text-primary text-sm transition-colors" href="#">Tour quốc tế</a>
            </div>
          </div>

          {/* Links Column 2 */}
          <div className="flex flex-col gap-4">
            <h4 className="text-slate-900 font-bold">Hỗ trợ</h4>
            <div className="flex flex-col gap-2">
              <a className="text-slate-600 hover:text-primary text-sm transition-colors" href="#">Trung tâm trợ giúp</a>
              <a className="text-slate-600 hover:text-primary text-sm transition-colors" href="#">Chính sách bảo mật</a>
              <a className="text-slate-600 hover:text-primary text-sm transition-colors" href="#">Điều khoản sử dụng</a>
              <a className="text-slate-600 hover:text-primary text-sm transition-colors" href="#">Liên hệ</a>
            </div>
          </div>

          {/* Newsletter Column */}
          <div className="flex flex-col gap-4">
            <h4 className="text-slate-900 font-bold">Đăng ký nhận tin</h4>
            <p className="text-slate-600 text-sm">Nhận thông tin khuyến mãi mới nhất từ chúng tôi.</p>
            <div className="flex flex-col gap-2">
              <input
                className="w-full rounded-lg border border-slate-200 bg-slate-50 px-4 py-2 text-sm focus:outline-none focus:border-primary"
                placeholder="Email của bạn"
                type="email"
              />
              <button className="w-full rounded-lg bg-primary text-white font-bold py-2 text-sm hover:bg-primary-dark transition-colors">
                Đăng ký
              </button>
            </div>
          </div>
        </div>

        <div className="border-t border-slate-200 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-slate-500 text-sm">© 2024 TravelLogo. All rights reserved.</p>
          <div className="flex gap-6">
            <span className="text-slate-400 text-xs">Privacy Policy</span>
            <span className="text-slate-400 text-xs">Terms of Service</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

// ========================================
// FILE: src/layouts/MainLayout.tsx
// ========================================
import React from 'react';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';

interface MainLayoutProps {
  children: React.ReactNode;
}

export const MainLayout: React.FC<MainLayoutProps> = ({ children }) => {
  return (
    <div className="relative flex min-h-screen w-full flex-col overflow-x-hidden bg-slate-50">
      <Header />
      <main className="flex-1 flex flex-col">
        {children}
      </main>
      <Footer />
    </div>
  );
};

// ========================================
// FILE: src/pages/Home/HeroSection.tsx
// ========================================
import React from 'react';
import { Search, Calendar } from 'lucide-react';

export const HeroSection: React.FC = () => {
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
          <div className="flex flex-col w-full max-w-[640px] z-10 mt-6">
            <div className="flex flex-col md:flex-row w-full items-stretch rounded-xl bg-white shadow-xl overflow-hidden p-2 gap-2">
              <div className="flex flex-1 items-center bg-transparent px-2">
                <Search className="text-slate-400 mx-2" size={20} />
                <input
                  className="w-full bg-transparent border-none text-slate-900 placeholder:text-slate-400 focus:ring-0 text-base h-12 outline-none"
                  placeholder="Bạn muốn đi đâu?"
                />
              </div>
              <div className="flex items-center px-2 border-t md:border-t-0 md:border-l border-slate-100">
                <Calendar className="text-slate-400 mx-2" size={20} />
                <input
                  className="w-full md:w-40 bg-transparent border-none text-slate-900 placeholder:text-slate-400 focus:ring-0 text-base h-12 outline-none"
                  placeholder="Ngày đi"
                  type="text"
                />
              </div>
              <button className="flex items-center justify-center rounded-lg h-12 px-8 bg-primary hover:bg-primary-dark transition-colors text-white font-bold text-base shadow-md">
                Tìm kiếm
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// ========================================
// FILE: src/pages/Home/FeaturedTours.tsx
// ========================================
import React from 'react';
import { ArrowRight } from 'lucide-react';
import { TourCard } from '../../components/TourCard';
import { Tour } from '../../types';

export const FeaturedTours: React.FC = () => {
  const tours: Tour[] = [
    {
      id: 1,
      title: 'Hạ Long Bay Cruise',
      image: 'https://images.unsplash.com/photo-1559592413-7cec4d0cae2b?w=400&h=300&fit=crop',
      rating: 4.8,
      duration: '3 ngày 2 đêm',
      originalPrice: '3.000.000đ',
      currentPrice: '2.500.000đ',
    },
    {
      id: 2,
      title: 'Đà Nẵng - Hội An',
      image: 'https://images.unsplash.com/photo-1583417319070-4a69db38a482?w=400&h=300&fit=crop',
      rating: 4.9,
      duration: '4 ngày 3 đêm',
      originalPrice: '4.000.000đ',
      currentPrice: '3.200.000đ',
    },
    {
      id: 3,
      title: 'Phú Quốc Island',
      image: 'https://images.unsplash.com/photo-1540202404-a2f29016b523?w=400&h=300&fit=crop',
      rating: 4.7,
      duration: '3 ngày 2 đêm',
      originalPrice: '3.800.000đ',
      currentPrice: '3.100.000đ',
    },
    {
      id: 4,
      title: 'Sapa Trekking',
      image: 'https://images.unsplash.com/photo-1587974928442-77dc3e0dba72?w=400&h=300&fit=crop',
      rating: 4.6,
      duration: '2 ngày 1 đêm',
      originalPrice: '2.500.000đ',
      currentPrice: '1.900.000đ',
    },
  ];

  return (
    <>
      <section className="w-full px-4 md:px-10 lg:px-40 py-2 bg-white">
        <div className="flex flex-col max-w-[1200px] mx-auto w-full">
          <div className="flex items-center justify-between pb-6 pt-8">
            <h2 className="text-slate-900 text-2xl md:text-3xl font-bold leading-tight tracking-tight">
              Tour nổi bật
            </h2>
            <a className="text-primary font-bold hover:underline flex items-center gap-1" href="#">
              Xem tất cả <ArrowRight size={16} />
            </a>
          </div>
        </div>
      </section>

      <section className="w-full px-4 md:px-10 lg:px-40 pb-12 bg-white">
        <div className="flex flex-col max-w-[1200px] mx-auto w-full">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {tours.map((tour) => (
              <TourCard key={tour.id} tour={tour} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

// ========================================
// FILE: src/pages/Home/CTASection.tsx
// ========================================
import React from 'react';

export const CTASection: React.FC = () => {
  return (
    <section className="w-full px-4 md:px-10 lg:px-40 py-12 bg-slate-50 border-t border-slate-200">
      <div className="flex flex-col max-w-[1200px] mx-auto w-full">
        <div className="flex flex-col md:flex-row rounded-2xl overflow-hidden bg-primary shadow-2xl">
          <div className="flex-1 p-8 md:p-16 flex flex-col justify-center gap-6">
            <div className="flex flex-col gap-3 text-left">
              <span className="inline-block px-3 py-1 bg-white/20 text-white rounded-full text-sm font-bold w-fit">
                Summer 2024
              </span>
              <h2 className="text-white text-3xl md:text-4xl font-black leading-tight">
                Khuyến mãi Hè 2024
              </h2>
              <p className="text-white/90 text-lg font-normal leading-relaxed max-w-[500px]">
                Giảm giá lên đến 20% cho tất cả các tour đặt trước ngày 30/6. Đừng bỏ lỡ cơ hội khám phá thế giới với chi phí tiết kiệm nhất.
              </p>
            </div>
            <div className="flex gap-4">
              <button className="cursor-pointer items-center justify-center overflow-hidden rounded-lg h-12 px-8 bg-white text-primary text-base font-bold leading-normal hover:bg-slate-100 transition-colors shadow-lg">
                Xem chi tiết
              </button>
            </div>
          </div>
          <div
            className="flex-1 min-h-[300px] md:min-h-auto bg-cover bg-center"
            style={{
              backgroundImage: 'url("https://images.unsplash.com/photo-1530789253388-582c481c54b0?w=600&h=600&fit=crop")',
            }}
          />
        </div>
      </div>
    </section>
  );
};

// ========================================
// FILE: src/pages/Home/index.tsx
// ========================================
import React from 'react';
import { MainLayout } from '../../layouts/MainLayout';
import { HeroSection } from './HeroSection';
import { FeaturedTours } from './FeaturedTours';
import { CTASection } from './CTASection';

export const HomePage: React.FC = () => {
  return (
    <MainLayout>
      <HeroSection />
      <FeaturedTours />
      <CTASection />
    </MainLayout>
  );
};

// ========================================
// FILE: src/App.tsx
// ========================================
import React from 'react';
import { HomePage } from './pages/Home';

export default function App() {
  return (
    <div className="font-sans">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;700;800&family=Noto+Sans:wght@400;500;700&display=swap');
        
        * {
          font-family: 'Noto Sans', sans-serif;
        }
        
        h1, h2, h3, h4, h5, h6, .font-display {
          font-family: 'Plus Jakarta Sans', sans-serif;
        }
        
        .bg-primary {
          background-color: #137fec;
        }
        
        .text-primary {
          color: #137fec;
        }
        
        .hover\\:bg-primary-dark:hover {
          background-color: #0b63b8;
        }
        
        .border-primary {
          border-color: #137fec;
        }
      `}</style>
      <HomePage />
    </div>
  );
}