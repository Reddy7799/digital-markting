import React from "react";
import { Facebook, Instagram, Twitter, Mail, Phone, MapPin, Youtube } from "lucide-react";

const Footer = () => {
  const scrollToSection = (id) => {
    const section = document.getElementById(id);
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  };

  const gradientStyle = {
    backgroundImage: "linear-gradient(to right, #f97316, #ef4444)",
  };

  return (
    <footer className="relative bg-gradient-to-r from-gray-200 via-orange-200 to-red-200 text-black pt-10 overflow-hidden">

      {/* Decorative Top Border */}
      <div
        className="absolute top-0 left-0 w-full h-1"
        style={gradientStyle}
      />

      {/* Background Decorative Blurs */}
      <div className="absolute top-0 left-0 w-72 sm:w-96 h-72 sm:h-96 bg-orange-500/10 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2 pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-72 sm:w-96 h-72 sm:h-96 bg-red-500/10 rounded-full blur-3xl translate-x-1/2 translate-y-1/2 pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-12 mb-12">

          {/* COLUMN 1 */}
          <div className="flex flex-col gap-6">

            <div className="flex items-center">
              <img
                src="got/logo.png"
                alt="logo"
                className="h-16 sm:h-20 w-40 sm:w-60 object-contain"
              />
            </div>

            <p className="text-gray-700 text-sm leading-relaxed text-[15px]">
              We help businesses grow online through powerful digital marketing,
              branding, and performance-driven strategies that generate real results.
            </p>

            {/* Social Icons */}
            <div className="flex flex-wrap gap-3 sm:gap-4 mt-2">
              {[
                { icon: <Facebook size={18} />, link: "https://www.facebook.com/vblpdigitalservices" },
                { icon: <Instagram size={18} />, link: "https://www.instagram.com/vblptechsolutions/" },
                { icon: <Twitter size={18} />, link: "https://www.instagram.com/vblptechsolutions/" },
                { icon: <Youtube size={18} />, link: "https://www.youtube.com/@vblptechsolutions2399" }
              ].map((social, index) => (
                <a
                  key={index}
                  href={social.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-full border border-gray-400 flex items-center justify-center text-gray-700 hover:border-orange-500 hover:text-orange-600 hover:bg-orange-100 transition-all duration-300"
                >
                  {social.icon}
                </a>
              ))}
            </div>

          </div>

          {/* COLUMN 2 */}
          <div className="lg:pl-8">
            <h3 className="text-lg font-semibold mb-6 text-black relative inline-block">
              Quick Links
              <span className="absolute left-0 -bottom-2 w-8 h-0.5 bg-orange-500 rounded-full" />
            </h3>

            <ul className="space-y-3">
              {[
                { label: "Home", id: "home" },
                { label: "Services", id: "services" },
                { label: "Work", id: "work" },
                { label: "About", id: "about" },
                { label: "Other Services", id: "otherservice-sectiont" },
                { label: "Contact", id: "contact" }
              ].map((link, index) => (
                <li key={index}>
                  <button
                    onClick={() => scrollToSection(link.id)}
                    className="text-gray-700 hover:text-orange-600 transition-colors duration-300 text-sm flex items-center group"
                  >
                    <span className="w-0 group-hover:w-2 h-px bg-orange-500 mr-0 group-hover:mr-2 transition-all duration-300" />
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* COLUMN 3 */}
          <div>
            <h3 className="text-lg font-semibold mb-6 text-black relative inline-block">
              Our Services
              <span className="absolute left-0 -bottom-2 w-8 h-0.5 bg-orange-500 rounded-full" />
            </h3>

            <ul className="space-y-3">
              {[
                "SEO",
                "PPC Advertising",
                "Social Media Marketing",
                "Email Marketing",
                "Lead Generation",
                "WhatsApp Automation"
              ].map((item, index) => (
                <li key={index}>
                  <button
                    onClick={() => scrollToSection("services")}
                    className="text-gray-700 hover:text-orange-600 transition-colors duration-300 text-sm flex items-center group"
                  >
                    <span className="w-0 group-hover:w-2 h-px bg-orange-500 mr-0 group-hover:mr-2 transition-all duration-300" />
                    {item}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* COLUMN 4 */}
          <div>
            <h3 className="text-lg font-semibold mb-6 text-black relative inline-block">
              Contact Info
              <span className="absolute left-0 -bottom-2 w-8 h-0.5 bg-orange-500 rounded-full" />
            </h3>

            <div className="space-y-5">

              <div className="flex items-start gap-4 group">
                <div className="mt-1 w-8 h-8 rounded-md bg-gray-300 flex items-center justify-center text-orange-500 group-hover:bg-orange-100 transition-colors shrink-0">
                  <MapPin size={16} />
                </div>

                <p className="text-gray-700 text-sm leading-relaxed">
                  KPHB, Hitech City Road,
                  <br />
                  Hyderabad, Telangana
                </p>
              </div>

              <div className="flex items-center gap-4 group">
                <div className="w-8 h-8 rounded-md bg-gray-300 flex items-center justify-center text-orange-500 group-hover:bg-orange-100 transition-colors shrink-0">
                  <Phone size={16} />
                </div>

                <a
                  href="tel:+918309390566"
                  className="text-gray-700 text-sm hover:text-orange-600 transition-colors"
                >
                  +91-8309390566
                </a>
              </div>

              <div className="flex items-center gap-4 group">
                <div className="w-8 h-8 rounded-md bg-gray-300 flex items-center justify-center text-orange-500 group-hover:bg-orange-100 transition-colors shrink-0">
                  <Mail size={16} />
                </div>

                <a
                  href="mailto:info@vblptechsolutions.com"
                  className="text-gray-700 text-sm hover:text-orange-600 transition-colors break-all"
                >
                  info@vblptechsolutions.com
                </a>
              </div>

            </div>
          </div>

        </div>

        {/* Bottom Bar */}

        <div className="border-t border-gray-400 pt-4 flex flex-col md:flex-row justify-between items-center gap-4 text-center md:text-left">

          <p className="text-gray-700 text-sm">
            © {new Date().getFullYear()} VBLP Digital. All Rights Reserved.
          </p>

          <div className="flex gap-6 text-sm">
            <span className="text-gray-700 text-sm ">
              Powered by VBLP Tech Solutions
            </span>
          </div>

        </div>

      </div>
    </footer>
  );
};

export default Footer;