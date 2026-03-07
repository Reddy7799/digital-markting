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
    text: "text-orange-600",
    deepText: "text-red-700",
    lightBg: "bg-orange-50",
    border: "border-orange-200",
    gradient: "bg-orange-500",
    softGradient: "bg-gradient-to-r from-gray-100 via-orange-100 to-red-100",
    iconBg: "bg-orange-100 text-orange-600"
  };

  const commonDetails = {
    description:
      "Professional digital marketing strategies designed to grow traffic, leads and revenue for your business.",
    list: [
      "Strategy planning & research",
      "Advanced targeting methods",
      "Analytics and tracking setup",
      "Continuous performance optimization"
    ],
    footer:
      "Our marketing strategies focus on measurable growth and long-term business success.",
    extraInfo:
      "We combine analytics, automation and creative marketing strategies to help brands scale faster."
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
        <h2 className="bg-gradient-to-r from-black via-orange-500 to-red-500 bg-clip-text text-transparent text-3xl md:text-6xl font-extrabold">
          Premium Services
        </h2>
      </div>

      {/* GRID */}
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-2 gap-4">

        {services.map((item, index) => {

          const row = Math.floor(index / 2);
          const reverse = row % 2 === 1;

          return (
            <div
              key={index}
              className={`grid grid-cols-1 md:grid-cols-2 h-auto md:h-80 rounded-xl overflow-hidden shadow-lg transition-all duration-700 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-20"
              }`}
              style={{ transitionDelay: `${index * 120}ms` }}
            >

              {/* TEXT */}
              <div className={`p-6 flex flex-col justify-center bg-white ${reverse ? "md:order-2" : ""}`}>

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
                  Learn More
                  <ArrowRight className="ml-2 w-4 h-4" />
                </button>

              </div>

              {/* IMAGE */}
              <div className={`relative overflow-hidden ${reverse ? "md:order-1" : ""}`}>
                <img
                  src={item.img}
                  alt={item.title}
                  className="w-full h-60 md:h-full object-cover"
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

            {/* MOBILE IMAGE */}
            <div className="block md:hidden">
              <img
                src={selectedService.img}
                className="w-full h-56 object-cover"
                alt=""
              />
            </div>

            {/* LEFT IMAGE DESKTOP */}
            <div className="hidden md:block w-2/5">
              <img
                src={selectedService.img}
                className="w-full h-full object-cover"
                alt=""
              />
            </div>

            {/* RIGHT CONTENT */}
            <div className="w-full md:w-3/5 flex flex-col">

              <div className="flex justify-between items-center border-b px-6 py-4">
                <h3 className="text-xl font-bold">{selectedService.title}</h3>

                <button onClick={() => setSelectedService(null)}>
                  <X />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto px-6 py-6 space-y-6">

                <div>
                  <h4 className={`font-semibold mb-2 ${theme.deepText}`}>
                    Overview
                  </h4>

                  <p className="text-slate-600 text-sm">
                    {selectedService.details.description}
                  </p>
                </div>

                <div>
                  <h4 className={`font-semibold mb-3 ${theme.deepText}`}>
                    Key Features
                  </h4>

                  {selectedService.details.list.map((item, i) => (
                    <div key={i} className="flex items-center gap-2 mb-2">
                      <CheckCircle className="w-4 h-4 text-orange-600" />
                      <span className="text-sm">{item}</span>
                    </div>
                  ))}
                </div>

                {/* PROCESS */}
                <div className="border-t pt-5">
                  <h4 className="font-semibold mb-3">Our Process</h4>

                  <div className="space-y-2 text-sm text-gray-600">
                    <p><strong>1. Discovery:</strong> Analyze goals.</p>
                    <p><strong>2. Strategy:</strong> Build roadmap.</p>
                    <p><strong>3. Execution:</strong> Launch campaigns.</p>
                    <p><strong>4. Optimization:</strong> Improve results.</p>
                  </div>
                </div>

              </div>

              {/* BUTTON */}
              <div className="border-t p-6">
  <button
    onClick={() => {
      setSelectedService(null); // close modal

      setTimeout(() => {
        document.getElementById("contact")?.scrollIntoView({
          behavior: "smooth",
        });
      }, 200); // wait for modal to close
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