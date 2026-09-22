"use client";

import React from 'react';
import { BookOpen, HeartHandshake, Users, CheckCircle2 } from 'lucide-react';
import { motion } from 'framer-motion';

const Activities = () => {
  const wingsData = [
    {
      id: 'religious',
      title: 'রিলিজিয়াস উইং',
      icon: BookOpen,
      barColor: 'bg-emerald-500',
      badgeBg: 'bg-emerald-100 dark:bg-emerald-950/60',
      textColor: 'text-emerald-600 dark:text-emerald-400',
      checkColor: 'text-emerald-500',
      duration: 3, // Motion speed
      delay: 0,
      activities: [
        'ঈদে মিলাদুন্নবী (সা.) উদযাপন',
        'শাহজালাল (রহঃ) এর ওফাত বার্ষিকী পালন',
        'শবে বরাত উপলক্ষে সেমিনার',
        'মাহে রমাজানে সেমিনার ও ইফতার মাহফিল',
        'পবিত্র আশুরা পালন',
        'শবে মেরাজ উদযাপন',
      ],
    },
    {
      id: 'social',
      title: 'সোশ্যাল উইং',
      icon: Users,
      barColor: 'bg-blue-500',
      badgeBg: 'bg-blue-100 dark:bg-blue-950/60',
      textColor: 'text-blue-600 dark:text-blue-400',
      checkColor: 'text-blue-500',
      duration: 3.5,
      delay: 0.5,
      activities: [
        'বৃক্ষরোপণ কর্মসূচি',
        'সামাজিক ও নৈতিক অবক্ষয় রোধে সেমিনার',
        'মাদক বিরোধী ক্যাম্পেইন',
        'বিভিন্ন সচেতনমূলক কর্মসূচি আয়োজন',
      ],
    },
    {
      id: 'welfare',
      title: 'ওয়েলফেয়ার উইং',
      icon: HeartHandshake,
      barColor: 'bg-amber-500',
      badgeBg: 'bg-amber-100 dark:bg-amber-950/60',
      textColor: 'text-amber-600 dark:text-amber-400',
      checkColor: 'text-amber-500',
      duration: 4,
      delay: 1,
      activities: [
        'শীতবস্ত্র বিতরণ',
        'ইফতার সামগ্রী বিতরণ',
        'অর্থ সহায়তা প্রদান',
        'দুঃস্থ মানুষের মাঝে খাবার বিতরণ',
      ],
    },
  ];

  return (
    <section className="py-16 px-4 max-w-6xl mx-auto">
      {/* Title Section */}
      <div className="text-center mb-12">
        <h1 className="text-2xl md:text-3xl font-black underline text-slate-900 dark:text-white tracking-tight">
          আমাদের <span className="text-amber-500">কার্যক্রমসমূহ</span>
        </h1>
        <p className="mt-3 text-slate-600 dark:text-slate-400 text-sm md:text-base">
          ধর্মীয়, সামাজিক ও মানবকল্যাণমূলক আমাদের বিভিন্ন উদ্যোগ
        </p>
      </div>

      {/* Connected Flow Layout with Motion */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {wingsData.map((wing, idx) => {
          const Icon = wing.icon;
          return (
            <div key={wing.id} className="flex flex-col">
              {/* Dynamic Spacer: Previous card sequence height spacing */}
              <div 
                className="hidden md:block transition-all duration-300" 
                style={{ height: `${idx * 130}px` }} 
              />

              {/* Up-Down Floating Motion Animated Container */}
              <motion.div
                animate={{
                  y: [0, -10, 0], // 10px Up-Down floating
                }}
                transition={{
                  duration: wing.duration,
                  repeat: Infinity,
                  repeatType: "reverse",
                  ease: "easeInOut",
                  delay: wing.delay,
                }}
                whileHover={{ scale: 1.02 }}
                className="flex items-stretch gap-3"
              >
                {/* Left Vertical Bar */}
                <div className={`w-2.5 rounded-full ${wing.barColor} shrink-0 shadow-sm`} />

                {/* Main Content Box */}
                <div className="flex-1 bg-white dark:bg-slate-900 border-2 border-[#118a0d] dark:border-slate-800 rounded-2xl p-6 hover:shadow-2xl transition-shadow duration-300">
                  <div className="flex items-center gap-3 mb-6">
                    <div className={`p-3 rounded-xl ${wing.badgeBg} ${wing.textColor}`}>
                      <Icon className="w-6 h-6" />
                    </div>
                    <h2 className="text-xl font-bold text-slate-800 dark:text-slate-100">
                      {wing.title}
                    </h2>
                  </div>

                  <ul className="space-y-3">
                    {wing.activities.map((activity, index) => (
                      <li
                        key={index}
                        className="flex items-start gap-2.5 text-slate-600 dark:text-slate-300 text-sm md:text-base"
                      >
                        <CheckCircle2 className={`w-4 h-4 ${wing.checkColor} mt-1 shrink-0`} />
                        <span>{activity}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default Activities;