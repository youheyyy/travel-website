import React from 'react';

interface Booking {
  id: number;
  customer: {
    name: string;
    email: string;
    initials: string;
    bgColor: string;
  };
  tourName: string;
  bookingDate: string;
  totalAmount: string;
  status: 'paid' | 'pending' | 'cancelled';
}

export const RecentBookings: React.FC = () => {
  const bookings: Booking[] = [
    {
      id: 1,
      customer: {
        name: 'Nguyễn Lan',
        email: 'lan.nguyen@email.com',
        initials: 'NL',
        bgColor: 'bg-blue-100 text-[#137fec]'
      },
      tourName: 'Tour Vịnh Hạ Long 3N2Đ',
      bookingDate: '12/05/2024',
      totalAmount: '4.500.000đ',
      status: 'paid'
    },
    {
      id: 2,
      customer: {
        name: 'Văn Hùng',
        email: 'hung.van@email.com',
        initials: 'VH',
        bgColor: 'bg-orange-100 text-orange-500'
      },
      tourName: 'Khám phá Sapa Mùa lúa chín',
      bookingDate: '11/05/2024',
      totalAmount: '3.200.000đ',
      status: 'pending'
    },
    {
      id: 3,
      customer: {
        name: 'Minh Tú',
        email: 'tu.minh@email.com',
        initials: 'MT',
        bgColor: 'bg-purple-100 text-purple-500'
      },
      tourName: 'Đà Nẵng - Hội An 4N3Đ',
      bookingDate: '10/05/2024',
      totalAmount: '6.800.000đ',
      status: 'paid'
    }
  ];

  const getStatusBadge = (status: string) => {
    const styles = {
      paid: 'bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400',
      pending: 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-600 dark:text-yellow-400',
      cancelled: 'bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400'
    };

    const labels = {
      paid: 'Đã thanh toán',
      pending: 'Chờ xác nhận',
      cancelled: 'Đã hủy'
    };

    return (
      <span
        className={`px-2 py-1 rounded ${styles[status as keyof typeof styles]} text-[10px] font-bold uppercase tracking-wider`}
      >
        {labels[status as keyof typeof labels]}
      </span>
    );
  };

  return (
    <div className="bg-white dark:bg-[#1a242f] border border-[#dbe0e6] dark:border-gray-700 rounded-xl overflow-hidden shadow-sm">
      <div className="p-6 border-b border-[#f0f2f4] dark:border-gray-700 flex justify-between items-center">
        <h3 className="text-[#111418] dark:text-white text-lg font-bold">
          Hoạt động đặt chỗ gần đây
        </h3>
        <button className="text-[#137fec] text-sm font-bold hover:underline">
          Xem tất cả
        </button>
      </div>
      
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-gray-50 dark:bg-gray-800/50">
              <th className="px-6 py-4 text-xs font-bold text-[#617589] dark:text-gray-400 uppercase">
                Khách hàng
              </th>
              <th className="px-6 py-4 text-xs font-bold text-[#617589] dark:text-gray-400 uppercase">
                Tên Tour
              </th>
              <th className="px-6 py-4 text-xs font-bold text-[#617589] dark:text-gray-400 uppercase">
                Ngày đặt
              </th>
              <th className="px-6 py-4 text-xs font-bold text-[#617589] dark:text-gray-400 uppercase">
                Tổng tiền
              </th>
              <th className="px-6 py-4 text-xs font-bold text-[#617589] dark:text-gray-400 uppercase">
                Trạng thái
              </th>
              <th className="px-6 py-4"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#f0f2f4] dark:divide-gray-700">
            {bookings.map((booking) => (
              <tr
                key={booking.id}
                className="hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
              >
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className={`size-8 rounded-full flex items-center justify-center font-bold text-xs ${booking.customer.bgColor}`}>
                      {booking.customer.initials}
                    </div>
                    <div>
                      <p className="text-sm font-bold dark:text-white leading-none">
                        {booking.customer.name}
                      </p>
                      <p className="text-[11px] text-[#617589] mt-1">
                        {booking.customer.email}
                      </p>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4 text-sm font-medium dark:text-gray-200">
                  {booking.tourName}
                </td>
                <td className="px-6 py-4 text-sm dark:text-gray-400">
                  {booking.bookingDate}
                </td>
                <td className="px-6 py-4 text-sm font-bold text-[#137fec]">
                  {booking.totalAmount}
                </td>
                <td className="px-6 py-4">
                  {getStatusBadge(booking.status)}
                </td>
                <td className="px-6 py-4 text-right">
                  <button className="material-symbols-outlined text-gray-400 hover:text-[#137fec]">
                    more_vert
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
