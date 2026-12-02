'use client';
import { ArrowRight } from "lucide-react";
import { useEffect, useState } from "react";
import FaqSection from "./FaqSection";
import DownloadSection from "./DownloadSection";
export default function Footer () {
     const [year, setYear] = useState("");
  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

    return (
        <>
        <DownloadSection />
        <FaqSection />
        <footer className="container-fluid mx-auto px-20 py-10 relative">
            <div className="flex justify-between">
                <div>
                     <p className="text-white text-[22px]">
                        &copy; {year || "2026"} Geomelody. All rights reserved.
                        </p>
                        <div className="flex-col flex space-y-3 mt-4">
                            <a href="https://www.facebook.com/geomelody" target="_blank" rel="noopener noreferrer" className="text-white text-[20px] hover:text-gray-400 flex items-center gap-2">Facebook <ArrowRight /></a>
                            <a href="https://www.instagram.com/geomelody" target="_blank" rel="noopener noreferrer" className="text-white text-[20px] hover:text-gray-400 flex items-center gap-2">Instagram <ArrowRight /></a>
                            <a href="https://twitter.com/geomelody" target="_blank" rel="noopener noreferrer" className="text-white text-[20px] hover:text-gray-400 flex items-center gap-2">Twitter <ArrowRight /></a>
                            <a href="https://www.linkedin.com/company/geomelody" target="_blank" rel="noopener noreferrer" className="text-white text-[20px] hover:text-gray-400 flex items-center gap-2">YouTube <ArrowRight /></a>
                        </div>
                </div>
               
                    <div className="w-full md:w-auto text-right flex flex-col items-end ">
                        <img src="/geomelody.png" alt="Geomelody Logo" className="h-20 w-auto mb-4" />
                        <ul className="flex space-x-7">
                            <li><a href="/privacy" className="text-white text-[20px] hover:text-gray-400">Membership Plans</a></li>
                            <li><a href="/privacy" className="text-white text-[20px] hover:text-gray-400">Privacy Policy</a></li>
                            <li><a href="/terms" className="text-white text-[20px] hover:text-gray-400">Terms of Service</a></li>
                            <li><a href="/contact" className="text-white text-[20px] hover:text-gray-400">Contact</a></li>
                        </ul>
                    </div>
            </div>
             <div className="flex justify-between border-t border-gray-600 mt-10 pt-10">
                <div>
                    <h4 className="text-[20px] text-white">Stay Updated</h4>
                    <p className="text-gray-400">Subscribe to get tips, offers, <br></br> and event info straight to your inbox.</p>
                </div>
                <div className="flex items-center gap-4">
                    <input type="email" placeholder="Enter your email" className="px-5 w-100 py-4 rounded-[30px] border border-gray-600 text-gray-300 placeholder:text-gray-500 focus:outline-none focus:ring-1 focus:ring-[#F7FF06] focus:ring-offset-1" />
                    <button className="px-5 py-2 bg-[#F7FF06] text-black text-[20px] font-semibold rounded-[30px] hover:bg-[#e0e0e0] focus:outline-none focus:ring-2 focus:ring-[#F7FF06] focus:ring-offset-2 flex items-center gap-2 cursor-pointer">Subscribe <span className="flex items-center w-10 h-10 rounded-full bg-[#fff] text-white flex items-center justify-center gap-2"><img src="/ArrowLeft.png" alt="Arrow Right" className="" /></span></button>
                </div>
             </div>
        </footer>
        </>
    );
}