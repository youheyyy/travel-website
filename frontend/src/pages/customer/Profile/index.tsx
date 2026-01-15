import { useState, useEffect } from 'react';
import { CustomerLayout } from '../../../layouts/CustomerLayout';
import { authService, userService, bookingService } from '../../../api';
import { User, Booking, UpdateProfileData } from '../../../types';

interface BookingHistory {
  id: number;
  title: string;
  date: string;
  image: string;
  status: 'completed' | 'upcoming' | 'pending' | 'cancelled';
  price: string;
}

interface FavoriteTour {
  id: number;
  title: string;
  location: string;
  image: string;
  price: string;
}

const ProfilePage = () => {
  // State management
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [isEditing, setIsEditing] = useState(false);

  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    birthDate: '',
    address: ''
  });

  const [bookingHistory, setBookingHistory] = useState<BookingHistory[]>([]);
  const [isLoadingBookings, setIsLoadingBookings] = useState(false);

  // Fetch user profile on mount
  useEffect(() => {
    fetchUserProfile();
    fetchBookingHistory();
  }, []);

  const fetchUserProfile = async () => {
    try {
      setIsLoading(true);
      setError(null);

      // Debug: Check if token exists
      const token = localStorage.getItem('auth_token');
      console.log('🔍 Fetching profile - Token exists:', !!token);
      console.log('🔍 Token value:', token?.substring(0, 20) + '...');

      const response = await userService.getUserProfile();

      console.log('✅ Profile response:', response);

      if (response.success && response.data) {
        const userData = response.data.user;
        setUser(userData);
        setFormData({
          fullName: userData.full_name || '',
          email: userData.email || '',
          phone: userData.phone || '',
          birthDate: '', // Backend doesn't have birthdate yet
          address: '' // Backend doesn't have address yet
        });
      }
    } catch (err: any) {
      console.error('❌ Error fetching profile:', err);
      console.error('❌ Error response:', err.response);
      setError(err.response?.data?.message || 'Không thể tải thông tin profile');
    } finally {
      setIsLoading(false);
    }
  };

  const fetchBookingHistory = async () => {
    try {
      setIsLoadingBookings(true);
      const response = await bookingService.getMyBookings();

      if (response.success && response.data) {
        // Transform booking data to match UI format
        const transformedBookings: BookingHistory[] = response.data.slice(0, 2).map((booking: Booking) => {
          // Determine status
          let status: 'completed' | 'upcoming' | 'pending' | 'cancelled' = 'pending';
          if (booking.booking_status === 'completed') status = 'completed';
          else if (booking.booking_status === 'cancelled') status = 'cancelled';
          else if (booking.booking_status === 'confirmed') status = 'upcoming';

          // Format date
          const departureDate = booking.departure_date ? new Date(booking.departure_date).toLocaleDateString('vi-VN') : '';
          const returnDate = booking.return_date ? new Date(booking.return_date).toLocaleDateString('vi-VN') : '';
          const dateRange = departureDate && returnDate ? `${departureDate} - ${returnDate}` : '';

          return {
            id: booking.booking_id,
            title: booking.tour_title || 'Tour',
            date: dateRange,
            image: booking.tour_featured_image || 'https://via.placeholder.com/150',
            status: status,
            price: `${booking.total_amount.toLocaleString('vi-VN')} đ`
          };
        });

        setBookingHistory(transformedBookings);
      }
    } catch (err: any) {
      console.error('Error fetching bookings:', err);
    } finally {
      setIsLoadingBookings(false);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!isEditing) {
      setIsEditing(true);
      return;
    }

    try {
      setIsSubmitting(true);
      setError(null);
      setSuccessMessage(null);

      const updateData: UpdateProfileData = {
        full_name: formData.fullName,
        phone: formData.phone,
      };

      const response = await userService.updateUserProfile(updateData);

      if (response.success) {
        setSuccessMessage('Cập nhật thông tin thành công!');
        setIsEditing(false);
        // Refresh profile data
        await fetchUserProfile();

        // Clear success message after 3 seconds
        setTimeout(() => setSuccessMessage(null), 3000);
      }
    } catch (err: any) {
      console.error('Error updating profile:', err);
      setError(err.response?.data?.message || 'Không thể cập nhật thông tin');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCancel = () => {
    if (user) {
      setFormData({
        fullName: user.full_name || '',
        email: user.email || '',
        phone: user.phone || '',
        birthDate: '',
        address: ''
      });
    }
    setIsEditing(false);
    setError(null);
  };

  const handleAvatarChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Validate file size (max 5MB)
    if (file.size > 5 * 1024 * 1024) {
      setError('Kích thước ảnh không được vượt quá 5MB');
      return;
    }

    // Validate file type
    if (!file.type.startsWith('image/')) {
      setError('Vui lòng chọn file ảnh');
      return;
    }

    try {
      setIsSubmitting(true);
      setError(null);

      const response = await userService.uploadAvatar(file);

      if (response.success && response.data) {
        setSuccessMessage('Cập nhật ảnh đại diện thành công!');
        await fetchUserProfile();

        // Dispatch custom event to update header avatar
        window.dispatchEvent(new Event('userUpdated'));

        setTimeout(() => setSuccessMessage(null), 3000);
      }
    } catch (err: any) {
      console.error('Error uploading avatar:', err);
      setError(err.response?.data?.message || 'Không thể upload ảnh');
    } finally {
      setIsSubmitting(false);
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-400';
      case 'upcoming':
        return 'bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-400';
      case 'pending':
        return 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-800 dark:text-yellow-400';
      case 'cancelled':
        return 'bg-red-100 dark:bg-red-900/30 text-red-800 dark:text-red-400';
      default:
        return 'bg-gray-100 dark:bg-gray-900/30 text-gray-800 dark:text-gray-400';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'completed': return 'Hoàn thành';
      case 'upcoming': return 'Sắp tới';
      case 'pending': return 'Chờ xác nhận';
      case 'cancelled': return 'Đã hủy';
      default: return status;
    }
  };

  // Helper function to get full avatar URL
  const getAvatarUrl = (avatarUrl: string | null | undefined): string => {
    if (!avatarUrl) {
      return `https://ui-avatars.com/api/?name=${encodeURIComponent(user?.full_name || 'User')}&background=137fec&color=fff`;
    }

    // If already a full URL, return as is
    if (avatarUrl.startsWith('http://') || avatarUrl.startsWith('https://')) {
      return avatarUrl;
    }

    // Prepend backend URL
    const backendUrl = process.env.REACT_APP_BASE_URL || process.env.REACT_APP_API_URL?.replace('/api', '') || 'http://localhost:5000';
    return `${backendUrl}${avatarUrl}`;
  };

  if (isLoading) {
    return (
      <CustomerLayout>
        <div className="max-w-[1440px] mx-auto w-full px-4 md:px-10 py-8">
          <div className="flex items-center justify-center min-h-[400px]">
            <div className="text-center">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto"></div>
              <p className="mt-4 text-gray-600 dark:text-gray-400">Đang tải thông tin...</p>
            </div>
          </div>
        </div>
      </CustomerLayout>
    );
  }

  return (
    <CustomerLayout>
      <div className="max-w-[1440px] mx-auto w-full px-4 md:px-10 py-8">
        <div className="flex flex-col md:flex-row gap-8">
          {/* Sidebar Navigation */}
          <aside className="hidden md:flex flex-col w-72 shrink-0">
            <div className="bg-white dark:bg-[#1a222c] rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden sticky top-24">
              {/* User Brief */}
              <div className="p-6 border-b border-gray-200 dark:border-gray-700 flex flex-col items-center text-center gap-3">
                <div
                  className="bg-center bg-no-repeat aspect-square bg-cover rounded-full w-20 h-20 shadow-md"
                  style={{ backgroundImage: `url("${getAvatarUrl(user?.avatar_url)}")` }}
                />
                <div className="flex flex-col">
                  <h3 className="text-gray-900 dark:text-white text-lg font-bold">{user?.full_name || 'User'}</h3>
                  <p className="text-gray-600 dark:text-gray-400 text-sm">{user?.role_name || 'Thành viên'}</p>
                </div>
              </div>

              {/* Menu Items */}
              <nav className="flex flex-col gap-1 p-3">
                <a className="flex items-center gap-3 px-4 py-3 rounded-lg bg-primary/10 text-primary transition-colors" href="#">
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
                  </svg>
                  <p className="text-sm font-bold">Thông tin cá nhân</p>
                </a>
                <a className="flex items-center gap-3 px-4 py-3 rounded-lg text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800 hover:text-gray-900 dark:hover:text-white transition-colors" href="#">
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M13 3c-4.97 0-9 4.03-9 9H1l3.89 3.89.07.14L9 12H6c0-3.87 3.13-7 7-7s7 3.13 7 7-3.13 7-7 7c-1.93 0-3.68-.79-4.94-2.06l-1.42 1.42C8.27 19.99 10.51 21 13 21c4.97 0 9-4.03 9-9s-4.03-9-9-9zm-1 5v5l4.28 2.54.72-1.21-3.5-2.08V8H12z" />
                  </svg>
                  <p className="text-sm font-medium">Lịch sử đặt tour</p>
                </a>
                <a className="flex items-center gap-3 px-4 py-3 rounded-lg text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800 hover:text-gray-900 dark:hover:text-white transition-colors" href="#">
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                  </svg>
                  <p className="text-sm font-medium">Tour yêu thích</p>
                </a>
                <a className="flex items-center gap-3 px-4 py-3 rounded-lg text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800 hover:text-gray-900 dark:hover:text-white transition-colors" href="#">
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M19.14 12.94c.04-.3.06-.61.06-.94 0-.32-.02-.64-.07-.94l2.03-1.58c.18-.14.23-.41.12-.61l-1.92-3.32c-.12-.22-.37-.29-.59-.22l-2.39.96c-.5-.38-1.03-.7-1.62-.94l-.36-2.54c-.04-.24-.24-.41-.48-.41h-3.84c-.24 0-.43.17-.47.41l-.36 2.54c-.59.24-1.13.57-1.62.94l-2.39-.96c-.22-.08-.47 0-.59.22L2.74 8.87c-.12.21-.08.47.12.61l2.03 1.58c-.05.3-.09.63-.09.94s.02.64.07.94l-2.03 1.58c-.18.14-.23.41-.12.61l1.92 3.32c.12.22.37.29.59.22l2.39-.96c.5.38 1.03.7 1.62.94l.36 2.54c.05.24.24.41.48.41h3.84c.24 0 .44-.17.47-.41l.36-2.54c.59-.24 1.13-.56 1.62-.94l2.39.96c.22.08.47 0 .59-.22l1.92-3.32c.12-.22.07-.47-.12-.61l-2.01-1.58zM12 15.6c-1.98 0-3.6-1.62-3.6-3.6s1.62-3.6 3.6-3.6 3.6 1.62 3.6 3.6-1.62 3.6-3.6 3.6z" />
                  </svg>
                  <p className="text-sm font-medium">Cài đặt</p>
                </a>
                <div className="h-px bg-gray-200 dark:border-gray-700 my-1 mx-3"></div>
                <button
                  onClick={() => {
                    authService.logout();
                    window.location.href = '/';
                  }}
                  className="flex items-center gap-3 px-4 py-3 rounded-lg text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"
                >
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M17 7l-1.41 1.41L18.17 11H8v2h10.17l-2.58 2.58L17 17l5-5zM4 5h8V3H4c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h8v-2H4V5z" />
                  </svg>
                  <p className="text-sm font-medium">Đăng xuất</p>
                </button>
              </nav>
            </div>
          </aside>

          {/* Main Content Area */}
          <main className="flex-1 flex flex-col gap-6 min-w-0">
            {/* Page Header */}
            <div className="flex flex-col gap-2">
              <h1 className="text-gray-900 dark:text-white text-3xl font-bold leading-tight">Hồ sơ của tôi</h1>
              <p className="text-gray-600 dark:text-gray-400 text-base">Quản lý thông tin cá nhân, bảo mật và lịch sử chuyến đi của bạn</p>
            </div>

            {/* Success/Error Messages */}
            {successMessage && (
              <div className="bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 text-green-800 dark:text-green-400 px-4 py-3 rounded-lg">
                {successMessage}
              </div>
            )}
            {error && (
              <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 text-red-800 dark:text-red-400 px-4 py-3 rounded-lg">
                {error}
              </div>
            )}

            {/* Profile Header Card */}
            <div className="bg-white dark:bg-[#1a222c] rounded-xl p-6 shadow-sm border border-gray-200 dark:border-gray-700 flex flex-col sm:flex-row items-center justify-between gap-6">
              <div className="flex items-center gap-5 w-full">
                <div className="relative group cursor-pointer">
                  <div
                    className="bg-center bg-no-repeat aspect-square bg-cover rounded-full w-24 h-24 border-4 border-white dark:border-gray-700 shadow-md"
                    style={{ backgroundImage: `url("${getAvatarUrl(user?.avatar_url)}")` }}
                  />
                  <label htmlFor="avatar-upload" className="absolute inset-0 bg-black/40 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer">
                    <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0-6c1.1 0 2 .9 2 2s-.9 2-2 2-2-.9-2-2 .9-2 2-2zm0 7c-2.67 0-8 1.34-8 4v3h16v-3c0-2.66-5.33-4-8-4z" />
                    </svg>
                  </label>
                  <input
                    id="avatar-upload"
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={handleAvatarChange}
                    disabled={isSubmitting}
                  />
                </div>
                <div className="flex flex-col">
                  <h2 className="text-gray-900 dark:text-white text-xl font-bold">{user?.full_name || 'User'}</h2>
                  <p className="text-gray-600 dark:text-gray-400 text-sm">
                    Tham gia từ {user?.created_at ? new Date(user.created_at).toLocaleDateString('vi-VN') : 'N/A'}
                  </p>
                  <div className="mt-2 flex items-center gap-2">
                    <span className="inline-flex items-center gap-1 rounded-full bg-green-100 dark:bg-green-900/30 px-2 py-1 text-xs font-semibold text-green-700 dark:text-green-400">
                      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4zm-2 16l-4-4 1.41-1.41L10 14.17l6.59-6.59L18 9l-8 8z" />
                      </svg>
                      {user?.email_verified ? 'Đã xác thực' : 'Chưa xác thực'}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Personal Info Form */}
            <form onSubmit={handleSubmit} className="bg-white dark:bg-[#1a222c] rounded-xl p-6 shadow-sm border border-gray-200 dark:border-gray-700">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-gray-900 dark:text-white text-lg font-bold">Thông tin cá nhân</h3>
                {!isEditing && (
                  <button type="submit" className="text-primary text-sm font-bold hover:underline">
                    Chỉnh sửa
                  </button>
                )}
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <label className="flex flex-col gap-2">
                  <span className="text-gray-900 dark:text-gray-200 text-sm font-semibold">Họ và tên</span>
                  <div className="relative">
                    <input
                      className="w-full rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-[#1A2633] px-4 py-3 text-gray-900 dark:text-white focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all pl-10 disabled:bg-gray-100 dark:disabled:bg-gray-800 disabled:cursor-not-allowed"
                      type="text"
                      name="fullName"
                      value={formData.fullName}
                      onChange={handleInputChange}
                      disabled={!isEditing || isSubmitting}
                    />
                    <svg className="w-5 h-5 absolute left-3 top-3.5 text-gray-400" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
                    </svg>
                  </div>
                </label>
                <label className="flex flex-col gap-2">
                  <span className="text-gray-900 dark:text-gray-200 text-sm font-semibold">Email</span>
                  <div className="relative">
                    <input
                      className="w-full rounded-lg border border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-[#151f28] px-4 py-3 text-gray-600 dark:text-gray-400 focus:outline-none cursor-not-allowed pl-10"
                      type="email"
                      name="email"
                      value={formData.email}
                      readOnly
                    />
                    <svg className="w-5 h-5 absolute left-3 top-3.5 text-gray-400" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" />
                    </svg>
                  </div>
                </label>
                <label className="flex flex-col gap-2">
                  <span className="text-gray-900 dark:text-gray-200 text-sm font-semibold">Số điện thoại</span>
                  <div className="relative">
                    <input
                      className="w-full rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-[#1A2633] px-4 py-3 text-gray-900 dark:text-white focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all pl-10 disabled:bg-gray-100 dark:disabled:bg-gray-800 disabled:cursor-not-allowed"
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      disabled={!isEditing || isSubmitting}
                    />
                    <svg className="w-5 h-5 absolute left-3 top-3.5 text-gray-400" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z" />
                    </svg>
                  </div>
                </label>
                <label className="flex flex-col gap-2">
                  <span className="text-gray-900 dark:text-gray-200 text-sm font-semibold">Vai trò</span>
                  <div className="relative">
                    <input
                      className="w-full rounded-lg border border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-[#151f28] px-4 py-3 text-gray-600 dark:text-gray-400 focus:outline-none cursor-not-allowed pl-10"
                      type="text"
                      value={user?.role_name || 'Customer'}
                      readOnly
                    />
                    <svg className="w-5 h-5 absolute left-3 top-3.5 text-gray-400" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 3c1.66 0 3 1.34 3 3s-1.34 3-3 3-3-1.34-3-3 1.34-3 3-3zm0 14.2c-2.5 0-4.71-1.28-6-3.22.03-1.99 4-3.08 6-3.08 1.99 0 5.97 1.09 6 3.08-1.29 1.94-3.5 3.22-6 3.22z" />
                    </svg>
                  </div>
                </label>
              </div>
              {isEditing && (
                <div className="mt-8 flex justify-end gap-3">
                  <button
                    type="button"
                    onClick={handleCancel}
                    disabled={isSubmitting}
                    className="rounded-lg px-6 py-3 text-sm font-bold text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors disabled:opacity-50"
                  >
                    Hủy
                  </button>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="rounded-lg bg-primary px-6 py-3 text-sm font-bold text-white shadow-md hover:bg-blue-600 transition-colors disabled:opacity-50 flex items-center gap-2"
                  >
                    {isSubmitting && (
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                    )}
                    {isSubmitting ? 'Đang lưu...' : 'Lưu thay đổi'}
                  </button>
                </div>
              )}
            </form>

            {/* Booking History Section */}
            <div className="bg-white dark:bg-[#1a222c] rounded-xl p-6 shadow-sm border border-gray-200 dark:border-gray-700">
              <div className="flex items-center justify-between mb-5">
                <h3 className="text-gray-900 dark:text-white text-lg font-bold">Lịch sử đặt tour gần đây</h3>
                <a className="text-primary text-sm font-bold hover:underline flex items-center gap-1" href="#">
                  Xem tất cả
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </a>
              </div>
              <div className="flex flex-col gap-4">
                {isLoadingBookings ? (
                  <div className="text-center py-8">
                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto"></div>
                    <p className="mt-2 text-gray-600 dark:text-gray-400 text-sm">Đang tải...</p>
                  </div>
                ) : bookingHistory.length > 0 ? (
                  bookingHistory.map((booking) => (
                    <div key={booking.id} className="flex flex-col sm:flex-row items-start sm:items-center gap-4 p-4 rounded-xl border border-gray-200 dark:border-gray-700 hover:border-primary/30 transition-colors bg-gray-50 dark:bg-[#151f28]">
                      <div
                        className="h-20 w-20 sm:h-16 sm:w-16 shrink-0 rounded-lg bg-cover bg-center"
                        style={{ backgroundImage: `url("${booking.image}")` }}
                      />
                      <div className="flex-1 min-w-0">
                        <h4 className="text-gray-900 dark:text-white font-bold truncate">{booking.title}</h4>
                        <p className="text-gray-600 dark:text-gray-400 text-sm mt-1 flex items-center gap-1">
                          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M19 4h-1V2h-2v2H8V2H6v2H5c-1.11 0-1.99.9-1.99 2L3 20c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 16H5V10h14v10z" />
                          </svg>
                          {booking.date}
                        </p>
                      </div>
                      <div className="flex flex-row sm:flex-col items-center sm:items-end justify-between w-full sm:w-auto mt-2 sm:mt-0 gap-2">
                        <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${getStatusColor(booking.status)}`}>
                          {getStatusText(booking.status)}
                        </span>
                        <p className="font-bold text-gray-900 dark:text-white">{booking.price}</p>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="text-center py-8 text-gray-600 dark:text-gray-400">
                    <p>Chưa có lịch sử đặt tour</p>
                  </div>
                )}
              </div>
            </div>
          </main>
        </div>
      </div>
    </CustomerLayout>
  );
};

export default ProfilePage;
