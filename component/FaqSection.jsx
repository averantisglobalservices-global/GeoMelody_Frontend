'use client'

import { ChevronDown } from "lucide-react";
import React from "react";

export default function FaqSection() {
        const [accordionOpen, setAccordionOpen] = React.useState(null);

           const faqItems = [
        {
            question: "How does the free trial work?",
            answer: "Our free trial allows you to explore our services for a limited period without any charges. You can sign up and enjoy the features during the trial period."
        },
        {
            question: "How do you find different criteria in your process?",
            answer: "We use a combination of advanced algorithms and user preferences to match you with the best options. Our system takes into account various factors to provide you with personalized recommendations."
        },
        {
            question: "What do you look for in a founding team?",
            answer: "We look for founders who demonstrate strong leadership, vision, and the ability to execute their ideas effectively. Cultural fit and shared values are also important considerations."
        },
        {
            question: "Do you recommend Pay as you go or Pre pay?",
            answer: "The choice between Pay as you go and Pre pay depends on your usage patterns and budget. Pay as you go is flexible and allows you to pay for what you use, while Pre pay can offer cost savings if you have predictable usage."
        },
        {
            question: "What do I get for $0 with my plan?",
            answer: "With our $0 plan, you get access to basic features and limited usage. This allows you to try out our services and see if they meet your needs before committing to a paid plan."
        }
    ];

    return (
        <div className="container-fluid mx-auto px-20  py-15 relative">
             <div className="faq-section  px-15 pt-15 rounded-[20px]" style={{
                backgroundImage:`url('/faq-bg.png')`
             }}>
                <div className="flex gap-15">
                    <div className="w-1/2">
                        <div className="">
                {faqItems.map((item, index) => (
                    <div key={index} className="faq-item mb-0 border-b border-[#C4C4C4] py-4 cursor-pointer" onClick={() => setAccordionOpen(accordionOpen === index ? null : index)}>
                        <h3 className="lg:text-[30px] text-[20px] text-[#fff] font-medium mb-2 relative">{item.question}

                        <ChevronDown
                          className={`h-6 w-6 text-white transition-transform duration-200 absolute right-0 top-1/2 transform -translate-y-1/2 ${accordionOpen === index ? "rotate-180" : ""}`}
                        />

                        </h3>
                        {accordionOpen === index && <p className="lg:text-[20px] text-[16px] text-gray-400">{item.answer}</p>}
                    </div>
                ))}
            </div>
                    </div>
                    <div className="w-1/2">
                        <h3 className=" text-[62px] font-anton leading-none gradient-text text-left">Find Question & Answers.</h3>
                        <p className="lg:text-[20px] text-[16px] text-[#666666]">Don’t find the answer? We can help you.</p>
                        <a href="/contact" className="border border-[#F7FF06] text-[#F7FF06] px-7 py-3 rounded-[30px] inline-block mt-4 text-[20px]">Connect With Us</a>
                        <div className="faq-image">
                            <img src="/Orange-Headphone.png" alt="FAQ" className="w-full h-auto rounded-[20px]" />
                        </div>
                    </div>
                </div>
            
        </div>
        </div>
    )
}