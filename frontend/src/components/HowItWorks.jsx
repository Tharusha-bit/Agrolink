import React from "react";
import {
  UserPlus,
  Sprout,
  ShieldCheck,
  PieChart,
  TrendingUp,
  Wallet,
} from "lucide-react";
import { assets } from "../assets/assets";

export default function HowItWorks() {
  const cards = [
    {
      title: "Farmer Registration",
      description:
        "Farmers register via app, website, or local agriculture officers. This hybrid approach ensures inclusivity for offline farmers.",
      icon: <UserPlus className="w-8 h-8 text-emerald-600" />,
      step: "01",
    },
    {
      title: "Project Verification",
      description:
        "Every acre and farmer identity is validated by regional agricultural officers to ensure land ownership and project feasibility.",
      icon: <ShieldCheck className="w-8 h-8 text-emerald-600" />,
      step: "02",
    },
    {
      title: "Investment Matching",
      description:
        "Investors browse verified projects. Our AI matches risk appetites with crop cycles, allowing investors to fund projects securely.",
      icon: <Sprout className="w-8 h-8 text-emerald-600" />,
      step: "03",
    },
    {
      title: "AI Risk Analysis",
      description:
        "Our prediction engine analyzes weather, soil data, and historical yields to give investors a clear success probability score.",
      icon: <TrendingUp className="w-8 h-8 text-emerald-600" />,
      step: "04",
    },
    {
      title: "Harvest & Sales",
      description:
        "Produce is sold through connected market networks. Revenue is tracked transparently via the platform's blockchain ledger.",
      icon: <PieChart className="w-8 h-8 text-emerald-600" />,
      step: "05",
    },
    {
      title: "Secure Payouts",
      description:
        "Smart contracts automatically distribute profits between farmers and investors instantly after the sale is verified.",
      icon: <Wallet className="w-8 h-8 text-emerald-600" />,
      step: "06",
    },
  ];

  return (
    <div className="bg-slate-50 py-24 font-sans" id="how-it-works">
      <div className="container mx-auto px-6 sm:px-12 max-w-[1400px]">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-4xl sm:text-5xl font-black text-slate-900 mb-6 tracking-tight">
            How AgroLink Works
          </h2>
          <p className="text-xl text-slate-600 leading-relaxed">
            A transparent ecosystem connecting capital with cultivation, powered
            by technology and trust.
          </p>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-24">
          {cards.map((card, index) => (
            <div
              key={index}
              className="group relative bg-white rounded-[2.5rem] p-10 border border-slate-100 shadow-sm hover:shadow-2xl hover:shadow-emerald-900/10 hover:-translate-y-2 transition-all duration-300 ease-out"
            >
              {/* Step Number Background */}
              <div className="absolute top-8 right-10 text-6xl font-black text-slate-50 group-hover:text-emerald-50 transition-colors duration-300 select-none">
                {card.step}
              </div>

              {/* Icon Bubble */}
              <div className="relative w-16 h-16 bg-emerald-50 rounded-2xl flex items-center justify-center mb-8 group-hover:bg-emerald-100 transition-colors duration-300">
                {card.icon}
              </div>

              <h3 className="relative text-2xl font-bold text-slate-900 mb-4 group-hover:text-emerald-700 transition-colors">
                {card.title}
              </h3>

              <p className="relative text-slate-600 leading-relaxed text-[17px]">
                {card.description}
              </p>
            </div>
          ))}
        </div>

        {/* Government Partnership Section */}
        <div className="relative rounded-[3rem] overflow-hidden shadow-2xl">
          <div className="grid grid-cols-1 lg:grid-cols-2">
            {/* Left Side - Visual Identity */}
            <div className="bg-white p-12 lg:p-16 flex flex-col justify-center items-center text-center relative z-10">
              <div className="absolute inset-0 bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:16px_16px] opacity-30"></div>

              <h3 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mb-2 relative z-10">
                Government
              </h3>
              <h3 className="text-3xl sm:text-4xl font-extrabold text-[#45B20A] mb-8 relative z-10">
                Partnership & Trust
              </h3>

              <p className="text-slate-600 text-lg mb-10 max-w-md relative z-10">
                AgroLink operates under the direct monitoring of the Sri Lankan
                government to ensure complete fairness and transparency.
              </p>

              <div className="flex items-center justify-center gap-8 lg:gap-12 grayscale hover:grayscale-0 transition-all duration-500 relative z-10">
                {/* Placeholder for Gov Logo - ensure assets.govLogo exists */}
                <div className="w-24 h-24 sm:w-32 sm:h-32 object-contain transition-transform hover:scale-105">
                  <img
                    src={assets.govLogo}
                    alt="Gov Logo"
                    className="w-full h-full"
                  />
                </div>
                <div className="h-16 w-px bg-slate-200"></div>
                <div className="w-24 h-24 sm:w-32 sm:h-32 object-contain transition-transform hover:scale-105">
                  <img
                    src={assets.logo}
                    alt="AgroLink Logo"
                    className="w-full h-full"
                  />
                </div>
              </div>
            </div>

            {/* Right Side - Information */}
            <div className="bg-gradient-to-br from-[#1a4a25] to-[#143d1f] p-12 lg:p-16 flex flex-col justify-center text-white relative overflow-hidden">
              {/* Decorative Circle */}
              <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-3xl -mr-16 -mt-16"></div>

              <div className="relative z-10 space-y-6">
                <p className="text-lg leading-relaxed text-emerald-50/90 font-light">
                  Agriculture is a socio-economically critical sector for our
                  nation. Government involvement ensures that both farmers and
                  investors follow
                  <span className="font-semibold text-white">
                    {" "}
                    legal and ethical financial practices
                  </span>
                  .
                </p>

                <div className="h-px w-full bg-white/10 my-4"></div>

                <p className="text-lg leading-relaxed text-emerald-50/90 font-light">
                  We collaborate with{" "}
                  <span className="text-[#45B20A] font-medium">
                    Agrarian Development Officers
                  </span>{" "}
                  and{" "}
                  <span className="text-[#45B20A] font-medium">
                    Agriculture Instructors (AIs)
                  </span>{" "}
                  embedded at the village level. These officers act as the
                  official link, verifying farmer identities and ensuring the
                  platform includes everyone, regardless of technology access.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
