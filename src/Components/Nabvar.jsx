"use client"
import { Button } from '@heroui/react';
import Link from 'next/link';
import React from 'react';
import { FaHome} from 'react-icons/fa';
import { GrGallery } from 'react-icons/gr';
import { MdNotes, MdOutlineDescription } from 'react-icons/md';

const Nabvar = () => {

    const menus= [
        {name: "হোম",icon: <FaHome />, path: ""},
        {name: "কার্যকরী পরিষদ",icon: <MdNotes />,path: "#committee"},
        {name: "গ্যালারি",icon: <GrGallery />,path: "#gallery"},
        {name: "আমাদের সম্পর্কে",icon: <MdOutlineDescription />,path: "#about-us"},
        {name: "এডমিন",icon: <MdOutlineDescription />,path: "/login"},
    ]

    return (
        <div className='flex justify-between items-center px-8 lg:px-12 py-4 bg-slate-950 border-b border-slate-800 shadow-xl sticky top-0 z-50'>
            <div>
                <h1 className='text-3xl font-extrabold bg-gradient-to-r from-emerald-400 to-teal-200 bg-clip-text text-transparent tracking-widest'>
                    DSS
                </h1>
            </div>
            <div className='flex justify-center gap-4 items-center'>
                {
                    menus.map((item,index)=> (
                        <Link key={index} href={item.path}>
                            <li className='list-none border-r-5 border-amber-500 bg-gradient-to-r rounded-lg from-emerald-400 via-teal-400 to-emerald-500 font-bold flex justify-center gap-2 items-center text-sm px-2 py-1  transition-all duration-200 cursor-pointer'>
                                <p className='hover:text-black'>{item.icon}</p>
                                {item.name}
                            </li>
                        </Link>
                    ))
                }
            </div>
            <div>
                <Link
                    href="#contact"
                    className="block"
                  >
                    <Button className="h-8 w-full rounded-xl bg-gradient-to-r from-emerald-400 via-teal-400 to-emerald-500 font-bold text-slate-950 shadow-lg shadow-emerald-500/10 transition-all duration-300 hover:shadow-emerald-500/20">
                      <span className="flex items-center justify-center gap-2 text-xs">
                        যোগাযোগ করুন
                      </span>
                    </Button>
                  </Link>
            </div>
        </div>
    );
};

export default Nabvar;