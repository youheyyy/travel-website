import React from 'react';

export const HeroSection: React.FC = () => {
    return (
        <div className="w-full">
            <div className="@container">
                <div className="@[480px]:p-4">
                    <div
                        className="flex min-h-[320px] md:min-h-[400px] flex-col gap-6 bg-cover bg-center bg-no-repeat @[480px]:gap-8 @[480px]:rounded-lg items-center justify-center p-4 relative overflow-hidden"
                        style={{
                            backgroundImage: 'linear-gradient(rgba(0, 0, 0, 0.4) 0%, rgba(0, 0, 0, 0.6) 100%), url("https://lh3.googleusercontent.com/aida-public/AB6AXuAfPU90I21lKtsp34s6TCbIQhfXBpaLPtLz3VDcNfAhRh_L1BTVkpVhEH_y1_Lo9UFzPOuJoWcYaNUKAtbsEwJachh1diHr7M_7bqF5hVOIF69vR4ZjqrBqpIQz_tW4hVxLA-5B3cxndKZy5zXNn-81l4_yL26BjtT7fj2mRXmX_zH7Or2ucZX6EVzD46HgU8GL5fpTupCAt1-Vr7t4mVXm0HX3F1yjrg09QpGvmIvKyjseGHnbA3s8y2uPNt_jD3deXv7lMuj-rqcv")'
                        }}
                    >
                        <div className="flex flex-col gap-2 text-center max-w-[800px] z-10">
                            <h1 className="text-white text-4xl font-black leading-tight tracking-[-0.033em] @[480px]:text-5xl @[480px]:font-black @[480px]:leading-tight @[480px]:tracking-[-0.033em]">
                                Liên hệ với chúng tôi
                            </h1>
                            <h2 className="text-white text-base font-normal leading-normal @[480px]:text-lg opacity-90">
                                Chúng tôi luôn sẵn sàng lắng nghe và hỗ trợ bạn trong mọi hành trình. Đừng ngần ngại
                                liên hệ nếu bạn cần giúp đỡ.
                            </h2>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};
