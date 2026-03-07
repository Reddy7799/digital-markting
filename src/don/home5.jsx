import React, { useState, useEffect } from "react";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

const Hero = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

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
      <div className="absolute top-0 left-0 w-full lg:w-[90%] h-full bg-wh z-0"></div>

      {/* Curve SVG */}
      <svg
        className="absolute inset-0 w-full h-full z-0 pointer-events-none hidden lg:block"
        viewBox="0 0 1440 900"
        preserveAspectRatio="none"
      >
        <defs>
          <linearGradient id="heroGradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#60A5FA" />
            <stop offset="50%" stopColor="#3B82F6" />
            <stop offset="100%" stopColor="#9333EA" />
          </linearGradient>
        </defs>

        <path
          d="M0,0 L0,900 C 650,900 650,0 1440,0 L1440,900 L0,900 Z"
          fill="url(#heroGradient)"
        />
      </svg>

      {/* Hero Content */}
      <div className="relative z-10 flex flex-col lg:flex-row items-center min-h-screen pt-16 sm:pt-20">

        {/* LEFT TEXT */}
        <div className="w-full lg:w-1/2 flex items-center justify-center px-4 sm:px-6 lg:px-16 py-10">

          <div className="max-w-md text-center lg:text-left">

            <div className="flex items-center justify-center lg:justify-start gap-3 mb-4">
              <span className="w-8 h-[2px] bg-blue-600"></span>

              <h2 className="text-xs sm:text-sm md:text-lg font-semibold text-blue-600 tracking-wide">
                A Creative
              </h2>
            </div>

            <h1 className="text-3xl sm:text-4xl md:text-6xl lg:text-7xl mb-6 sm:mb-10 font-bold bg-gradient-to-r from-gray-900 via-blue-600 to-purple-600 bg-clip-text text-transparent leading-tight">
              Digital Marketing
            </h1>

            <p className="text-gray-700 leading-relaxed mb-5 text-[20px]">
              <span className="font-semibold text-blue-600">
                VBLP Tech Solutions Pvt. Ltd.
              </span>{" "}
              we help businesses grow faster with powerful digital marketing
              strategies and innovative online solutions.
            </p>

            {/* Button */}
            <div className="flex justify-center lg:justify-start">
              <button
                onClick={goToContact}
                className="mt-8 sm:mt-10 group flex items-center gap-3 bg-blue-600 text-white font-semibold px-6 sm:px-8 py-3 sm:py-4 rounded-full shadow-lg border-2 border-blue-700 transition-all duration-300 hover:bg-white hover:text-blue-600 hover:scale-105"
              >
                Get Started

                <ArrowRight
                  size={18}
                  className="group-hover:translate-x-1 transition-transform"
                />
              </button>
            </div>

          </div>
        </div>

        {/* RIGHT IMAGE */}
        <div className="w-full lg:w-1/2 relative h-[320px] sm:h-[420px] lg:h-full flex items-center justify-center p-4 sm:p-6 lg:p-0">

          {/* Glow background */}
          <div className="absolute inset-0 bg-gradient-to-r from-blue-400 to-purple-400 rounded-[60%_40%_30%_70%/60%_30%_70%_40%] blur-3xl opacity-40"></div>

          <motion.img
            src="/got/image22.png"
            alt="Digital marketing illustration"
            className="relative w-[260px] sm:w-[340px] lg:w-auto rounded-[60%_40%_30%_70%/60%_30%_70%_40%] object-cover shadow-2xl"
            animate={{ y: [0, -12, 0] }}
            transition={{ duration: 6, repeat: Infinity }}
          />

        </div>

      </div>
    </div>
  );
};

export default Hero;