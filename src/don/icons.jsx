import React from "react";
import { FaLinkedin } from "react-icons/fa";

import {
  SiGoogleads,
  SiFacebook,
  SiInstagram,
  SiMailchimp,
  SiSemrush,
  SiHubspot,
  SiTiktok
} from "react-icons/si";

export default function Platforms() {

  const platforms = [
    { icon: <SiGoogleads size={34} />, name: "Google Ads" },
    { icon: <SiFacebook size={34} />, name: "Facebook Ads" },
    { icon: <SiInstagram size={34} />, name: "Instagram Marketing" },
    { icon: <FaLinkedin size={34} />, name: "LinkedIn Ads" },
    { icon: <SiMailchimp size={34} />, name: "Mailchimp" },
    { icon: <SiSemrush size={34} />, name: "SEMRush" },
    { icon: <SiHubspot size={34} />, name: "HubSpot" },
    { icon: <SiTiktok size={34} />, name: "TikTok Ads" }
  ];

  return (
    <section className="py-10 bg-gradient-to-r from-gray-100 via-orange-100 to-red-100 ">

      <div className="max-w-7xl mx-auto">

        {/* Title */}
        <h2 className="text-5xl font-bold text-center bg-gradient-to-r from-black via-orange-500 to-red-500 bg-clip-text text-transparent mb-14">
          Technologies & Platforms We Use
        </h2>

        {/* Grid */}
        <div className="grid md:grid-cols-4 sm:grid-cols-2 gap-8">

          {platforms.map((item, index) => (
            <div
              key={index}
              className="group bg-gradient-to-r from-gray-100 via-orange-100 to-red-100  rounded-xl shadow-md p-8 text-center
              transition-all duration-300
              hover:bg-orange-50
              hover:-translate-y-2
              hover:shadow-[0_15px_35px_rgba(255,115,0,0.35)]"
            >

              {/* Icon */}
              <div className="flex justify-center mb-4 text-gray-700 transition duration-300 group-hover:text-orange-500">
                {item.icon}
              </div>

              {/* Text */}
              <h3 className="text-gray-600 text-lg font-medium group-hover:text-orange-600 transition">
                {item.name}
              </h3>

            </div>
          ))}

        </div>

      </div>

    </section>
  );
}