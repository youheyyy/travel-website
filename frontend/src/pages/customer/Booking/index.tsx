import { useState } from 'react';
import { CustomerLayout } from '../../../layouts/CustomerLayout';

interface BookingForm {
  fullName: string;
  email: string;
  phone: string;
  address: string;
  specialRequests: string;
  adults: number;
  children: number;
  infants: number;
}

const BookingPage = () => {
  const [formData, setFormData] = useState<BookingForm>({
    fullName: '',
    email: '',
    phone: '',
    address: '',
    specialRequests: '',
    adults: 2,
    children: 0,
    infants: 0
  });

  const [paymentMethod, setPaymentMethod] = useState('bank_transfer');
  const [agreeTerms, setAgreeTerms] = useState(false);

  // Mock tour data
  const tourData = {
    title: 'Du thuyền 5 Sao Vịnh Hạ Long - 3 Ngày 2 Đêm',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCyNU5fPH0s-eVmQjWXyDP9FiBKCzzOJoiLP-4x5tEfWExDe0eYRtnkUIpdYnxlYU9UxP8WHDSc45U9fgwVQ3ZUFJbhHYqWFudEm5ytNMAoKb5iEscuEq1p59BSFxAEd_ZZ-NqULhplvnu8BLoxoB1G_LDMTU_YyR4DO-vWte746hh3IynIIIEGROEqmSF22sPmrn3KN7RpfO0rKqk3TAONF0rsrIVqwnDMvjwLo5JlpXMnwMhpYtdF5pDY5OuOtKVqoDNR4WDxrgR_',
    date: '15/01/2024',
    duration: '3 Ngày 2 Đêm',
    pricePerAdult: 5500000,
    pricePerChild: 3500000,
    pricePerInfant: 0
  };

  const calculateTotal = () => {
    const adultTotal = formData.adults * tourData.pricePerAdult;
    const childTotal = formData.children * tourData.pricePerChild;
    const infantTotal = formData.infants * tourData.pricePerInfant;
    return adultTotal + childTotal + infantTotal;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle booking submission
    console.log('Booking submitted:', formData);
  };

  return (
    <CustomerLayout>
      <div className="px-4 md:px-10 lg:px-40 py-8">
        <div className="max-w-[1200px] mx-auto">
          {/* Breadcrumbs */}
          <div className="flex flex-wrap gap-2 px-4 py-2 mb-4">
            <a className="text-gray-600 dark:text-gray-400 text-sm font-medium hover:text-primary" href="#">Trang chủ</a>
            <span className="text-gray-600 dark:text-gray-400 text-sm font-medium">/</span>
            <a className="text-gray-600 dark:text-gray-400 text-sm font-medium hover:text-primary" href="#">Tours</a>
            <span className="text-gray-600 dark:text-gray-400 text-sm font-medium">/</span>
            <span className="text-gray-900 dark:text-white text-sm font-medium">Đặt tour</span>
          </div>

          {/* Page Title */}
          <div className="px-4 mb-6">
            <h1 className="text-gray-900 dark:text-white text-3xl font-bold mb-2">Đặt tour</h1>
            <p className="text-gray-600 dark:text-gray-400">Vui lòng điền đầy đủ thông tin để hoàn tất đặt tour</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 px-4">
            {/* Left Column: Booking Form */}
            <div className="lg:col-span-2 flex flex-col gap-6">
              {/* Tour Info Card */}
              <div className="bg-white dark:bg-[#1a222c] rounded-xl p-6 shadow-sm border border-gray-200 dark:border-gray-700">
                <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-4">Thông tin tour</h2>
                <div className="flex gap-4">
                  <div
                    className="w-24 h-24 rounded-lg bg-cover bg-center flex-shrink-0"
                    style={{ backgroundImage: `url("${tourData.image}")` }}
                  />
                  <div className="flex-1">
                    <h3 className="font-bold text-gray-900 dark:text-white mb-2">{tourData.title}</h3>
                    <div className="flex flex-wrap gap-4 text-sm text-gray-600 dark:text-gray-400">
                      <div className="flex items-center gap-1">
                        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M19 4h-1V2h-2v2H8V2H6v2H5c-1.11 0-1.99.9-1.99 2L3 20c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 16H5V10h14v10z" />
                        </svg>
                        <span>{tourData.date}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zM12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8zm.5-13H11v6l5.25 3.15.75-1.23-4.5-2.67z" />
                        </svg>
                        <span>{tourData.duration}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Guest Information */}
              <div className="bg-white dark:bg-[#1a222c] rounded-xl p-6 shadow-sm border border-gray-200 dark:border-gray-700">
                <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-4">Số lượng khách</h2>
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-[#151f28] rounded-lg">
                    <div>
                      <p className="font-semibold text-gray-900 dark:text-white">Người lớn</p>
                      <p className="text-sm text-gray-600 dark:text-gray-400">Từ 12 tuổi trở lên</p>
                    </div>
                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        onClick={() => setFormData({ ...formData, adults: Math.max(1, formData.adults - 1) })}
                        className="w-8 h-8 rounded-lg border border-gray-300 dark:border-gray-600 flex items-center justify-center hover:bg-gray-100 dark:hover:bg-gray-700"
                      >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 12H4" />
                        </svg>
                      </button>
                      <span className="w-8 text-center font-bold text-gray-900 dark:text-white">{formData.adults}</span>
                      <button
                        type="button"
                        onClick={() => setFormData({ ...formData, adults: formData.adults + 1 })}
                        className="w-8 h-8 rounded-lg border border-gray-300 dark:border-gray-600 flex items-center justify-center hover:bg-gray-100 dark:hover:bg-gray-700"
                      >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                        </svg>
                      </button>
                    </div>
                  </div>

                  <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-[#151f28] rounded-lg">
                    <div>
                      <p className="font-semibold text-gray-900 dark:text-white">Trẻ em</p>
                      <p className="text-sm text-gray-600 dark:text-gray-400">Từ 2-11 tuổi</p>
                    </div>
                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        onClick={() => setFormData({ ...formData, children: Math.max(0, formData.children - 1) })}
                        className="w-8 h-8 rounded-lg border border-gray-300 dark:border-gray-600 flex items-center justify-center hover:bg-gray-100 dark:hover:bg-gray-700"
                      >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 12H4" />
                        </svg>
                      </button>
                      <span className="w-8 text-center font-bold text-gray-900 dark:text-white">{formData.children}</span>
                      <button
                        type="button"
                        onClick={() => setFormData({ ...formData, children: formData.children + 1 })}
                        className="w-8 h-8 rounded-lg border border-gray-300 dark:border-gray-600 flex items-center justify-center hover:bg-gray-100 dark:hover:bg-gray-700"
                      >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                        </svg>
                      </button>
                    </div>
                  </div>

                  <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-[#151f28] rounded-lg">
                    <div>
                      <p className="font-semibold text-gray-900 dark:text-white">Em bé</p>
                      <p className="text-sm text-gray-600 dark:text-gray-400">Dưới 2 tuổi</p>
                    </div>
                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        onClick={() => setFormData({ ...formData, infants: Math.max(0, formData.infants - 1) })}
                        className="w-8 h-8 rounded-lg border border-gray-300 dark:border-gray-600 flex items-center justify-center hover:bg-gray-100 dark:hover:bg-gray-700"
                      >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 12H4" />
                        </svg>
                      </button>
                      <span className="w-8 text-center font-bold text-gray-900 dark:text-white">{formData.infants}</span>
                      <button
                        type="button"
                        onClick={() => setFormData({ ...formData, infants: formData.infants + 1 })}
                        className="w-8 h-8 rounded-lg border border-gray-300 dark:border-gray-600 flex items-center justify-center hover:bg-gray-100 dark:hover:bg-gray-700"
                      >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                        </svg>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
              {/* Contact Information Form */}
              <form onSubmit={handleSubmit} className="bg-white dark:bg-[#1a222c] rounded-xl p-6 shadow-sm border border-gray-200 dark:border-gray-700">
                <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-4">Thông tin liên hệ</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="md:col-span-2">
                    <label className="block text-sm font-semibold text-gray-900 dark:text-white mb-2">
                      Họ và tên <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.fullName}
                      onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                      className="w-full rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-[#1A2633] px-4 py-3 text-gray-900 dark:text-white focus:border-primary focus:ring-1 focus:ring-primary outline-none"
                      placeholder="Nhập họ và tên"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-900 dark:text-white mb-2">
                      Email <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-[#1A2633] px-4 py-3 text-gray-900 dark:text-white focus:border-primary focus:ring-1 focus:ring-primary outline-none"
                      placeholder="email@example.com"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-900 dark:text-white mb-2">
                      Số điện thoại <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-[#1A2633] px-4 py-3 text-gray-900 dark:text-white focus:border-primary focus:ring-1 focus:ring-primary outline-none"
                      placeholder="0909 123 456"
                    />
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-sm font-semibold text-gray-900 dark:text-white mb-2">
                      Địa chỉ
                    </label>
                    <input
                      type="text"
                      value={formData.address}
                      onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                      className="w-full rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-[#1A2633] px-4 py-3 text-gray-900 dark:text-white focus:border-primary focus:ring-1 focus:ring-primary outline-none"
                      placeholder="Nhập địa chỉ"
                    />
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-sm font-semibold text-gray-900 dark:text-white mb-2">
                      Yêu cầu đặc biệt
                    </label>
                    <textarea
                      rows={4}
                      value={formData.specialRequests}
                      onChange={(e) => setFormData({ ...formData, specialRequests: e.target.value })}
                      className="w-full rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-[#1A2633] px-4 py-3 text-gray-900 dark:text-white focus:border-primary focus:ring-1 focus:ring-primary outline-none resize-none"
                      placeholder="Ví dụ: Ăn chay, dị ứng thực phẩm, yêu cầu phòng..."
                    />
                  </div>
                </div>
              </form>

              {/* Payment Method */}
              <div className="bg-white dark:bg-[#1a222c] rounded-xl p-6 shadow-sm border border-gray-200 dark:border-gray-700">
                <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-4">Phương thức thanh toán</h2>
                <div className="space-y-3">
                  <label className="flex items-center gap-3 p-4 border-2 border-gray-200 dark:border-gray-700 rounded-lg cursor-pointer hover:border-primary transition-colors">
                    <input
                      type="radio"
                      name="payment"
                      value="bank_transfer"
                      checked={paymentMethod === 'bank_transfer'}
                      onChange={(e) => setPaymentMethod(e.target.value)}
                      className="w-4 h-4 text-primary focus:ring-primary"
                    />
                    <div className="flex-1">
                      <p className="font-semibold text-gray-900 dark:text-white">Chuyển khoản ngân hàng</p>
                      <p className="text-sm text-gray-600 dark:text-gray-400">Thanh toán qua chuyển khoản</p>
                    </div>
                    <svg className="w-8 h-8 text-primary" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M20 4H4c-1.11 0-1.99.89-1.99 2L2 18c0 1.11.89 2 2 2h16c1.11 0 2-.89 2-2V6c0-1.11-.89-2-2-2zm0 14H4v-6h16v6zm0-10H4V6h16v2z" />
                    </svg>
                  </label>
                  <label className="flex items-center gap-3 p-4 border-2 border-gray-200 dark:border-gray-700 rounded-lg cursor-pointer hover:border-primary transition-colors">
                    <input
                      type="radio"
                      name="payment"
                      value="momo"
                      checked={paymentMethod === 'momo'}
                      onChange={(e) => setPaymentMethod(e.target.value)}
                      className="w-4 h-4 text-primary focus:ring-primary"
                    />
                    <div className="flex-1">
                      <p className="font-semibold text-gray-900 dark:text-white">Ví MoMo</p>
                      <p className="text-sm text-gray-600 dark:text-gray-400">Thanh toán qua ví điện tử MoMo</p>
                    </div>
                    <div className="w-8 h-8 bg-pink-500 rounded-lg flex items-center justify-center text-white font-bold text-sm">
                      M
                    </div>
                  </label>
                  <label className="flex items-center gap-3 p-4 border-2 border-gray-200 dark:border-gray-700 rounded-lg cursor-pointer hover:border-primary transition-colors">
                    <input
                      type="radio"
                      name="payment"
                      value="office"
                      checked={paymentMethod === 'office'}
                      onChange={(e) => setPaymentMethod(e.target.value)}
                      className="w-4 h-4 text-primary focus:ring-primary"
                    />
                    <div className="flex-1">
                      <p className="font-semibold text-gray-900 dark:text-white">Thanh toán tại văn phòng</p>
                      <p className="text-sm text-gray-600 dark:text-gray-400">Thanh toán trực tiếp tại văn phòng</p>
                    </div>
                    <svg className="w-8 h-8 text-primary" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 7V3H2v18h20V7H12zM6 19H4v-2h2v2zm0-4H4v-2h2v2zm0-4H4V9h2v2zm0-4H4V5h2v2zm4 12H8v-2h2v2zm0-4H8v-2h2v2zm0-4H8V9h2v2zm0-4H8V5h2v2zm10 12h-8v-2h2v-2h-2v-2h2v-2h-2V9h8v10zm-2-8h-2v2h2v-2zm0 4h-2v2h2v-2z" />
                    </svg>
                  </label>
                </div>
              </div>
            </div>
            {/* Right Column: Order Summary */}
            <div className="lg:col-span-1">
              <div className="sticky top-24 bg-white dark:bg-[#1a222c] rounded-xl p-6 shadow-sm border border-gray-200 dark:border-gray-700">
                <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-4">Tổng quan đơn hàng</h2>

                <div className="space-y-3 mb-6">
                  {formData.adults > 0 && (
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600 dark:text-gray-400">
                        Người lớn x {formData.adults}
                      </span>
                      <span className="font-semibold text-gray-900 dark:text-white">
                        {(formData.adults * tourData.pricePerAdult).toLocaleString('vi-VN')} đ
                      </span>
                    </div>
                  )}
                  {formData.children > 0 && (
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600 dark:text-gray-400">
                        Trẻ em x {formData.children}
                      </span>
                      <span className="font-semibold text-gray-900 dark:text-white">
                        {(formData.children * tourData.pricePerChild).toLocaleString('vi-VN')} đ
                      </span>
                    </div>
                  )}
                  {formData.infants > 0 && (
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600 dark:text-gray-400">
                        Em bé x {formData.infants}
                      </span>
                      <span className="font-semibold text-gray-900 dark:text-white">
                        Miễn phí
                      </span>
                    </div>
                  )}
                </div>

                <div className="border-t border-gray-200 dark:border-gray-700 pt-4 mb-6">
                  <div className="flex justify-between items-center">
                    <span className="text-lg font-bold text-gray-900 dark:text-white">Tổng cộng</span>
                    <span className="text-2xl font-black text-primary">
                      {calculateTotal().toLocaleString('vi-VN')} đ
                    </span>
                  </div>
                </div>

                <div className="mb-6">
                  <label className="flex items-start gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={agreeTerms}
                      onChange={(e) => setAgreeTerms(e.target.checked)}
                      className="mt-1 w-4 h-4 text-primary focus:ring-primary rounded"
                    />
                    <span className="text-sm text-gray-600 dark:text-gray-400">
                      Tôi đồng ý với{' '}
                      <a href="#" className="text-primary hover:underline">điều khoản và điều kiện</a>
                      {' '}của TravelViet
                    </span>
                  </label>
                </div>

                <button
                  type="submit"
                  disabled={!agreeTerms}
                  onClick={handleSubmit}
                  className="w-full h-12 bg-primary hover:bg-blue-600 text-white font-bold rounded-lg shadow-lg shadow-blue-500/30 transition-all transform active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none flex items-center justify-center gap-2"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M9 16.2L4.8 12l-1.4 1.4L9 19 21 7l-1.4-1.4L9 16.2z" />
                  </svg>
                  Xác nhận đặt tour
                </button>

                <div className="mt-4 flex items-center justify-center gap-2 text-xs text-gray-600 dark:text-gray-400">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4zm-2 16l-4-4 1.41-1.41L10 14.17l6.59-6.59L18 9l-8 8z" />
                  </svg>
                  <span>Thanh toán an toàn & bảo mật</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </CustomerLayout>
  );
};

export default BookingPage;
