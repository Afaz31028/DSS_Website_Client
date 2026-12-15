"use client"
import { Button, Card, CardFooter, Modal } from "@heroui/react";
import Image from "next/image";
import React from "react";
import { HiOutlineExclamationTriangle, HiTrash } from "react-icons/hi2";

const CardComponent = ({ banner }) => {
  const { _id, image, title } = banner || {};

  const handleDelete = async () => {
    const res = await fetch(
      `${process.env.NEXT_PUBLIC_SERVER_URL}/admin/delete/banner/${_id}`,
      {
        method: "DELETE",
      },
    );
    const data = await res.json();
  };

  return (
    <Card className="group relative h-64 w-full overflow-hidden rounded-2xl border border-white/10 shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-red-500/10">
      {/* Background Image Container */}
      <div className="relative h-full w-full overflow-hidden">
        <Image
          src={image}
          alt={title || "Banner image"}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
        />

        {/* Gradient Overlay for Readability */}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/30 to-transparent transition-opacity duration-300 group-hover:from-slate-950/95" />
      </div>

      {/* Floating High-Focus Delete Action Header */}
      <div className="absolute top-3 right-3 z-20">
        <Modal>
          {/* Trigger Button */}
          <Button
            color="danger"
            variant="solid"
            size="sm"
            startContent={
              <HiTrash className="h-4 w-4 shrink-0 transition-transform duration-300 group-hover/btn:scale-110 group-hover/btn:rotate-6" />
            }
            className="group/btn relative overflow-hidden bg-gradient-to-r from-red-600 to-rose-600 px-4 py-2 font-semibold text-white shadow-lg shadow-red-500/30 transition-all duration-300 hover:from-red-500 hover:to-rose-500 hover:shadow-xl hover:shadow-red-500/50 focus:outline-none focus:ring-4 focus:ring-red-500/30 active:scale-95 border border-red-400/30 rounded-xl"
          >
            Delete Banner
          </Button>

          {/* Modal Backdrop with Glassmorphism */}
          <Modal.Backdrop className="fixed inset-0 bg-slate-950/60 backdrop-blur-md transition-all duration-300 animate-in fade-in">
            <Modal.Container className="fixed inset-0 z-50 max-w-3xl mx-auto flex items-center justify-center p-4">
              <Modal.Dialog className="relative w-full max-w-sm overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/90 p-6 shadow-2xl shadow-red-950/20 backdrop-blur-xl transition-all">
                {/* Top Glowing Accent Line */}
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-red-500 via-rose-500 to-orange-500" />

                <Modal.CloseTrigger className="absolute right-4 top-4 rounded-full p-1.5 text-slate-400 hover:bg-slate-800 hover:text-slate-200 transition-colors" />

                <Modal.Header className="flex flex-col items-center text-center gap-3 pt-2">
                  {/* Warning Icon Badge */}
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-red-500/10 text-red-500 border border-red-500/20 shadow-inner shadow-red-500/10">
                    <HiOutlineExclamationTriangle className="h-7 w-7" />
                  </div>
                  <div>
                    <Modal.Heading className="text-xl font-bold tracking-tight text-slate-100">
                      Delete Banner?
                    </Modal.Heading>
                  </div>
                </Modal.Header>

                <Modal.Body className="my-4 text-center">
                  <p className="text-sm leading-relaxed text-slate-400">
                    Are you sure you want to permanently delete{" "}
                    <span className="font-semibold text-slate-200 underline decoration-red-500/40 decoration-2 underline-offset-2">
                      {title} ? <br />
                    </span>
                    This action cannot be undone.
                  </p>
                </Modal.Body>

                <Modal.Footer className="mt-6 flex flex-col-reverse sm:flex-row gap-2.5">
                  {/* Cancel Button */}
                  <Button
                    slot="close"
                    className="w-full rounded-xl border border-slate-700 bg-slate-800/80 px-4 py-2.5 text-sm font-medium text-slate-300 transition-all hover:bg-slate-700 hover:text-white focus:outline-none focus:ring-2 focus:ring-slate-500/50"
                  >
                    Cancel
                  </Button>
                  {/* Confirm Delete Button */}
                  <Button
                    slot="close"
                    onClick={handleDelete}
                    className="w-full rounded-xl bg-gradient-to-r from-red-600 to-rose-600 px-4 py-2.5 text-sm font-semibold text-white shadow-lg shadow-red-600/30 transition-all hover:from-red-500 hover:to-rose-500 hover:shadow-red-500/50 active:scale-95 focus:outline-none focus:ring-2 focus:ring-red-400"
                  >
                    Confirm Delete
                  </Button>
                </Modal.Footer>
              </Modal.Dialog>
            </Modal.Container>
          </Modal.Backdrop>
        </Modal>
      </div>

      {/* Card Content Footer */}
      <CardFooter className="absolute bottom-0 z-10 flex w-full items-center justify-between border-t border-white/10 bg-slate-950/60 p-4 backdrop-blur-md">
        <div className="flex flex-col pr-2">
          <h3 className="line-clamp-1 text-sm font-semibold tracking-wide text-white capitalize">
            {title || "Untitled Banner"}
          </h3>
        </div>
      </CardFooter>
    </Card>
  );
};

export default CardComponent;
