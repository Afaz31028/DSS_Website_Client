"use client";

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
    <div className="w-full font-banglaOnly bg-slate-50 py-8 md:pt-8 md:pb-12 text-slate-800">
      {/* Notice Bar */}
      <div className="max-w-7xl mx-auto px-3 sm:px-4 mb-4 md:my-6">
        <div className="flex items-center bg-white border border-slate-800 rounded-xl overflow-hidden shadow-md">
          <span className="bg-amber-400 text-black font-extrabold text-xs md:text-sm px-3 md:px-4 py-2 md:py-2.5 shrink-0 z-10 tracking-wide">
            নোটিশ
          </span>

          <Marquee
            speed={45}
            gradient={false}
            className="py-2 text-xs sm:text-sm text-black font-medium"
          >
            {notice}&nbsp;&nbsp;&nbsp;&nbsp;
          </Marquee>
        </div>
      </div>

      {/* Main Slider */}
      <div className="max-w-7xl mx-auto px-3 sm:px-4 pt-2 md:pt-4">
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
            className="rounded-2xl overflow-hidden shadow-xl border border-gray-200 [&_.swiper-pagination]:!top-2.5 [&_.swiper-pagination]:!bottom-auto"
          >
            {banner.map((item, index) => (
              <SwiperSlide key={item._id || index}>
                <div className="relative w-full h-[240px]  sm:h-[400px] md:h-[500px]">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="absolute inset-0 w-full h-full object-cover object-center"
                  />

                  {/* Dark Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent" />

                  <div className="absolute inset-x-0 bottom-0 bg-slate-900/80 backdrop-blur-md border-t border-slate-700/60 px-3 py-2 md:px-5 md:py-4">
                    <h2 className="text-sm sm:text-lg md:text-xl font-black text-amber-400 mb-0.5 md:mb-2 leading-snug line-clamp-1 md:line-clamp-none">
                      {item.title}
                    </h2>

                    <p className="text-slate-200 text-[11px] sm:text-sm md:text-base leading-snug md:leading-relaxed line-clamp-2 sm:line-clamp-3 md:line-clamp-none">
                      {item.description}
                    </p>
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