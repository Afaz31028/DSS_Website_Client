"use client";

import React from "react";
import {
  BookOpen,
  HeartHandshake,
  Leaf,
  Users,
  CheckCircle2,
} from "lucide-react";

const AboutUs = () => {
  const wings = [
    {
      icon: BookOpen,
      title: "রিলিজিয়াস উইং",
      description:
        "ঈদে মিলাদুন্নবী (সা.), শবে বরাত, আশুরা, সেমিনার ও ইফতার মাহফিলসহ বিভিন্ন ধর্মীয় ও শিক্ষামূলক আয়োজন।",
      badge: "রিলিজিয়াস",
      color: "from-amber-500 to-orange-500",
      bgLight: "bg-amber-50 dark:bg-amber-950/20",
      border: "border-amber-200 dark:border-amber-900/40",
      textColor: "text-amber-600 dark:text-amber-400",
    },
    {
      icon: Leaf,
      title: "সোশ্যাল উইং",
      description:
        "বৃক্ষরোপণ কর্মসূচি, সামাজিক ও নৈতিক অবক্ষয় রোধে সেমিনার এবং মাদকবিরোধী সচেতনতামূলক ক্যাম্পেইন।",
      badge: "সোশ্যাল",
      color: "from-emerald-500 to-teal-600",
      bgLight: "bg-emerald-50 dark:bg-emerald-950/20",
      border: "border-emerald-200 dark:border-emerald-900/40",
      textColor: "text-emerald-600 dark:text-emerald-400",
    },
    {
      icon: HeartHandshake,
      title: "ওয়েলফেয়ার উইং",
      description:
        "শীতবস্ত্র বিতরণ, ইফতার ও খাবার বিতরণ এবং অসহায় মানুষের মাঝে অর্থসহায়তাসহ মানবিক কার্যক্রম।",
      badge: "ওয়েলফেয়ার",
      color: "from-blue-500 to-indigo-600",
      bgLight: "bg-blue-50 dark:bg-blue-950/20",
      border: "border-blue-200 dark:border-blue-900/40",
      textColor: "text-blue-600 dark:text-blue-400",
    },
  ];

  return (
    <section
      id="about-us"
      className="relative overflow-hidden bg-slate-50 dark:bg-slate-950 py-20 sm:pt-5 sm:pb-10 select-none"
    >
      {/* Background Glows */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-32 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full blur-3xl" />
        <div className="absolute top-1/3 -left-32 h-80 w-80 rounded-full bg-emerald-400/10 blur-3xl" />
        <div className="absolute bottom-0 -right-32 h-80 w-80 rounded-full bg-blue-400/10 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mx-auto mb-14 max-w-3xl text-center">
          <h1 className="text-2xl md:text-3xl font-black underline text-slate-900 dark:text-white tracking-tight">
            আমাদের <span className="text-amber-500">কার্যক্রমসমূহ</span>
          </h1>

          <p className="mt-4 text-base leading-8 text-slate-600 sm:text-lg dark:text-slate-400">
            ধর্মীয় মূল্যবোধ, সামাজিক দায়িত্ববোধ ও মানবিকতার সমন্বয়ে একটি
            সুন্দর ও সচেতন সমাজ গড়ার প্রত্যয়ে আমাদের পথচলা।
          </p>
        </div>

        {/* Main Banner Card */}
        <div className="relative overflow-hidden rounded-[2.5rem] border border-slate-200/80 bg-white shadow-2xl dark:border-slate-800 dark:bg-slate-900">
          <div className="h-2 w-full bg-gradient-to-r from-amber-500 via-emerald-500 to-blue-500" />

          <div className="grid lg:grid-cols-[1.1fr_0.9fr]">
            {/* Left Content */}
            <div className="p-7 sm:p-10 lg:p-12">
              <div className="mb-6 flex items-center gap-4">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-amber-400 to-orange-500 text-white shadow-lg shadow-amber-500/20">
                  <Users className="h-7 w-7" />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-slate-900 sm:text-2xl dark:text-white">
                    ডিভাইন স্পেকট্রাম সাস্ট
                  </h2>
                  <p className="mt-0.5 text-xs font-semibold tracking-wide text-slate-500 dark:text-slate-400">
                    Divine Spectrum SUST — DSS
                  </p>
                </div>
              </div>

              <div className="space-y-4 text-[15px] leading-8 text-slate-600 sm:text-base dark:text-slate-300">
                <p>
                  <strong className="font-bold text-slate-900 dark:text-white">
                    ডিভাইন স্পেকট্রাম সাস্ট (DSS)
                  </strong>{" "}
                  সাস্টের শিক্ষার্থীদের দ্বারা পরিচালিত একটি ধর্মীয়, সামাজিক ও
                  মানবিক সংগঠন। মহানবী হযরত মুহাম্মদ (সা.)-এর জীবনাদর্শ ও ইসলামী
                  মূল্যবোধকে ধারণ করে সমাজের মানুষের মধ্যে নৈতিকতা, মানবিকতা,
                  সচেতনতা ও পারস্পরিক সহযোগিতার চেতনা গড়ে তোলাই ডিএসএসের অন্যতম
                  লক্ষ্য।
                </p>

                <p>
                  ২০২৩ সালের ১ জুলাই ১৮ জন সদস্য নিয়ে ডিভাইন স্পেকট্রাম সাস্টের
                  যাত্রা শুরু হয়। সংগঠনের কার্যক্রম পরিচালনায় রয়েছে ২৫
                  সদস্যের একটি কার্যনির্বাহী কমিটি এবং দিকনির্দেশনা ও পরামর্শ
                  প্রদানের জন্য রয়েছে ৭ সদস্যবিশিষ্ট একটি অ্যাডভাইজরি কমিটি।
                </p>

                <p>
                  মূলত তিনটি উইং—{" "}
                  <span className="font-bold text-amber-600 dark:text-amber-400">
                    রিলিজিয়াস
                  </span>
                  ,{" "}
                  <span className="font-bold text-emerald-600 dark:text-emerald-400">
                    সোশ্যাল
                  </span>{" "}
                  ও{" "}
                  <span className="font-bold text-blue-600 dark:text-blue-400">
                    ওয়েলফেয়ার
                  </span>{" "}
                  —এর মাধ্যমে ডিএসএস তার কার্যক্রম পরিচালনা করে।
                </p>
              </div>
            </div>

            {/* Right Stats Grid */}
            <div className="relative flex items-center bg-slate-50/80 p-7 sm:p-10 lg:p-12 dark:bg-slate-950/60">
              <div className="grid w-full grid-cols-2 gap-4">
                <div className="rounded-2xl border border-slate-200 bg-white p-6 transition-all hover:-translate-y-1 hover:shadow-lg">
                  <p className="text-3xl font-black text-amber-500">২০২৩</p>
                  <p className="mt-2 text-sm font-semibold text-slate-600 dark:text-slate-400">
                    প্রতিষ্ঠাকাল
                  </p>
                </div>

                <div className="rounded-2xl border border-slate-200 bg-white p-6 transition-all hover:-translate-y-1 hover:shadow-lg">
                  <p className="text-3xl font-black text-emerald-500">২৫+</p>
                  <p className="mt-2 text-sm font-semibold text-slate-600 dark:text-slate-400">
                    কার্যনির্বাহী সদস্য
                  </p>
                </div>

                <div className="rounded-2xl border border-slate-200 bg-white p-6 transition-all hover:-translate-y-1 hover:shadow-lg">
                  <p className="text-3xl font-black text-blue-500">৭</p>
                  <p className="mt-2 text-sm font-semibold text-slate-600 dark:text-slate-400">
                    অ্যাডভাইজরি সদস্য
                  </p>
                </div>

                <div className="rounded-2xl border border-slate-200 bg-white p-6 transition-all hover:-translate-y-1 hover:shadow-lg">
                  <p className="text-3xl font-black text-orange-500">৩</p>
                  <p className="mt-2 text-sm font-semibold text-slate-600 dark:text-slate-400">
                    মূল উইং
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Wing Cards Grid */}
          <div className="border-t border-slate-200 bg-slate-50/40 p-7 sm:p-10 lg:p-12 dark:border-slate-800 dark:bg-slate-950/30">
            <h3 className="mb-8 text-center text-xl font-bold text-slate-900 sm:text-2xl dark:text-white">
              আমাদের মূল ৩টি{" "}
              <span className="text-amber-500">কার্যক্রমের উইং</span>
            </h3>

            <div className="grid gap-6 md:grid-cols-3">
              {wings.map((wing, idx) => {
                const Icon = wing.icon;
                return (
                  <div
                    key={idx}
                    className={`group relative rounded-2xl border ${wing.border} ${wing.bgLight} p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl`}
                  >
                    <div
                      className={`mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-r ${wing.color} text-white shadow-md`}
                    >
                      <Icon className="h-6 w-6" />
                    </div>
                    <span
                      className={`text-xs font-bold uppercase ${wing.textColor}`}
                    >
                      {wing.badge}
                    </span>
                    <h4 className="mt-1 text-lg font-bold text-slate-900 dark:text-white">
                      {wing.title}
                    </h4>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                      {wing.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Development / Skill Section */}
          <div className="group relative overflow-hidden rounded-2xl border border-slate-200/80 bg-slate-50/50 p-6 backdrop-blur-xl sm:p-10 lg:p-12 dark:border-slate-800/80 dark:bg-slate-900/40">
            {/* Modern background glow effect */}
            <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-blue-500/10 blur-3xl transition-all duration-700 group-hover:bg-amber-500/15 dark:bg-blue-600/10 dark:group-hover:bg-amber-500/10" />

            <div className="relative z-10 grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:items-center">
              <div>
                {/* Sleek Pill Badge */}
                <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-200/60 bg-blue-50/80 px-3.5 py-1 text-xs font-semibold text-blue-700 shadow-sm backdrop-blur-sm dark:border-blue-800/50 dark:bg-blue-950/40 dark:text-blue-300">
                  <span className="h-1.5 w-1.5 rounded-full bg-blue-500 animate-pulse" />
                  ইনডোর ও আউটডোর ইভেন্ট
                </span>

                {/* Main Title with subtle gradient text on dark mode */}
                <h3 className="mt-4 text-2xl font-black tracking-tight text-slate-900 sm:text-3xl dark:bg-gradient-to-r dark:from-white dark:via-slate-100 dark:to-slate-300 dark:bg-clip-text dark:text-transparent">
                  সদস্যদের দক্ষতা ও আত্মোন্নয়নমূলক আয়োজন
                </h3>
              </div>

              <div className="space-y-4">
                <p className="text-[15px] leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
                  ডিএসএস তার সদস্যদের ব্যক্তিগত ও সামাজিক দক্ষতা বৃদ্ধির জন্যও
                  বিভিন্ন আয়োজন করে থাকে।
                </p>

                {/* Modern Interactive Feature Tags */}
                <div className="flex flex-wrap gap-2.5 pt-1">
                  {[
                    "সফট স্কিল ডেভেলপমেন্ট ওয়ার্কশপ",
                    "নলেজ আড্ডা",
                    "সাংস্কৃতিক সন্ধ্যা",
                    "ফল উৎসব",
                    "স্পোর্টস ডে",
                  ].map((item, i) => (
                    <span
                      key={i}
                      className="group/chip inline-flex items-center gap-2.5 rounded-xl border border-slate-200/90 bg-white/90 px-4 py-2.5 text-xs font-semibold text-slate-700 shadow-[0_2px_8px_-2px_rgba(0,0,0,0.05)] backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-amber-400/80 hover:bg-gradient-to-r hover:from-amber-50/90 hover:to-orange-50/90 hover:text-amber-950 hover:shadow-lg hover:shadow-amber-500/10 dark:border-slate-800 dark:bg-slate-900/90 dark:text-slate-200 dark:hover:border-amber-500/50 dark:hover:from-amber-950/40 dark:hover:to-orange-950/40 dark:hover:text-amber-200 dark:hover:shadow-amber-500/5"
                    >
                      <div className="flex h-5 w-5 items-center justify-center rounded-md bg-emerald-500/10 text-emerald-600 transition-all duration-300 group-hover/chip:rotate-12 group-hover/chip:bg-amber-500/20 group-hover/chip:text-amber-600 dark:bg-emerald-500/20 dark:text-emerald-400 dark:group-hover/chip:text-amber-400">
                        <CheckCircle2 className="h-3.5 w-3.5" />
                      </div>
                      <span>{item}</span>
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Closing Statement */}
          <div className="border-t border-slate-200 bg-gradient-to-br from-amber-50/60 via-white to-emerald-50/60 p-4 text-center sm:p-5 dark:border-slate-800 dark:from-amber-950/20 dark:via-slate-900 dark:to-emerald-950/20">
            <p className="mx-auto mt-3 max-w-4xl text-base font-semibold leading-8 text-slate-800 sm:text-sm dark:text-slate-200">
              ধর্মীয় মূল্যবোধ, সামাজিক দায়িত্ববোধ ও মানবিকতার সমন্বয়ে একটি
              সুন্দর, নৈতিক ও সচেতন সমাজ গঠনের লক্ষ্যে ডিভাইন স্পেকট্রাম সাস্ট
              তার কার্যক্রম অব্যাহত রেখে এগিয়ে যাচ্ছে।
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutUs;
