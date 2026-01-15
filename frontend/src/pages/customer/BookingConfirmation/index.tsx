import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { CustomerLayout } from '../../../layouts/CustomerLayout';
import bookingService from '../../../services/bookingService';

const BookingConfirmationPage = () => {
    const { bookingCode } = useParams<{ bookingCode: string }>();
    const navigate = useNavigate();
    const [booking, setBooking] = useState<any>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        if (bookingCode) {
            fetchBookingDetails();
        }
    }, [bookingCode]);

    const fetchBookingDetails = async () => {
        try {
            setLoading(true);
            const response = await bookingService.getBookingByCode(bookingCode!);
            if (response.success) {
                setBooking(response.data);
            }
        } catch (err: any) {
            console.error('Error fetching booking:', err);
            setError('Không thể tải thông tin đặt chỗ');
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return (
            <CustomerLayout>
                <div className="flex items-center justify-center min-h-screen">
                    <div className="text-center">
                        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
                        <p className="text-gray-600 dark:text-gray-400">Đang tải...</p>
                    </div>
                </div>
            </CustomerLayout>
        );
    }

    if (error || !booking) {
        return (
            <CustomerLayout>
                <div className="flex flex-col items-center justify-center min-h-screen px-4">
                    <div className="bg-red-50 border border-red-200 text-red-700 px-6 py-4 rounded-lg max-w-md">
                        <p className="font-bold mb-2">Lỗi</p>
                        <p>{error || 'Không tìm thấy thông tin đặt chỗ'}</p>
                    </div>
                    <button
                        onClick={() => navigate('/')}
                        className="mt-4 text-primary font-bold hover:underline"
                    >
                        Quay lại trang chủ
                    </button>
                </div>
            </CustomerLayout>
        );
    }

    return (
        <CustomerLayout>
            <main className="max-w-[800px] mx-auto px-6 py-12">
                {/* Success Icon */}
                <div className="text-center mb-8">
                    <div className="w-20 h-20 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center mx-auto mb-4">
                        <svg className="w-10 h-10 text-green-600 dark:text-green-400" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
                        </svg>
                    </div>
                    <h1 className="text-3xl font-black text-gray-900 dark:text-white mb-2">
                        Đặt tour thành công!
                    </h1>
                    <p className="text-gray-600 dark:text-gray-400">
                        Cảm ơn bạn đã đặt tour. Chúng tôi đã gửi email xác nhận đến địa chỉ của bạn.
                    </p>
                </div>

                {/* Booking Details Card */}
                <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl shadow-sm overflow-hidden mb-6">
                    <div className="bg-primary/10 dark:bg-primary/20 px-6 py-4 border-b border-gray-200 dark:border-gray-800">
                        <div className="flex justify-between items-center">
                            <div>
                                <p className="text-sm text-gray-600 dark:text-gray-400 font-medium">Mã đặt chỗ</p>
                                <p className="text-2xl font-black text-primary">{booking.booking_code}</p>
                            </div>
                            <div className="text-right">
                                <p className="text-sm text-gray-600 dark:text-gray-400 font-medium">Trạng thái</p>
                                <span className="inline-block px-3 py-1 bg-yellow-100 dark:bg-yellow-900/30 text-yellow-800 dark:text-yellow-400 text-sm font-bold rounded-full">
                                    {booking.booking_status === 'pending' ? 'Chờ xác nhận' : booking.booking_status}
                                </span>
                            </div>
                        </div>
                    </div>

                    <div className="p-6 space-y-6">
                        {/* Tour Information */}
                        <div>
                            <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-3">Thông tin tour</h3>
                            <div className="space-y-2">
                                <div className="flex justify-between">
                                    <span className="text-gray-600 dark:text-gray-400">Tên tour:</span>
                                    <span className="font-medium text-gray-900 dark:text-white">{booking.tour_title}</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-gray-600 dark:text-gray-400">Ngày khởi hành:</span>
                                    <span className="font-medium text-gray-900 dark:text-white">
                                        {booking.departure_date ? new Date(booking.departure_date).toLocaleDateString('vi-VN') : 'N/A'}
                                    </span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-gray-600 dark:text-gray-400">Ngày kết thúc:</span>
                                    <span className="font-medium text-gray-900 dark:text-white">
                                        {booking.return_date ? new Date(booking.return_date).toLocaleDateString('vi-VN') : 'N/A'}
                                    </span>
                                </div>
                            </div>
                        </div>

                        {/* Customer Information */}
                        <div className="border-t border-gray-200 dark:border-gray-800 pt-6">
                            <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-3">Thông tin khách hàng</h3>
                            <div className="space-y-2">
                                <div className="flex justify-between">
                                    <span className="text-gray-600 dark:text-gray-400">Họ và tên:</span>
                                    <span className="font-medium text-gray-900 dark:text-white">{booking.customer_name}</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-gray-600 dark:text-gray-400">Email:</span>
                                    <span className="font-medium text-gray-900 dark:text-white">{booking.customer_email}</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-gray-600 dark:text-gray-400">Số điện thoại:</span>
                                    <span className="font-medium text-gray-900 dark:text-white">{booking.customer_phone}</span>
                                </div>
                            </div>
                        </div>

                        {/* Participants */}
                        <div className="border-t border-gray-200 dark:border-gray-800 pt-6">
                            <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-3">Số lượng khách</h3>
                            <div className="space-y-2">
                                {booking.num_adults > 0 && (
                                    <div className="flex justify-between">
                                        <span className="text-gray-600 dark:text-gray-400">Người lớn:</span>
                                        <span className="font-medium text-gray-900 dark:text-white">{booking.num_adults}</span>
                                    </div>
                                )}
                                {booking.num_children > 0 && (
                                    <div className="flex justify-between">
                                        <span className="text-gray-600 dark:text-gray-400">Trẻ em:</span>
                                        <span className="font-medium text-gray-900 dark:text-white">{booking.num_children}</span>
                                    </div>
                                )}
                                {booking.num_infants > 0 && (
                                    <div className="flex justify-between">
                                        <span className="text-gray-600 dark:text-gray-400">Em bé:</span>
                                        <span className="font-medium text-gray-900 dark:text-white">{booking.num_infants}</span>
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* Payment Information */}
                        <div className="border-t border-gray-200 dark:border-gray-800 pt-6">
                            <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-3">Thông tin thanh toán</h3>
                            <div className="space-y-2">
                                <div className="flex justify-between">
                                    <span className="text-gray-600 dark:text-gray-400">Tổng tiền:</span>
                                    <span className="font-medium text-gray-900 dark:text-white">
                                        {booking.total_amount?.toLocaleString('vi-VN')} đ
                                    </span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-gray-600 dark:text-gray-400">Đã thanh toán:</span>
                                    <span className="font-medium text-gray-900 dark:text-white">
                                        {booking.paid_amount?.toLocaleString('vi-VN')} đ
                                    </span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-gray-600 dark:text-gray-400">Trạng thái thanh toán:</span>
                                    <span className={`font-medium ${booking.payment_status === 'completed' ? 'text-green-600' : 'text-yellow-600'
                                        }`}>
                                        {booking.payment_status === 'pending' ? 'Chưa thanh toán' :
                                            booking.payment_status === 'completed' ? 'Đã thanh toán' : booking.payment_status}
                                    </span>
                                </div>
                            </div>
                        </div>

                        {booking.special_requests && (
                            <div className="border-t border-gray-200 dark:border-gray-800 pt-6">
                                <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-3">Yêu cầu đặc biệt</h3>
                                <p className="text-gray-600 dark:text-gray-400">{booking.special_requests}</p>
                            </div>
                        )}
                    </div>
                </div>

                {/* Action Buttons */}
                <div className="flex flex-col sm:flex-row gap-4">
                    <button
                        onClick={() => navigate('/')}
                        className="flex-1 bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 text-gray-900 dark:text-white font-bold h-12 rounded-xl transition-colors"
                    >
                        Về trang chủ
                    </button>
                    <button
                        onClick={() => navigate('/tours')}
                        className="flex-1 bg-primary hover:bg-blue-600 text-white font-bold h-12 rounded-xl transition-colors"
                    >
                        Khám phá thêm tour
                    </button>
                </div>

                {/* Help Section */}
                <div className="mt-8 p-6 bg-blue-50 dark:bg-blue-900/10 border border-blue-100 dark:border-blue-900/20 rounded-xl">
                    <div className="flex items-start gap-3">
                        <svg className="w-6 h-6 text-blue-600 dark:text-blue-400 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z" />
                        </svg>
                        <div>
                            <h4 className="font-bold text-blue-900 dark:text-blue-300 mb-1">Cần hỗ trợ?</h4>
                            <p className="text-sm text-blue-800 dark:text-blue-400">
                                Nếu bạn có bất kỳ câu hỏi nào về đặt chỗ của mình, vui lòng liên hệ với chúng tôi qua email hoặc hotline.
                                Đội ngũ hỗ trợ của chúng tôi sẵn sàng giúp đỡ bạn 24/7.
                            </p>
                            <div className="mt-2 space-y-1">
                                <p className="text-sm text-blue-800 dark:text-blue-400">
                                    <strong>Email:</strong> support@travelgo.com
                                </p>
                                <p className="text-sm text-blue-800 dark:text-blue-400">
                                    <strong>Hotline:</strong> 1900-xxxx
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </main>
        </CustomerLayout>
    );
};

export default BookingConfirmationPage;
