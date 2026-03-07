import React, { useState, useEffect } from "react";
import {
  Target,
  Search,
  Share2,
  Megaphone,
  MousePointerClick,
  Mail,
  Video,
  Palette,
  ArrowRight,
  X,
  CheckCircle
} from "lucide-react";

const Service = () => {
  const [selectedService, setSelectedService] = useState(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const theme = {
    text: "text-blue-600",
    deepText: "text-blue-600",
    gradient: "bg-blue-600",
    softGradient: "bg-white",
    iconBg: "bg-blue-100 text-blue-600"
  };

  const commonDetails = {
    description:
      "Professional digital marketing strategies designed to grow traffic, leads and revenue for your business.",
    list: [
      "Strategy planning & research",
      "Advanced targeting methods",
      "Analytics and tracking setup",
      "Continuous performance optimization"
    ]
  };

  const services = [
    { title: "Lead Generation", icon: <Target />, img: "/got/image0.png", details: commonDetails },
    { title: "Search Engine Optimization", icon: <Search />, img: "/got/image2.png", details: commonDetails },
    { title: "Social Media Optimization", icon: <Share2 />, img: "/got/image3.png", details: commonDetails },
    { title: "Social Media Marketing", icon: <Megaphone />, img: "/got/image5.png", details: commonDetails },
    { title: "Google Ads & PPC", icon: <MousePointerClick />, img: "/got/image4.png", details: commonDetails },
    { title: "Email Marketing", icon: <Mail />, img: "/got/image7.png", details: commonDetails },
    { title: "Video Marketing", icon: <Video />, img: "/got/image6.png", details: commonDetails },
    { title: "Branding & Logo Design", icon: <Palette />, img: "/got/image8.png", details: commonDetails }
  ];

  return (
    <section className={`${theme.softGradient} py-14`} id="services">

      {/* HEADER */}
      <div className="text-center mb-12 px-4">
        <h2 className="bg-gradient-to-r from-gray-900 via-blue-600 to-purple-600 bg-clip-text text-transparent text-3xl md:text-6xl font-extrabold">
          Premium Services
        </h2>
      </div>

      {/* GRID */}
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-2 gap-6">

        {services.map((item, index) => {

          const row = Math.floor(index / 2);
          const reverse = row % 2 === 1;

          return (
            <div
              key={index}
              className={`group relative grid grid-cols-1 md:grid-cols-2 h-auto md:h-80 rounded-xl overflow-hidden bg-white shadow-lg transition-all duration-500 transform hover:-translate-y-3 hover:shadow-2xl border border-transparent hover:border-blue-400 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-20"
              }`}
              style={{ transitionDelay: `${index * 120}ms` }}
            >

              {/* glowing border */}
              <div className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition duration-500 pointer-events-none ring-2 ring-blue-600 ring-offset-2"></div>

              {/* underline */}
              <span className="absolute bottom-0 left-0 w-0 h-1 bg-blue-600 transition-all duration-500 group-hover:w-full"></span>

              {/* TEXT */}
              <div className={`relative z-10 p-6 flex flex-col justify-center ${reverse ? "md:order-2" : ""}`}>

                <div className={`mb-3 p-2 rounded-lg w-fit ${theme.iconBg}`}>
                  {item.icon}
                </div>

                <h3 className="text-slate-800 text-lg font-bold mb-2">
                  {item.title}
                </h3>

                <p className="text-slate-500 text-sm mb-4">
                  Professional solutions tailored for business growth.
                </p>

                <button
                  onClick={() => setSelectedService(item)}
                  className={`flex items-center font-semibold text-xs uppercase ${theme.text}`}
                >
                  view More
                  <ArrowRight className="ml-2 w-4 h-4" />
                </button>

              </div>

              {/* IMAGE */}
              <div className={`relative overflow-hidden ${reverse ? "md:order-1" : ""}`}>
                <img
                  src={item.img}
                  alt={item.title}
                  className="w-full h-60 md:h-full object-cover transform transition duration-700 group-hover:scale-110"
                />
              </div>

            </div>
          );
        })}
      </div>

      {/* MODAL */}
      {selectedService && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4"
          onClick={() => setSelectedService(null)}
        >
          <div
            className="bg-white w-full max-w-4xl h-[90vh] rounded-2xl shadow-2xl overflow-hidden flex flex-col md:flex-row"
            onClick={(e) => e.stopPropagation()}
          >

            <div className="hidden md:block w-2/5">
              <img
                src={selectedService.img}
                className="w-full h-full object-cover"
                alt=""
              />
            </div>

            <div className="w-full md:w-3/5 flex flex-col">

              <div className="flex justify-between items-center border-b px-6 py-4">
                <h3 className="text-xl font-bold">{selectedService.title}</h3>

                <button onClick={() => setSelectedService(null)}>
                  <X />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto px-6 py-6 space-y-6">

                <div>
                  <h4 className="font-semibold mb-2 text-blue-600">
                    Overview
                  </h4>

                  <p className="text-slate-600 text-sm">
                    {selectedService.details.description}
                  </p>
                </div>

                <div>
                  <h4 className="font-semibold mb-3 text-blue-600">
                    Key Features
                  </h4>
                  {selectedService.details.list.map((item, i) => (
                    <div key={i} className="flex items-center gap-2 mb-2">
                      <CheckCircle className="w-4 h-4 text-blue-600" />
                      <span className="text-sm">{item}</span>
                    </div>
                  ))}
                </div>
                 <div className="border-t border-slate-100 pt-6">
                             <h4 className="text-lg font-semibold mb-3 text-blue-600">Our Process</h4>
                             <div className="space-y-4 text-sm text-slate-600">
                                <p><strong className="text-slate-700">1. Discovery:</strong> We analyze your current position and goals.</p>
                                <p><strong className="text-slate-700">2. Strategy:</strong> We craft a custom roadmap for success.</p>
                                <p><strong className="text-slate-700">3. Execution:</strong> Our team implements the plan with precision.</p>
                                <p><strong className="text-slate-700">4. Optimization:</strong> We continuously refine for better results.</p>
                             </div>
                        </div>

              </div>
              

              <div className="border-t p-6">
                <button
                  onClick={() => {
                    setSelectedService(null);

                    setTimeout(() => {
                      document.getElementById("contact")?.scrollIntoView({
                        behavior: "smooth",
                      });
                    }, 200);
                  }}
                  className={`${theme.gradient} w-full text-white py-3 rounded-lg flex items-center justify-center gap-2`}
                >
                  Get in touch
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

            </div>
          </div>
        </div>
      )}

    </section>
  );
};

export default Service;