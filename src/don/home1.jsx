import React from "react";
import { PhoneCall } from "lucide-react";

export default function AboutSection() {
  return (
    <section className="bg-gradient-to-r from-gray-100 via-orange-100 to-red-100 overflow-hidden -mt-5  px-6" id="about">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-10 md:gap-16 items-center mb-10">

        {/* LEFT IMAGES */}
        <div className="relative flex items-center justify-center">

          {/* First Image */}
          <div className="w-48 h-48 sm:w-64 sm:h-64 md:w-[420px] md:h-[420px] mt-10 md:mt-40 rounded-full overflow-hidden shadow-xl group">
            <img
              src="https://images.unsplash.com/photo-1551434678-e076c223a692"
              alt="team"
              className="w-full h-full object-cover transition duration-700 group-hover:scale-110"
            />
          </div>

          {/* Second Image */}
          <div className="w-48 h-48 sm:w-64 sm:h-64 md:w-[420px] md:h-[420px] rounded-full overflow-hidden shadow-xl group ml-4 md:ml-0">
            <img
              src="https://images.unsplash.com/photo-1552664730-d307ca884978"
              alt="team meeting"
              className="w-full h-full object-cover transition duration-700 group-hover:scale-110"
            />
          </div>

        </div>

        {/* RIGHT CONTENT */}
        <div>

          <div className="flex items-center gap-3">
            <span className="w-8 h-[2px] bg-orange-500"></span>
            <h2 className="text-sm md:text-lg font-semibold text-orange-500 tracking-wide">
              About Business
            </h2>
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-6xl font-bold mt-6 bg-gradient-to-r from-black via-orange-500 to-red-500 bg-clip-text text-transparent">
            Smart and effective <br /> business .
          </h1>

          <p className="mt-6 md:mt-7 text-gray-600 leading-relaxed text-sm md:text-base">
            VBLP Tech Solutions is a results-driven digital marketing and technology company dedicated to helping businesses grow in the digital world. We specialize in services such as Search Engine Optimization (SEO), Social Media Marketing, Website Development, Google Ads, and Online Branding. Our team combines creativity, data-driven strategies, and modern technology to deliver powerful marketing solutions that improve brand visibility, attract the right audience, and generate measurable results. At VBLP, our mission is to help businesses build a strong online presence and achieve long-term digital success.
          </p>

          <div className="flex items-center gap-6 mt-8">

            <div className="w-12 h-12 md:w-14 md:h-14 bg-orange-500 rounded-full flex items-center justify-center text-black shadow-lg">
              <PhoneCall />
            </div>

            <div>
              <p className="text-gray-500 text-sm">Call us anytime</p>
              <p className="font-semibold text-base md:text-lg">
                +91 8309390566
              </p>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}