import React from 'react';

export const MapSection: React.FC = () => {
    return (
        <div className="w-full px-4 md:px-10 pb-10 flex justify-center">
            <div className="w-full max-w-[1200px] h-[400px] rounded-xl overflow-hidden shadow-sm relative bg-[#e5e7eb] dark:bg-[#293038] group">
                <div
                    className="absolute inset-0 flex items-center justify-center bg-cover bg-center"
                    style={{
                        backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuCqUCwYwMDvs456CfCRPvTySj2Cfv4pNAs1ZQjfdjfPNVBI3KDILnsV2CZcqksTUbA69npLhRqmDelIbva8uYZ7pOKgHtseBzHpBOH2MFc1TtI7RYfuAejW6ptK65wBigXhtTVjRdvfoRJCU0PP_rvYJot1biH8gygxH7ITJUv8V9pwtuz7LQF3dPEt5ixhUKVF7jYbjaGJ2I_sZLR-XjJGcwAUaUrcga1x11BpdjOsYUxEiXm4cPDIAE3tOtYobJZFSljixcytk4Ol")'
                    }}
                >
                    {/* Overlay to simulate map UI look */}
                    <div className="absolute inset-0 bg-black/10" />
                    <div className="absolute bottom-4 left-4 bg-white dark:bg-[#101922] p-4 rounded-lg shadow-lg max-w-xs">
                        <div className="flex gap-3">
                            <div className="mt-1 text-red-500">
                                <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1, 'wght' 400, 'GRAD' 0, 'opsz' 24" }}>
                                    location_on
                                </span>
                            </div>
                            <div>
                                <h5 className="font-bold text-[#111418] dark:text-white text-sm">TravelSite HQ</h5>
                                <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                                    123 Đường Du Lịch, Quận 1, TP. HCM
                                </p>
                                <a href="#" className="text-primary text-xs font-bold mt-2 block hover:underline">
                                    Xem trên Google Maps
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};
