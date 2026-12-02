'use client'
import { ChevronDown } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
export default function Header() {

 const [open, setOpen] = useState(false);
  const [openOne, setOpenOne] = useState(false);
 const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);

    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);



  return (
    <div className={`container-fluid mx-auto px-20 py-6 fixed left-0 right-0 top-0 z-30 transition-all duration-300 ${
        scrolled
          ? "bg-[#2c0c45] shadow-lg"
          : "bg-transparent"
      }`}>
      <div className="flex items-center justify-between text-white">
        <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        >
          <a href="/" className="text-2xl font-bold">
            <img src="/logo.svg" alt="Geomelody Logo" className="h-8 w-auto" />
          </a>
        </motion.div>
         <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        >
          <ul className="flex space-x-15">
            <li>
              <a href="/" className="hover:text-[#CACA00]">
                {" "}
                Home{" "}
              </a>
            </li>
            <li>
              <a href="/about" className="hover:text-[#CACA00]">
                {" "}
                About{" "}
              </a>
            </li>
             <li
          className="relative"
          onMouseEnter={() => setOpen(true)}
          onMouseLeave={() => setOpen(false)}
        >
          <a
            href="/"
            className="flex items-center gap-1 hover:text-[#CACA00]"
          >
            Services

            <motion.span
              animate={{ rotate: open ? 180 : 0 }}
              transition={{ duration: 0.3 }}
            >
              <ChevronDown size={16} />
            </motion.span>
          </a>

          <AnimatePresence>
            {open && (
              <motion.ul
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                transition={{ duration: 0.25 }}
                className="absolute left-0 top-full z-50 w-48 rounded bg-[#2c0c48] py-2 text-white shadow-lg"
              >
                <li className="px-4 py-2 hover:bg-[#CACA00] hover:text-[#19062A]">
                  <a href="/services/artist-ar">Artist Services & AR</a>
                </li>

                <li className="px-4 py-2 hover:bg-[#CACA00] hover:text-[#19062A]">
                  <a href="/services/artist-development">Artist Development</a>
                </li>

                <li className="px-4 py-2 hover:bg-[#CACA00] hover:text-[#19062A]">
                  <a href="/services/social-analytics">Social Analytics</a>
                </li>
              </motion.ul>
            )}
          </AnimatePresence>
        </li>
           <li
          className="relative"
          onMouseEnter={() => setOpenOne(true)}
          onMouseLeave={() => setOpenOne(false)}
        >
          <a
            href="/"
            className="flex items-center gap-1 hover:text-[#CACA00]"
          >
             IGR Radio

            <motion.span
              animate={{ rotate: openOne ? 180 : 0 }}
              transition={{ duration: 0.3 }}
            >
              <ChevronDown size={16} />
            </motion.span>
          </a>

          <AnimatePresence>
            {openOne && (
              <motion.ul
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                transition={{ duration: 0.25 }}
                className="absolute left-0 top-full z-50 w-48 rounded bg-[#2c0c48] py-2 text-white shadow-lg"
              >
                <li className="px-4 py-2 hover:bg-[#CACA00] hover:text-[#19062A]">
                  <a href="/igr/podcast-sheduling">Podcast Sheduling</a>
                </li>

              </motion.ul>
            )}
          </AnimatePresence>
        </li>
           
            <li>
              <a href="/contact" className="hover:text-[#CACA00]">
                Research Hub
              </a>
            </li>
            <li>
              <a href="/contact" className="hover:text-[#CACA00]">
                Studio Partners
              </a>
            </li>
            <li>
              <a href="/contact" className="hover:text-[#CACA00]">
                Blog
              </a>
            </li>
            <li>
              <a href="/contact" className="hover:text-[#CACA00]">
                Contact
              </a>
            </li>
          </ul>
          </motion.div>
      </div>
    </div>
  );
}
