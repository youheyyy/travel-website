import React from 'react';

interface StatCard {
  title: string;
  value: string;
  icon: string;
  iconBgColor: string;
  iconColor: string;
  trend: {
    value: string;
    isPositive: boolean;
  };
}

export const StatsCards: React.FC = () => {
  const stats: StatCard[] = [
    {
      title: 'Tổng Doanh Thu',
      value: '1.250.000.000đ',
      icon: 'payments',
      iconBgColor: 'bg-[#137fec]/10',
      iconColor: 'text-[#137fec]',
      trend: { value: '+12.5', isPositive: true }
    },
    {
      title: 'Số Tour Đã Đặt',
      value: '452',
      icon: 'tour',
      iconBgColor: 'bg-purple-500/10',
      iconColor: 'text-purple-500',
      trend: { value: '-2.4', isPositive: false }
    },
    {
      title: 'Người Dùng Mới',
      value: '128',
      icon: 'person_add',
      iconBgColor: 'bg-orange-500/10',
      iconColor: 'text-orange-500',
      trend: { value: '+15', isPositive: true }
    },
    {
      title: 'Tour Hoạt Động',
      value: '85',
      icon: 'event_available',
      iconBgColor: 'bg-blue-500/10',
      iconColor: 'text-blue-500',
      trend: { value: '+5', isPositive: true }
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {stats.map((stat, index) => (
        <div 
          key={index}
          className="bg-white dark:bg-[#1a242f] p-6 rounded-xl border border-[#dbe0e6] dark:border-gray-700 shadow-sm hover:shadow-md transition-shadow"
        >
          <div className="flex justify-between items-start mb-4">
            <div className={`p-2 ${stat.iconBgColor} rounded-lg ${stat.iconColor}`}>
              <span className="material-symbols-outlined">{stat.icon}</span>
            </div>
            <span 
              className={`${
                stat.trend.isPositive 
                  ? 'text-[#078838] bg-green-50 dark:bg-green-900/20' 
                  : 'text-[#e73908] bg-red-50 dark:bg-red-900/20'
              } px-2 py-1 rounded text-xs font-bold flex items-center gap-1`}
            >
              <span className="material-symbols-outlined text-xs">
                {stat.trend.isPositive ? 'trending_up' : 'trending_down'}
              </span>
              {stat.trend.value}%
            </span>
          </div>
          <p className="text-[#617589] dark:text-gray-400 text-sm font-medium mb-1">
            {stat.title}
          </p>
          <p className="text-[#111418] dark:text-white text-2xl font-bold">
            {stat.value}
          </p>
        </div>
      ))}
    </div>
  );
};
