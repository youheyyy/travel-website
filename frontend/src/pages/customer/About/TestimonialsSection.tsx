import React from 'react';

export const TestimonialsSection: React.FC = () => {
    const testimonials = [
        {
            rating: 5,
            text: '"Chuyến đi Hà Giang tuyệt vời nhất đời tôi! Cảm ơn TravelViet đã lo chu đáo từ A đến Z. Hướng dẫn viên rất nhiệt tình và am hiểu."',
            name: 'Hoàng Minh',
            tour: 'Tour Hà Giang',
            avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBlP7fiN5BomO8WbI4PN26Q0MQ27VLTFBsgXPSy-9jfRNG2A1fstqLcMtL17V8iifzSgD7Mbul7bNrR1DnthM7C0nR4c9jhpVJOd4foGUmZITZ966CRTI_xiblVjK9DXNK_GeUDkURDvUWGQDFKyj4ZN9jv_m99KvSDIRTG5aHPExh_yFc1U-_-ybruMAl57wNPj99ZpQfXZEbOcFanWloOVeN1ug_7Hpfh9hqSLcbrLwU4X0vxncwIAfusPz7G9yD_7AsNoUsT1HFH'
        },
        {
            rating: 4.5,
            text: '"Dịch vụ rất chuyên nghiệp. Khách sạn đẹp, đồ ăn ngon. Gia đình mình đã có kỳ nghỉ hè đáng nhớ tại Đà Nẵng. Sẽ ủng hộ lần sau."',
            name: 'Lan Anh',
            tour: 'Tour Đà Nẵng',
            avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAV1G3k1G20fjVumVoNFPRd-NbilNWFX4FzDcZAsIraUmApYz1wJTnBR2BckYfnMTq9uPUEgerLjqBIXIZrxlbPwAQCEssEYmCgxcp-dGp_fDMTpKrQljfEkQla9alDX82Bf419CcPyA8Zez7b-REA2Lu-Z6MtQeH3S1FGA2ZsqbmBpSn9VAbJOpKT8651YcPIiDFEu-NwOv_TZw7SfgGsf6DaF4DRusWCSgScSh_YaIMxt0OwS-nkLyPOzcbpSifIe8h6BAetcJz8b'
        },
        {
            rating: 5,
            text: '"Mình đi tour Thái Lan 5 ngày 4 đêm. Mọi thứ đều vượt mong đợi. Giá cả hợp lý so với chất lượng dịch vụ nhận được."',
            name: 'Tuấn Kiệt',
            tour: 'Tour Thái Lan',
            avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBLk89MsWYwTFgpkbbNkzfhRSWBy15IUWMGLj08SDiQJ1Sb3nwUXynmK-HqmAZeUwjLsiUOoAHb-TVBEIIrH3hvjxJe_3xYlVjoq9Ltd4fY1KTivdsxt8PjtoK3ZX6ac6HLBZXt3m2LaSIYWUWgqcVY1wBo_PzwmIP0MY3p_UV-k2Py0yU0P6K6epBUu7QQxfEcvwiU-Uf6hkP14Q4cUvPk3MWfHFe3plyCHC50r5Vfzjb1cuHxEyjVy8s4_bx55c30njdtUerPaDyr'
        }
    ];

    const renderStars = (rating: number) => {
        const stars = [];
        const fullStars = Math.floor(rating);
        const hasHalfStar = rating % 1 !== 0;

        for (let i = 0; i < fullStars; i++) {
            stars.push(
                <span key={i} className="material-symbols-outlined fill-current text-sm">star</span>
            );
        }
        if (hasHalfStar) {
            stars.push(
                <span key="half" className="material-symbols-outlined fill-current text-sm">star_half</span>
            );
        }
        return stars;
    };

    return (
        <section className="bg-background-light dark:bg-slate-950 py-16 px-4 md:px-10">
            <div className="mx-auto max-w-6xl">
                <div className="mb-12 flex flex-col items-center justify-between gap-4 md:flex-row">
                    <div>
                        <h2 className="text-3xl font-bold text-slate-900 dark:text-white">Khách Hàng Nói Gì?</h2>
                        <p className="mt-2 text-slate-600 dark:text-slate-400">
                            Những chia sẻ chân thực từ những người đã trải nghiệm
                        </p>
                    </div>
                    <button className="flex items-center gap-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-4 py-2 text-sm font-bold text-slate-900 dark:text-white hover:bg-slate-50 dark:hover:bg-slate-700">
                        <span>Xem tất cả đánh giá</span>
                        <span className="material-symbols-outlined text-sm">arrow_forward</span>
                    </button>
                </div>
                <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
                    {testimonials.map((testimonial, index) => (
                        <div
                            key={index}
                            className="flex flex-col justify-between rounded-xl bg-white dark:bg-slate-900 p-6 shadow-sm border border-slate-100 dark:border-slate-800"
                        >
                            <div>
                                <div className="mb-4 flex text-yellow-400">
                                    {renderStars(testimonial.rating)}
                                </div>
                                <p className="mb-6 italic text-slate-700 dark:text-slate-300">
                                    {testimonial.text}
                                </p>
                            </div>
                            <div className="flex items-center gap-3">
                                <img
                                    className="h-10 w-10 rounded-full object-cover"
                                    src={testimonial.avatar}
                                    alt={testimonial.name}
                                />
                                <div>
                                    <p className="text-sm font-bold text-slate-900 dark:text-white">{testimonial.name}</p>
                                    <p className="text-xs text-slate-500">{testimonial.tour}</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};
