import Image from "next/image";
import React from "react";
import { Button, Modal, Pagination } from "@heroui/react";
import Link from "next/link";
import { HiOutlineExclamationTriangle, HiTrash } from "react-icons/hi2";
import DeletePhotoModal from "@/Components/DeletePhotoModal";

const DeleteReligiousPhoto = async ({ searchParams }) => {
    const searchQuery = await searchParams;
    const page = Number(searchQuery.page) || 1;

    let pages = [];
    const res = await fetch(
        `${process.env.NEXT_PUBLIC_SERVER_URL}/display-religious-photo?page=${page}`,
    );
    const data = await res.json();

    const { result, total_page } = data;

    console.log({ result, total_page })


    for (let i = 1; i <= total_page; i++) {
        pages.push(i);
    }

    return (
        <section className="py-8 bg-slate-50/50 dark:bg-slate-950/50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-5">
                {/* Header Section */}
                <div className="mb-10 text-center md:text-left">
                    <h3 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight">
                        রিলিজিয়াস উইং এর অধীনে অনুষ্ঠিত{" "}
                        <span className="bg-gradient-to-r from-amber-500 to-orange-500 bg-clip-text text-transparent">
                            ইভেন্টের ছবিসমূহ
                        </span>
                    </h3>
                    <div className="mt-2 h-1 w-20 bg-gradient-to-r from-amber-500 to-orange-500 rounded-full hidden md:block" />
                </div>

                {/* Empty State / Photo Grid */}
                {result.length === 0 ? (
                    <div className="flex flex-col items-center justify-center rounded-3xl border border-dashed border-slate-300 dark:border-slate-800 p-12 text-center bg-white/50 dark:bg-slate-900/50">
                        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-100 text-amber-600 dark:bg-amber-950/50 dark:text-amber-400 mb-4">
                        </div>
                        <p className="text-slate-600 dark:text-slate-400 font-medium">
                            বর্তমানে কোনো ছবি পাওয়া যায়নি।
                        </p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 relative gap-6">
                        {result.map((item, index) => (
                            <div
                                key={item._id || index}
                                className="group relative h-64 overflow-hidden rounded-2xl border border-slate-200/80 bg-slate-100 shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl dark:border-slate-800 dark:bg-slate-900"
                            >
                                {/* Image */}
                                <Image
                                    src={item.image}
                                    alt={item.wing || "Religious Event Photo"}
                                    fill
                                    sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
                                    className="object-cover transition-transform duration-500 ease-out group-hover:scale-110"
                                />

                                <DeletePhotoModal data={item}></DeletePhotoModal>
                                {/* Dark Overlay Gradient */}
                                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

                                {/* Badge/Title on Hover */}
                                {item.wing && (
                                    <div className="absolute bottom-4 left-4 right-4 translate-y-4 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                                        <span className="inline-block rounded-lg bg-amber-500/90 backdrop-blur-md px-3 py-1 text-xs font-bold text-white shadow-md">
                                            {item.event}
                                        </span>
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                )}
            </div>
            <div className="pt-6 pb-3">
                <Pagination className="justify-center">
                    <Pagination.Content>
                        <Pagination.Item>
                            <Pagination.Previous isDisabled={page == 1}>
                                <Link className="flex items-center" href={`/gallery/religious?page=${page - 1}`}>
                                    <Pagination.PreviousIcon />
                                    <span>Prev</span>
                                </Link>
                            </Pagination.Previous>
                        </Pagination.Item>
                        {pages.map((p) => (
                            <Link key={p} href={`/gallery/religious?page=${p}`}>
                                <Pagination.Item>
                                    <Pagination.Link isActive={p === page}>{p}</Pagination.Link>
                                </Pagination.Item>
                            </Link>
                        ))}
                        <Pagination.Item>
                            <Pagination.Next isDisabled={page == total_page}>
                                <Link className="flex items-center" href={`/gallery/religious?page=${page + 1}`}>
                                    <span>Next</span>
                                    <Pagination.NextIcon />
                                </Link>
                            </Pagination.Next>
                        </Pagination.Item>
                    </Pagination.Content>
                </Pagination>
            </div>
        </section>
    );
};

export default DeleteReligiousPhoto;
