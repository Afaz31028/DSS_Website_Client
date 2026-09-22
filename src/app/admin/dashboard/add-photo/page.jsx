"use client";

import { uploadImage } from "@/lib/imgUpload";
import {
  Button,
  Form,
  Input,
  Label,
  ListBox,
  Select,
  TextField,
} from "@heroui/react";
import React, { useState } from "react";

const AddPhoto = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [selectedWing, setSelectedWing] = useState("");

  const onSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const formData = new FormData(e.currentTarget);
      const eventData= Object.fromEntries(formData);

      const image = await uploadImage(eventData.image);

      const eventInfo = {
        wing: selectedWing,
        event:  eventData.event,
        image: image.url,
      };

      const res = await fetch(
        `${process.env.NEXT_PUBLIC_SERVER_URL}/${selectedWing}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(eventInfo),
        },
      );

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data?.message || "Something went wrong");
      }

      setSelectedWing("");
      //   e.currentTarget.reset();
    } catch (error) {
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center bg-slate-950 p-4 overflow-hidden">
      <div className="absolute top-1/4 -left-20 w-96 h-96 bg-cyan-500/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-indigo-500/20 rounded-full blur-3xl pointer-events-none" />

      <div className="relative w-full max-w-xl p-8 md:p-10 rounded-3xl bg-slate-900/60 backdrop-blur-xl border border-slate-800/80 shadow-2xl">
        <div className="mb-8 border-b border-slate-800/80 pb-5">
          <h1 className="text-2xl font-extrabold tracking-tight text-white">
            ইভেন্টের ছবি যোগ করুন
          </h1>

          <p className="mt-1 text-xs text-slate-400">
            উইং সিলেক্ট এবং ইমেজ আপলোড করুন
          </p>
        </div>

        <Form className="flex w-full flex-col gap-6" onSubmit={onSubmit}>
          {/* Wing */}
          <div className="flex flex-col gap-2">
            <Label className="text-xs font-semibold uppercase tracking-wider text-slate-300 ml-1">
              উইং সিলেক্ট করুন
            </Label>

            <Select
              className="w-full"
              placeholder="একটি সিলেক্ট করুন"
              selectedKey={selectedWing}
              onSelectionChange={(key) => {
                setSelectedWing(String(key));
              }}
            >
              <Select.Trigger className="w-full px-4 py-3 rounded-xl bg-slate-950/60 border border-slate-800 text-slate-100 flex items-center justify-between">
                <Select.Value className="text-sm font-medium" />
                <Select.Indicator className="text-slate-400" />
              </Select.Trigger>

              <Select.Popover className="bg-slate-900 border border-slate-800 rounded-xl p-1 shadow-2xl z-50">
                <ListBox className="flex flex-col gap-1">
                  <ListBox.Item
                    id="religious"
                    textValue="religious"
                    className="px-3 py-2 rounded-lg text-sm text-slate-200 hover:bg-slate-800 cursor-pointer"
                  >
                    রিলিজিয়াস
                    <ListBox.ItemIndicator className="text-cyan-400" />
                  </ListBox.Item>

                  <ListBox.Item
                    id="social"
                    textValue="social"
                    className="px-3 py-2 rounded-lg text-sm text-slate-200 hover:bg-slate-800 cursor-pointer"
                  >
                    সোশ্যাল
                    <ListBox.ItemIndicator className="text-cyan-400" />
                  </ListBox.Item>

                  <ListBox.Item
                    id="welfare"
                    textValue="welfare"
                    className="px-3 py-2 rounded-lg text-sm text-slate-200 hover:bg-slate-800 cursor-pointer"
                  >
                    ওয়েলফেয়ার
                    <ListBox.ItemIndicator className="text-cyan-400" />
                  </ListBox.Item>
                </ListBox>
              </Select.Popover>
            </Select>
          </div>

          <TextField
            isRequired
            name="event"
            type="text"
            className="flex flex-col gap-2"
          >
            <Label className="text-xs font-semibold uppercase tracking-wider text-slate-300 ml-1">
              ইভেন্টের নাম
            </Label>
            <Input
              placeholder="ইভেন্টের নাম..."
              className="w-full px-4 py-3 rounded-xl bg-slate-950/60 border border-slate-800 text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20 transition-all duration-200"
            />
          </TextField>

          {/* Image */}
          <div className="flex flex-col gap-2">
            <Label className="text-xs font-semibold uppercase tracking-wider text-slate-300 ml-1">
              ইভেন্টের ছবি যোগ করুন
            </Label>

            <input
              required
              type="file"
              name="image"
              accept="image/*"
              className="w-full px-4 py-3 text-sm text-slate-300 bg-slate-950/60 border border-slate-800 rounded-xl cursor-pointer"
            />
          </div>

          {/* Submit */}
          <Button
            type="submit"
            disabled={isLoading}
            className="w-full py-3.5 px-4 rounded-xl font-semibold text-sm text-slate-950 bg-gradient-to-r from-cyan-400 via-teal-300 to-cyan-500 disabled:opacity-50"
          >
            {isLoading ? "Submitting..." : "Submit"}
          </Button>
        </Form>
      </div>
    </div>
  );
};
export default AddPhoto;
