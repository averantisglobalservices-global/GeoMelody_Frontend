import Image from "next/image";
import Banner from "../../component/Banner";
import OurStory from "../../component/OurStory";
import WhatWeDo from "../../component/WhatWeDo";
import Artist from "../../component/Artist";
import JointEvent from "../../component/JointEvent";
import InstaFeed from "../../component/InstaFeed";



export default function Home() {
  return (
    <div>
        <Banner />

             <OurStory />
            <WhatWeDo />
            <Artist />
            <JointEvent />
          <InstaFeed />
    </div>
  );
}
