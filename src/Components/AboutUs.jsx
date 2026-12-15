"use client";

import React from "react";
import {
  BookOpen,
  HeartHandshake,
  Leaf,
  MoonStar,
  Lightbulb,
  Trophy
} from "lucide-react";
import Image from "next/image";

const AboutUs = () => {

  const person1 = "https://i.ibb.co.com/bMFV6HC0/483062430-3965634827016534-4293772202744308805-n.jpg"
  const person2 = "https://i.ibb.co.com/Gfx8nYGG/497912322-2378006072596726-2425226631801474816-n.jpg"

  const leadership = [
    { image: person1, name: "আব্দুল আহাদ সুমন", role: "আহবায়ক (১ম কমিটি)" },
    { image: person2, name: "রেজাউল করিম জুয়েল", role: "সদস্য সচিব (১ম কমিটি)" },
  ];

  const wings = [
    {
      icon: MoonStar,
      title: "রিলিজিয়াস উইং",
      description:
        "ঈদে মিলাদুন্নবী (সা.) উদযাপন, শবে বরাতে হালুয়া রুটি বিতরণ, শাহজালাল (রহ.) এর ওফাত বার্ষিকী পালন, ইসলামিক নলেজ সেমিনার ও ইফতার মাহফিলসহ বিভিন্ন ধর্মীয় ও শিক্ষামূলক আয়োজন",
      badge: "রিলিজিয়াস",
      color: "from-amber-500 to-orange-500",
      bgLight: "bg-amber-50 dark:bg-amber-950/20",
      border: "border-amber-200 dark:border-amber-900/40",
      textColor: "text-amber-600 dark:text-amber-400",
    },
    {
      icon: HeartHandshake,
      title: "সোশ্যাল ওয়েলফেয়ার উইং",
      description:
        "বৃক্ষরোপণ কর্মসূচি, সামাজিক ও নৈতিক অবক্ষয় রোধে সেমিনার এবং মানসিক স্বাস্থ্য সচেতনতামূলক সেমিনার, শীতবস্ত্র বিতরণ, অসুস্থ সাস্টিয়ানদের জন্য ফান্ড কালেকশন, জরুরী প্রয়োজনে ব্লাড ব্যাগ সংগ্রহ ইত্যাদি",
      badge: "সোশ্যাল ওয়েলফেয়ার",
      color: "from-emerald-500 to-teal-600",
      bgLight: "bg-emerald-50 dark:bg-emerald-950/20",
      border: "border-emerald-200 dark:border-emerald-900/40",
      textColor: "text-emerald-600 dark:text-emerald-400",
    },
    {
      icon: Lightbulb,
      title: "স্কিল ডেভেলপমেন্ট উইং",
      description:
        "পাবলিক স্পিকিং ওয়ার্কশপ, ভিডিও এডিটিং মাস্টারিং কোর্স, ক্যানভা ডিজাইন ওয়ার্কশপ ইত্যাদি",
      badge: "স্কিল ডেভেলপমেন্ট",
      color: "from-blue-500 to-indigo-600",
      bgLight: "bg-blue-50 dark:bg-blue-950/20",
      border: "border-blue-200 dark:border-blue-900/40",
      textColor: "text-blue-600 dark:text-blue-400",
    },
    {
      icon: BookOpen,
      title: "লাইব্রেরি এন্ড রিসার্চ উইং",
      description:
        "নলেজ আড্ডা, বই পড়া কম্পিটিশন, ব্যাসিক পাইথন প্রোগ্রামিং ওয়ার্কশপ, সিরাত কুইজ প্রতিযোগিতা ইত্যাদি",
      badge: "লাইব্রেরি এন্ড রিসার্চ",
      color: "from-violet-500 to-purple-600",
      bgLight: "bg-violet-50 dark:bg-violet-950/20",
      border: "border-violet-200 dark:border-violet-900/40",
      textColor: "text-violet-600 dark:text-violet-400",
    },
    {
      icon: Trophy,
      title: "কালচারাল এন্ড স্পোর্টস উইং",
      description:
        "বার্ষিক নাত সন্ধ্যা, মাসিক সাংস্কৃতিক আড্ডা, স্পোর্টস ডে, বার্ষিক ট্যুর, বাববিকিউ আয়োজন, ফল উৎসব ইত্যাদি",
      badge: "কালচারাল এন্ড স্পোর্টস",
      color: "from-rose-500 to-pink-600",
      bgLight: "bg-rose-50 dark:bg-rose-950/20",
      border: "border-rose-200 dark:border-rose-900/40",
      textColor: "text-rose-600 dark:text-rose-400",
    },
  ];

  return (
    <section
      id="about-us"
      className="font-banglaOnly relative overflow-hidden bg-slate-50 dark:bg-slate-950 py-20 sm:pt-5 sm:pb-10 select-none"
    >
      {/* Background Glows */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-32 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-amber-400/10 blur-3xl" />
        <div className="absolute top-1/3 -left-32 h-80 w-80 rounded-full bg-emerald-400/10 blur-3xl" />
        <div className="absolute bottom-0 -right-32 h-80 w-80 rounded-full bg-blue-400/10 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mx-auto mb-8 max-w-3xl text-center">
          <h1 className="text-2xl md:text-3xl font-black text-slate-900 dark:text-white">
            ডিএসএস সম্পর্কে <span className="bg-gradient-to-r from-amber-500 via-orange-500 to-amber-500 bg-clip-text text-transparent">জানুন</span>
          </h1>
        </div>

        {/* Main Banner Card */}
        <div className="relative overflow-hidden rounded-[2.5rem] border border-slate-200/80 bg-white shadow-2xl dark:border-slate-800 dark:bg-slate-900">
          <div className="grid lg:grid-cols-[1.1fr_0.9fr]">
            {/* Left Content */}
            <div className="p-7 sm:p-10 lg:p-12">
              <div className="mb-6 flex items-center gap-4">
                <div>
                  <h2 className="text-xl font-bold text-[#0c8ade] sm:text-2xl dark:text-white">
                    ডিভাইন স্পেকট্রাম সাস্ট
                  </h2>
                  <p className="mt-0.5 text-s font-semibold tracking-wide text-slate-500 dark:text-slate-400">
                    Divine Spectrum SUST — DSS
                  </p>
                </div>
              </div>

              <div className="space-y-4 text-[15px] leading-8 text-slate-600 sm:text-base dark:text-slate-300">
                <p>
                  <strong className="font-bold text-slate-900 dark:text-white">
                    ডিভাইন স্পেকট্রাম সাস্ট (DSS)
                  </strong>{" "}
                  সাস্টের শিক্ষার্থীদের দ্বারা পরিচালিত একটি ধর্মীয়, সামাজিক,
                  মানবিক ও সাংস্কৃতিক সংগঠন। ধর্মীয় মূল্যবোধকে ধারণ করে মানুষের মধ্যে নৈতিকতা, মানবিকতা,
                  সচেতনতা ও পারস্পরিক সহযোগিতার মনোভাব গড়ে তোলা এবং স্কিল ডেভেলপমেন্ট, জ্ঞানচর্চা, রিসার্চ, সুস্থ সাংস্কৃতিক চর্চার মাধ্যমে নিজেদেরকে গড়ে তোলাই ডিএসএসের প্রধান
                  লক্ষ্য।
                </p>

                <p>
                  ২০২৩ সালের ১লা জুলাই ডিভাইন স্পেকট্রাম সাস্টের
                  যাত্রা শুরু হয়। সংগঠনের কার্যক্রম পরিচালিত হয় মূল তিনটি কমিটির মাধ্যমে। সেগুলো হলো কার্যনির্বাহী কমিটি, স্ট্যান্ডিং কমিটি এবং এডভাইজরি কমিটি। বর্তমানে ৫টি ডিমান্ডিং উইং (<span className="font-bold text-black">Religious, Socail Welfare, Skill Development, Library & Research, Cultural & Sport</span>) এর মাধ্যমে বিভিন্ন প্রোগ্রাম আয়োজন করে যাচ্ছে।
                </p>
              </div>
            </div>

            {/* Right Stats Grid */}
            <div className="relative flex items-center bg-slate-50/80 p-7 sm:p-10 lg:p-12 dark:bg-slate-950/60">
              <div className="grid w-full grid-cols-1 md:grid-cols-2 text-center gap-4">
                <div className="rounded-2xl border border-slate-200 bg-white p-6 transition-all hover:-translate-y-1 hover:shadow-lg">
                  <p className="text-3xl font-black text-amber-500">২০২৩</p>
                  <p className="mt-2 text-sm font-semibold text-slate-600 dark:text-slate-400">
                    প্রতিষ্ঠাকাল
                  </p>
                </div>

                <div className="rounded-2xl border border-slate-200 bg-white p-6 transition-all hover:-translate-y-1 hover:shadow-lg">
                  <p className="text-3xl font-black text-emerald-500">২৩</p>
                  <p className="mt-2 text-sm font-semibold text-slate-600 dark:text-slate-400">
                    কার্যনির্বাহী সদস্য
                  </p>
                </div>

                <div className="rounded-2xl border border-slate-200 bg-white p-6 transition-all hover:-translate-y-1 hover:shadow-lg">
                  <p className="text-3xl font-black text-blue-500">৭</p>
                  <p className="mt-2 text-sm font-semibold text-slate-600 dark:text-slate-400">
                    সম্মানিত এডভাইজর
                  </p>
                </div>

                <div className="rounded-2xl border border-slate-200 bg-white p-6 transition-all hover:-translate-y-1 hover:shadow-lg">
                  <p className="text-3xl font-black text-orange-500">৫</p>
                  <p className="mt-2 text-sm font-semibold text-slate-600 dark:text-slate-400">
                    মূল উইং
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Leadership / Conveners Section — fixed image handling */}
          <div className="border-t border-slate-200 bg-white p-7 sm:p-10 lg:p-12 dark:border-slate-800 dark:bg-slate-900">
            <h3 className="mb-8 text-center text-xl font-bold text-white sm:text-2xl dark:text-white">
              যাদের প্রতি{" "}
              <span className="text-amber-500">ডিএসএস পরিবার কৃতজ্ঞ</span>
            </h3>

            <div className="mx-auto grid max-w-2xl gap-6 sm:grid-cols-2">
              {leadership.map((person, idx) => (
                <div
                  key={idx}
                  className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-slate-50/60 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl dark:border-slate-800 dark:bg-slate-950/40"
                >
                  {/* Fixed aspect-ratio image container — required for next/image without explicit width/height */}
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-200 dark:bg-slate-800">
                    <Image
                      src={person.image}
                      alt={person.name}
                      fill
                      sizes="(max-width: 640px) 100vw, 50vw"
                      className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/0 to-black/0" />
                  </div>

                  <div className="p-5 text-center">
                    <h4 className="text-base font-bold text-slate-900 dark:text-white">
                      {person.name}
                    </h4>
                    <p className="mt-1 inline-flex items-center gap-1.5 rounded-full bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-700 dark:bg-amber-950/40 dark:text-amber-300">
                      {person.role}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Wing Cards Grid */}
          <div className="border-t border-slate-200 bg-slate-50/40 mt-6 p-10 lg:p-12 dark:border-slate-800 dark:bg-slate-950/30">
            <h3 className="mb-8 text-center text-xl font-bold text-slate-900 sm:text-2xl dark:text-white">
              আমাদের মূল ৫টি{" "}
              <span className="text-amber-500">উইং এর কার্যক্রম</span>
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
                      className={`mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-r ${wing.color} text-white shadow-md transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3`}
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
        </div>
      </div>
    </section>
  );
};

export default AboutUs;