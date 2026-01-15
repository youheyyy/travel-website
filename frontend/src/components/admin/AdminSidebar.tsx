import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';

interface NavItem {
  label: string;
  href: string;
  icon: string;
}

export const AdminSidebar: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const navItems: NavItem[] = [
    { label: 'Dashboard', href: '/admin', icon: 'dashboard' },
    { label: 'Quản lý Tour', href: '/admin/tours', icon: 'map' },
    { label: 'Quản lý Đặt chỗ', href: '/admin/bookings', icon: 'calendar_month' },
    { label: 'Quản lý Người dùng', href: '/admin/users', icon: 'group' },
    { label: 'Khuyến mãi', href: '/admin/promotions', icon: 'confirmation_number' },
    { label: 'Blog', href: '/admin/blogs', icon: 'article' },
  ];

  const settingsItem = { label: 'Cài đặt', href: '/admin/settings', icon: 'settings' };

  const isActive = (href: string) => {
    if (href === '/admin') {
      return location.pathname === '/admin';
    }
    return location.pathname.startsWith(href);
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };

  return (
    <aside className="w-72 bg-white dark:bg-[#1a242f] border-r border-[#dbe0e6] dark:border-gray-700 flex flex-col fixed h-full z-50">
      {/* Logo Section */}
      <div className="p-6">
        <div className="flex items-center gap-3">
          <div className="bg-[#137fec] rounded-xl p-2 flex items-center justify-center">
            <span className="material-symbols-outlined text-white text-2xl">travel_explore</span>
          </div>
          <div className="flex flex-col">
            <h1 className="text-[#111418] dark:text-white text-lg font-bold leading-tight">Travel Admin</h1>
            <p className="text-[#617589] dark:text-gray-400 text-xs font-medium">Quản trị hệ thống</p>
          </div>
        </div>
      </div>

      {/* Navigation Menu */}
      <nav className="flex-1 px-4 py-2 space-y-1">
        {navItems.map((item) => (
          <Link
            key={item.href}
            to={item.href}
            className={`flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors group ${
              isActive(item.href)
                ? 'bg-[#137fec] text-white'
                : 'text-[#617589] hover:bg-gray-100 dark:hover:bg-gray-800'
            }`}
          >
            <span className="material-symbols-outlined text-xl">{item.icon}</span>
            <span className="text-sm font-medium">{item.label}</span>
          </Link>
        ))}

        {/* Settings Section */}
        <div className="pt-4 mt-4 border-t border-[#f0f2f4] dark:border-gray-700">
          <Link
            to={settingsItem.href}
            className={`flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors group ${
              isActive(settingsItem.href)
                ? 'bg-[#137fec] text-white'
                : 'text-[#617589] hover:bg-gray-100 dark:hover:bg-gray-800'
            }`}
          >
            <span className="material-symbols-outlined text-xl">{settingsItem.icon}</span>
            <span className="text-sm font-medium">{settingsItem.label}</span>
          </Link>
        </div>
      </nav>

      {/* User Profile Section */}
      <div className="p-4 mt-auto">
        <div className="bg-gray-50 dark:bg-gray-800/50 rounded-xl p-4 flex items-center gap-3">
          <div className="size-10 rounded-full bg-[#137fec] flex items-center justify-center text-white font-bold text-sm border-2 border-[#137fec]/20">
            TT
          </div>
          <div className="flex flex-col overflow-hidden flex-1">
            <span className="text-sm font-bold truncate dark:text-white">Thanh Tùng</span>
            <span className="text-xs text-[#617589] truncate">Admin</span>
          </div>
          <button
            onClick={handleLogout}
            className="text-[#617589] hover:text-red-500 transition-colors"
            title="Đăng xuất"
          >
            <span className="material-symbols-outlined text-lg">logout</span>
          </button>
        </div>
      </div>
    </aside>
  );
};
