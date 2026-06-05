import AnnouncementBanner from "@/components/ui/AnnouncementBanner";
import LoadingScreen from "@/components/ui/LoadingScreen";
import HeroSection from "@/components/home/HeroSection";
import StatsSection from "@/components/home/StatsSection";
import FeaturedRooms from "@/components/home/FeaturedRooms";
import WhyChooseUs from "@/components/home/WhyChooseUs";
import Testimonials from "@/components/home/Testimonials";
import CTASection from "@/components/home/CTASection";

export default function HomePage() {
  return (
    <>
      <LoadingScreen />
      <AnnouncementBanner />
      <HeroSection />
      <StatsSection />
      <div className="section-divider" />
      <FeaturedRooms />
      <div className="section-divider" />
      <WhyChooseUs />
      <div className="section-divider" />
      <Testimonials />
      <CTASection />
    </>
  );
}
