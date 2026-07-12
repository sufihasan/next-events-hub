// import { Button } from "@/components/ui/button";
// import Image from "next/image";

import { EventsSection } from "@/components/pages/home/EventsSection";
import HeroSection from "@/components/pages/home/HeroSection";
import { ServiceSection } from "@/components/pages/home/ServiceSection";



export default function Home() {
  return (
    <div>
      <HeroSection />
      <ServiceSection />
      <EventsSection />
    </div>
  );
}
