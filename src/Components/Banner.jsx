"use client";

import Image from "next/image";
import React, { useEffect, useState } from "react";
import Marquee from "react-fast-marquee";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";

const Banner = () => {
  const [notice, setNotice] = useState("");
  const [banner, setBanner] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [noticeRes, bannerRes] = await Promise.all([
          fetch(`${process.env.NEXT_PUBLIC_SERVER_URL}/admin/display-notice`),
          fetch(`${process.env.NEXT_PUBLIC_SERVER_URL}/admin/display-banner`),
        ]);

        if (!noticeRes.ok || !bannerRes.ok) throw new Error("Fetch failed");

        const noticeData = await noticeRes.json();
        const bannerData = await bannerRes.json();

        setNotice(noticeData[0]?.notice || "");
        setBanner(bannerData || []);
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };
    fetchData();
  }, []);

  return (
    <div className="w-full bg-slate-50 pt-8 pb-12 text-slate-800">
      {/* Notice Bar */}
      <div className="max-w-7xl mx-auto px-4 mb-6">
        <div className="flex items-center bg-slate-900 border border-slate-800 rounded-xl overflow-hidden shadow-md">
          <span className="bg-emerald-600 text-white font-extrabold text-xs md:text-sm px-4 py-2.5 shrink-0 z-10 tracking-wide">
            নোটিশ
          </span>

          <Marquee
            speed={45}
            gradient={false}
            className="py-2 text-sm text-slate-200 font-medium"
          >
            {notice}&nbsp;&nbsp;&nbsp;&nbsp;
          </Marquee>
        </div>
      </div>

      {/* Main Slider */}
      <div className="max-w-7xl mx-auto px-4 pt-4">
        {banner.length > 0 && (
          <Swiper
            key={banner.length}
            modules={[Autoplay, Pagination]}
            loop={banner.length > 1}
            speed={700}
            autoplay={{
              delay: 4500,
              disableOnInteraction: false,
            }}
            pagination={{
              clickable: true,
              dynamicBullets: true,
            }}
            slidesPerView={1}
            spaceBetween={0}
            className="rounded-2xl overflow-hidden shadow-xl border border-gray-200"
          >
            {banner.map((item, index) => (
              <SwiperSlide key={item._id || index}>
                <div className="relative w-full h-[320px] sm:h-[420px] md:h-[500px]">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="absolute inset-0 w-full h-full object-cover object-center"
                  />

                  {/* Dark Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/35 to-transparent" />

                  {/* Caption */}
                  <div className="absolute bottom-0 left-0 right-0 p-2 sm:p-3 md:p-2">
                    <div className="bg-slate-900/80 backdrop-blur-md border border-slate-700/60 rounded-xl p-4 md:p-2 shadow-2xl">
                      <h2 className="text-lg sm:text-lg md:text-xl font-black text-amber-400 mb-2 leading-tight">
                        {item.title}
                      </h2>

                      <p className="text-slate-200 text-xs sm:text-sm md:text-base leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        )}
      </div>
    </div>
  );
};

export default Banner;