import React from 'react';
import { FaMapMarkerAlt, FaPhoneAlt, FaEnvelope, FaPaperPlane, FaArrowUp } from 'react-icons/fa';

const links = [
    { href: "/", label: "হোম" },
    { href: "/#committee", label: "কার্যকরী পরিষদ" },
    { href: "/#gallery", label: "গ্যালারি" },
    { href: "/#about-us", label: "আমাদের সম্পর্কে" },
];

const inputClass =
    "w-full rounded-full border border-white/10 bg-white/5 px-4 py-2.5 text-sm text-white placeholder-neutral-500 outline-none transition-colors focus:border-white/50";

const Footer = () => {
    return (
        <footer id="contact" className="font-sans w-full rounded-t-[2rem] bg-black text-white">
            <div className="mx-auto max-w-7xl px-4 pb-4 pt-8 lg:px-8">
                <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">

                    {/* Left: brand, links, contact */}
                    <div className="space-y-5">
                        <div className="flex items-center gap-3">
                            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white text-sm font-extrabold text-[#1f1f1f]">
                                DSS
                            </span>
                            <p className="max-w-md text-xs leading-relaxed text-neutral-400">
                                ডিজিটাল স্পেকট্রাম সাস্ট (DSS) - শাবিপ্রবি শিক্ষার্থীদের দ্বারা পরিচালিত একটি ধর্মীয়, সামাজিক,
                  মানবিক ও সাংস্কৃতিক সংগঠন।
                            </p>
                        </div>

                        {/* Link pills */}
                        <ul className="flex flex-wrap gap-2">
                            {links.map((link) => (
                                <li key={link.href}>
                                    <a
                                        href={link.href}
                                        className="inline-block rounded-full border border-white/15 px-4 py-2 text-sm text-white transition-colors hover:bg-white hover:text-[#1f1f1f]"
                                    >
                                        {link.label}
                                    </a>
                                </li>
                            ))}
                        </ul>

                        {/* Contact info */}
                        <ul className="space-y-2 text-sm text-neutral-300">
                            <li className="flex items-start gap-3">
                                <FaMapMarkerAlt className="mt-1 shrink-0 text-xs" />
                                শাহজালাল বিজ্ঞান ও প্রযুক্তি বিশ্ববিদ্যালয়, সিলেট
                            </li>
                            <li className="flex items-center gap-3">
                                <FaPhoneAlt className="shrink-0 text-xs" />
                                <a href="tel:+8801631876671" className="hover:text-white">+880 1631 876671</a>
                            </li>
                            <li className="flex items-center gap-3">
                                <FaEnvelope className="shrink-0 text-xs" />
                                <a href="mailto:dss.sust@gmail.com" className="hover:text-white">dss.sust@gmail.com</a>
                            </li>
                        </ul>
                    </div>

                    {/* Right: form */}
                    <form className="space-y-2.5 rounded-3xl bg-white/5 p-5">
                        <h4 className="px-1 pb-1 text-base font-semibold">যোগাযোগ করুন</h4>
                        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                            <input type="text" placeholder="আপনার নাম" className={inputClass} required />
                            <input type="email" placeholder="আপনার ই-মেইল" className={inputClass} required />
                        </div>
                        <textarea
                            rows="2"
                            placeholder="আপনার বার্তা..."
                            className={`${inputClass} resize-none rounded-2xl`}
                            required
                        ></textarea>
                        <button
                            type="submit"
                            className="flex w-full items-center justify-center gap-2 rounded-full bg-white py-2.5 text-sm font-semibold text-[#1f1f1f] transition-colors hover:bg-neutral-200 active:scale-[0.98]"
                        >
                            বার্তা পাঠান
                            <FaPaperPlane className="text-xs" />
                        </button>
                    </form>
                </div>

                {/* Bottom bar */}
                <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-3">
                    <p className="text-xs text-neutral-500">
                        © {new Date().getFullYear()} DSS SUST. সর্বস্বত্ব সংরক্ষিত।
                    </p>
                    <a
                        href="#"
                        aria-label="উপরে যান"
                        className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-xs text-[#1f1f1f] transition-colors hover:bg-neutral-200"
                    >
                        <FaArrowUp />
                    </a>
                </div>
            </div>
        </footer>
    );
};

export default Footer;