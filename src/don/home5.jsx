import React, { useState, useEffect } from "react";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion"; // ✅ missing import

const Hero = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  // Detect scroll
  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Scroll to Contact
  const goToContact = () => {
    const section = document.getElementById("contact");
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div
      className="min-h-screen bg-white relative overflow-hidden font-sans"
      id="home"
    >
      {/* Background Gradient */}
      <div className="absolute top-0 left-0 w-full lg:w-[60%] h-full bg-gradient-to-br from-red-200 via-orange-200 to-red-100 z-0"></div>

      {/* Curve SVG */}
      <svg
        className="absolute inset-0 w-full h-full z-0 pointer-events-none hidden lg:block"
        viewBox="0 0 1440 900"
        preserveAspectRatio="none"
      >
        <defs>
          <linearGradient id="grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#f97316" />
            <stop offset="100%" stopColor="#ea580c" />
          </linearGradient>
        </defs>

        <path
          d="M0,0 L0,900 C 650,900 650,0 1440,0 L1440,900 L0,900 Z"
          fill="url(#grad)"
        />
      </svg>

      {/* Hero Content */}
      <div className="relative z-10 flex flex-col lg:flex-row items-center min-h-screen pt-20">
        
        {/* LEFT TEXT */}
        <div className="w-full lg:w-1/2 flex items-center justify-center px-6 lg:px-16 py-12">
          <div className="max-w-lg">
            <div className="flex items-center gap-3 mb-4">
              <span className="w-8 h-[2px] bg-orange-500"></span>
              <h2 className="text-sm md:text-lg font-semibold text-orange-500 tracking-wide">
                A Creative
              </h2>
            </div>

            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold bg-gradient-to-r from-black via-orange-500 to-red-500 bg-clip-text text-transparent leading-[1.05] tracking-tight">
              Digital Marketing
            </h1>

            <p className="text-gray-800 mt-6 leading-relaxed text-sm sm:text-base">
              At VBLP Tech Solutions Pvt. Ltd., we help businesses grow faster
              with powerful digital marketing strategies designed to increase
              visibility, generate quality leads, and build strong online
              brands. Our team combines creativity, data-driven insights, and
              the latest marketing tools to deliver measurable results.
              In today’s digital world, having a strong online presence is
              essential. Our digital marketing services ensure your business
              reaches the right audience at the right time through targeted
              campaigns and optimized strategies.
            </p>

            {/* Button */}
            <button
              onClick={goToContact}
              className="mt-10 group flex items-center gap-3 bg-orange-600 text-black font-semibold px-8 py-4 rounded-full shadow-lg border-2 border-orange-600 transition-all duration-300 hover:bg-white hover:text-orange-600 hover:scale-105"
            >
              Get Started
              <ArrowRight
                size={20}
                className="group-hover:translate-x-1 transition-transform"
              />
            </button>
          </div>
        </div>

        {/* RIGHT IMAGE */}
        <div className="w-full lg:w-1/2 relative h-[500px] lg:h-full flex items-center justify-center p-6 lg:p-0">
          <div className="absolute inset-0 bg-gradient-to-r from-orange-300 to-red-300 rounded-[60%_40%_30%_70%/60%_30%_70%_40%] blur-3xl opacity-40"></div>

          {/* Blob Shape Image */}
          <motion.img
            src="/got/image22.png"
            alt="Digital marketing illustration"
            className="relative rounded-[60%_40%_30%_70%/60%_30%_70%_40%] object-cover shadow-2xl"
            animate={{ y: [0, -12, 0] }}
            transition={{ duration: 6, repeat: Infinity }}
          />
        </div>

      </div>
    </div>
  );
};

export default Hero;