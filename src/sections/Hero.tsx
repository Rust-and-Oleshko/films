import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { Play, ChevronDown } from 'lucide-react';
import MeshLineBackground from '@/components/MeshLineBackground';
import gsap from 'gsap';

export default function Hero() {
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        titleRef.current,
        { opacity: 0, y: 60 },
        { opacity: 1, y: 0, duration: 1, ease: 'power3.out', delay: 0.3 }
      );
      gsap.fromTo(
        subtitleRef.current,
        { opacity: 0, y: 40 },
        { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out', delay: 0.6 }
      );
      gsap.fromTo(
        ctaRef.current,
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out', delay: 0.9 }
      );
    });

    return () => ctx.revert();
  }, []);

  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#0a0a0a]">
      <MeshLineBackground />

      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#0a0a0a]/30 to-[#0a0a0a]" />

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center px-5 text-center">
        <h1
          ref={titleRef}
          className="text-[12vw] font-medium leading-[0.9] tracking-tighter text-[#fdfdfd] md:text-[10vw]"
          style={{ opacity: 0 }}
        >
          MoviePulse
        </h1>
        <p
          ref={subtitleRef}
          className="mt-6 max-w-md text-base text-[#4d4d4d] md:text-lg"
          style={{ opacity: 0 }}
        >
          Кинематограф без границ. Открой для себя мир кино.
        </p>
        <div ref={ctaRef} className="mt-10 flex flex-col gap-4 sm:flex-row" style={{ opacity: 0 }}>
          <Link to="/search" className="btn-primary">
            <Play className="h-4 w-4" />
            Начать просмотр
          </Link>
          <Link to="/watched" className="btn-outline">
            Моя коллекция
          </Link>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <ChevronDown className="h-6 w-6 text-[#4d4d4d]" />
      </div>
    </section>
  );
}
