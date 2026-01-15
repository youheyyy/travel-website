import React from 'react';

export const HeroSection: React.FC = () => {
    return (
        <section className="relative flex flex-col justify-center overflow-hidden bg-slate-900 py-20 md:py-32">
            <div
                className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-60"
                style={{
                    backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuAUByLdNbv4c6s8uJSRJQpAA5qQKwbwJHvTFbrE4MaUqyLI3breDjyUCfcePSjt_0wOhgoxsKO9prTtb7TICbW7P7pw4aKloSlPQnLKnXWbUUg5QXbntXHQtg2RjO_EhUMV0dX3aapZ8a3JUf8dIIhrV6mUoFgxVGZwRz7W0QZEmKfOBT9aSeuKsFQV3MYmF_zP-QXBL0o81-lXnBy0qKCOi-ClOAjvxO8UZS8GwCRz4F1ybteFaK3vXVnrqPkbiz6BSW9mRrsok3JC")'
                }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
            <div className="relative z-10 mx-auto max-w-4xl px-4 text-center">
                <h1 className="mb-4 text-4xl font-black leading-tight tracking-tight text-white md:text-6xl lg:leading-[1.1]">
                    Mang Thế Giới Đến Tầm Tay Bạn
                </h1>
                <p className="mb-8 text-lg font-medium text-slate-200 md:text-xl">
                    Khám phá những điểm đến tuyệt vời và trải nghiệm văn hóa độc đáo cùng chúng tôi. Chúng tôi kiến tạo
                    những hành trình không thể nào quên.
                </p>
                <button className="inline-flex h-12 items-center justify-center rounded-lg bg-primary px-8 text-base font-bold text-white shadow-lg transition-transform hover:scale-105 hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2">
                    Bắt đầu hành trình
                </button>
            </div>
        </section>
    );
};
