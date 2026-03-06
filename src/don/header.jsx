import React, { useState } from "react";
import { Menu, X } from "lucide-react";

function Navbar() {
  const [open, setOpen] = useState(false);

  const links = [
    { name: "Home", id: "home" },
    { name: "About", id: "about" },
    { name: "Services", id: "services" },
    { name: "Project", id: "project" },
    { name: "Otherservice", id: "Otherservice" },
    { name: "Contact", id: "footer" }
  ];

  const scrollToSection = (id) => {
    const section = document.getElementById(id);
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
      setOpen(false);
    }
  };

  return (
    <nav className="fixed top-0 w-full z-50 shadow-lg">

      {/* Navbar Background */}
      <div className="bg-gradient-to-r from-gray-200 via-orange-300 to-red-300 backdrop-blur-xl bg-opacity-70">

        {/* Container */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex justify-between items-center">

          {/* Logo */}
          <div
            onClick={() => scrollToSection("home")}
            className="flex items-center cursor-pointer"
          >
            <img
              src="got/logo.png"
              alt="Logo"
              className="h-10 sm:h-12 md:h-14 w-auto object-contain"
            />
          </div>

          {/* Desktop + Tablet Menu */}
          <div className="hidden md:flex items-center gap-2 px-3 py-2 rounded-full border border-white/40 bg-white/20 shadow-lg backdrop-blur-md">

            {links.map((link) => (
              <button
                key={link.name}
                onClick={() => scrollToSection(link.id)}
                className="px-4 lg:px-5 py-2 text-sm lg:text-base font-semibold text-gray-700 rounded-xl transition hover:text-red-600 hover:bg-white/50"
              >
                {link.name}
              </button>
            ))}

          </div>

          {/* Mobile Toggle */}
          <button
            className="md:hidden p-2 rounded-lg hover:bg-white/30"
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

            <div className="flex flex-col gap-2 p-4 rounded-2xl border border-white/30 bg-white/30 backdrop-blur-lg shadow-xl">

              {links.map((link) => (
                <button
                  key={link.name}
                  onClick={() => scrollToSection(link.id)}
                  className="px-4 py-3 rounded-xl text-gray-700 font-semibold hover:bg-white/50"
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