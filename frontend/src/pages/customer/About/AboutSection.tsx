import React from 'react';

export const AboutSection: React.FC = () => {
    return (
        <section className="bg-white dark:bg-slate-900 py-16 px-4 md:px-10 lg:px-20">
            <div className="mx-auto max-w-6xl">
                <div className="flex flex-col gap-10">
                    <div className="flex flex-col gap-4 text-center md:text-left">
                        <h2 className="text-3xl font-bold leading-tight text-slate-900 dark:text-white md:text-4xl">
                            Về Chúng Tôi
                        </h2>
                        <p className="max-w-3xl text-base font-normal leading-relaxed text-slate-600 dark:text-slate-300 md:text-lg">
                            Được thành lập vào năm 2010, TravelViet bắt đầu với niềm đam mê bất tận về việc khám phá
                            những vùng đất mới. Chúng tôi tin rằng du lịch không chỉ là đi lại, mà là sự kết nối sâu sắc
                            giữa con người, thiên nhiên và văn hóa bản địa.
                        </p>
                    </div>
                    <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
                        {/* Mission */}
                        <div className="flex flex-col gap-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 p-6 transition-shadow hover:shadow-md">
                            <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-blue-100 dark:bg-blue-900 text-primary">
                                <span className="material-symbols-outlined">public</span>
                            </div>
                            <div>
                                <h3 className="mb-2 text-xl font-bold text-slate-900 dark:text-white">Sứ Mệnh</h3>
                                <p className="text-sm text-slate-600 dark:text-slate-300">
                                    Kết nối các nền văn hóa và mang lại trải nghiệm chân thực, đáng nhớ nhất cho mọi du khách trên toàn thế giới.
                                </p>
                            </div>
                        </div>
                        {/* Vision */}
                        <div className="flex flex-col gap-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 p-6 transition-shadow hover:shadow-md">
                            <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-blue-100 dark:bg-blue-900 text-primary">
                                <span className="material-symbols-outlined">visibility</span>
                            </div>
                            <div>
                                <h3 className="mb-2 text-xl font-bold text-slate-900 dark:text-white">Tầm Nhìn</h3>
                                <p className="text-sm text-slate-600 dark:text-slate-300">
                                    Trở thành công ty du lịch bền vững hàng đầu tại Việt Nam và khu vực, tiên phong trong du lịch xanh.
                                </p>
                            </div>
                        </div>
                        {/* Core Values */}
                        <div className="flex flex-col gap-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 p-6 transition-shadow hover:shadow-md">
                            <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-blue-100 dark:bg-blue-900 text-primary">
                                <span className="material-symbols-outlined">favorite</span>
                            </div>
                            <div>
                                <h3 className="mb-2 text-xl font-bold text-slate-900 dark:text-white">Giá Trị Cốt Lõi</h3>
                                <p className="text-sm text-slate-600 dark:text-slate-300">
                                    Sự trung thực, niềm đam mê khám phá và luôn đặt sự an toàn, hài lòng của khách hàng lên hàng đầu.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};
