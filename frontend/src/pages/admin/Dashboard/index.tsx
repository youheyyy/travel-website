import React from 'react';
import { StatsCards } from './StatsCards';
import { RevenueChart } from './RevenueChart';
import { BookingsChart } from './BookingsChart';
import { RecentBookings } from './RecentBookings';

const AdminDashboard: React.FC = () => {
  return (
    <div className="space-y-8">
      {/* Stats Cards */}
      <StatsCards />

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <RevenueChart />
        <BookingsChart />
      </div>

      {/* Recent Bookings Table */}
      <RecentBookings />
    </div>
  );
};

export default AdminDashboard;
