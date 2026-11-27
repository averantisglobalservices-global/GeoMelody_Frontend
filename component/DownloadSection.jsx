export default function DownloadSection() {

    return (
 <div className="container-fluid mx-auto px-20 text-center py-15 relative">
    <div className="flex flex-col md:flex-row items-center  gap-10">

        <div className="w-full md:w-1/3">
            <img src="/screen.png" alt="download" className="w-full h-auto" />
        </div>
        <div className="w-full md:w-2/3">
            <p className="text-[38px] text-white text-left">Join thousands of creators who have transformed their music content with our 
platform. Join now and experience the future of music!</p>
           <div className="flex flex-col md:flex-row items-center gap-15 mt-5">
            <div className="text-left">
                <h2 className="text-[60px] leading-none font-bold text-white">43K+</h2>
                <h5 className="text-[#F7FF06] text-[34px] font-semibold">Music Artist</h5>
            </div>
            <div className="text-left">
                <h2 className="text-[60px] leading-none font-bold text-white">1M+</h2>
                <h5 className="text-[#F7FF06] text-[34px] font-semibold">Music</h5>
            </div>
            <div className="text-left">
                <h2 className="text-[60px] leading-none font-bold text-white">83K+</h2>
                <h5 className="text-[#F7FF06] text-[34px] font-semibold">Active Users</h5>
            </div>

           </div>

            <div className="flex flex-col md:flex-row items-center gap-5 mt-10">
                <a href="#" className="border border-white text-white  flex items-center gap-2 px-10 py-4 rounded-[30px] text-[20px] font-bold" ><img src="/playstore.png" alt="Download" />Play store</a>
                <a href="#" className="border border-white text-white  flex items-center gap-2 px-10 py-4 rounded-[30px] text-[20px] font-bold"><img src="/appstore.png" alt="Download" />App store</a>
            </div>


        </div>
    </div>

    <img src="/Ellipse-12.png" className="elipses-12" />

    </div>
 

    )

}