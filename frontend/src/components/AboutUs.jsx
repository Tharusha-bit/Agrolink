import React, { useEffect, useState } from "react";
import { X, Target, Heart, Shield } from "lucide-react";

// --- Local Asset Definition ---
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

  // Handle animation states & body scroll lock
  useEffect(() => {
    if (isOpen) {
      setIsVisible(true);
      document.body.style.overflow = "hidden"; // Prevent background scrolling
    } else {
      setTimeout(() => setIsVisible(false), 300);
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  if (!isVisible && !isOpen) return null;

  return (
    <div
      className={`fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 transition-opacity duration-300 ${
        isOpen ? "opacity-100" : "opacity-0"
      }`}
    >
      {/* 1. Backdrop */}
      <div
        className="absolute inset-0 bg-slate-900/60 backdrop-blur-md transition-opacity"
        onClick={onClose}
      ></div>

      {/* 2. Modal Container */}
      <div
        className={`relative w-full max-w-5xl bg-white rounded-2xl sm:rounded-[2rem] shadow-2xl overflow-hidden flex flex-col md:flex-row transform transition-all duration-300 ease-out max-h-[90vh] ${
          isOpen ? "scale-100 translate-y-0" : "scale-95 translate-y-8"
        }`}
      >
        {/* --- Close Button --- */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 sm:top-6 sm:right-6 z-50 p-2 sm:p-3 bg-white/80 hover:bg-red-50 text-slate-500 hover:text-red-600 rounded-full transition-all duration-200 shadow-sm backdrop-blur-sm group"
          aria-label="Close Modal"
        >
          <X className="w-5 h-5 sm:w-6 sm:h-6 group-hover:rotate-90 transition-transform duration-300" />
        </button>

        {/* --- Left Column: Brand Identity --- */}
        {/* Mobile: Top banner (min-h-200px). Desktop: Left sidebar (min-h-full) */}
        <div className="w-full md:w-2/5 bg-gradient-to-br from-[#1a4a25] to-[#45B20A] p-8 sm:p-12 flex flex-col items-center justify-center text-center relative overflow-hidden shrink-0 min-h-[220px] md:min-h-full">
          {/* Decorative Patterns */}
          <div
            className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none"
            style={{
              backgroundImage: "radial-gradient(#fff 2px, transparent 2px)",
              backgroundSize: "30px 30px",
            }}
          ></div>
          <div className="absolute -bottom-20 -left-20 w-64 h-64 bg-white/10 rounded-full blur-3xl pointer-events-none"></div>

          {/* Content */}
          <div className="relative z-10 transform transition-transform hover:scale-105 duration-500">
            <div className="bg-white/10 p-4 sm:p-6 rounded-2xl backdrop-blur-sm border border-white/20 shadow-xl mb-4 sm:mb-6">
              <Logo className="w-28 sm:w-32 md:w-40 text-white drop-shadow-lg" />
            </div>
          </div>

          <h3 className="text-white font-serif text-xl sm:text-2xl font-medium tracking-wide relative z-10 hidden sm:block">
            Cultivating Trust. <br /> Harvesting Success.
          </h3>
        </div>

        {/* --- Right Column: The Story --- */}
        {/* Mobile: Scrollable content area taking remaining height */}
        <div className="w-full md:w-3/5 p-6 sm:p-10 lg:p-14 bg-white flex flex-col overflow-y-auto scrollbar-hide">
          <div className="space-y-6 sm:space-y-8">
            {/* Header */}
            <div>
              <div className="inline-flex items-center space-x-2 text-[#45B20A] font-bold text-xs sm:text-sm tracking-widest uppercase mb-2 sm:mb-3">
                <span className="w-6 sm:w-8 h-[2px] bg-[#45B20A]"></span>
                <span>Our Mission</span>
              </div>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-slate-900 leading-tight">
                Revolutionizing <br /> Agricultural Finance
              </h2>
            </div>

            {/* Main Text */}
            <div className="space-y-4">
              <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
                AgroLink was born from a simple yet powerful idea:
                <span className="font-semibold text-slate-900 block mt-1">
                  farmers shouldn't have to choose between growth and debt.
                </span>
              </p>
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                We are Sri Lanka's first unified platform connecting rural
                cultivation projects with urban capital. By replacing
                high-interest loans with fair profit-sharing partnerships, we
                are building a sustainable ecosystem where investors earn real
                returns and farmers gain financial freedom.
              </p>
            </div>

            {/* Value Props Grid */}
            {/* Mobile: 1 col, Tablet/Desktop: 2 cols */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 pt-2 sm:pt-4">
              {/* Feature 1 */}
              <div className="flex items-start space-x-3 sm:space-x-4 p-3 rounded-xl hover:bg-slate-50 transition-colors">
                <div className="bg-green-50 p-2.5 sm:p-3 rounded-xl text-[#45B20A] shrink-0">
                  <Shield className="w-5 h-5 sm:w-6 sm:h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 text-sm sm:text-base">
                    Transparency
                  </h4>
                  <p className="text-xs sm:text-sm text-slate-500">
                    Blockchain-verified transactions.
                  </p>
                </div>
              </div>

              {/* Feature 2 */}
              <div className="flex items-start space-x-3 sm:space-x-4 p-3 rounded-xl hover:bg-slate-50 transition-colors">
                <div className="bg-green-50 p-2.5 sm:p-3 rounded-xl text-[#45B20A] shrink-0">
                  <Target className="w-5 h-5 sm:w-6 sm:h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 text-sm sm:text-base">
                    Innovation
                  </h4>
                  <p className="text-xs sm:text-sm text-slate-500">
                    AI-driven risk assessment.
                  </p>
                </div>
              </div>

              {/* Feature 3 */}
              <div className="flex items-start space-x-3 sm:space-x-4 p-3 rounded-xl hover:bg-slate-50 transition-colors">
                <div className="bg-green-50 p-2.5 sm:p-3 rounded-xl text-[#45B20A] shrink-0">
                  <Heart className="w-5 h-5 sm:w-6 sm:h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 text-sm sm:text-base">
                    Impact
                  </h4>
                  <p className="text-xs sm:text-sm text-slate-500">
                    Uplifting rural livelihoods.
                  </p>
                </div>
              </div>
            </div>

            {/* Footer Note */}
            <div className="pt-6 border-t border-slate-100 mt-4">
              <p className="text-xs sm:text-sm text-slate-400 italic text-center sm:text-left">
                "Technology is best when it brings people together."
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
