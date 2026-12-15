"use client"
import React, { useState } from "react";

export default function GalleryPage() {
  const [activeCard, setActiveCard] = useState(null);

  const bookIcon = (
    <svg className="w-6 h-6 sm:w-7 sm:h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={1.8}
        d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
      />
    </svg>
  );

  const wings = [
    {
      id: "religious",
      title: "রিলিজিয়াস উইং",
      subtitle: "Religious Wing",
      link: "/gallery/religious",
      accentGradient: "from-amber-400 via-orange-400 to-amber-500",
      glowColor: "rgba(245, 158, 11, 0.15)",
      borderColor: "border-amber-200 hover:border-amber-400/80",
      bgGradient: "from-amber-50/80 via-white to-orange-50/30",
      btnClass: "bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white shadow-amber-500/25",
      titleHover: "group-hover:text-amber-600",
    },
    {
      id: "social-welfare",
      title: "সোশ্যাল ওয়েলফেয়ার উইং",
      subtitle: "Social Welfare Wing",
      link: "/gallery/social-welfare",
      badgeText: "সামাজিক এনগেজমেন্ট",
      accentGradient: "from-sky-400 via-cyan-400 to-blue-500",
      glowColor: "rgba(6, 182, 212, 0.15)",
      borderColor: "border-sky-200 hover:border-sky-400/80",
      bgGradient: "from-sky-50/80 via-white to-cyan-50/30",
      btnClass: "bg-gradient-to-r from-sky-500 to-blue-600 hover:from-sky-600 hover:to-blue-700 text-white shadow-sky-500/25",
      titleHover: "group-hover:text-sky-600",
    },
    {
      id: "skill",
      title: "স্কিল ডেভেলপমেন্ট উইং",
      subtitle: "Skill Development Wing",
      link: "/gallery/skill",
      accentGradient: "from-emerald-400 via-teal-400 to-emerald-500",
      glowColor: "rgba(20, 184, 166, 0.15)",
      borderColor: "border-teal-200 hover:border-teal-400/80",
      bgGradient: "from-teal-50/80 via-white to-emerald-50/30",
      btnClass: "bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white shadow-emerald-500/25",
      titleHover: "group-hover:text-emerald-600",
    },
    {
      id: "library-research",
      title: "লাইব্রেরি এন্ড রিসার্চ উইং",
      subtitle: "Library & Research Wing",
      link: "/gallery/library-research",
      accentGradient: "from-violet-400 via-purple-400 to-violet-500",
      glowColor: "rgba(139, 92, 246, 0.15)",
      borderColor: "border-violet-200 hover:border-violet-400/80",
      bgGradient: "from-violet-50/80 via-white to-purple-50/30",
      btnClass: "bg-gradient-to-r from-violet-500 to-purple-600 hover:from-violet-600 hover:to-purple-700 text-white shadow-violet-500/25",
      titleHover: "group-hover:text-violet-600",
      
    },
    {
      id: "cultural-sports",
      title: "কালচারাল এন্ড স্পোর্টস উইং",
      subtitle: "Cultural & Sports Wing",
      link: "/gallery/cultural-sports",
      accentGradient: "from-rose-400 via-pink-400 to-rose-500",
      glowColor: "rgba(244, 63, 94, 0.15)",
      borderColor: "border-rose-200 hover:border-rose-400/80",
      bgGradient: "from-rose-50/80 via-white to-pink-50/30",
      btnClass: "bg-gradient-to-r from-rose-500 to-pink-600 hover:from-rose-600 hover:to-pink-700 text-white shadow-rose-500/25",
      titleHover: "group-hover:text-rose-600",
      icon: bookIcon,
    },
  ];

  return (
    <div
      id="gallery"
      className="font-banglaOnly relative min-h-[85vh] py-10 px-4 md:px-0 max-w-7xl mx-auto overflow-hidden flex flex-col justify-center select-none antialiased text-slate-900 rounded-3xl mt-6 mb-15 shadow-2xl shadow-slate-200/50"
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
          আমাদের বিভিন্ন উইং এর ফটো অ্যালবামের এক চমৎকার সংগ্রহ
        </p>
      </div>

      <div className="relative z-10 grid grid-cols-1 py-3 md:py-0 md:grid-cols-3 gap-6 sm:gap-8 p-1">
        {wings.map((wing) => (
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

              {/* Top Section: Titles */}
              <div>
                <h3 className={`text-xl sm:text-2xl font-extrabold text-slate-900 mb-2 transition-colors ${wing.titleHover}`}>
                  {wing.title}
                </h3>
                <h3 className={`text-xl sm:text-2xl font-extrabold text-slate-900 mb-2 transition-colors ${wing.titleHover}`}>
                  {wing.subtitle}
                </h3>
              </div>

              {/* Bottom Section: Button */}
              <div className="mt-8 pt-6 border-t border-slate-200/80 flex items-center justify-between gap-4">
                <a href={wing.link} className="w-full no-underline inline-block">
                  <div
                    className={`w-full inline-flex items-center justify-between font-bold text-xs rounded-2xl px-5 py-3.5 transition-all duration-300 shadow-md ${wing.btnClass} hover:shadow-lg active:scale-95 group/btn cursor-pointer`}
                  >
                    <span>ছবি দেখতে ক্লিক করুন</span>

                    {/* Animated Arrow Circle */}
                    <div className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center group-hover/btn:translate-x-1.5 transition-transform duration-300">
                      <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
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
        ))}
      </div>
    </div>
  );
}