import Hero from '@/sections/Hero';
import Carousel3D from '@/sections/Carousel3D';
import MovieGrid from '@/sections/MovieGrid';
import SearchSection from '@/sections/SearchSection';
import CTABanner from '@/sections/CTABanner';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <div className="bg-[#0a0a0a]">
      <Hero />
      <Carousel3D />
      <MovieGrid />
      <SearchSection />
      <CTABanner />
      <Footer />
    </div>
  );
}
