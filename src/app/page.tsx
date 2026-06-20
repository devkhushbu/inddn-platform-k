import AnnouncementBar from "@/components/AnnouncementBar";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import BrandsTicker from "@/components/BrandsTicker";
import BrandDiscovery from "@/components/BrandDiscovery";
import CategoriesGrid from "@/components/CategoriesGrid";
import ExploreIndia from "@/components/ExploreIndia";
import FeaturedManufacturers from "@/components/FeaturedManufacturers";
import SuccessStories from "@/components/SuccessStories";
import NewLaunches from "@/components/NewLaunches";
import ProductShowcase from "@/components/ProductShowcase";
import Collections from "@/components/Collections";
import WhyBuyIndian from "@/components/WhyBuyIndian";
import SellerPlatform from "@/components/SellerPlatform";
import Community from "@/components/Community";
import TrustBadges from "@/components/TrustBadges";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main>
      <AnnouncementBar />
      <Navbar />
      <HeroSection />
      <BrandsTicker />
      <BrandDiscovery />
      <CategoriesGrid />
      <ExploreIndia />
      <FeaturedManufacturers />
      <SuccessStories />
      <NewLaunches />
      <ProductShowcase />
      <Collections />
      <WhyBuyIndian />
      <SellerPlatform />
      <Community />
      <TrustBadges />
      <Footer />
    </main>
  );
}
