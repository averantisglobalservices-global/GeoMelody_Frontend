'use client'
import { ChevronDown } from "lucide-react";
import React from "react";
import DownloadSection from "../../../component/DownloadSection";
import FaqSection from "../../../component/FaqSection";


export default function About(){
    const [accordionOpen, setAccordionOpen] = React.useState(0);

       const faqItems = [
        {
            question: "Our Mission?",
            answer: "Geomelody Radio can become an important broadcast vehicle for our independent artists while providing programming and an integrated approach to value creation for its listeners and advertisers. Geomelody Radio will have created an image of innovation, technological prowess and value for the indie artist that few other stations offer."
        },
        {
            question: "Our vision",
            answer: "We use a combination of advanced algorithms and user preferences to match you with the best options. Our system takes into account various factors to provide you with personalized recommendations."
        },
       
    ];




    return (
       
        <div className="container-fluid mx-auto px-20 pt-40 pb-10">
            <div className="flex gap-20 mb-20">
                    <div className="w-1/2 relative">
                        <h3 className=" text-[62px] font-anton leading-none gradient-text">About Geomelody</h3>
                         <p className="text-[24px] text-white my-4">Geomelody Radio spotlights its artists through their music, compilations of their 
                            "behind the scenes" videos, the music videos and recorded interviews.  Get to know our artists through Geomelody and through our "Artist Spotlight".</p>
                    
                           <img src="/Arrow.png" className="absolute top-[35px] right-[-165px] z-1" />
                    </div>
                      <div className="w-1/2">
                        <div className="">
                                      {faqItems.map((item, index) => (
                                          <div key={index} className="faq-item mb-0 border-b border-gray-500 py-4 cursor-pointer" onClick={() => setAccordionOpen(accordionOpen === index ? null : index)}>
                                              <h3 className={`lg:text-[30px] text-[20px] ${accordionOpen === index ? 'text-[#F7FF06]' : 'text-white'} font-medium mb-2 relative`}>{item.question}
                      
                                              <ChevronDown
                                                className={`h-6 w-6 text-white transition-transform duration-200 absolute right-0 top-1/2 transform -translate-y-1/2 ${accordionOpen === index ? "rotate-180" : ""}`}
                                              />
                      
                                              </h3>
                                              {accordionOpen === index && <p className="lg:text-[20px] text-[16px] text-gray-400">{item.answer}</p>}
                                          </div>
                                      ))}
                                  </div>
                      </div>
                        
            </div>
            <div className="flex gap-15 pt-20">
                <div className="w-[35%]">
                        <div className="bg-[#2F0059] rounded-[15px] h-100 relative">
                              <img src="/about-1.png" className="w-90 absolute bottom-0 left-0 right-0 m-auto" />
                              <img src="/logo-circle.png" className="absolute top-[-91px] right-[-196px] z-1" />
                        </div>
                </div>
                <div className="w-[65%]">
                        <div className="bg-[#2C0032] rounded-[15px] h-100 relative">
                              <img src="/about-2.png" className="w-180 absolute bottom-0 left-0 right-0 m-auto" />
                        </div>
                </div>
            </div>
          
        </div>
      
    
    )
}