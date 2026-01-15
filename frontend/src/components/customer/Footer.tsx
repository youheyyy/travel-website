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
