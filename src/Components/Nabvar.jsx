"use client"
import Link from 'next/link';
import React, { useState } from 'react';
import { FiMenu, FiX } from 'react-icons/fi';

const menus = [
    { name: "হোম", path: "/" },
    { name: "কার্যনির্বাহী পরিষদ", path: "/#committee" },
    { name: "গ্যালারি", path: "/#gallery" },
    { name: "আমাদের সম্পর্কে", path: "/#about-us" },
    { name: "এডমিন", path: "/login" },
];

const Nabvar = () => {
    const [open, setOpen] = useState(false);

    return (
        <header className='pointer-events-none sticky top-4 z-50 flex justify-center px-4 font-sans'>
            <nav className='pointer-events-auto relative w-320'>
                {/* Pill bar */}
                <div className='flex items-center justify-between p-1 gap-6 rounded-full bg-[#1f1f1f] shadow-[0_18px_30px_rgba(0,0,0,0.3)] lg:gap-12'>
                    <Link href="/" aria-label="হোম" className='flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white text-sm font-extrabold text-[#1f1f1f]'>
                        DSS
                    </Link>

                    <ul className='hidden items-center gap-10 lg:flex'>
                        {menus.map((item) => (
                            <li key={item.path}>
                                <Link href={item.path} className='whitespace-nowrap text-base text-white transition-colors hover:text-neutral-400'>
                                    {item.name}
                                </Link>
                            </li>
                        ))}
                    </ul>

                    <div className='flex items-center gap-2'>
                        <Link href="/#contact" className='whitespace-nowrap rounded-full bg-white px-5 py-3 text-sm font-medium text-[#1f1f1f] transition-colors hover:bg-neutral-200 lg:px-6 lg:text-base'>
                            যোগাযোগ করুন
                        </Link>
                        <button
                            type="button"
                            aria-label="মেনু"
                            aria-expanded={open}
                            onClick={() => setOpen(!open)}
                            className='flex h-11 w-11 items-center justify-center rounded-full text-2xl text-white lg:hidden'
                        >
                            {open ? <FiX /> : <FiMenu />}
                        </button>
                    </div>
                </div>

                {/* Mobile menu */}
                {open && (
                    <ul className='absolute inset-x-0 top-full mt-2 rounded-3xl bg-[#1f1f1f] p-3 shadow-xl lg:hidden'>
                        {menus.map((item) => (
                            <li key={item.path}>
                                <Link href={item.path} onClick={() => setOpen(false)} className='block rounded-full px-4 py-3 text-white hover:bg-white/10'>
                                    {item.name}
                                </Link>
                            </li>
                        ))}
                    </ul>
                )}
            </nav>
        </header>
    );
};

export default Nabvar;