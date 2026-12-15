"use client";

import React, { useEffect, useState } from 'react';
import Marquee from 'react-fast-marquee';

const Committee = () => {

  const [member, setMember] = useState([]);
  
  useEffect(() => {
      const fetchMember = async () => {
          const response = await fetch(
            `${process.env.NEXT_PUBLIC_SERVER_URL}/admin/display-member`
          );
          const result = await response.json();
          setMember(result);
      };
      fetchMember();
    }, []);

  const superior = member.slice(0, 2);
  const junior = member.slice(2);

  return (
    <section className="font-sans max-w-7xl md:w-full mx-auto pt-8 pb-12 select-none" id='committee'>
      {/* Title */}
      <div className="text-center mb-10">
        <h1 className="text-2xl md:text-3xl font-black underline text-slate-900 dark:text-white">
          কার্যনির্বাহী <span className="text-amber-500">পরিষদ</span>
        </h1>
        <p className="mt-1 text-slate-500 font-semibold text-lg">(২০২৫-২০২৬)</p>
      </div>

      {/* Top Executives (Superior) - Fixed Size Image Cards with Name & Position Overlay */}
      <div className="flex flex-col justify-center gap-8 mb-12 md:flex-row items-center">
        {superior.map((member, index) => (
          <div
            key={index}
            className="group relative w-75 h-85 rounded-2xl overflow-hidden shadow-lg border border-slate-200 dark:border-slate-800 transition-all duration-300 hover:scale-105 hover:shadow-2xl bg-slate-900"
          >
            {/* Full Card Image */}
            <img
              src={member.image}
              alt={member.name}
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
            />

            {/* Bottom Gradient Overlay for Readability */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent opacity-80 group-hover:opacity-95 transition-opacity" />

            {/* Floating Glassmorphism Content Box */}
            <div className="absolute bottom-3 inset-x-3 p-3 rounded-xl bg-white/10 dark:bg-black/20 backdrop-blur-md border border-white/20 text-center transition-all duration-300 group-hover:border-amber-500/50">
              <h3 className="text-base font-bold text-white tracking-wide truncate">
                {member.name}
              </h3>
              <span className="inline-block mt-0.5 text-xs font-medium text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded-full border border-amber-500/20">
                {member.designation}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Junior Members - Continuous Horizontal Motion (No Scrollbar) */}
      <div className="w-full overflow-hidden">
        <Marquee
          speed={45}
          gradient={false}
          pauseOnHover={true}
          className="py-2"
        >
          {junior.map((member, index) => (
            <div key={index} className="px-3">
              <div className="group relative w-75 h-85 rounded-2xl overflow-hidden shadow-md border border-slate-200 dark:border-slate-800 transition-all duration-300 hover:scale-105 hover:shadow-xl bg-slate-900">
                {/* Image */}
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />

                {/* Bottom Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent opacity-80 group-hover:opacity-95 transition-opacity" />

                {/* Glassmorphism Info Overlay */}
                <div className="absolute bottom-2.5 inset-x-2.5 p-2.5 rounded-xl bg-white/10 dark:bg-black/20 backdrop-blur-md border border-white/20 text-center">
                  <h3 className="text-sm font-bold text-white tracking-wide truncate">
                    {member.name}
                  </h3>
                 <span className="inline-block mt-0.5 text-xs font-medium text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded-full border border-amber-500/20">
                {member.designation}
              </span>
                 <p className="text-[11px] font-medium text-amber-300 mt-0.5 truncate">
                        {member.description ? member.description : ""}
                        </p>
                </div>
              </div>
            </div>
          ))}
        </Marquee>
      </div>
    </section>
  );
};

export default Committee;