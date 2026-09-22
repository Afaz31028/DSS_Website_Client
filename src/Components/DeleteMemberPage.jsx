import Image from "next/image";
import React from "react";
import DeleteMemberModal from "./DeleteMemberModal";
import { Card } from "@heroui/react";

const DeleteMemberPage = ({ member }) => {
  const {image, name } = member || {};

  return (
    <div className="flex justify-center items-center p-4">
      <Card className="group relative w-full max-w-80 h-82 overflow-hidden rounded-2xl bg-[#253b3c] p-3 backdrop-blur-md border border-slate-800 shadow-xl hover:shadow-red-500/10 transition-all duration-300">
        {/* Decorative background glow on hover */}
        <div className="absolute -inset-1 rounded-2xl bg-gradient-to-r from-red-600 to-rose-600 opacity-0 blur transition duration-500 group-hover:opacity-20" />

        <div className="relative z-10 flex flex-col items-center">
          {/* Image Container */}
          <div className="relative h-48 w-full overflow-hidden rounded-xl bg-slate-800/50 shadow-inner">
            {image ? (
              <Image
                src={image}
                alt={name || "Member image"}
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                className="object-cover transition-transform duration-500 ease-out group-hover:scale-110 text-white"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center text-slate-500 text-sm">
                No Image Available
              </div>
            )}
            {/* Gradient Overlay for photo contrast */}
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent opacity-60" />
          </div>

          {/* Member Details */}
          <div className="mt-4 text-center">
            <h1 className="text-sm font-bold tracking-wide text-slate-100 group-hover:text-white transition-colors duration-200">
              {name || "Unnamed Member"}
            </h1>
          </div>

          {/* Action Divider & Modal Trigger */}
          <div className="mt-6 w-full pt-4 border-t border-slate-800/80 flex justify-center">
            <DeleteMemberModal member={member} />
          </div>
        </div>
      </Card>
    </div>
  );
};

export default DeleteMemberPage;