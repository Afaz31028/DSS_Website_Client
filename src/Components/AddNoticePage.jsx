"use client";
import { Form, Input, Label, TextField } from "@heroui/react";
import React, { useEffect, useState } from "react";
import { toast } from "react-toastify";

const AddNoticePage = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [noticeId, setNoticeId] = useState("")


  useEffect(()=>{
    const fetchNotice=async()=>{
      const res= await fetch(`${process.env.NEXT_PUBLIC_SERVER_URL}/admin/display-notice`);
      const data = await res.json();
      // console.log("NoticeData: ", data[0]._id)
      setNoticeId(data[0]);
    }
    fetchNotice();
  },[])

  // console.log(noticeId)

  const onSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    const formData = new FormData(e.currentTarget);
    const noticeData = Object.fromEntries(formData);

    // console.log(noticeId)

    try {
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_SERVER_URL}/admin/edit-notice/${noticeId._id}`,
        {
          method: "PATCH",
          headers: {
            "Content-type": "application/json",
          },
          body: JSON.stringify(noticeData),
        }
      );
      if (res.ok) {
        toast.success("নোটিশ সফলভাবে আপডেট করা হয়েছে!", { theme: "dark" });
      }
    } catch (error) {
      toast.error("কিছু একটা ভুল হয়েছে!", { theme: "dark" });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center bg-slate-950 p-4 md:p-8 overflow-hidden selection:bg-cyan-500 selection:text-white">
      {/* Background Glows */}
      <div className="absolute top-1/4 -left-20 w-96 h-96 bg-cyan-500/15 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-indigo-500/15 rounded-full blur-3xl pointer-events-none" />

      {/* Decorative Grid Pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1f293715_1px,transparent_1px),linear-gradient(to_bottom,#1f293715_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] pointer-events-none" />

      {/* Glass Card Container */}
      <div className="relative w-full max-w-xl p-8 md:p-10 rounded-3xl bg-slate-900/60 backdrop-blur-xl border border-slate-800/80 shadow-2xl shadow-cyan-950/20">
        
        {/* Header Section */}
        <div className="flex items-center gap-4 border-b border-slate-800/80 pb-6 mb-6">
          <div className="p-3.5 bg-gradient-to-br from-cyan-500/20 to-teal-500/10 border border-cyan-500/30 rounded-2xl text-cyan-400 shadow-inner">
            <svg
              className="w-7 h-7"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.8}
                d="M11 5.882V19.24a1.76 1.76 0 01-3.417.592l-2.147-6.15M18 13a3 3 0 100-6M5.436 13.683A2.5 2.5 0 013 11.2 2.5 2.5 0 015.436 8.717m0 4.966a2.5 2.5 0 000-4.966"
              />
            </svg>
          </div>
          <div>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 mb-1">
              <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
              এডমিন নোটিশ প্যানেল
            </span>
            <h2 className="text-2xl font-black bg-gradient-to-r from-white via-slate-200 to-slate-400 bg-clip-text text-transparent tracking-tight">
              নোটিশ প্রকাশ করুন
            </h2>
          </div>
        </div>

        {/* Form */}
        <Form className="flex w-full flex-col gap-6" onSubmit={onSubmit}>
          <TextField name="notice" type="text" className="flex flex-col gap-2.5" defaultValue={noticeId.notice}>
            <Label className="text-xs font-semibold uppercase tracking-wider text-slate-300 ml-1">
              নোটিশ লিখুনঃ
            </Label>
            <Input
              placeholder="এইখানে নোটিশের লিখা লিখুন..."
              className="w-full px-4 py-3.5 rounded-xl bg-slate-950/60 border border-slate-800 text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20 transition-all duration-200"
            />
          </TextField>

          <div className="pt-2">
            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-3.5 px-4 rounded-xl font-semibold text-sm text-slate-950 bg-gradient-to-r from-cyan-400 via-teal-300 to-cyan-500 hover:brightness-110 active:scale-[0.99] transition-all shadow-lg shadow-cyan-500/20 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {isLoading ? (
                <>
                  <svg className="animate-spin h-5 w-5 text-slate-950" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  <span>প্রসেস করা হচ্ছে...</span>
                </>
              ) : (
                "নোটিশ প্রকাশ করুন"
              )}
            </button>
          </div>
        </Form>

      </div>
    </div>
  );
};

export default AddNoticePage;