'use client'
import { AnimatePresence, motion } from "motion/react";


export default function OurStory(){
    return (
        <div className="relative">
            <div className="container-fluid mx-auto px-20 text-center py-15 ">
                 <motion.div
               initial={{ opacity: 0, y: 100 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                transition={{ duration: 0.8 }}>
                    <h2 className=" text-[92px] font-anton leading-none gradient-text">More Than Music. A World of Possibilities.</h2>
                </motion.div>
               
                <p className="text-[24px] text-white my-4">Music is more than a sound. It is a form of expression, a source of inspiration and a powerful way to connect people across cultures and communities.
                    Geomelody is built around the passion for music and entertainment, bringing together creative talent, industry opportunities and engaging experiences. From supporting artists and promoting music to creating memorable live events, our aim is to contribute to a connected and evolving entertainment ecosystem.
                    Whether you are an emerging artist, an established performer, an event organiser or someone who simply loves music, Geomelody welcomes you.</p>
                    <a href="#" className="butn butn__new mt-5">Read Our Story</a>
            </div>
            <img src="/ellepse-blur.png" alt="ellepse-blur" className="ellepse-blur" /> 
             <img src="/vector.png" alt="ellepse-blur" className="vector-image" /> 
     


        </div>
    )
}