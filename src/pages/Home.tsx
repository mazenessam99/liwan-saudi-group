import CTASection from "@/components/home/CTASection";
import DestinationsSection from "@/components/home/DestinationsSection";
import { FAQSection } from "@/components/home/FAQSection";
import HeroSlider from "@/components/home/HeroSlider";
import HotelsSection from "@/components/home/HotelsSection";
import OffersSection from "@/components/home/OffersSection";
import PartnersSection from "@/components/home/PartnersSection";
import RestaurantSection from "@/components/home/RestaurantSection";
import RoomServiceSection from "@/components/home/RoomServiceSection";
import TestimonialsSection from "@/components/home/TestimonialsSection";
import WhyLiwanSection from "@/components/home/WhyLiwanSection";

export default function Home() {
    return (
        <main className="">
            <HeroSlider />
            <HotelsSection/>
            <DestinationsSection/>
            <RestaurantSection/>
            <OffersSection/>
            <TestimonialsSection/>
            <WhyLiwanSection/>
            <FAQSection/>
            <RoomServiceSection/>
            <PartnersSection/>
            <CTASection/>
        </main>
    )
}
