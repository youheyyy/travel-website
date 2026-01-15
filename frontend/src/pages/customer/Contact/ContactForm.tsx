import React, { useState } from 'react';

export const ContactForm: React.FC = () => {
    const [formData, setFormData] = useState({
        fullName: '',
        email: '',
        phone: '',
        subject: 'Hỗ trợ đặt tour',
        message: ''
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // TODO: Implement contact form submission logic
        console.log('Contact form submitted:', formData);
        // Reset form
        setFormData({
            fullName: '',
            email: '',
            phone: '',
            subject: 'Hỗ trợ đặt tour',
            message: ''
        });
    };

    return (
        <div className="flex flex-col flex-1 bg-white dark:bg-[#101922] rounded-xl shadow-sm border border-[#e5e7eb] dark:border-[#293038] p-6 md:p-8">
            <div className="mb-6">
                <h2 className="text-[#111418] dark:text-white tracking-light text-[28px] font-bold leading-tight pb-2">
                    Gửi thắc mắc cho chúng tôi
                </h2>
                <p className="text-[#617589] dark:text-[#9ba1a6] text-sm">
                    Điền vào biểu mẫu bên dưới và chúng tôi sẽ phản hồi trong vòng 24 giờ.
                </p>
            </div>
            <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                <div className="flex flex-col md:flex-row gap-5">
                    <label className="flex flex-col flex-1">
                        <p className="text-[#111418] dark:text-white text-sm font-bold leading-normal pb-2">
                            Họ và tên
                        </p>
                        <input
                            type="text"
                            name="fullName"
                            value={formData.fullName}
                            onChange={handleChange}
                            className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg text-[#111418] dark:text-white focus:outline-0 focus:ring-2 focus:ring-primary/20 border border-[#dbe0e6] dark:border-[#3e4a56] bg-white dark:bg-[#1e293b] focus:border-primary h-12 placeholder:text-[#9ca3af] p-4 text-base font-normal leading-normal transition-all"
                            placeholder="Nhập họ tên của bạn"
                            required
                        />
                    </label>
                    <label className="flex flex-col flex-1">
                        <p className="text-[#111418] dark:text-white text-sm font-bold leading-normal pb-2">Email</p>
                        <input
                            type="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg text-[#111418] dark:text-white focus:outline-0 focus:ring-2 focus:ring-primary/20 border border-[#dbe0e6] dark:border-[#3e4a56] bg-white dark:bg-[#1e293b] focus:border-primary h-12 placeholder:text-[#9ca3af] p-4 text-base font-normal leading-normal transition-all"
                            placeholder="email@example.com"
                            required
                        />
                    </label>
                </div>
                <div className="flex flex-col md:flex-row gap-5">
                    <label className="flex flex-col flex-1">
                        <p className="text-[#111418] dark:text-white text-sm font-bold leading-normal pb-2">
                            Số điện thoại
                        </p>
                        <input
                            type="tel"
                            name="phone"
                            value={formData.phone}
                            onChange={handleChange}
                            className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg text-[#111418] dark:text-white focus:outline-0 focus:ring-2 focus:ring-primary/20 border border-[#dbe0e6] dark:border-[#3e4a56] bg-white dark:bg-[#1e293b] focus:border-primary h-12 placeholder:text-[#9ca3af] p-4 text-base font-normal leading-normal transition-all"
                            placeholder="Nhập số điện thoại"
                        />
                    </label>
                    <label className="flex flex-col flex-1">
                        <p className="text-[#111418] dark:text-white text-sm font-bold leading-normal pb-2">Chủ đề</p>
                        <select
                            name="subject"
                            value={formData.subject}
                            onChange={handleChange}
                            className="form-select flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg text-[#111418] dark:text-white focus:outline-0 focus:ring-2 focus:ring-primary/20 border border-[#dbe0e6] dark:border-[#3e4a56] bg-white dark:bg-[#1e293b] focus:border-primary h-12 p-4 text-base font-normal leading-normal transition-all appearance-none"
                        >
                            <option>Hỗ trợ đặt tour</option>
                            <option>Tư vấn điểm đến</option>
                            <option>Hợp tác</option>
                            <option>Khác</option>
                        </select>
                    </label>
                </div>
                <label className="flex flex-col flex-1">
                    <p className="text-[#111418] dark:text-white text-sm font-bold leading-normal pb-2">
                        Nội dung cần hỗ trợ
                    </p>
                    <textarea
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        className="form-textarea flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg text-[#111418] dark:text-white focus:outline-0 focus:ring-2 focus:ring-primary/20 border border-[#dbe0e6] dark:border-[#3e4a56] bg-white dark:bg-[#1e293b] focus:border-primary min-h-[140px] placeholder:text-[#9ca3af] p-4 text-base font-normal leading-normal transition-all"
                        placeholder="Hãy cho chúng tôi biết vấn đề của bạn..."
                    />
                </label>
                <button
                    type="submit"
                    className="mt-2 flex w-full cursor-pointer items-center justify-center overflow-hidden rounded-lg h-12 px-5 bg-primary hover:bg-blue-600 text-white text-base font-bold leading-normal tracking-[0.015em] transition-colors shadow-md hover:shadow-lg"
                >
                    <span className="truncate">Gửi tin nhắn ngay</span>
                </button>
            </form>
        </div>
    );
};
