"use client"
import { uploadImage } from "@/lib/imgUpload";
import { Button, Form, Input, Label, TextField } from "@heroui/react";
import { useState } from "react";

const AddMemberPage = () => {
  const [isLoading, setIsLoading] = useState(false);

  const onSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    const formData = new FormData(e.currentTarget);
    const memberData = Object.fromEntries(formData);

    const image = await uploadImage(memberData.image);

    const memberInfo = {
      name: memberData.name,
      designation: memberData.designation,
      description: memberData.description,
      image: image.url,
    };
    // console.log(bannerInfo)
    const fetchMember = await fetch(
      `${process.env.NEXT_PUBLIC_SERVER_URL}/admin/add-member`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(memberInfo),
      },
    );
    const data = await fetchMember.json();
    setIsLoading(false);
  };
  return (
    <div className="relative min-h-screen flex items-center justify-center bg-slate-950 p-4 overflow-hidden selection:bg-cyan-500 selection:text-white">
      {/* Background Ambient Glows */}
      <div className="absolute top-1/4 -left-20 w-96 h-96 bg-cyan-500/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-indigo-500/20 rounded-full blur-3xl pointer-events-none" />

      {/* Glassmorphism Form Card */}
      <div className="relative w-full max-w-xl p-8 md:p-10 rounded-3xl bg-slate-900/60 backdrop-blur-xl border border-slate-800/80 shadow-2xl shadow-cyan-950/20">
        {/* Header */}
        <div className="mb-8 border-b border-slate-800/80 pb-5">
          <h1 className="text-2xl font-extrabold tracking-tight bg-gradient-to-r from-white via-slate-200 to-slate-400 bg-clip-text text-transparent">
            নতুন মেম্বার যোগ করুন
          </h1>
          <p className="mt-1 text-xs text-slate-400">
            মেম্বারের সঠিক তথ্য দিয়ে ফর্মটি সাবমিট করুন
          </p>
        </div>

        <Form className="flex w-full flex-col gap-6" onSubmit={onSubmit}>
          <TextField
            isRequired
            name="name"
            type="text"
            className="flex flex-col gap-2"
          >
            <Label className="text-xs font-semibold uppercase tracking-wider text-slate-300 ml-1">
              মেম্বারের নাম
            </Label>
            <Input
              placeholder="মেম্বারের নাম লিখুন..."
              className="w-full px-4 py-3 rounded-xl bg-slate-950/60 border border-slate-800 text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20 transition-all duration-200"
            />
          </TextField>

          <TextField
            isRequired
            name="designation"
            type="text"
            className="flex flex-col gap-2"
          >
            <Label className="text-xs font-semibold uppercase tracking-wider text-slate-300 ml-1">
              পদবী
            </Label>
            <Input
              placeholder="পদবী লিখুন..."
              className="w-full px-4 py-3 rounded-xl bg-slate-950/60 border border-slate-800 text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20 transition-all duration-200"
            />
          </TextField>
          <TextField
            name="description"
            type="text"
            className="flex flex-col gap-2"
          >
            <Label className="text-xs font-semibold uppercase tracking-wider text-slate-300 ml-1">
              পদবীর বর্ণনা
            </Label>
            <Input
              placeholder="পদবী বিস্তারিত লিখুন..."
              className="w-full px-4 py-3 rounded-xl bg-slate-950/60 border border-slate-800 text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20 transition-all duration-200"
            />
          </TextField>

          <TextField
            isRequired
            name="image"
            type="text"
            className="flex flex-col gap-2"
          >
            <Label className="text-xs font-semibold uppercase tracking-wider text-slate-300 ml-1">
              মেম্বারের ছবি
            </Label>
            <div className="relative">
              <input
                type="file"
                name="image"
                accept="image/*"
                className="w-full px-4 py-3 text-sm text-slate-300 bg-slate-950/60 border border-slate-800 rounded-xl cursor-pointer focus:outline-none focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-xs file:font-semibold file:bg-cyan-500/10 file:text-cyan-400 hover:file:bg-cyan-500/20 transition-all"
              />
            </div>
          </TextField>

          <div className="flex gap-2 pt-2">
            <Button
              type="submit"
              className="w-full py-3.5 px-4 rounded-xl font-semibold text-sm text-slate-950 bg-gradient-to-r from-cyan-400 via-teal-300 to-cyan-500 hover:brightness-110 active:scale-[0.99] transition-all shadow-lg shadow-cyan-500/20 cursor-pointer"
            >
              Submit
            </Button>
          </div>
        </Form>
      </div>
    </div>
  );
};

export default AddMemberPage;
