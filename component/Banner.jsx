'use client'
import { AnimatePresence, motion } from "motion/react";

export default function Banner() {
  return (
    <div className="text-white pt-40 relative" style={{ backgroundImage: `url('/banner-bg.png')`, backgroundSize: 'cover', backgroundPosition: 'center' }}>
        <div className="container-fluid mx-auto px-20">
            <div className="flex">
                <motion.div
               initial={{ opacity: 0, x: -100 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -100 }}
                transition={{ duration: 0.8 }}
                
                className="w-2/3">
                    <h1 className="text-[#CACA00] text-[132px] font-anton leading-none">MUSIC</h1>
                    <h1 className="font-anton text-[#9F05B7] text-[132px] leading-none">CONNECTS US</h1>
                    <p className="text-[36px] mb-6">Music is more than just a sound. It's a feeling, a connection, <br></br>a story waiting to be heard.</p>
                    <a href="/about" className="butn butn__new">Join as a Artist</a>
                </motion.div>
                <div className="w-1/2">
                    <div className="w-170 h-170 border-[8px] border-[#9F05B7] bg-[#331152] rounded-full">
                         <motion.div
               initial={{ opacity: 0, y: 200 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 200 }}
                transition={{ duration: 0.8 }}>
                    <img src="/banner-img.png" alt="banner-img" style={{position:'relative', zIndex:9}} />
  <img src="/banner.gif" alt="banner-animation" className="w-full absolute left-0 h-100 banner-gif" />
       <div className="blur-div"></div>
                </motion.div>
                        
                    </div>
                </div>
            </div>
         
        
        </div>
      
    </div>
  );
}