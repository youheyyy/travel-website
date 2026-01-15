import React, { useState } from 'react';

export const RevenueChart: React.FC = () => {
  const [timeRange, setTimeRange] = useState('30');

  return (
    <div className="bg-white dark:bg-[#1a242f] border border-[#dbe0e6] dark:border-gray-700 rounded-xl p-6 shadow-sm">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-[#111418] dark:text-white text-lg font-bold">
            Xu hướng doanh thu
          </h3>
          <p className="text-[#617589] dark:text-gray-400 text-sm">
            Doanh thu theo tuần (VNĐ)
          </p>
        </div>
        <select 
          value={timeRange}
          onChange={(e) => setTimeRange(e.target.value)}
          className="bg-gray-50 dark:bg-gray-800 border-none text-xs rounded-lg font-bold dark:text-white px-3 py-2 cursor-pointer focus:ring-2 focus:ring-[#137fec]"
        >
          <option value="7">7 ngày qua</option>
          <option value="30">30 ngày qua</option>
          <option value="90">90 ngày qua</option>
        </select>
      </div>
      
      <div className="h-64 relative">
        <svg 
          fill="none" 
          height="100%" 
          preserveAspectRatio="none" 
          viewBox="0 0 478 150" 
          width="100%" 
          xmlns="http://www.w3.org/2000/svg"
        >
          <path 
            d="M0 109C18.1538 109 18.1538 21 36.3077 21C54.4615 21 54.4615 41 72.6154 41C90.7692 41 90.7692 93 108.923 93C127.077 93 127.077 33 145.231 33C163.385 33 163.385 101 181.538 101C199.692 101 199.692 61 217.846 61C236 61 236 45 254.154 45C272.308 45 272.308 121 290.462 121C308.615 121 308.615 149 326.769 149C344.923 149 344.923 1 363.077 1C381.231 1 381.231 81 399.385 81C417.538 81 417.538 129 435.692 129C453.846 129 453.846 25 472 25V149H0V109Z" 
            fill="url(#revenueGradient)"
          />
          <path 
            d="M0 109C18.1538 109 18.1538 21 36.3077 21C54.4615 21 54.4615 41 72.6154 41C90.7692 41 90.7692 93 108.923 93C127.077 93 127.077 33 145.231 33C163.385 33 163.385 101 181.538 101C199.692 101 199.692 61 217.846 61C236 61 236 45 254.154 45C272.308 45 272.308 121 290.462 121C308.615 121 308.615 149 326.769 149C344.923 149 344.923 1 363.077 1C381.231 1 381.231 81 399.385 81C417.538 81 417.538 129 435.692 129C453.846 129 453.846 25 472 25" 
            stroke="#137fec" 
            strokeLinecap="round" 
            strokeWidth="3"
          />
          <defs>
            <linearGradient 
              gradientUnits="userSpaceOnUse" 
              id="revenueGradient" 
              x1="236" 
              x2="236" 
              y1="1" 
              y2="149"
            >
              <stop stopColor="#137fec" stopOpacity="0.2" />
              <stop offset="1" stopColor="#137fec" stopOpacity="0" />
            </linearGradient>
          </defs>
        </svg>
        
        <div className="flex justify-between mt-4 px-2">
          {['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'].map((day) => (
            <span key={day} className="text-[#617589] text-[11px] font-bold">
              {day}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};
