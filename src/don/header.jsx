import React, { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

function Navbar() {

  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");

  const links = [
    { name: "Home", id: "home" },
    { name: "About", id: "about" },
    { name: "Services", id: "services" },
    { name: "Project", id: "project" },
    { name: "Otherservice", id: "Otherservice" },
    { name: "Contact", id: "contact" }
  ];

  const scrollToSection = (id) => {
    const section = document.getElementById(id);

    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
      setActive(id);
      setOpen(false);
    }
  };

  // Detect active section while scrolling
  useEffect(() => {

    const handleScroll = () => {

      links.forEach((link) => {
        const section = document.getElementById(link.id);

        if (section) {
          const top = window.scrollY;
          const offset = section.offsetTop - 100;
          const height = section.offsetHeight;

          if (top >= offset && top < offset + height) {
            setActive(link.id);
          }
        }
      });

    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);

  }, []);

  return (

    <nav className="fixed top-0 w-full z-50 shadow-lg">

      <div className="bg-gradient-to-r from-blue-400 via-indigo-500 to-purple-600 backdrop-blur-xl">

        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex justify-between items-center">

          {/* Logo */}
          <div
            onClick={() => scrollToSection("home")}
            className="cursor-pointer flex items-center"
          >
            <img
              src="got/logo.png"
              alt="Logo"
              className="h-12 w-auto object-contain"
            />
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-2 px-3 py-2">

            {links.map((link) => (

              <button
                key={link.name}
                onClick={() => scrollToSection(link.id)}
                className={`px-4 lg:px-5 py-2 text-sm lg:text-base font-semibold rounded-xl transition duration-300
                  
                  ${
                    active === link.id
                      ? "bg-white text-purple-600 shadow"
                      : "text-white hover:bg-white/30 hover:text-white"
                  }
                `}
              >
                {link.name}
              </button>

            ))}

          </div>

          {/* Mobile Toggle */}
          <button
            className="md:hidden p-2 rounded-lg hover:bg-white/30 text-white"
            onClick={() => setOpen(!open)}
          >
            {open ? <X size={26} /> : <Menu size={26} />}
          </button>

        </div>

        {/* Mobile Menu */}
        <div
          className={`md:hidden transition-all duration-500 overflow-hidden ${
            open ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
          }`}
        >

          <div className="px-6 pb-6 pt-2">

            <div className="flex flex-col gap-2 p-4 rounded-2xl border border-white/30 bg-white/20 backdrop-blur-lg shadow-xl">

              {links.map((link) => (

                <button
                  key={link.name}
                  onClick={() => scrollToSection(link.id)}
                  className={`px-4 py-3 rounded-xl font-semibold transition
                    
                    ${
                      active === link.id
                        ? "bg-white text-purple-600 shadow"
                        : "text-gray-800 hover:bg-white/50"
                    }
                  `}
                >
                  {link.name}
                </button>

              ))}

            </div>

          </div>

        </div>

      </div>

    </nav>

  );
}

export default Navbar;