import Image from "next/image";
import Banner from "../../component/Banner";
import OurStory from "../../component/OurStory";
import WhatWeDo from "../../component/WhatWeDo";
import Artist from "../../component/Artist";
import JointEvent from "../../component/JointEvent";


export default function Home() {
  return (
    <div>
        <Banner />

             <OurStory />
            <WhatWeDo />
            <Artist />
            <JointEvent />
      
    </div>
  );
}
