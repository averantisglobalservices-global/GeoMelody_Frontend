'use client'
import { useParams } from "next/navigation";
export default  function Page() {
  
const { id } = useParams();

    return (
        <div className="container-fluid mx-auto px-20 pt-40 pb-10">
            <div className="flex items-center">
                    <div className="w-[70%] gap-10">
                          <h3 className=" text-[62px] font-anton leading-none gradient-text">ARTIST SERVICES A&R</h3>
         <h4 className="text-[#F7FF06] text-[42px] font-bold" >Welcome to Geomelody Artist Services A&R</h4>
                    </div>
                     <div className="w-[30%] text-right flex items-center justify-end">
                        <img src="/logo-circle.png" alt="Geomelody Artist Services A&R" className="w-30" />
                     </div>
            </div>
                 <p className="text-[24px] text-white my-4">At Geomelody, we're committed to amplifying our artists' voices—both on and off the stage. 
        That’s why we’re excited to introduce our brand-new Podcast Scheduling Service, 
        designed to connect Geomelody artists with top podcast opportunities across the industry.</p>


        <div className="flex gap-15 items-center mt-20 relative">
            <div className="w-[40%]">
                <img src="/image-2.png" alt="Geomelody Artist Services A&R" className="w-full h-auto rounded-[30px]" />
            </div>
            <div className="w-[60%]">
                <h5 className="text-[32px] text-[#F7FF06] font-bold mb-4">Our Philosophy</h5>
                <p className="text-[20px] text-white">In the realm of Artist Services A&R, we recognize that extraordinary talent deserves exceptional support. We believe in the power of collaboration and strategic guidance to elevate artists to new heights. Our focus is not only on identifying potential but on cultivating it with precision and care, ensuring that each artist's unique sound reaches its fullest expression.</p>
            </div>
            <img src="/Arrow1.png" alt="Geomelody Artist Services A&R" className="line-two" />
        </div>

        <div className="flex gap-15 items-center mt-10 bg-[#190030] p-6 rounded-[30px]">
            <div className="w-[85%]">
                <h5 className="text-[32px] text-[#F7FF06] font-bold mb-4">How We Work</h5>
                <p className="text-[20px] text-white">Our experienced A&R team at Iron Gate Records Artist Services A&R works tirelessly to scout promising talent and provide them with the resources they need to thrive. We offer a range of services, including song selection, production oversight, image consulting, marketing strategy development and technology integration. Our holistic approach ensures that every aspect of the artist’s career is aligned with their vision and our high standards of excellence.</p>
            </div>
            <div className="w-[15%]">
                <img src="/image-1.png" alt="Geomelody Artist Services A&R" className="w-full h-auto rounded-[30px]" />
            </div>
            

        </div>
         <div className="flex gap-15 items-center mt-10 bg-[#3E0047] p-6 rounded-[30px]">
             <div className="w-[15%]">
                <img src="/image-1.png" alt="Geomelody Artist Services A&R" className="w-full h-auto rounded-[30px]" />
            </div>
            <div className="w-[85%]">
                <h5 className="text-[32px] text-[#F7FF06] font-bold mb-4">From Discovery to Stardom</h5>
                <p className="text-[20px] text-white mb-3">Our journey with you goes beyond mere talent scouting. We commit to transforming talent into polished, market-ready music that resonates with audiences worldwide. With Iron Gate Records' extensive network and industry know-how, artists under our wing gain access to top-tier production, promotional opportunities, and global distribution channels.</p>
                  <p className="text-[20px] text-white">Our journey with you goes beyond mere talent scouting. We commit to transforming talent into polished, market-ready music that resonates with audiences worldwide. With Iron Gate Records' extensive network and industry know-how, artists under our wing gain access to top-tier production, promotional opportunities, and global distribution channels.</p>
            </div>
           
            

        </div>


            </div>  

    )
}