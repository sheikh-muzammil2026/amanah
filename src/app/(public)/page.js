import HeroSection from "@/components/home/hero";
import MarqueeBand from "@/components/home/MarqueeBand";
import AboutMaktabSection from "@/components/home/AboutMaktabSection";
import WhyChooseUs from "@/components/home/whyChooseUs";
import FeaturedSections from "@/components/home/featuredSection";
import ScheduleAndNoticesSection from "@/components/home/ScheduleAndNoticesSection";
import ProgramsSection from "@/components/home/ProgramsSection";
import GallerySection from "@/components/home/GallerySection";
import TestimonialsSection from "@/components/home/TestimonialsSection";
import HomeCtaBanner from "@/components/home/ctaBanner";
import { getPublicGallery, getPublicNotices } from "@/lib/serverData";

export default async function HomePage() {
  const [noticesRes, galleryRes] = await Promise.all([
    getPublicNotices(6),
    getPublicGallery(),
  ]);

  const initialNotices = Array.isArray(noticesRes?.data)
    ? noticesRes.data
    : Array.isArray(noticesRes?.notices)
      ? noticesRes.notices
      : Array.isArray(noticesRes)
        ? noticesRes
        : [];

  const initialGallery = {
    photos: Array.isArray(galleryRes?.photos) ? galleryRes.photos : [],
    videos: Array.isArray(galleryRes?.videos) ? galleryRes.videos : [],
  };

  return (
    <div>
      <HeroSection />
      <MarqueeBand />
      <AboutMaktabSection />
      <WhyChooseUs />
      <FeaturedSections />
      <ScheduleAndNoticesSection initialNotices={initialNotices} />
      <ProgramsSection />
      <GallerySection initialGallery={initialGallery} />
      <TestimonialsSection />
      <HomeCtaBanner />
    </div>
  );
}
