import React, { useEffect, useState } from "react";
import { X, Target, Heart, Shield } from "lucide-react";

// --- Local Asset Definition to fix import error ---
const Logo = ({ className }) => (
  <svg viewBox="0 0 200 60" className={className} fill="currentColor">
    <path
      d="M40 30 Q30 10 20 30 T0 30"
      stroke="currentColor"
      strokeWidth="3"
      fill="none"
    />
    <circle cx="35" cy="15" r="4" fill="currentColor" />
    <text
      x="50"
      y="40"
      fontFamily="sans-serif"
      fontWeight="900"
      fontSize="32"
      fill="currentColor"
    >
      AGRO
      <tspan fill="currentColor" fillOpacity="0.8">
        LINK
      </tspan>
    </text>
  </svg>
);

export default function AboutUs({ isOpen, onClose }) {
  const [isVisible, setIsVisible] = useState(false);

  // Handle animation states
  useEffect(() => {
    if (isOpen) {
      setIsVisible(true);
      // Prevent scrolling on the body when modal is open
      document.body.style.overflow = "hidden";
    } else {
      setTimeout(() => setIsVisible(false), 300); // Wait for fade out
      document.body.style.overflow = "unset";
    }
  }, [isOpen]);

  if (!isVisible && !isOpen) return null;

  return (
    <div
      className={`fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 transition-opacity duration-300 ${
        isOpen ? "opacity-100" : "opacity-0"
      }`}
    >
      {/* 1. Backdrop (Click to close) */}
      <div
        className="absolute inset-0 bg-slate-900/60 backdrop-blur-md"
        onClick={onClose}
      ></div>

      {/* 2. Modal Container */}
      <div
        className={`relative w-full max-w-5xl bg-white rounded-[2rem] sm:rounded-[3rem] shadow-2xl overflow-hidden flex flex-col md:flex-row transform transition-all duration-300 ease-out ${
          isOpen ? "scale-100 translate-y-0" : "scale-95 translate-y-8"
        }`}
      >
        {/* --- Close Button (Sticky) --- */}
        <button
          onClick={onClose}
          className="absolute top-6 right-6 z-50 p-3 bg-white/80 hover:bg-red-50 text-slate-500 hover:text-red-600 rounded-full transition-all duration-200 shadow-sm backdrop-blur-sm group"
          aria-label="Close Modal"
        >
          <X className="w-6 h-6 group-hover:rotate-90 transition-transform duration-300" />
        </button>

        {/* --- Left Column: Brand Identity --- */}
        <div className="w-full md:w-2/5 bg-gradient-to-br from-[#1a4a25] to-[#45B20A] p-12 flex flex-col items-center justify-center text-center relative overflow-hidden min-h-[300px] md:min-h-full">
          {/* Decorative Background Pattern */}
          <div
            className="absolute top-0 left-0 w-full h-full opacity-10"
            style={{
              backgroundImage: "radial-gradient(#fff 2px, transparent 2px)",
              backgroundSize: "30px 30px",
            }}
          ></div>
          <div className="absolute -bottom-20 -left-20 w-64 h-64 bg-white/10 rounded-full blur-3xl"></div>

          {/* Logo Display */}
          <div className="relative z-10 transform transition-transform hover:scale-105 duration-500">
            <div className="bg-white/10 p-6 rounded-[2rem] backdrop-blur-sm border border-white/20 shadow-xl mb-6">
              {/* Replaced img with inline SVG component */}
              <Logo className="w-32 sm:w-40 text-white drop-shadow-lg" />
            </div>
          </div>

          <h3 className="text-white font-serif text-2xl font-medium tracking-wide relative z-10">
            Cultivating Trust. <br /> Harvesting Success.
          </h3>
        </div>

        {/* --- Right Column: The Story --- */}
        <div className="w-full md:w-3/5 p-8 sm:p-12 lg:p-14 bg-white flex flex-col justify-center overflow-y-auto max-h-[80vh] md:max-h-full">
          <div className="space-y-6">
            {/* Header */}
            <div>
              <div className="inline-flex items-center space-x-2 text-[#45B20A] font-bold text-sm tracking-widest uppercase mb-3">
                <span className="w-8 h-[2px] bg-[#45B20A]"></span>
                <span>Our Mission</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-black text-slate-900 leading-tight">
                Revolutionizing <br /> Agricultural Finance
              </h2>
            </div>

            {/* Main Text */}
            <p className="text-slate-600 text-lg leading-relaxed">
              AgroLink was born from a simple yet powerful idea:
              <span className="font-semibold text-slate-900">
                {" "}
                farmers shouldn't have to choose between growth and debt.
              </span>
            </p>
            <p className="text-slate-600 leading-relaxed">
              We are Sri Lanka's first unified platform connecting rural
              cultivation projects with urban capital. By replacing
              high-interest loans with fair profit-sharing partnerships, we are
              building a sustainable ecosystem where investors earn real returns
              and farmers gain financial freedom.
            </p>

            {/* Value Props Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-6">
              <div className="flex items-start space-x-4">
                <div className="bg-green-50 p-3 rounded-xl text-[#45B20A]">
                  <Shield className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900">Transparency</h4>
                  <p className="text-sm text-slate-500">
                    Blockchain-verified transactions.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="bg-green-50 p-3 rounded-xl text-[#45B20A]">
                  <Target className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900">Innovation</h4>
                  <p className="text-sm text-slate-500">
                    AI-driven risk assessment.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="bg-green-50 p-3 rounded-xl text-[#45B20A]">
                  <Heart className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900">Impact</h4>
                  <p className="text-sm text-slate-500">
                    Uplifting rural livelihoods.
                  </p>
                </div>
              </div>
            </div>

            {/* Footer Note */}
            <div className="pt-8 border-t border-slate-100 mt-4">
              <p className="text-sm text-slate-400 italic">
                "Technology is best when it brings people together."
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
