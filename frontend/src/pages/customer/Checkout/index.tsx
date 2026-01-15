import { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { CustomerLayout } from '../../../layouts/CustomerLayout';
import bookingService from '../../../services/bookingService';

interface CheckoutState {
    tourId: number;
    tourTitle: string;
    tourImage: string;
    scheduleId?: number;
    departureDate: string;
    returnDate: string;
    duration: string;
    numAdults: number;
    numChildren: number;
    numInfants: number;
    priceAdult: number;
    priceChild: number;
    priceInfant: number;
    totalAmount: number;
}

const CheckoutPage = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const checkoutData = location.state as CheckoutState;

    const [formData, setFormData] = useState({
        customerName: '',
        customerEmail: '',
        customerPhone: '',
        specialRequests: '',
    });

    const [paymentMethod, setPaymentMethod] = useState('credit_card');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [formErrors, setFormErrors] = useState<Record<string, string>>({});

    useEffect(() => {
        if (!checkoutData) {
            navigate('/tours');
        }
    }, [checkoutData, navigate]);

    const validateForm = () => {
        const errors: Record<string, string> = {};

        if (!formData.customerName.trim()) {
            errors.customerName = 'Vui lòng nhập họ và tên';
        }

        if (!formData.customerEmail.trim()) {
            errors.customerEmail = 'Vui lòng nhập email';
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.customerEmail)) {
            errors.customerEmail = 'Email không hợp lệ';
        }

        if (!formData.customerPhone.trim()) {
            errors.customerPhone = 'Vui lòng nhập số điện thoại';
        } else if (!/^[0-9]{10,11}$/.test(formData.customerPhone.replace(/\s/g, ''))) {
            errors.customerPhone = 'Số điện thoại không hợp lệ';
        }

        setFormErrors(errors);
        return Object.keys(errors).length === 0;
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!validateForm()) {
            return;
        }

        try {
            setLoading(true);
            setError(null);

            const bookingData: any = {
                tour_id: checkoutData.tourId,
                departure_date: checkoutData.departureDate,
                customer_name: formData.customerName,
                customer_email: formData.customerEmail,
                customer_phone: formData.customerPhone,
                num_adults: checkoutData.numAdults,
                num_children: checkoutData.numChildren,
                num_infants: checkoutData.numInfants,
                total_amount: checkoutData.totalAmount,
                special_requests: formData.specialRequests || undefined,
            };

            const response = await bookingService.createBooking(bookingData);

            if (response.success) {
                navigate(`/booking-confirmation/${response.data.booking_code}`, {
                    state: { booking: response.data }
                });
            }
        } catch (err: any) {
            console.error('Error creating booking:', err);
            setError(err.response?.data?.message || 'Không thể tạo đặt chỗ. Vui lòng thử lại.');
        } finally {
            setLoading(false);
        }
    };

    if (!checkoutData) {
        return null;
    }

    const subtotal =
        (checkoutData.priceAdult * checkoutData.numAdults) +
        (checkoutData.priceChild * checkoutData.numChildren) +
        (checkoutData.priceInfant * checkoutData.numInfants);

    const taxAndFees = subtotal * 0.05;
    const total = subtotal + taxAndFees;

    return (
        <CustomerLayout>
            <main className="max-w-[1200px] mx-auto px-6 py-8">
                <div className="mb-8">
                    <div className="flex items-center gap-2 mb-4">
                        <button onClick={() => navigate('/')} className="text-gray-600 dark:text-gray-400 text-sm font-medium hover:text-primary">
                            Trang chủ
                        </button>
                        <span className="text-gray-600 dark:text-gray-600 text-sm">/</span>
                        <button onClick={() => navigate('/tours')} className="text-gray-600 dark:text-gray-400 text-sm font-medium hover:text-primary">
                            Tours
                        </button>
                        <span className="text-gray-600 dark:text-gray-600 text-sm">/</span>
                        <span className="text-primary text-sm font-medium">Thanh toán</span>
                    </div>
                    <h1 className="text-gray-900 dark:text-white text-4xl font-black leading-tight tracking-tight">
                        Thanh toán
                    </h1>
                    <p className="text-gray-600 dark:text-gray-400 text-base mt-2">
                        Vui lòng kiểm tra lại thông tin và hoàn tất thanh toán cho chuyến đi của bạn.
                    </p>
                </div>

                <div className="flex flex-col lg:flex-row gap-12">
                    <div className="flex-1 space-y-10">
                        {error && (
                            <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-xl p-4">
                                <p className="text-red-800 dark:text-red-400 text-sm">{error}</p>
                            </div>
                        )}

                        <form onSubmit={handleSubmit} className="space-y-10">
                            <section>
                                <div className="flex items-center gap-3 mb-6">
                                    <span className="bg-primary text-white w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm">1</span>
                                    <h2 className="text-xl font-bold text-gray-900 dark:text-white">Thông tin liên hệ</h2>
                                </div>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <label className="flex flex-col">
                                        <span className="text-sm font-semibold mb-2 ml-1 text-gray-900 dark:text-white">
                                            Họ và tên <span className="text-red-500">*</span>
                                        </span>
                                        <input
                                            className={`w-full rounded-xl border ${formErrors.customerName ? 'border-red-500' : 'border-gray-300 dark:border-gray-700'} bg-white dark:bg-gray-900 focus:ring-2 focus:ring-primary/20 focus:border-primary h-14 px-4 text-base text-gray-900 dark:text-white`}
                                            placeholder="Nguyễn Văn A"
                                            type="text"
                                            value={formData.customerName}
                                            onChange={(e) => setFormData({ ...formData, customerName: e.target.value })}
                                        />
                                        {formErrors.customerName && <span className="text-red-500 text-xs mt-1 ml-1">{formErrors.customerName}</span>}
                                    </label>
                                    <label className="flex flex-col">
                                        <span className="text-sm font-semibold mb-2 ml-1 text-gray-900 dark:text-white">
                                            Số điện thoại <span className="text-red-500">*</span>
                                        </span>
                                        <input
                                            className={`w-full rounded-xl border ${formErrors.customerPhone ? 'border-red-500' : 'border-gray-300 dark:border-gray-700'} bg-white dark:bg-gray-900 focus:ring-2 focus:ring-primary/20 focus:border-primary h-14 px-4 text-base text-gray-900 dark:text-white`}
                                            placeholder="0901 234 567"
                                            type="tel"
                                            value={formData.customerPhone}
                                            onChange={(e) => setFormData({ ...formData, customerPhone: e.target.value })}
                                        />
                                        {formErrors.customerPhone && <span className="text-red-500 text-xs mt-1 ml-1">{formErrors.customerPhone}</span>}
                                    </label>
                                    <label className="flex flex-col md:col-span-2">
                                        <span className="text-sm font-semibold mb-2 ml-1 text-gray-900 dark:text-white">
                                            Email <span className="text-red-500">*</span>
                                        </span>
                                        <input
                                            className={`w-full rounded-xl border ${formErrors.customerEmail ? 'border-red-500' : 'border-gray-300 dark:border-gray-700'} bg-white dark:bg-gray-900 focus:ring-2 focus:ring-primary/20 focus:border-primary h-14 px-4 text-base text-gray-900 dark:text-white`}
                                            placeholder="example@email.com"
                                            type="email"
                                            value={formData.customerEmail}
                                            onChange={(e) => setFormData({ ...formData, customerEmail: e.target.value })}
                                        />
                                        {formErrors.customerEmail && <span className="text-red-500 text-xs mt-1 ml-1">{formErrors.customerEmail}</span>}
                                    </label>
                                </div>
                            </section>

                            <section>
                                <div className="flex items-center gap-3 mb-6">
                                    <span className="bg-primary text-white w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm">2</span>
                                    <h2 className="text-xl font-bold text-gray-900 dark:text-white">Phương thức thanh toán</h2>
                                </div>
                                <div className="space-y-3">
                                    <div className={`border-2 ${paymentMethod === 'credit_card' ? 'border-primary bg-primary/5' : 'border-gray-300 dark:border-gray-700'} rounded-xl p-4 flex items-start gap-4 cursor-pointer`} onClick={() => setPaymentMethod('credit_card')}>
                                        <input checked={paymentMethod === 'credit_card'} className="mt-1 text-primary focus:ring-primary" name="payment" type="radio" onChange={() => setPaymentMethod('credit_card')} />
                                        <div className="flex-1">
                                            <div className="flex justify-between items-center mb-2">
                                                <p className="font-bold text-gray-900 dark:text-white">Thẻ tín dụng / Ghi nợ</p>
                                                <div className="flex gap-2">
                                                    <div className="h-6 w-10 bg-gray-200 dark:bg-gray-800 rounded flex items-center justify-center text-[10px] font-bold">VISA</div>
                                                    <div className="h-6 w-10 bg-gray-200 dark:bg-gray-800 rounded flex items-center justify-center text-[10px] font-bold">MASTER</div>
                                                </div>
                                            </div>
                                            <p className="text-xs text-gray-600 dark:text-gray-400">Thanh toán an toàn với thẻ tín dụng hoặc ghi nợ</p>
                                        </div>
                                    </div>

                                    <div className={`border ${paymentMethod === 'bank_transfer' ? 'border-primary bg-primary/5' : 'border-gray-300 dark:border-gray-700'} rounded-xl p-4 flex items-center gap-4 cursor-pointer hover:border-primary/50 transition-colors`} onClick={() => setPaymentMethod('bank_transfer')}>
                                        <input checked={paymentMethod === 'bank_transfer'} className="text-primary focus:ring-primary" name="payment" type="radio" onChange={() => setPaymentMethod('bank_transfer')} />
                                        <svg className="w-6 h-6 text-gray-500" fill="currentColor" viewBox="0 0 24 24">
                                            <path d="M4 10h3v7H4zm6.5 0h3v7h-3zM2 19h20v3H2zm15-9h3v7h-3zm-5-9L2 6v2h20V6z" />
                                        </svg>
                                        <div className="flex-1">
                                            <p className="font-bold text-gray-900 dark:text-white">Chuyển khoản ngân hàng</p>
                                            <p className="text-xs text-gray-600 dark:text-gray-400">Quét mã QR để thanh toán nhanh</p>
                                        </div>
                                    </div>

                                    <div className={`border ${paymentMethod === 'e_wallet' ? 'border-primary bg-primary/5' : 'border-gray-300 dark:border-gray-700'} rounded-xl p-4 flex items-center gap-4 cursor-pointer hover:border-primary/50 transition-colors`} onClick={() => setPaymentMethod('e_wallet')}>
                                        <input checked={paymentMethod === 'e_wallet'} className="text-primary focus:ring-primary" name="payment" type="radio" onChange={() => setPaymentMethod('e_wallet')} />
                                        <svg className="w-6 h-6 text-gray-500" fill="currentColor" viewBox="0 0 24 24">
                                            <path d="M21 18v1c0 1.1-.9 2-2 2H5c-1.11 0-2-.9-2-2V5c0-1.1.89-2 2-2h14c1.1 0 2 .9 2 2v1h-9c-1.11 0-2 .9-2 2v8c0 1.1.89 2 2 2h9zm-9-2h10V8H12v8zm4-2.5c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5z" />
                                        </svg>
                                        <div className="flex-1">
                                            <p className="font-bold text-gray-900 dark:text-white">Ví điện tử</p>
                                            <p className="text-xs text-gray-600 dark:text-gray-400">Momo, ZaloPay, ShopeePay</p>
                                        </div>
                                    </div>
                                </div>
                            </section>

                            <section>
                                <div className="flex items-center gap-3 mb-6">
                                    <span className="bg-gray-300 dark:bg-gray-700 text-gray-900 dark:text-white w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm">3</span>
                                    <h2 className="text-xl font-bold text-gray-900 dark:text-white">Yêu cầu đặc biệt (Tùy chọn)</h2>
                                </div>
                                <textarea
                                    className="w-full rounded-xl border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 focus:ring-2 focus:ring-primary/20 focus:border-primary p-4 text-base text-gray-900 dark:text-white min-h-[120px]"
                                    placeholder="Ví dụ: Cần phòng giường đôi, ăn chay, có người già đi cùng..."
                                    value={formData.specialRequests}
                                    onChange={(e) => setFormData({ ...formData, specialRequests: e.target.value })}
                                />
                            </section>

                            <div className="flex items-center gap-2 p-4 bg-yellow-50 dark:bg-yellow-900/10 border border-yellow-100 dark:border-yellow-900/20 rounded-xl">
                                <svg className="w-5 h-5 text-yellow-600 dark:text-yellow-500 flex-shrink-0" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4zm-2 16l-4-4 1.41-1.41L10 14.17l6.59-6.59L18 9l-8 8z" />
                                </svg>
                                <p className="text-sm text-yellow-800 dark:text-yellow-400">
                                    Thông tin thanh toán của bạn được mã hóa và bảo mật tuyệt đối theo tiêu chuẩn PCI-DSS.
                                </p>
                            </div>
                        </form>
                    </div>

                    <div className="w-full lg:w-[400px]">
                        <div className="sticky top-24 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl shadow-sm overflow-hidden">
                            <div className="relative h-48">
                                <img alt={checkoutData.tourTitle} className="w-full h-full object-cover" src={checkoutData.tourImage || 'https://via.placeholder.com/400x200'} />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-6">
                                    <h3 className="text-white font-bold text-lg leading-tight">{checkoutData.tourTitle}</h3>
                                </div>
                            </div>

                            <div className="p-6 space-y-6">
                                <div className="space-y-3">
                                    <div className="flex items-center gap-3 text-sm text-gray-600 dark:text-gray-400">
                                        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                                            <path d="M19 4h-1V2h-2v2H8V2H6v2H5c-1.11 0-1.99.9-1.99 2L3 20c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 16H5V10h14v10z" />
                                        </svg>
                                        <div>
                                            <span className="text-xs text-gray-500 dark:text-gray-500 block">Khởi hành:</span>
                                            <span className="font-medium text-gray-900 dark:text-white">
                                                {new Date(checkoutData.departureDate).toLocaleDateString('vi-VN', {
                                                    weekday: 'long',
                                                    year: 'numeric',
                                                    month: 'long',
                                                    day: 'numeric'
                                                })}
                                            </span>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-3 text-sm text-gray-600 dark:text-gray-400">
                                        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                                            <path d="M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zM12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8zm.5-13H11v6l5.25 3.15.75-1.23-4.5-2.67z" />
                                        </svg>
                                        <span>{checkoutData.duration}</span>
                                    </div>
                                    <div className="flex items-center gap-3 text-sm text-gray-600 dark:text-gray-400">
                                        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                                            <path d="M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5c-1.66 0-3 1.34-3 3s1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5C6.34 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z" />
                                        </svg>
                                        <span>
                                            {checkoutData.numAdults > 0 && `${checkoutData.numAdults} Người lớn`}
                                            {checkoutData.numChildren > 0 && `, ${checkoutData.numChildren} Trẻ em`}
                                            {checkoutData.numInfants > 0 && `, ${checkoutData.numInfants} Em bé`}
                                        </span>
                                    </div>
                                </div>

                                <div className="pt-4 border-t border-dashed border-gray-300 dark:border-gray-800 space-y-3">
                                    {checkoutData.numAdults > 0 && (
                                        <div className="flex justify-between text-sm">
                                            <span className="text-gray-600 dark:text-gray-400">Người lớn (x{checkoutData.numAdults})</span>
                                            <span className="font-medium text-gray-900 dark:text-white">{(checkoutData.priceAdult * checkoutData.numAdults).toLocaleString('vi-VN')} đ</span>
                                        </div>
                                    )}
                                    {checkoutData.numChildren > 0 && (
                                        <div className="flex justify-between text-sm">
                                            <span className="text-gray-600 dark:text-gray-400">Trẻ em (x{checkoutData.numChildren})</span>
                                            <span className="font-medium text-gray-900 dark:text-white">{(checkoutData.priceChild * checkoutData.numChildren).toLocaleString('vi-VN')} đ</span>
                                        </div>
                                    )}
                                    {checkoutData.numInfants > 0 && (
                                        <div className="flex justify-between text-sm">
                                            <span className="text-gray-600 dark:text-gray-400">Em bé (x{checkoutData.numInfants})</span>
                                            <span className="font-medium text-gray-900 dark:text-white">{(checkoutData.priceInfant * checkoutData.numInfants).toLocaleString('vi-VN')} đ</span>
                                        </div>
                                    )}
                                    <div className="flex justify-between text-sm">
                                        <span className="text-gray-600 dark:text-gray-400">Thuế & phí phục vụ</span>
                                        <span className="font-medium text-gray-900 dark:text-white">{taxAndFees.toLocaleString('vi-VN')} đ</span>
                                    </div>
                                </div>

                                <div className="pt-6 border-t border-gray-200 dark:border-gray-800 flex justify-between items-end">
                                    <div>
                                        <p className="text-xs text-gray-600 dark:text-gray-400 uppercase font-bold tracking-wider">Tổng cộng</p>
                                        <p className="text-2xl font-black text-primary">{total.toLocaleString('vi-VN')} đ</p>
                                    </div>
                                    <p className="text-[10px] text-gray-600 italic">Đã bao gồm VAT</p>
                                </div>

                                <button
                                    onClick={handleSubmit}
                                    disabled={loading}
                                    className="w-full bg-primary hover:bg-blue-600 text-white font-bold h-14 rounded-xl transition-all shadow-lg shadow-primary/20 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                                >
                                    {loading ? (
                                        <>
                                            <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                                            <span>Đang xử lý...</span>
                                        </>
                                    ) : (
                                        <>
                                            <span>Thanh toán ngay</span>
                                            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                                                <path d="M12 4l-1.41 1.41L16.17 11H4v2h12.17l-5.58 5.59L12 20l8-8z" />
                                            </svg>
                                        </>
                                    )}
                                </button>

                                <div className="flex justify-center gap-4 grayscale opacity-50">
                                    <div className="h-4 w-10 bg-gray-400 rounded-sm"></div>
                                    <div className="h-4 w-10 bg-gray-400 rounded-sm"></div>
                                    <div className="h-4 w-10 bg-gray-400 rounded-sm"></div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </main>
        </CustomerLayout>
    );
};

export default CheckoutPage;
