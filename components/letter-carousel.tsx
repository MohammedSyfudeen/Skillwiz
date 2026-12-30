"use client";
import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";

interface CarouselSlide {
  letters: string[];
  title: string;
  description: string;
  backgroundImage: string;
  imageFit?: "cover" | "contain";
}

export default function LetterCarousel() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  const slides: CarouselSlide[] = [
    {
      letters: ["S", "K", "I", "L", "L"],
      title: "Skill Assessment",
      description:
        "Verified skill credentials — just like a license for your career",
      backgroundImage: "/images/homepage/Carousel/Drivers License.jpg",
      imageFit: "cover",
    },
    {
      letters: ["H", "I", "R", "E"],
      title: "Hiring Simplified",
      description:
        "Identify the right talent quickly with data-driven skill evaluations",
      backgroundImage: "/images/homepage/Carousel/Pick - Laptop.jpg",
      imageFit: "contain",
    },
    {
      letters: ["T", "R", "U", "S", "T"],
      title: "Secure Testing Centers",
      description:
        "Multi-layered biometric authentication ensures fair, unbiased assessments",
      backgroundImage: "/images/homepage/Carousel/Secure Center.jpg",
      imageFit: "cover",
    },
    {
      letters: ["Q", "U", "I", "Z"],
      title: "The World's Largest Skill Assessment Library",
      description:
        "Comprehensive assessments across technical, professional, and soft skills",
      backgroundImage: "/images/homepage/Carousel/Skill Library.jpg",
      imageFit: "contain",
    },
  ];

  const nextSlide = () => {
    if (!isAnimating) {
      setIsAnimating(true);
      setCurrentSlide((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
      setTimeout(() => setIsAnimating(false), 500);
    }
  };

  const prevSlide = () => {
    if (!isAnimating) {
      setIsAnimating(true);
      setCurrentSlide((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
      setTimeout(() => setIsAnimating(false), 500);
    }
  };

  useEffect(() => {
    const interval = setInterval(() => {
      nextSlide();
    }, 5000);

    return () => clearInterval(interval);
  }, [currentSlide, isAnimating]);

  return (
    <div className="max-w-7xl mx-auto px-6 pt-4">
      <div className="relative overflow-hidden rounded-xl bg-white shadow-lg border border-gray-200">
        <div className="relative h-[300px] md:h-[340px] w-full overflow-hidden">
          {slides.map((slide, index) => (
            <div
              key={index}
              className={`absolute inset-0 w-full h-full overflow-hidden transition-all duration-500 ease-in-out ${
                index === currentSlide
                  ? "opacity-100 translate-x-0"
                  : index < currentSlide
                  ? "opacity-0 -translate-x-full"
                  : "opacity-0 translate-x-full"
              }`}
            >
              {/* Background Image strictly contained inside slide bounds */}
              <div className="absolute inset-0 z-0 overflow-hidden bg-white">
                <Image
                  src={slide.backgroundImage || "/placeholder.svg"}
                  alt={`${slide.title} background`}
                  fill
                  sizes="(max-width: 1280px) 100vw, 1280px"
                  className={
                    slide.imageFit === "contain"
                      ? "object-contain p-3"
                      : "object-cover object-center"
                  }
                  priority={index === 0}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#001d4a]/80 via-[#001d4a]/45 to-[#001d4a]/30" />
              </div>

              <div className="flex flex-col justify-center items-center h-full relative z-10 px-12 pb-6">
                {/* Letters row */}
                <div className="flex justify-center items-center py-4 gap-3 sm:gap-4">
                  {slide.letters.map((letter, letterIndex) => (
                    <div
                      key={letterIndex}
                      className="w-12 h-12 sm:w-16 sm:h-16 md:w-18 md:h-18 flex items-center justify-center bg-gradient-to-br from-[#00418d] to-[#0066cc] text-white text-2xl sm:text-3xl md:text-4xl font-bold rounded-lg shadow-md transform hover:scale-110 transition-transform"
                    >
                      {letter}
                    </div>
                  ))}
                </div>

                {/* Content */}
                <div className="text-center px-4 py-2 max-w-3xl">
                  <h3 className="text-xl sm:text-2xl md:text-3xl font-bold text-white mb-2 drop-shadow">
                    {slide.title}
                  </h3>
                  <p className="text-sm sm:text-base text-white/95 drop-shadow-sm">
                    {slide.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Navigation buttons */}
        <button
          type="button"
          onClick={prevSlide}
          className="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white p-2 rounded-full shadow-md z-10 transition-colors"
          aria-label="Previous slide"
        >
          <ChevronLeft className="h-5 w-5 sm:h-6 sm:w-6 text-[#00418d]" />
        </button>
        <button
          type="button"
          onClick={nextSlide}
          className="absolute right-3 sm:right-4 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white p-2 rounded-full shadow-md z-10 transition-colors"
          aria-label="Next slide"
        >
          <ChevronRight className="h-5 w-5 sm:h-6 sm:w-6 text-[#00418d]" />
        </button>

        {/* Indicators */}
        <div className="absolute bottom-3 left-0 right-0 flex justify-center gap-2 z-10">
          {slides.map((_, index) => (
            <button
              type="button"
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`h-2.5 rounded-full transition-all ${
                index === currentSlide
                  ? "bg-[#f73e5d] w-8"
                  : "bg-white/75 w-2.5 hover:bg-white"
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
