import { Calendar, CircleArrowUpRightExit, ClockFading, EighthNotes, Headset, MailDot, Mic } from "lucide-react"

export default function Podcast(){


const data = [
    {
        id:1,
        title:"Dean Von Podcast",
        time:'45~60 minutes',
        category:'Dean Von',
        music:'Dean Von Music',
        shedule:'Holly Hale',
        email:'holly@irongaterecords.com',
        image:'/pod-1.png',
    },
     {
        id:2,
        title:"Hair Metal Radio",
        time:'45~60 minutes',
        category:'Dean Von',
        music:'Dean Von Music',
        shedule:'Holly Hale',
        email:'holly@irongaterecords.com',
        image:'/pod-2.png',
    },
     {
        id:3,
        title:"The Independent Musician",
        time:'45~60 minutes',
        category:'Dean Von',
        music:'Dean Von Music',
        shedule:'Holly Hale',
        email:'holly@irongaterecords.com',
        image:'/pod-1.png',
    },
     {
        id:4,
        title:"Rising Star Radio Show",
        time:'45~60 minutes',
        category:'Dean Von',
        music:'Dean Von Music',
        shedule:'Holly Hale',
        email:'holly@irongaterecords.com',
        image:'/pod-2.png',
    }
]










    return (
        

         <div className="container-fluid mx-auto px-20 pt-40 pb-10 relative">

            <div className="flex items-center">
                    <div className="w-[70%] gap-10">
                          <h3 className=" text-[62px] font-anton leading-none gradient-text">PODCAST SCHEDULING SERVICE</h3>
         <h4 className="text-[#F7FF06] text-[42px] font-bold" >Introducing Geomelody' New Podcast Scheduling Service</h4>
                    </div>
                     <div className="w-[30%]">
                        <img src="/podcast.png" alt="Geomelody Podcast Scheduling Service" className="w-full h-auto" />
                     </div>
            </div>


       
        <p className="text-[24px] text-white my-4">At Geomelody, we're committed to amplifying our artists' voices—both on and off the stage. 
        That’s why we’re excited to introduce our brand-new Podcast Scheduling Service, 
        designed to connect Geomelody artists with top podcast opportunities across the industry.</p>
            <p className="text-[24px] text-white my-4">Whether it's one of our Geomelody-controlled podcasts or a guest spot on a partner podcast from outside the label, we handle all the details—making it easier for our artists to share their stories, promote their latest releases, and engage with fans worldwide.</p>
            <p className="text-[24px] text-white my-4">Our goal is simple: maximize exposure, streamline scheduling, and strengthen artist connections with diverse audiences through the rapidly growing podcast medium.</p>
            <p className="text-[24px] text-white my-4">If you're an Geomelody artist looking to get booked, or a podcast interested in collaborating with our roster of talented musicians, we’ve got you covered.</p>
        <a href="/about" className="butn butn__new mt-15">Get started today and let your voice be heard!</a>
       



        <div>
            {data.map((item, index)=>(
                <div key={item.id} className={`flex items-center rounded-[20px] p-10 gap-10 my-10 relative ${index % 2 === 0 ? 'bg-[#3E0047]' : 'bg-[#190030]'}`}>
                    <div className="w-[15%]">
                        <img src={item.image} alt={item.title} className="w-full h-auto" />
                    </div>
                    <div className="w-[85%]">
                         <h3 className="text-[32px] font-bold text-[#fff]">{item.title}</h3>
                        <div className="flex items-center gap-20">
                            <div className="w-[50%]">
                                  <p className="text-[20px] text-white my-3 flex items-center gap-2"><ClockFading color="#F7FF06" />{item.time}</p>
                                  <p className="text-[20px] text-white my-3 flex items-center gap-2"><Mic color="#F7FF06" />Audio</p>
                                   <p className="text-[20px] text-white my-3 flex items-center gap-2"><Headset color="#F7FF06" />{item.category}</p>
                                    <p className="text-[20px] text-white my-3 flex items-center gap-2"><EighthNotes color="#F7FF06" />{item.music}</p>
                            </div>
                            <div className="w-[50%]">
                                 <p className="text-[20px] text-white my-3 flex items-center gap-2"><Calendar color="#F7FF06" />{item.shedule}</p>
                                   <p className="text-[20px] text-white my-3 flex items-center gap-2"><MailDot color="#F7FF06" />{item.email}</p>
                            </div>
                        </div>
                     
                    </div>
                    <a href="/about" className="absolute bottom-5 right-5"><CircleArrowUpRightExit color="#F7FF06" /></a>
                </div>
            ))}
        </div>

            <img src="/Ellipse-12.png" alt="Geomelody Logo" className="elepse-podcast" />


        </div>
    )
}