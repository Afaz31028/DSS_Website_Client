import React from 'react';

const AdminDashboardPage = () => {
    return (
        <div className="relative min-h-screen flex items-center justify-center bg-slate-950 p-6 overflow-hidden selection:bg-cyan-500 selection:text-white">
            {/* Ambient Lighting Accents */}
            <div className="absolute top-1/4 -left-20 w-96 h-96 bg-cyan-500/15 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-indigo-500/15 rounded-full blur-3xl pointer-events-none" />

            {/* Subtle Grid Pattern Overlay */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#1f293715_1px,transparent_1px),linear-gradient(to_bottom,#1f293715_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] pointer-events-none" />

            {/* Dashboard Hero Container */}
            <div className="relative w-full max-w-3xl p-8 md:p-12 rounded-3xl bg-slate-900/60 backdrop-blur-xl border border-slate-800/80 shadow-2xl shadow-cyan-950/20 text-center flex flex-col items-center">
                
                {/* Admin Welcome Badge */}
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-sm font-medium mb-6">
                    <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
                    এডমিন কন্ট্রোল প্যানেল
                </div>

                {/* Headings */}
                <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight bg-gradient-to-r from-white via-slate-100 to-slate-400 bg-clip-text text-transparent mb-2">
                    প্রিয় এডমিন,
                </h1>
                
                <h2 className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-cyan-400 via-teal-300 to-cyan-500 bg-clip-text text-transparent mb-8">
                    আপনাকে স্বাগতম
                </h2>

                {/* Content Cards */}
                <div className="w-full grid gap-4 text-left">
                    <div className="p-5 rounded-2xl bg-slate-950/50 border border-slate-800/80 flex items-start gap-4 transition-all hover:border-slate-700">
                        <div className="p-3 rounded-xl bg-cyan-500/10 text-cyan-400 shrink-0 mt-0.5">
                            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                            </svg>
                        </div>
                        <p className="text-slate-300 text-sm md:text-base leading-relaxed my-auto">
                            আপনি নোটিশ, ব্যানার, ইভেন্টের ছবি এবং মেম্বার যোগ করতে পারেন
                        </p>
                    </div>

                    <div className="p-5 rounded-2xl bg-slate-950/50 border border-slate-800/80 flex items-start gap-4 transition-all hover:border-slate-700">
                        <div className="p-3 rounded-xl bg-indigo-500/10 text-indigo-400 shrink-0 mt-0.5">
                            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                            </svg>
                        </div>
                        <p className="text-slate-300 text-sm md:text-base leading-relaxed my-auto">
                            আবার চাইলে কোনো নোটিশ পরিবর্তন, ব্যানার ডিলেট, ইভেন্টের ছবি ডিলেট কিংবা মেম্বারের তথ্য পরিবর্তন বা মুছে ফেলতে পারেন
                        </p>
                    </div>
                </div>

            </div>
        </div>
    );
};

export default AdminDashboardPage;