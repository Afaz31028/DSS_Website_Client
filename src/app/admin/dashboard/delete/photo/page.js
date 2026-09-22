"use client"
import React, { useState } from "react";
export default function DeletePhoto() {
  const [activeCard, setActiveCard] = useState(null);

  const wings = [
    {
      id: "religious",
      title: "রিলিজিয়াস উইং",
      subtitle: "Religious Wing",
      description: "রিলিজিয়াস উইং এর সকল ছবি, এইখানে দেখুন",
      link: "/admin/dashboard/delete/photo/religious",
      badgeText: "নৈতিক ও ধর্মীয় শিক্ষা",
      accentGradient: "from-amber-400 via-orange-400 to-amber-500",
      glowColor: "rgba(245, 158, 11, 0.15)",
      borderColor: "border-amber-200 hover:border-amber-400/80",
      bgGradient: "from-amber-50/80 via-white to-orange-50/30",
      iconBg: "bg-amber-100 text-amber-700 border-amber-200/80",
      badgeBg: "bg-amber-100/80 text-amber-900 border-amber-200/60",
      btnClass: "bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white shadow-amber-500/25",
      icon: (
        <svg
          className="w-6 h-6 sm:w-7 sm:h-7"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.8}
            d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
          />
        </svg>
      )
    },
    {
      id: "social",
      title: "সোশ্যাল উইং",
      subtitle: "Social Wing",
      description: "সোশ্যাল উইং এর সকল ছবি, এইখানে দেখুন",
      link: "/admin/dashboard/delete/photo/social",
      badgeText: "সামাজিক এনগেজমেন্ট",
      accentGradient: "from-sky-400 via-cyan-400 to-blue-500",
      glowColor: "rgba(6, 182, 212, 0.15)",
      borderColor: "border-sky-200 hover:border-sky-400/80",
      bgGradient: "from-sky-50/80 via-white to-cyan-50/30",
      iconBg: "bg-sky-100 text-sky-700 border-sky-200/80",
      badgeBg: "bg-sky-100/80 text-sky-900 border-sky-200/60",
      btnClass: "bg-gradient-to-r from-sky-500 to-blue-600 hover:from-sky-600 hover:to-blue-700 text-white shadow-sky-500/25",
      icon: (
        <svg
          className="w-6 h-6 sm:w-7 sm:h-7"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.8}
            d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
          />
        </svg>
      )
    },
    {
      id: "welfare",
      title: "ওয়েলফেয়ার উইং",
      subtitle: "Welfare Wing",
      description: "ওয়েলফেয়ার উইং এর সকল ছবি, এইখানে দেখুন",
       link:"/admin/dashboard/delete/photo/welfare",
      badgeText: "মানবসেবা ও কল্যাণ",
      accentGradient: "from-emerald-400 via-teal-400 to-emerald-500",
      glowColor: "rgba(20, 184, 166, 0.15)",
      borderColor: "border-teal-200 hover:border-teal-400/80",
      bgGradient: "from-teal-50/80 via-white to-emerald-50/30",
      iconBg: "bg-teal-100 text-teal-700 border-teal-200/80",
      badgeBg: "bg-teal-100/80 text-teal-900 border-teal-200/60",
      btnClass: "bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white shadow-emerald-500/25",
      icon: (
        <svg
          className="w-6 h-6 sm:w-7 sm:h-7"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.8}
            d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.684a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
          />
        </svg>
      )
    }
  ];

  return (
    <div
      id="gallery"
      className="relative min-h-[85vh] py-16 max-w-7xl mx-auto overflow-hidden flex flex-col justify-center select-none antialiased text-slate-900 rounded-3xl my-6 shadow-2xl shadow-slate-200/50"
    >
      <div className="relative z-10 text-center pb-12 sm:pb-16 space-y-4">

        {/* Main Heading */}
        <h1 className="text-3xl font-black tracking-tight text-slate-900">
          ডিএসএস'র{" "}
          <span className="relative inline-block text-amber-600">
            গ্যালারি
            {/* SVG Dynamic Underline Curve */}
            <svg
              className="absolute -bottom-2 left-0 w-full h-3.5 text-amber-500"
              viewBox="0 0 100 20"
              preserveAspectRatio="none"
            >
              <path
                d="M0 15 Q 50 0 100 15"
                fill="transparent"
                stroke="currentColor"
                strokeWidth="4"
                strokeLinecap="round"
              />
            </svg>
          </span>
        </h1>

        <p className="max-w-xl mx-auto text-sm sm:text-base text-slate-600 font-medium leading-relaxed">
          আমাদের বিভিন্ন শাখার ফটো অ্যালবামের এক চমৎকার সংগ্রহ
        </p>
      </div>

      {}
      <div className="relative z-10 grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 p-1">
        {wings.map((wing) => {
          return (
            <div
              key={wing.id}
              onMouseEnter={() => setActiveCard(wing.id)}
              onMouseLeave={() => setActiveCard(null)}
              className="group relative rounded-3xl transition-all duration-500 hover:-translate-y-2 flex flex-col justify-between"
            >

              {/* Glassmorphic White Card Container */}
              <div
                className={`relative h-full p-6 sm:p-8 rounded-3xl bg-white/85 backdrop-blur-xl border ${wing.borderColor} shadow-xl shadow-slate-200/70 hover:shadow-2xl hover:shadow-slate-300/80 transition-all duration-300 flex flex-col justify-between overflow-hidden`}
              >
                {/* Ambient Corner Light Highlight */}
                <div
                  className={`absolute -top-16 -right-16 w-36 h-36 bg-gradient-to-bl ${wing.accentGradient} opacity-15 group-hover:opacity-35 rounded-full blur-2xl transition-all duration-500 pointer-events-none group-hover:scale-150`}
                />

                {/* Top Section: Header, Icon & Badge */}
                <div>
                  <div className="flex items-center justify-between mb-6">
                    {/* Icon Container */}
                    <div
                      className={`w-13 h-13 sm:w-14 sm:h-14 rounded-2xl ${wing.iconBg} border flex items-center justify-center shadow-sm group-hover:scale-110 group-hover:rotate-3 transition-transform duration-300`}
                    >
                      {wing.icon}
                    </div>

                    {/* Wing Tag Badge */}
                    <span className={`text-[11px] font-bold px-3 py-1 rounded-full ${wing.badgeBg} border shadow-2xs`}>
                      {wing.badgeText}
                    </span>
                  </div>

                  {/* Bengali Wing Title */}
                  <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900 mb-2 group-hover:text-amber-600 transition-colors">
                    {wing.title}
                  </h3>

                  {/* Wing Description */}
                  <p className="text-sm leading-relaxed text-slate-600 font-normal">
                    {wing.description}
                  </p>
                </div>

                {}
                <div className="mt-8 pt-6 border-t border-slate-200/80 flex items-center justify-between gap-4">
                  <a
                    href={wing.link}
                    className="w-full no-underline inline-block"
                  >
                    <div
                      className={`w-full inline-flex items-center justify-between font-bold text-xs rounded-2xl px-5 py-3.5 transition-all duration-300 shadow-md ${wing.btnClass} hover:shadow-lg active:scale-95 group/btn cursor-pointer`}
                    >
                      <span>গ্যালারি ওপেন করুন</span>

                      {/* Animated Arrow Circle */}
                      <div className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center group-hover/btn:translate-x-1.5 transition-transform duration-300">
                        <svg
                          className="w-3.5 h-3.5"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2.5}
                            d="M14 5l7 7m0 0l-7 7m7-7H3"
                          />
                        </svg>
                      </div>
                    </div>
                  </a>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}