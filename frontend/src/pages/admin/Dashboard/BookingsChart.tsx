import React from 'react';

export const BookingsChart: React.FC = () => {
  const monthlyData = [
    { month: 'T1', height: 60 },
    { month: 'T2', height: 80 },
    { month: 'T3', height: 100 },
    { month: 'T4', height: 40 },
    { month: 'T5', height: 55 },
    { month: 'T6', height: 75 },
    { month: 'T7', height: 90 },
  ];

  return (
    <div className="bg-white dark:bg-[#1a242f] border border-[#dbe0e6] dark:border-gray-700 rounded-xl p-6 shadow-sm">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-[#111418] dark:text-white text-lg font-bold">
            Lượng đặt chỗ theo tháng
          </h3>
          <p className="text-[#617589] dark:text-gray-400 text-sm">
            Tổng số bookings 2024
          </p>
        </div>
        <div className="flex items-center gap-1 text-[#137fec] text-sm font-bold">
          452 Bookings 
          <span className="material-symbols-outlined text-sm">stat_minus_1</span>
        </div>
      </div>
      
      <div className="grid h-64 grid-flow-col gap-3 grid-rows-[1fr_auto] items-end justify-items-center">
        {monthlyData.map((data, index) => (
          <React.Fragment key={index}>
            <div 
              className="bg-[#137fec]/20 hover:bg-[#137fec] transition-all rounded-t-lg w-full cursor-pointer"
              style={{ height: `${data.height}%` }}
              title={`${data.month}: ${Math.round(452 * data.height / 100)} bookings`}
            />
            <span className="text-[#617589] text-[11px] font-bold">
              {data.month}
            </span>
          </React.Fragment>
        ))}
      </div>
    </div>
  );
};
