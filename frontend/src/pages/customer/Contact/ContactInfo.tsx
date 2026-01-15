import React from 'react';

export const ContactInfo: React.FC = () => {
    return (
        <div className="bg-[#f0f2f4] dark:bg-[#1e293b] rounded-xl p-6 md:p-8 flex flex-col gap-6">
            <div>
                <h3 className="text-[#111418] dark:text-white text-xl font-bold leading-tight mb-2">
                    Thông tin liên hệ
                </h3>
                <p className="text-[#617589] dark:text-[#9ba1a6] text-sm leading-relaxed">
                    Kết nối trực tiếp với chúng tôi qua các kênh sau đây.
                </p>
            </div>
            <div className="flex flex-col gap-6">
                <div className="flex items-start gap-4">
                    <div className="flex items-center justify-center size-10 rounded-full bg-white dark:bg-[#293038] text-primary shadow-sm shrink-0">
                        <span className="material-symbols-outlined">location_on</span>
                    </div>
                    <div>
                        <h4 className="text-[#111418] dark:text-white font-bold text-sm">Địa chỉ trụ sở</h4>
                        <p className="text-[#617589] dark:text-[#d0d3d6] text-sm mt-1">
                            123 Đường Du Lịch, Quận 1<br />TP. Hồ Chí Minh, Việt Nam
                        </p>
                    </div>
                </div>
                <div className="flex items-start gap-4">
                    <div className="flex items-center justify-center size-10 rounded-full bg-white dark:bg-[#293038] text-primary shadow-sm shrink-0">
                        <span className="material-symbols-outlined">call</span>
                    </div>
                    <div>
                        <h4 className="text-[#111418] dark:text-white font-bold text-sm">Hotline 24/7</h4>
                        <a
                            href="tel:19001234"
                            className="text-primary hover:underline text-sm mt-1 block font-medium"
                        >
                            1900 1234
                        </a>
                    </div>
                </div>
                <div className="flex items-start gap-4">
                    <div className="flex items-center justify-center size-10 rounded-full bg-white dark:bg-[#293038] text-primary shadow-sm shrink-0">
                        <span className="material-symbols-outlined">mail</span>
                    </div>
                    <div>
                        <h4 className="text-[#111418] dark:text-white font-bold text-sm">Email hỗ trợ</h4>
                        <a
                            href="mailto:support@travelsite.com"
                            className="text-primary hover:underline text-sm mt-1 block font-medium"
                        >
                            support@travelsite.com
                        </a>
                    </div>
                </div>
            </div>
            <hr className="border-t border-[#dbe0e6] dark:border-[#3e4a56] my-2" />
            <div>
                <h4 className="text-[#111418] dark:text-white font-bold text-sm mb-4">Mạng xã hội</h4>
                <div className="flex gap-3">
                    <a
                        href="#"
                        className="size-10 flex items-center justify-center rounded-lg bg-white dark:bg-[#293038] text-[#617589] dark:text-white hover:text-primary dark:hover:text-primary transition-colors shadow-sm"
                    >
                        <svg aria-hidden="true" className="size-5" fill="currentColor" viewBox="0 0 24 24">
                            <path
                                clipRule="evenodd"
                                d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z"
                                fillRule="evenodd"
                            />
                        </svg>
                    </a>
                    <a
                        href="#"
                        className="size-10 flex items-center justify-center rounded-lg bg-white dark:bg-[#293038] text-[#617589] dark:text-white hover:text-primary dark:hover:text-primary transition-colors shadow-sm"
                    >
                        <svg aria-hidden="true" className="size-5" fill="currentColor" viewBox="0 0 24 24">
                            <path
                                clipRule="evenodd"
                                d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.416 1.363.465 2.427.048 1.067.06 1.407.06 4.123v.08c0 2.643-.012 2.987-.06 4.043-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.153 1.772 4.902 4.902 0 01-1.772 1.153c-.636.247-1.363.416-2.427.465-1.067.048-1.407.06-4.123.06h-.08c-2.643 0-2.987-.012-4.043-.06-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 01-1.772-1.153 4.902 4.902 0 01-1.153-1.772c-.247-.636-.416-1.363-.465-2.427-.047-1.024-.06-1.379-.06-3.808v-.63c0-2.43.013-2.784.06-3.808.049-1.064.218-1.791.465-2.427a4.902 4.902 0 011.153-1.772 4.902 4.902 0 011.772-1.153c.636-.247 1.363-.416 2.427-.465 1.067-.047 1.409-.06 3.809-.06zm1.49 2.956H8.818c-2.67 0-4.593.456-6.037 1.902S.878 9.76.878 12.432v.003c0 2.668.455 4.59 1.902 6.035 1.444 1.446 3.366 1.902 6.036 1.902h1.385c2.67 0 4.593-.456 6.037-1.902 1.447-1.444 1.903-3.366 1.903-6.035v-.003c0-2.668-.456-4.59-1.903-6.035-1.444-1.446-3.367-1.902-6.037-1.902zM12 7.007c2.761 0 5 2.239 5 5 0 2.761-2.239 5-5 5-2.761 0-5-2.239-5-5 0-2.761 2.239-5 5-5zm0 2.138a2.863 2.863 0 100 5.726 2.863 2.863 0 000-5.726zM17.842 5.09a1.068 1.068 0 100 2.136 1.068 1.068 0 000-2.136z"
                                fillRule="evenodd"
                            />
                        </svg>
                    </a>
                </div>
            </div>
        </div>
    );
};
