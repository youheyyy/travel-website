import React from 'react';

export const StatsSection: React.FC = () => {
    const stats = [
        { value: '50+', label: 'Quốc gia' },
        { value: '10k+', label: 'Khách hàng hài lòng' },
        { value: '15+', label: 'Năm kinh nghiệm' },
        { value: '200+', label: 'Đối tác toàn cầu' }
    ];

    return (
        <section className="border-y border-slate-200 dark:border-slate-800 bg-background-light dark:bg-slate-950 py-12">
            <div className="mx-auto max-w-6xl px-4 md:px-10">
                <div className="grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-8">
                    {stats.map((stat, index) => (
                        <div key={index} className="flex flex-col items-center gap-2 rounded-lg p-4 text-center">
                            <p className="text-3xl font-black text-primary md:text-4xl">{stat.value}</p>
                            <p className="text-sm font-medium text-slate-600 dark:text-slate-400">{stat.label}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};
