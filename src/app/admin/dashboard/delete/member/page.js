import DeleteMemberPage from '@/Components/DeleteMemberPage';
import React from 'react';

const DeleteMember = async() => {
    const res = await fetch(`${process.env.NEXT_PUBLIC_SERVER_URL}/admin/display-member`);
    const data = await res.json();

    return (
        <div className='max-w-7xl mx-auto pt-6 pb-8'>
            <div>
                <h1 className="text-2xl md:text-3xl py-5 text-center font-black underline text-slate-900 dark:text-white">
          বর্তমান কার্যকরী পরিষদের <span className="text-amber-500">সদস্যবৃন্দ</span>
        </h1>
            </div>
            <div className='grid grid-cols-4 gap-5 gap-y-5'>
                {
                    data.map((member,index)=> <DeleteMemberPage key={index} member={member}></DeleteMemberPage>)
                }
            </div>
        </div>
    );
};

export default DeleteMember;