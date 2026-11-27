'use client'

import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { Clock, MapPin } from "lucide-react";

export default function JointEvent(){


const settings = {
    className: "center",
    centerMode: true,
    infinite: true,
    centerPadding: "100px",
    slidesToShow: 3,
    speed: 500,
    arrows:false,
    //autoplay:true,
    dots:true
  };




    return (
         <div className=" py-30 relative ">
              <h2 className=" text-[62px] font-anton leading-none gradient-text text-center">Join Events</h2>
                  <p className="text-[24px] text-white my-4 text-center">Explore live performances, musical events and entertainment experiences that celebrate creativity, talent and the connection between artists and audiences.</p>

             <div className="slider-container mt-10">
      <Slider {...settings}>
        <div className="px-5">
          <div className="relative rounded-[15px] overflow-hidden">
            <img src="/event1.png" />
            <div className="overlay-box">
                <div className="flex justify-between items-center">
                    <span className="text-[#1BC50B] bg-[#1BC50B47] font-bold px-5 py-2 rounded-[30px]">Published</span>
                    <span className="text-[#F7FF06] text-[18px] font-medium">OCT 24, 2026</span>
                </div>
                <div className="text-left">
                    <h3 className="text-[#F4F4F5] text-[24px] font-bold mb-2">Neon Horizon Tour: Live at Echo</h3>
                    <h4 className="flex items-center gap-2 mb-2 text-[16px]"><MapPin color="#F7FF06" /> The Echo Dome, Los Angeles</h4>
                    <h4 className="flex items-center gap-2 text-[#A1A1AA] text-[15px]"><Clock color="#F7FF06" /> 20:00pm - 22:00pm</h4>
                </div>
            </div>
          </div>
        </div>
        <div className="px-5">
          <div className="relative rounded-[15px] overflow-hidden">
            <img src="/event2.png" />
            <div className="overlay-box">
                <div className="flex justify-between items-center">
                    <span className="text-[#1BC50B] bg-[#1BC50B47] font-bold px-5 py-2 rounded-[30px]">Published</span>
                    <span className="text-[#F7FF06] text-[18px] font-medium">OCT 24, 2026</span>
                </div>
                <div className="text-left">
                    <h3 className="text-[#F4F4F5] text-[24px] font-bold mb-2">Neon Horizon Tour: Live at Echo</h3>
                    <h4 className="flex items-center gap-2 mb-2 text-[16px]"><MapPin color="#F7FF06" /> The Echo Dome, Los Angeles</h4>
                    <h4 className="flex items-center gap-2 text-[#A1A1AA] text-[15px]"><Clock color="#F7FF06" /> 20:00pm - 22:00pm</h4>
                </div>
            </div>
          </div>
        </div>
       <div className="px-5">
          <div className="relative rounded-[15px] overflow-hidden">
            <img src="/event1.png" />
            <div className="overlay-box">
                <div className="flex justify-between items-center">
                    <span className="text-[#1BC50B] bg-[#1BC50B47] font-bold px-5 py-2 rounded-[30px]">Published</span>
                    <span className="text-[#F7FF06] text-[18px] font-medium">OCT 24, 2026</span>
                </div>
                <div className="text-left">
                    <h3 className="text-[#F4F4F5] text-[24px] font-bold mb-2">Neon Horizon Tour: Live at Echo</h3>
                    <h4 className="flex items-center gap-2 mb-2 text-[16px]"><MapPin color="#F7FF06" /> The Echo Dome, Los Angeles</h4>
                    <h4 className="flex items-center gap-2 text-[#A1A1AA] text-[15px]"><Clock color="#F7FF06" /> 20:00pm - 22:00pm</h4>
                </div>
            </div>
          </div>
        </div>
        <div className="px-5">
          <div className="relative rounded-[15px] overflow-hidden">
            <img src="/event2.png" />
            <div className="overlay-box">
                <div className="flex justify-between items-center">
                    <span className="text-[#1BC50B] bg-[#1BC50B47] font-bold px-5 py-2 rounded-[30px]">Published</span>
                    <span className="text-[#F7FF06] text-[18px] font-medium">OCT 24, 2026</span>
                </div>
                <div className="text-left">
                    <h3 className="text-[#F4F4F5] text-[24px] font-bold mb-2">Neon Horizon Tour: Live at Echo</h3>
                    <h4 className="flex items-center gap-2 mb-2 text-[16px]"><MapPin color="#F7FF06" /> The Echo Dome, Los Angeles</h4>
                    <h4 className="flex items-center gap-2 text-[#A1A1AA] text-[15px]"><Clock color="#F7FF06" /> 20:00pm - 22:00pm</h4>
                </div>
            </div>
          </div>
        </div>
        <div className="px-5">
          <div className="relative rounded-[15px] overflow-hidden">
            <img src="/event1.png" />
            <div className="overlay-box">
                <div className="flex justify-between items-center">
                    <span className="text-[#1BC50B] bg-[#1BC50B47] font-bold px-5 py-2 rounded-[30px]">Published</span>
                    <span className="text-[#F7FF06] text-[18px] font-medium">OCT 24, 2026</span>
                </div>
                <div className="text-left">
                    <h3 className="text-[#F4F4F5] text-[24px] font-bold mb-2">Neon Horizon Tour: Live at Echo</h3>
                    <h4 className="flex items-center gap-2 mb-2 text-[16px]"><MapPin color="#F7FF06" /> The Echo Dome, Los Angeles</h4>
                    <h4 className="flex items-center gap-2 text-[#A1A1AA] text-[15px]"><Clock color="#F7FF06" /> 20:00pm - 22:00pm</h4>
                </div>
            </div>
          </div>
        </div>
        <div className="px-5">
          <div className="relative rounded-[15px] overflow-hidden">
            <img src="/event2.png" />
            <div className="overlay-box">
                <div className="flex justify-between items-center">
                    <span className="text-[#1BC50B] bg-[#1BC50B47] font-bold px-5 py-2 rounded-[30px]">Published</span>
                    <span className="text-[#F7FF06] text-[18px] font-medium">OCT 24, 2026</span>
                </div>
                <div className="text-left">
                    <h3 className="text-[#F4F4F5] text-[24px] font-bold mb-2">Neon Horizon Tour: Live at Echo</h3>
                    <h4 className="flex items-center gap-2 mb-2 text-[16px]"><MapPin color="#F7FF06" /> The Echo Dome, Los Angeles</h4>
                    <h4 className="flex items-center gap-2 text-[#A1A1AA] text-[15px]"><Clock color="#F7FF06" /> 20:00pm - 22:00pm</h4>
                </div>
            </div>
          </div>
        </div>
        <div className="px-5">
          <div className="relative rounded-[15px] overflow-hidden">
            <img src="/event1.png" />
            <div className="overlay-box">
                <div className="flex justify-between items-center">
                    <span className="text-[#1BC50B] bg-[#1BC50B47] font-bold px-5 py-2 rounded-[30px]">Published</span>
                    <span className="text-[#F7FF06] text-[18px] font-medium">OCT 24, 2026</span>
                </div>
                <div className="text-left">
                    <h3 className="text-[#F4F4F5] text-[24px] font-bold mb-2">Neon Horizon Tour: Live at Echo</h3>
                    <h4 className="flex items-center gap-2 mb-2 text-[16px]"><MapPin color="#F7FF06" /> The Echo Dome, Los Angeles</h4>
                    <h4 className="flex items-center gap-2 text-[#A1A1AA] text-[15px]"><Clock color="#F7FF06" /> 20:00pm - 22:00pm</h4>
                </div>
            </div>
          </div>
        </div>
       <div className="px-5">
          <div className="relative rounded-[15px] overflow-hidden">
            <img src="/event2.png" />
            <div className="overlay-box">
                <div className="flex justify-between items-center">
                    <span className="text-[#1BC50B] bg-[#1BC50B47] font-bold px-5 py-2 rounded-[30px]">Published</span>
                    <span className="text-[#F7FF06] text-[18px] font-medium">OCT 24, 2026</span>
                </div>
                <div className="text-left">
                    <h3 className="text-[#F4F4F5] text-[24px] font-bold mb-2">Neon Horizon Tour: Live at Echo</h3>
                    <h4 className="flex items-center gap-2 mb-2 text-[16px]"><MapPin color="#F7FF06" /> The Echo Dome, Los Angeles</h4>
                    <h4 className="flex items-center gap-2 text-[#A1A1AA] text-[15px]"><Clock color="#F7FF06" /> 20:00pm - 22:00pm</h4>
                </div>
            </div>
          </div>
        </div>
        <div className="px-5">
          <div className="relative rounded-[15px] overflow-hidden">
            <img src="/event2.png" />
            <div className="overlay-box">
                <div className="flex justify-between items-center">
                    <span className="text-[#1BC50B] bg-[#1BC50B47] font-bold px-5 py-2 rounded-[30px]">Published</span>
                    <span className="text-[#F7FF06] text-[18px] font-medium">OCT 24, 2026</span>
                </div>
                <div className="text-left">
                    <h3 className="text-[#F4F4F5] text-[24px] font-bold mb-2">Neon Horizon Tour: Live at Echo</h3>
                    <h4 className="flex items-center gap-2 mb-2 text-[16px]"><MapPin color="#F7FF06" /> The Echo Dome, Los Angeles</h4>
                    <h4 className="flex items-center gap-2 text-[#A1A1AA] text-[15px]"><Clock color="#F7FF06" /> 20:00pm - 22:00pm</h4>
                </div>
            </div>
          </div>
        </div>
        <div className="px-5">
          <div className="relative rounded-[15px] overflow-hidden">
            <img src="/event2.png" />
            <div className="overlay-box">
                <div className="flex justify-between items-center">
                    <span className="text-[#1BC50B] bg-[#1BC50B47] font-bold px-5 py-2 rounded-[30px]">Published</span>
                    <span className="text-[#F7FF06] text-[18px] font-medium">OCT 24, 2026</span>
                </div>
                <div className="text-left">
                    <h3 className="text-[#F4F4F5] text-[24px] font-bold mb-2">Neon Horizon Tour: Live at Echo</h3>
                    <h4 className="flex items-center gap-2 mb-2 text-[16px]"><MapPin color="#F7FF06" /> The Echo Dome, Los Angeles</h4>
                    <h4 className="flex items-center gap-2 text-[#A1A1AA] text-[15px]"><Clock color="#F7FF06" /> 20:00pm - 22:00pm</h4>
                </div>
            </div>
          </div>
        </div>
      </Slider>
    </div>
    <img src="/Ellipse-10.png" className="elipses-10" />
        </div>
    )
}