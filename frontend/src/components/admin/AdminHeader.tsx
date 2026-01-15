import React, { useState } from 'react';

export const AdminHeader: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');

  const user = {
    name: 'Admin Profile',
    status: 'Sẵn sàng',
    initials: 'AP'
  };

  return (
    <header className="sticky top-0 z-40 bg-white dark:bg-[#1a242f] border-b border-[#f0f2f4] dark:border-gray-700 px-8 py-4">
      <div className="flex items-center justify-between">
        {/* Left Section - Title & Search */}
        <div className="flex items-center gap-6">
          <h2 className="text-[#111418] dark:text-white text-xl font-bold tracking-tight">
            Tổng quan Dashboard
          </h2>
          <div className="relative w-72">
            <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-[#617589] text-xl">
              search
            </span>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-[#f0f2f4] dark:bg-gray-800 border-none rounded-lg pl-10 pr-4 py-2 text-sm focus:ring-2 focus:ring-[#137fec] dark:text-white placeholder:text-[#617589]"
              placeholder="Tìm kiếm dữ liệu..."
            />
          </div>
        </div>

        {/* Right Section - Actions & Profile */}
        <div className="flex items-center gap-3">
          {/* Notifications */}
          <button className="p-2.5 bg-[#f0f2f4] dark:bg-gray-800 text-[#111418] dark:text-white rounded-lg hover:bg-gray-200 dark:hover:bg-gray-700 relative transition-colors">
            <span className="material-symbols-outlined text-xl">notifications</span>
            <span className="absolute top-2 right-2.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white dark:border-gray-800"></span>
          </button>

          {/* Messages */}
          <button className="p-2.5 bg-[#f0f2f4] dark:bg-gray-800 text-[#111418] dark:text-white rounded-lg hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors">
            <span className="material-symbols-outlined text-xl">mail</span>
          </button>

          {/* Divider */}
          <div className="h-8 w-[1px] bg-gray-200 dark:bg-gray-700 mx-2"></div>

          {/* User Profile */}
          <div className="flex items-center gap-3 cursor-pointer hover:opacity-80 transition-opacity">
            <div className="text-right hidden sm:block">
              <p className="text-sm font-bold dark:text-white leading-none">{user.name}</p>
              <p className="text-[10px] text-[#137fec] font-medium mt-1">{user.status}</p>
            </div>
            <div className="size-10 rounded-full bg-[#137fec] flex items-center justify-center text-white font-bold text-sm shadow-sm">
              {user.initials}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};
