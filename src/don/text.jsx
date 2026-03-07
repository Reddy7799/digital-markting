import React, { useEffect, useState, useCallback } from "react";
import { Quote, Star, ChevronLeft, ChevronRight } from "lucide-react";

const slides = [
  {
    name: "NSR COUNTY",
    role: "Creative Agency",
    description:
      "NSR County is a premium real estate development project focused on providing modern residential plots .",
    rating: 5,
    img: "got/image11.png",
  },
  {
    name: "Kissanemart",
    role: "E-Commerce Platform",
    description:
      "Through conversion optimization and paid ads strategy, we improved their sales by 2.8x and reduced customer acquisition cost by 35%.",
    rating: 5,
    img: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=1000&q=80",
  },
  {
    name: "Elmot",
    role: "B2B Aquaculture",
    description:
      "Elmot partnered with VBLP Digital Marketing to strengthen its online presence and reach a wider audience. ",
    rating: 5,
    img: "got/image12.png",
  },
  {
    name: "Shree Annapurna",
    role: "Local SEO",
    description:
      "Shree Annapurna partnered with VBLP Digital Marketing to enhance their online presence .",
    rating: 5,
    img: "got/image51.png",
  },
  {
    name: "VK Innovations",
    role: "PPC & ROAS",
    description:
      "VK Innovations collaborated with VBLP Digital Marketing to ",
    rating: 5,
    img: "got/image13.png",
  },
];

const Testimonial = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % slides.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [isPaused]);

  const nextSlide = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % slides.length);
  }, []);

  const prevSlide = useCallback(() => {
    setCurrentIndex((prev) => (prev - 1 + slides.length) % slides.length);
  }, []);

  const activeSlide = slides[currentIndex];

  return (
    <div className="relative w-full min-h-screen flex flex-col items-center justify-center  p-4 md:p-8">

      <div
        className="absolute inset-0 opacity-30 blur-3xl transition-all duration-1000"
        style={{ backgroundImage: `radial-gradient(circle at center, #2563eb, transparent 70%)` }}
      />

      <div className="text-center mb-10 z-10">
        <h1 className="text-3xl md:text-6xl font-bold bg-gradient-to-r from-gray-900 via-blue-600 to-indigo-600 bg-clip-text text-transparent">
          Client Success Stories
        </h1>
        <p className="text-slate-600 mt-2 font-medium text-[20px]">
          Trusted by industry leaders worldwide
        </p>
      </div>

      <div
        className="relative w-full max-w-4xl h-[500px] z-10"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >

        <div className="relative w-full h-full rounded-3xl overflow-hidden shadow-2xl group border border-white/50">

          <img
            key={activeSlide.img}
            src={activeSlide.img}
            alt={activeSlide.name}
            className="absolute inset-0 w-full h-full object-cover transition-transform duration-[7000ms] ease-linear group-hover:scale-110 animate-slow-zoom"
          />

          <div className="absolute inset-0 bg-gradient-to-r from-black via-blue-600/70 to-indigo-600/50 opacity-90 mix-blend-multiply" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />

          <div className="relative z-10 flex flex-col justify-end h-full p-8 md:p-12">

            <div className="absolute top-8 right-8 text-blue-600/50">
              <Quote size={100} className="rotate-180" />
            </div>

            <blockquote className="text-xl md:text-2xl font-light text-white leading-relaxed mb-6 italic border-l-4 border-blue-600 pl-4">
              "{activeSlide.description}"
            </blockquote>

            <div className="flex items-center justify-between border-t border-white/20 pt-6">

              <div>
                <h3 className="text-2xl font-bold text-white tracking-wide">
                  {activeSlide.name}
                </h3>
                <p className="text-blue-300 text-sm font-semibold uppercase tracking-widest mt-1">
                  {activeSlide.role}
                </p>
              </div>

              <div className="flex gap-1">
                {[1,2,3,4,5].map((star) => (
                  <Star key={star} className="w-5 h-5 text-blue-400 fill-blue-400" />
                ))}
              </div>

            </div>
          </div>
        </div>

        <button
          onClick={prevSlide}
          className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 md:-translate-x-16 w-12 h-12 rounded-full bg-white/20 backdrop-blur-md border border-blue-200 flex items-center justify-center text-blue-800 hover:bg-blue-600 hover:text-white transition-all duration-300 hover:scale-110 shadow-xl"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>

        <button
          onClick={nextSlide}
          className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 md:translate-x-16 w-12 h-12 rounded-full bg-white/20 backdrop-blur-md border border-blue-200 flex items-center justify-center text-blue-800 hover:bg-blue-600 hover:text-white transition-all duration-300 hover:scale-110 shadow-xl"
        >
          <ChevronRight className="w-6 h-6" />
        </button>

      </div>

      <div className="flex gap-2 mt-8 z-10">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentIndex(index)}
            className={`transition-all duration-500 rounded-full ${
              index === currentIndex
                ? "w-8 h-2 bg-blue-600"
                : "w-2 h-2 bg-black/20"
            }`}
          />
        ))}
      </div>

      <style jsx>{`
        @keyframes slow-zoom {
          0% { transform: scale(1); }
          100% { transform: scale(1.1); }
        }
        .animate-slow-zoom {
          animation: slow-zoom 20s infinite alternate ease-in-out;
        }
      `}</style>

    </div>
  );
};

export default Testimonial;