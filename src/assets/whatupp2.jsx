import React, { useState, useEffect } from "react";
import { FaWhatsapp, FaArrowUp } from "react-icons/fa";

function Whatsupp2() {
  const [showArrow, setShowArrow] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  const phoneNumber = "918309390566";
  const message = "Hello, I would like to know more about your services.";
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

  useEffect(() => {
    const handleScroll = () => {
      setShowArrow(window.scrollY > 300);
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = (window.scrollY / totalHeight) * 100;
      setScrollProgress(progress);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const circumference = 138.2;
  const offset = circumference - (scrollProgress / 100) * circumference;

  return (
    <>
      {/* 1. WhatsApp Floating Button with Growing Effect */}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 w-14 h-14 flex items-center justify-center 
                   bg-green-500 text-white rounded-full 
                   shadow-lg shadow-green-500/40 
                   transition-all duration-300 ease-in-out
                   hover:scale-110 hover:bg-green-600
                   animate-gentle-pulse" // Custom growing animation
      >
        <FaWhatsapp size={28} />
      </a>

      {/* 2. Scroll Progress Button with Growing Effect */}
      <button
        onClick={scrollToTop}
        className={`fixed right-7 z-50 w-12 h-12 flex items-center justify-center rounded-full transition-all duration-500 
                    animate-gentle-pulse // Same growing animation
                    ${
                      showArrow 
                        ? "opacity-100 bottom-24 translate-y-0" 
                        : "opacity-0 bottom-24 translate-y-10 pointer-events-none"
                    }`}
      >
        {/* SVG Progress Ring */}
        <svg className="absolute inset-0 w-full h-full -rotate-90">
          <circle
            cx="24"
            cy="24"
            r="22"
            fill="transparent"
            stroke="currentColor"
            strokeWidth="2.5"
            className="text-white/10"
          />
          <circle
            cx="24"
            cy="24"
            r="22"
            fill="transparent"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            strokeLinecap="round"
            className="text-orange-500 transition-all duration-150 ease-out"
          />
        </svg>

        {/* Arrow Icon */}
        <div className="relative z-10 text-orange-500">
          <FaArrowUp size={16} />
        </div>
      </button>

      {/* Custom Tailwind Animation Styles */}
      <style jsx>{`
        @keyframes gentle-pulse {
          0%, 100% {
            transform: scale(1);
            box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05);
          }
          50% {
            transform: scale(1.08); /* Grows to 108% size */
            box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.15), 0 10px 10px -5px rgba(0, 0, 0, 0.04);
          }
        }
        
        .animate-gentle-pulse {
          animation: gentle-pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
        }
      `}</style>
    </>
  );
}

export default Whatsupp2;