import React from 'react';

export const TeamSection: React.FC = () => {
    const teamMembers = [
        {
            name: 'Nguyễn Văn A',
            position: 'Founder & CEO',
            description: '15 năm kinh nghiệm điều hành du lịch quốc tế.',
            image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuACKQqVZGuf7Xa6fngQiUi0_EAxbX5pzQafI6ExYHPcgMa8mXIgYKCjBPqF7f_e9PaUyLKeGRFExJR2Exsyd7TVga8MF7sSj5KcA5AclBHHY1-L4mvK7_DGPekxkjyXfjk37rUeeREETTALS61wEJ-j2B0SIa2eCatX28Ew5oOyilIEUtaiqCV0CGSdUL8MOyMcmuwOMC0i0l3lPR34A9AnhJGKDW8fMdT0HuR-EkVACxeaZBV9LAGHStsMP3P4jUgByZsAYnb-wVsQ'
        },
        {
            name: 'Trần Thị B',
            position: 'Giám đốc Vận hành',
            description: 'Chuyên gia về logistic và trải nghiệm khách hàng.',
            image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBnRKiJmNyrmdQrS8hy6aerYoyNG72Q8CEGMnUVXYamfDb7ui0Q85t1-auNdCZSF99rwWQxePKy5wT34shnhULmZ-0qNp-voqINFZDMaH63Xk9EQFdpISJGQ3oXVzdkPHDpDoL6wJG7Po9JWJ2h5p6Z1OtUBSC-nNzfdyPtJeMT6g0SXctiiW06MTBaMPorwiYIPZCqOkbYNNrwbCS-4U2INRdzIbIy_sup6Ir5v5yT1CB18E8ADDTckYAHu8La4Y3aC7TPMe16rlMD'
        },
        {
            name: 'Lê Văn C',
            position: 'Trưởng nhóm Hướng dẫn viên',
            description: 'Người kể chuyện với vốn hiểu biết văn hóa sâu rộng.',
            image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAlKKPSOmtJ4r9hlGLiYXvGys_ulymgCtJ7G1M-z7GMJb7zlFSgkJPgGJ1Mkn5pxZOZm5-6FbrbW9DB-4LuCLoQiFRLfxOOtsl3y7yBMyF6Pkqz1qMwrIg94iflGEICC62KqHwkjrkyXVsGYc_2tHqOfkxdZtfeSBo9R2olZ-SxCsGrrZGFllbCv1LbvhH7oNNp644Iz4_XX_kjDkMM_4PQTuegDwwRVkxbZL_hzjSGYYl5nSJYC5VZzBwL0mOnyTiFUCEn5_bTDvM-'
        },
        {
            name: 'Phạm Thị D',
            position: 'Giám đốc Marketing',
            description: 'Sáng tạo nội dung và kết nối cộng đồng du lịch.',
            image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCXMmU4qc5bSlijxV3vLpTPYJPWf_kZmbWBVLUEfGrCdPa9khGs4Gx9BhTxXiWCdSXQ2Sc7-CuNRSgFLYcatnvpf0pCNw5pEvLkXxdRonGo4y_mZgh_AqMptGkq3c48qlaNv7ajQNcL1iZCMFVvP39ZGWmVPtxIkBQAzWHMyj8yc13DU-XCETmoyHINUYCrmRV6au18_56VrJgzTIbqXftr047MyukUYkkktnJVR59XUnjHNfJn1GK04aC6ZSa0zYmtNY8pQf3V-0cr'
        }
    ];

    return (
        <section className="bg-white dark:bg-slate-900 py-16 px-4 md:px-10">
            <div className="mx-auto max-w-6xl">
                <div className="mb-10 text-center">
                    <h2 className="text-3xl font-bold text-slate-900 dark:text-white">Đội Ngũ Lãnh Đạo</h2>
                    <p className="mt-2 text-slate-600 dark:text-slate-400">
                        Những người dẫn đường tận tâm và giàu kinh nghiệm
                    </p>
                </div>
                <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
                    {teamMembers.map((member, index) => (
                        <div key={index} className="group flex flex-col items-center text-center">
                            <div className="mb-4 h-48 w-48 overflow-hidden rounded-full border-4 border-slate-100 dark:border-slate-800 shadow-sm">
                                <img
                                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-110"
                                    src={member.image}
                                    alt={member.name}
                                />
                            </div>
                            <h3 className="text-lg font-bold text-slate-900 dark:text-white">{member.name}</h3>
                            <p className="text-sm font-medium text-primary">{member.position}</p>
                            <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">{member.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};
