import React from "react";
import { assets } from "../assets/assets";
import {
  Tractor,
  Sprout,
  TrendingUp,
  CheckCircle2,
  ArrowRight,
} from "lucide-react";

export default function Introduction() {
  return (
    <section className="bg-white py-16 sm:py-24 overflow-hidden relative">
      {/* Decorative background blob */}
      <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-green-50 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2 opacity-60 pointer-events-none"></div>

      <div className="container mx-auto px-6 sm:px-12 max-w-[1400px] relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left Column - Title and Visuals */}
          <div className="flex flex-col items-center lg:items-start text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-green-100 text-green-800 font-semibold text-sm mb-6">
              <Sprout className="w-4 h-4" />
              <span>The Future of Agri-Finance</span>
            </div>

            <h1 className="text-5xl sm:text-6xl font-black text-slate-900 mb-8 leading-[1.1] tracking-tight">
              Welcome to <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#45B20A] to-[#2d7a06]">
                AGROLINK
              </span>
            </h1>

            <p className="text-xl text-slate-600 leading-relaxed mb-10 max-w-lg">
              A smart ecosystem connecting Sri Lanka’s hardworking farmers with
              visionary investors to create a sustainable, debt-free
              agricultural future.
            </p>

            <div className="relative w-full max-w-[450px]">
              {/* Abstract decorative circle behind image */}
              <div className="absolute inset-0 bg-green-200 rounded-full scale-90 blur-xl opacity-40 animate-pulse"></div>

              <img
                src={assets.farming_round}
                alt="Agricultural Platform Ecosystem"
                className="relative w-full h-auto drop-shadow-2xl rounded-full border-4 border-white transform hover:scale-105 transition-transform duration-700 ease-out"
              />
            </div>
          </div>

          {/* Right Column - Detailed Content */}
          <div className="flex flex-col gap-8">
            {/* Intro Block */}
            <div className="prose prose-lg text-slate-600">
              <h2 className="text-3xl font-bold text-slate-900 mb-4 flex items-center gap-3">
                What is AgroLink?
              </h2>
              <p className="text-lg leading-relaxed">
                AgroLink is a smart agricultural investment platform that
                connects Sri Lankan farmers with local and global investors. It
                helps farmers access fair financial support—eliminating the need
                for high-interest bank loans—while offering investors
                transparent, asset-backed opportunities.
              </p>
            </div>

            <div className="grid gap-6">
              {/* Farmers Card */}
              <div className="bg-slate-50 rounded-2xl p-8 border-l-4 border-[#45B20A] hover:bg-green-50/50 transition-colors duration-300">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-sm text-[#45B20A]">
                    <Tractor className="w-6 h-6" />
                  </div>
                  <h3 className="text-2xl font-bold text-slate-900">
                    For Farmers
                  </h3>
                </div>

                <ul className="space-y-4">
                  {[
                    {
                      title: "Simple Registration",
                      desc: "Join via App, Web, or SMS/USSD.",
                    },
                    {
                      title: "Offline Support",
                      desc: "Assistance from local Ag-Officers.",
                    },
                    {
                      title: "Fair Funding",
                      desc: "Debt-free capital for your crops.",
                    },
                  ].map((item, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-[#45B20A] mt-1 shrink-0" />
                      <div>
                        <span className="font-bold text-slate-900">
                          {item.title}:{" "}
                        </span>
                        <span className="text-slate-600">{item.desc}</span>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Investors Card */}
              <div className="bg-slate-50 rounded-2xl p-8 border-l-4 border-slate-800 hover:bg-slate-100 transition-colors duration-300">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-sm text-slate-800">
                    <TrendingUp className="w-6 h-6" />
                  </div>
                  <h3 className="text-2xl font-bold text-slate-900">
                    For Investors
                  </h3>
                </div>

                <ul className="space-y-4">
                  {[
                    {
                      title: "Verified Projects",
                      desc: "Data-backed, authentic farming.",
                    },
                    {
                      title: "AI Predictions",
                      desc: "Risk analysis based on weather & soil.",
                    },
                    {
                      title: "Transparent Growth",
                      desc: "Real-time updates & profit sharing.",
                    },
                  ].map((item, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-slate-800 mt-1 shrink-0" />
                      <div>
                        <span className="font-bold text-slate-900">
                          {item.title}:{" "}
                        </span>
                        <span className="text-slate-600">{item.desc}</span>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Call to Action Link (Optional but good for UX) */}
            <div className="pt-4">
              <a
                href="#how-it-works"
                className="inline-flex items-center gap-2 text-[#45B20A] font-bold hover:gap-3 transition-all cursor-pointer"
              >
                Learn how the process works <ArrowRight className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
