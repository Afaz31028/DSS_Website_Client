import CardComnponent from '@/Components/CardComnponent';
import React from 'react';

const DeleteBanner = async() => {
    const res = await fetch(`${process.env.NEXT_PUBLIC_SERVER_URL}/admin/display-banner`);
    const data = await res.json();

    return (
        <div className='max-w-7xl mx-auto pt-6 pb-8'>
            <div>
                <h1 className="text-2xl md:text-3xl py-5 text-center font-black underline text-slate-900 dark:text-white">
          বর্তমান স্লাইডিং করা <span className="text-amber-500">ব্যানারসমুহ</span>
        </h1>
            </div>
            <div className='grid grid-cols-2 gap-5 gap-y-5'>
                {
                    data.map((banner,index)=> <CardComnponent key={index} banner={banner}></CardComnponent>)
                }
            </div>
        </div>
    );
};

export default DeleteBanner;