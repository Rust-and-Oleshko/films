import { useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Play } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function CTABanner() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.cta-content',
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
          },
        }
      );
    });
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-[#e5e5e5] py-20 md:py-32"
    >
      <div className="cta-content mx-auto max-w-[84.375rem] px-5 text-center md:px-8">
        <h2 className="text-3xl font-medium text-[#0a0a0a] md:text-5xl lg:text-6xl">
          Погрузись в мир кино
        </h2>
        <p className="mx-auto mt-4 max-w-lg text-[#4d4d4d]">
          Тысячи фильмов и сериалов ждут тебя. Начни свой кинематографический путь прямо сейчас.
        </p>
        <Link to="/search" className="btn-primary mt-8 inline-flex bg-[#0a0a0a] text-[#fdfdfd] hover:bg-[#222]">
          <Play className="h-4 w-4" />
          Смотреть сейчас
        </Link>
      </div>
    </section>
  );
}
