import React from 'react';
import { FaMapMarkerAlt, FaPhoneAlt, FaEnvelope, FaPaperPlane } from 'react-icons/fa'; // Lucide icons or react-icons use করতে পারেন

const Footer = () => {
    return (
        <footer id='contact' className="bg-[#050b14] text-gray-300 pt-12 pb-6 border-t border-emerald-900/40">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
                    
                    {/* Column 1: Logo & Contact Info */}
                    <div className="space-y-4">
                        {/* Logo */}
                        <h1 className="text-3xl font-extrabold bg-gradient-to-r from-emerald-400 to-teal-200 bg-clip-text text-transparent tracking-widest inline-block">
                            DSS
                        </h1>
                        <p className="text-xs text-gray-400 leading-relaxed max-w-sm">
                            ডিজিটাল স্পেকট্রাম সাস্ট (DSS) - একটি শিক্ষামূলক ও সামাজিক সংগঠন।
                        </p>

                        {/* Address & Info */}
                        <div className="space-y-2 text-sm text-gray-300 pt-2">
                            <div className="flex items-start gap-3">
                                <span className="text-emerald-400 mt-1">📍</span>
                                <span>শাহজালাল বিজ্ঞান ও প্রযুক্তি বিশ্ববিদ্যালয়, সিলেট</span>
                            </div>
                            <div className="flex items-center gap-3">
                                <span className="text-emerald-400">📞</span>
                                <span>মোবাইল: +880 1631 876671</span>
                            </div>
                            <div className="flex items-center gap-3">
                                <span className="text-emerald-400">✉️</span>
                                <span>ই-মেইল: dss.sust@gmail.com</span>
                            </div>
                        </div>
                    </div>

                    {/* Column 2: Quick Links */}
                    <div className="md:pl-10">
                        <h3 className="text-lg font-semibold text-white mb-4 border-b-2 border-emerald-500/50 pb-1 inline-block">
                            প্রয়োজনীয় লিংক
                        </h3>
                        <ul className="space-y-2.5 text-sm">
                            <li>
                                <a href="#home" className="hover:text-emerald-400 transition-colors flex items-center gap-2">
                                    <span className="text-emerald-500 text-xs">▸</span> হোম
                                </a>
                            </li>
                            <li>
                                <a href="#activities" className="hover:text-emerald-400 transition-colors flex items-center gap-2">
                                    <span className="text-emerald-500 text-xs">▸</span> কার্যক্রম
                                </a>
                            </li>
                            <li>
                                <a href="#gallery" className="hover:text-emerald-400 transition-colors flex items-center gap-2">
                                    <span className="text-emerald-500 text-xs">▸</span> গ্যালারি
                                </a>
                            </li>
                            <li>
                                <a href="#about" className="hover:text-emerald-400 transition-colors flex items-center gap-2">
                                    <span className="text-emerald-500 text-xs">▸</span> আমাদের সম্পর্কে
                                </a>
                            </li>
                            <li>
                                <a href="#contact" className="hover:text-emerald-400 transition-colors flex items-center gap-2">
                                    <span className="text-emerald-500 text-xs">▸</span> যোগাযোগ
                                </a>
                            </li>
                        </ul>
                    </div>

                    {/* Column 3: Contact Us Form */}
                    <div>
                        <h3 className="text-lg font-semibold text-white mb-4 border-b-2 border-emerald-500/50 pb-1 inline-block">
                            যোগাযোগ করুন
                        </h3>
                        <form className="space-y-3">
                            <div>
                                <input 
                                    type="text" 
                                    placeholder="আপনার নাম" 
                                    className="w-full px-3 py-2 bg-slate-900 border border-slate-700 rounded-md text-sm text-gray-200 focus:outline-none focus:border-emerald-400 transition-colors"
                                    required
                                />
                            </div>
                            <div>
                                <input 
                                    type="email" 
                                    placeholder="আপনার ই-মেইল" 
                                    className="w-full px-3 py-2 bg-slate-900 border border-slate-700 rounded-md text-sm text-gray-200 focus:outline-none focus:border-emerald-400 transition-colors"
                                    required
                                />
                            </div>
                            <div>
                                <textarea 
                                    rows="2" 
                                    placeholder="আপনার বার্তা..." 
                                    className="w-full px-3 py-2 bg-slate-900 border border-slate-700 rounded-md text-sm text-gray-200 focus:outline-none focus:border-emerald-400 transition-colors resize-none"
                                    required
                                ></textarea>
                            </div>
                            <button 
                                type="submit" 
                                className="w-full py-2 px-4 bg-gradient-to-r from-emerald-400 via-teal-400 to-emerald-500 text-gray-950 font-semibold text-sm rounded-md transition-all duration-200 shadow-md hover:shadow-emerald-500/20 active:scale-95"
                            >
                                বার্তা পাঠান
                            </button>
                        </form>
                    </div>

                </div>

                {/* Bottom Copyright */}
                <div className="border-t border-slate-800/80 pt-6 mt-8 text-center text-xs text-gray-500">
                    <p>© {new Date().getFullYear()} DSS SUST. সর্বস্বত্ব সংরক্ষিত।</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;