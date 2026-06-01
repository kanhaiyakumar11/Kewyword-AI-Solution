import React, { useState } from "react";
import { FaBars, FaTimes, FaChevronDown } from "react-icons/fa";
import keyword from "../assets/keyword.png";

function Navbar() {
  // for Responsive 
  const [menuOpen, setMenuOpen] = useState(false);   

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-black/30 backdrop-blur-md border-b border-white/10">

      <div className="max-w-7xl mx-auto px-6">

        <div className="flex justify-between items-center h-20">

          <a href="#home"className="flex items-center gap-3">
            <img src={keyword} alt="Kewyword AI" className="h-12 w-auto object-contain"/> 

            <div>

              <h1 className="text-white text-xl font-bold"> Kewyword AI </h1>

              <p className="text-cyan-400 text-xs tracking-[3px]">AI SOLUTION </p>

            </div>

          </a>

          {/* Desktop Menu */}

          <ul className="hidden md:flex items-center gap-10 text-white font-medium">

            <li>
              <a href="#home" className="hover:text-orange-400 transition"> Home </a>
            </li>

            <li>
              <a href="#about-company" className="hover:text-orange-400 transition"> About </a>
            </li>

            <li className="relative group">

              <a href="#services" className="flex items-center gap-2 hover:text-orange-400 transition">
                Services
                   <FaChevronDown size={12} />
              </a>

              <div className=" absolute top-10 left-0 w-72 bg-black border border-slate-800
                rounded-xl overflow-hidden opacity-0 invisible group-hover:opacity-100 group-hover:visible
                transition-all
                duration-300
                z-50
                shadow-2xl">

                <a href="https://www.litostindia.in/service" className="block px-6 py-4 hover:bg-orange-500 transition">
                  AI SEO Services
                </a>

                <a href="https://www.litostindia.in/service" className="block px-6 py-4 hover:bg-orange-500 transition">
                  AI Content Marketing
                </a>

                <a href="https://www.litostindia.in/service" className="block px-6 py-4 hover:bg-orange-500 transition">
                  AI Social Media Marketing
                </a>

                <a href="https://www.litostindia.in/service" className="block px-6 py-4 hover:bg-orange-500 transition">
                  AI Lead Generation
                </a>

              </div>

            </li>

            <li>
              <a href="#process" className="hover:text-orange-400 transition"> Process </a>
            </li>

            <li>
              <a href="#contact" className="hover:text-orange-400 transition"> Contact </a>
            </li>

          </ul>

          {/* CTA Button */}

          <a href="#contact" className=" hidden md:block bg-orange-500 hover:bg-orange-600
            px-6 py-3 rounded-full text-white font-semibold transition"> 
            
            Free Consultation </a>

          {/* for Mobile */}

          <button className="md:hidden text-white text-2xl" onClick={() => setMenuOpen(!menuOpen)}>

            {menuOpen ? <FaTimes /> : <FaBars />}

          </button>

        </div>

      </div>

      {/* Mobile Menu */}

      {menuOpen && (
        <div className="md:hidden bg-black/95 backdrop-blur-md">

          <ul className="flex flex-col gap-5 p-6 text-white">

            <li> 
              <a href="#home" onClick={() => setMenuOpen(false)}> Home </a>
            </li>

            <li>
              <a href="#about-company" onClick={() => setMenuOpen(false)}> About </a>
            </li>

            <li>
              <a href="#services" onClick={() => setMenuOpen(false)}> Services </a>
            </li>

            <li>
              <a href="#process" onClick={() => setMenuOpen(false)}> Process </a>
            </li>

            <li>
              <a href="#contact" onClick={() => setMenuOpen(false)}> Contact </a>
            </li>

          </ul>

        </div>
      )}

    </nav>
  );
}

export default Navbar;