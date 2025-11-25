import React, { useState } from "react";
import { Globe, Menu, X, ArrowRight } from "lucide-react";
import { assets } from "../assets/assets";
import { Link } from "react-router-dom";
import AboutUs from "./AboutUs";

export default function Hero() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isAboutOpen, setIsAboutOpen] = useState(false); // State for About Modal

  // Helper to handle navigation clicks
  const handleNavClick = (e, item) => {
    if (item === "About") {
      e.preventDefault(); // Prevent default anchor jump
      setIsAboutOpen(true);
      setIsMobileMenuOpen(false); // Close mobile menu if it's open
    } else {
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <div className="bg-white font-sans antialiased">
      {/* Background Wrapper */}
      <div className="relative min-h-screen">
        {/* Background Image with Reduced Overlay */}
        <div
          className="absolute inset-0 bg-cover bg-center z-0"
          style={{ backgroundImage: "url('/background.jpg')" }}
        >
          <div className="absolute inset-0 bg-white/30 backdrop-blur-[2px]"></div>
        </div>

        <div className="relative z-10 flex flex-col min-h-screen">
          {/* --- Navigation --- */}
          <nav className="w-full px-4 sm:px-8 py-8">
            <div className="max-w-[1400px] mx-auto flex items-center justify-between">
              {/* Glassmorphic Nav Container */}
              <div className="flex-1 flex items-center justify-between lg:justify-start lg:space-x-14 bg-white/70 backdrop-blur-xl px-6 py-3 lg:px-10 lg:py-4 rounded-full shadow-2xl border border-white/60">
                {/* Logo */}
                <div className="w-[110px] sm:w-[140px] flex-shrink-0">
                  <img
                    src={assets.logo}
                    className="w-full h-auto object-contain"
                    alt="Logo"
                  />
                </div>

                {/* Desktop Links (Hidden on Mobile) */}
                <div className="hidden lg:flex items-center space-x-10 xl:space-x-14 mx-auto">
                  {["How it works", "About", "Terms & Conditions"].map(
                    (item) => {
                      // 1. If the item is Terms & Conditions, return a React Router Link
                      if (item === "Terms & Conditions") {
                        return (
                          <Link
                            key={item}
                            to="/terms"
                            className="text-slate-900 hover:text-[#45B20A] font-bold text-[19px] tracking-wide transition-colors duration-200 cursor-pointer"
                          >
                            {item}
                          </Link>
                        );
                      }

                      // 2. Otherwise, return the standard anchor tag
                      return (
                        <a
                          key={item}
                          href={
                            item === "About"
                              ? "#"
                              : `#${item.toLowerCase().replace(/ /g, "-")}`
                          }
                          onClick={(e) => handleNavClick(e, item)}
                          className="text-slate-900 hover:text-[#45B20A] font-bold text-[19px] tracking-wide transition-colors duration-200 cursor-pointer"
                        >
                          {item}
                        </a>
                      );
                    }
                  )}
                </div>

                {/* Mobile Menu Button */}
                <div className="lg:hidden">
                  <button
                    onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                    className="p-2 text-black hover:text-[#45B20A] transition-colors"
                  >
                    {isMobileMenuOpen ? <X size={32} /> : <Menu size={32} />}
                  </button>
                </div>
              </div>

              {/* Desktop Actions (Hidden on Mobile) */}
              <div className="hidden lg:flex items-center space-x-5 ml-8">
                <button className="flex items-center space-x-3 px-8 py-4 bg-black text-white rounded-full shadow-xl hover:bg-gray-900 hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 group">
                  <Globe className="w-6 h-6 group-hover:rotate-12 transition-transform" />
                  <span className="font-bold text-lg tracking-wide">
                    Market
                  </span>
                </button>
                <Link to="/login">
                  <button className="px-10 py-4 bg-black text-white rounded-full font-bold text-lg tracking-wide hover:bg-gray-900 hover:shadow-2xl hover:-translate-y-1 transition-all duration-300">
                    Login
                  </button>
                </Link>
              </div>
            </div>

            {/* Mobile Menu Dropdown */}
            {isMobileMenuOpen && (
              <div className="absolute top-28 left-4 right-4 bg-white/95 backdrop-blur-xl rounded-3xl shadow-2xl p-8 lg:hidden flex flex-col space-y-6 z-50 border border-white/50 animate-in fade-in slide-in-from-top-4 duration-200">
                {["How it works", "About", "Terms & Conditions"].map((item) => {
                  // 1. If the item is Terms & Conditions, return a React Router Link
                  if (item === "Terms & Conditions") {
                    return (
                      <Link
                        key={item}
                        to="/terms"
                        className="text-slate-900 hover:text-[#45B20A] font-bold text-[19px] tracking-wide transition-colors duration-200 cursor-pointer"
                      >
                        {item}
                      </Link>
                    );
                  }

                  // 2. Otherwise, return the standard anchor tag
                  return (
                    <a
                      key={item}
                      href={
                        item === "About"
                          ? "#"
                          : `#${item.toLowerCase().replace(/ /g, "-")}`
                      }
                      onClick={(e) => handleNavClick(e, item)}
                      className="text-slate-900 hover:text-[#45B20A] font-bold text-[19px] tracking-wide transition-colors duration-200 cursor-pointer"
                    >
                      {item}
                    </a>
                  );
                })}
                <div className="flex flex-col space-y-4 pt-4">
                  <button className="w-full flex justify-center items-center space-x-2 px-6 py-4 bg-gray-100 text-black rounded-full font-bold text-xl">
                    <Globe className="w-6 h-6" />
                    <span>Market</span>
                  </button>
                  <Link to="/login" className="w-full">
                    <button className="w-full px-6 py-4 bg-[#45B20A] text-white rounded-full font-bold text-xl shadow-lg">
                      Login
                    </button>
                  </Link>
                </div>
              </div>
            )}
          </nav>

          {/* --- Hero Content --- */}
          <div className="flex-grow flex items-center justify-center py-8 px-4 sm:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-[1400px] mx-auto w-full">
              {/* Investor Card */}
              <div className="group bg-gradient-to-br from-[#45B20A] to-[#368f08] rounded-[3rem] p-10 sm:p-14 shadow-2xl relative overflow-hidden min-h-[480px] hover:shadow-green-900/30 hover:-translate-y-2 transition-all duration-500 cursor-default">
                <div className="relative z-10 flex flex-col h-full justify-between">
                  <div>
                    <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white mb-6 leading-[1.1] tracking-tight drop-shadow-sm">
                      Grow your wealth <br /> by making an <br /> Investment
                    </h2>
                    <p className="text-white/90 text-xl sm:text-2xl font-medium max-w-sm leading-relaxed">
                      Support farmers, earn stable returns, and grow together.
                    </p>
                  </div>
                  <Link to={"/signup"}>
                    <button className="w-max mt-10 flex items-center space-x-3 pl-8 pr-6 py-4 bg-black text-white rounded-full hover:bg-gray-900 transition-all shadow-xl group-hover:pl-10 group-hover:pr-8 duration-300">
                      <span className="font-bold text-lg">
                        Signup as Investor
                      </span>
                      <ArrowRight className="w-5 h-5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 transform translate-x-[-10px] group-hover:translate-x-0" />
                    </button>
                  </Link>
                </div>

                <div className="absolute -bottom-6 -right-6 w-56 sm:w-80 transition-transform duration-700 group-hover:scale-105 group-hover:rotate-3">
                  <img
                    src={assets.investor}
                    alt="Investor"
                    className="w-full h-auto drop-shadow-2xl"
                  />
                </div>
              </div>

              {/* Farmer Card */}
              <div className="group bg-gradient-to-br from-[#45B20A] to-[#368f08] rounded-[3rem] p-10 sm:p-14 shadow-2xl relative overflow-hidden min-h-[480px] hover:shadow-green-900/30 hover:-translate-y-2 transition-all duration-500 cursor-default">
                <div className="relative z-10 flex flex-col h-full justify-between">
                  <div>
                    <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white mb-6 leading-[1.1] tracking-tight drop-shadow-sm">
                      Bring cultivations <br /> to a next <br /> level
                    </h2>
                    <p className="text-white/90 text-xl sm:text-2xl font-medium max-w-sm leading-relaxed">
                      Secure investments to power your agricultural future.
                    </p>
                  </div>
                  <Link to={"/signup"}>
                    <button className="w-max mt-10 flex items-center space-x-3 pl-8 pr-6 py-4 bg-black text-white rounded-full hover:bg-gray-900 transition-all shadow-xl group-hover:pl-10 group-hover:pr-8 duration-300">
                      <span className="font-bold text-lg">
                        Signup as Farmer
                      </span>
                      <ArrowRight className="w-5 h-5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 transform translate-x-[-10px] group-hover:translate-x-0" />
                    </button>
                  </Link>
                </div>

                <div className="absolute -bottom-4 right-0 w-56 sm:w-80 transition-transform duration-700 group-hover:scale-105 group-hover:-rotate-3">
                  <img
                    src={assets.farmer}
                    alt="Farmer"
                    className="w-full h-auto drop-shadow-2xl"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Render the About Modal here */}
      <AboutUs isOpen={isAboutOpen} onClose={() => setIsAboutOpen(false)} />
    </div>
  );
}
