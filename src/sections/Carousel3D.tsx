import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import gsap from 'gsap';
import { Star } from 'lucide-react';

interface CarouselMovie {
  id: string;
  title: string;
  poster: string;
  rating: string;
  year: string;
  genre: string;
}

const featuredMovies: CarouselMovie[] = [
  { id: 'tt0816692', title: 'Interstellar', poster: '/images/poster-1.jpg', rating: '8.7', year: '2014', genre: 'Sci-Fi' },
  { id: 'tt1375666', title: 'Inception', poster: '/images/poster-2.jpg', rating: '8.8', year: '2010', genre: 'Drama' },
  { id: 'tt0468569', title: 'The Dark Knight', poster: '/images/poster-3.jpg', rating: '9.0', year: '2008', genre: 'Action' },
  { id: 'tt1457767', title: 'The Conjuring', poster: '/images/poster-4.jpg', rating: '7.5', year: '2013', genre: 'Horror' },
  { id: 'tt0338013', title: 'Eternal Sunshine', poster: '/images/poster-5.jpg', rating: '8.3', year: '2004', genre: 'Comedy' },
];

export default function Carousel3D() {
  const containerRef = useRef<HTMLDivElement>(null);
  const carouselRef = useRef<HTMLDivElement>(null);
  const [rotation, setRotation] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const startX = useRef(0);
  const currentRotation = useRef(0);
  const navigate = useNavigate();

  const cellCount = featuredMovies.length;
  const theta = 360 / cellCount;

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        containerRef.current,
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top 80%',
          },
        }
      );
    });

    return () => ctx.revert();
  }, []);

  // Auto-rotation
  useEffect(() => {
    let raf: number;
    function animate() {
      if (!isDragging) {
        currentRotation.current += 0.15;
        setRotation(currentRotation.current);
      }
      raf = requestAnimationFrame(animate);
    }
    raf = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(raf);
  }, [isDragging]);

  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    startX.current = e.clientX;
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return;
    const delta = e.clientX - startX.current;
    currentRotation.current += delta * 0.3;
    setRotation(currentRotation.current);
    startX.current = e.clientX;
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    setIsDragging(true);
    startX.current = e.touches[0].clientX;
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!isDragging) return;
    const delta = e.touches[0].clientX - startX.current;
    currentRotation.current += delta * 0.3;
    setRotation(currentRotation.current);
    startX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = () => {
    setIsDragging(false);
  };

  return (
    <section className="relative bg-[#0a0a0a] py-20 md:py-32">
      <div ref={containerRef} className="mx-auto max-w-[84.375rem] px-5 md:px-8">
        <h2 className="section-title mb-16 text-center">Featured Movies</h2>

        <div className="flex justify-center">
          <div
            ref={carouselRef}
            className="carousel-scene relative h-[300px] w-[280px] cursor-grab active:cursor-grabbing md:h-[400px] md:w-[350px]"
            onMouseDown={handleMouseDown}
            onMouseMove={handleMouseMove}
            onMouseUp={handleMouseUp}
            onMouseLeave={handleMouseUp}
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
          >
            <div
              className="carousel-container absolute h-full w-full"
              style={{
                transform: `translateZ(-288px) rotateY(${-rotation}deg)`,
              }}
            >
              {featuredMovies.map((movie, i) => (
                <div
                  key={movie.id}
                  className="carousel-cell absolute h-full w-full overflow-hidden rounded-xl"
                  style={{
                    transform: `rotateY(${i * theta}deg) translateZ(288px)`,
                  }}
                  onClick={() => navigate(`/movie/${movie.id}`)}
                >
                  <img
                    src={movie.poster}
                    alt={movie.title}
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-4">
                    <h3 className="text-lg font-medium text-[#fdfdfd]">{movie.title}</h3>
                    <div className="mt-1 flex items-center gap-2 text-sm text-[#e5e5e5]">
                      <span className="flex items-center gap-1">
                        <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                        {movie.rating}
                      </span>
                      <span>{movie.year}</span>
                      <span className="text-[#4d4d4d]">{movie.genre}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <p className="mt-8 text-center text-sm text-[#4d4d4d]">
          Перетаскивайте для просмотра
        </p>
      </div>
    </section>
  );
}
