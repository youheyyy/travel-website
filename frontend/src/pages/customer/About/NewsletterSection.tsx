import React, { useState } from 'react';

export const NewsletterSection: React.FC = () => {
    const [email, setEmail] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // TODO: Implement newsletter subscription logic
        console.log('Newsletter subscription:', email);
        setEmail('');
    };

    return (
        <section className="bg-primary py-16 px-4 md:px-10 text-white">
            <div className="mx-auto flex max-w-4xl flex-col items-center text-center">
                <h2 className="mb-4 text-3xl font-bold md:text-4xl">Sẵn Sàng Cho Chuyến Đi Tiếp Theo?</h2>
                <p className="mb-8 text-lg opacity-90">
                    Đăng ký nhận bản tin để không bỏ lỡ các ưu đãi du lịch hấp dẫn nhất.
                </p>
                <form onSubmit={handleSubmit} className="flex w-full max-w-md flex-col gap-3 sm:flex-row">
                    <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="flex-1 rounded-lg border-none px-4 py-3 text-slate-900 focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-primary"
                        placeholder="Nhập email của bạn"
                        required
                    />
                    <button
                        type="submit"
                        className="rounded-lg bg-slate-900 px-6 py-3 font-bold text-white transition-colors hover:bg-slate-800"
                    >
                        Đăng ký
                    </button>
                </form>
            </div>
        </section>
    );
};
