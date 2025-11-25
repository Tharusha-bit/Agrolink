import React, { useState, useEffect } from "react";
import {
  ArrowLeft,
  Shield,
  Scale,
  Lock,
  FileText,
  AlertTriangle,
  Users,
  Coins,
  Sprout,
  ChevronRight,
} from "lucide-react";

export default function TermsAndCondition() {
  const [activeSection, setActiveSection] = useState("introduction");
  const [readingProgress, setReadingProgress] = useState(0);

  // Handle Scroll Spy & Progress Bar
  useEffect(() => {
    const handleScroll = () => {
      // Progress Bar Logic
      const totalHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const progress = (window.scrollY / totalHeight) * 100;
      setReadingProgress(progress);

      // Scroll Spy Logic
      const sections = [
        "introduction",
        "definitions",
        "eligibility",
        "risks",
        "financials",
        "privacy",
        "termination",
      ];

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top >= 0 && rect.top <= 300) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setActiveSection(id);
    }
  };

  const SectionHeader = ({ icon: Icon, title }) => (
    <div className="flex items-center gap-3 mb-6 pb-4 border-b border-slate-100">
      <div className="p-2 bg-green-50 rounded-lg text-[#45B20A]">
        <Icon className="w-6 h-6" />
      </div>
      <h2 className="text-2xl font-bold text-slate-900">{title}</h2>
    </div>
  );

  return (
    <div className="min-h-screen bg-slate-50 font-sans">
      {/* --- Reading Progress Bar --- */}
      <div className="fixed top-0 left-0 h-1.5 bg-slate-200 z-50 w-full">
        <div
          className="h-full bg-[#45B20A] transition-all duration-150 ease-out"
          style={{ width: `${readingProgress}%` }}
        ></div>
      </div>

      {/* --- Header Section --- */}
      <div className="bg-slate-900 text-white pt-20 pb-24 relative overflow-hidden">
        {/* Background Pattern */}
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: "radial-gradient(#45B20A 1px, transparent 1px)",
            backgroundSize: "32px 32px",
          }}
        ></div>
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#45B20A] rounded-full blur-[128px] opacity-20 -translate-y-1/2 translate-x-1/2"></div>

        <div className="container mx-auto px-6 relative z-10">
          <a
            href="/"
            className="inline-flex items-center text-slate-400 hover:text-white transition-colors mb-8 group"
          >
            <ArrowLeft className="w-5 h-5 mr-2 group-hover:-translate-x-1 transition-transform" />
            Back to Home
          </a>
          <h1 className="text-4xl md:text-5xl font-black tracking-tight mb-4">
            Terms & <span className="text-[#45B20A]">Conditions</span>
          </h1>
          <p className="text-lg text-slate-300 max-w-2xl">
            Please read these terms carefully before using AgroLink. They
            outline the rules, obligations, and rights for both Farmers and
            Investors ensuring a transparent ecosystem.
          </p>
          <div className="mt-8 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/10 text-sm font-medium">
            <span className="w-2 h-2 rounded-full bg-[#45B20A] animate-pulse"></span>
            Last Updated: November 24, 2025
          </div>
        </div>
      </div>

      {/* --- Main Content Grid --- */}
      <div className="container mx-auto px-6 py-12 -mt-10 relative z-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* --- Sidebar Navigation (Sticky) --- */}
          <div className="hidden lg:block lg:col-span-4 xl:col-span-3">
            <div className="sticky top-24 bg-white rounded-2xl shadow-sm border border-slate-100 p-6">
              <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-4 pl-2">
                Table of Contents
              </h3>
              <nav className="space-y-1">
                {[
                  { id: "introduction", label: "1. Introduction" },
                  { id: "definitions", label: "2. Definitions" },
                  { id: "eligibility", label: "3. User Eligibility" },
                  { id: "risks", label: "4. Risk Disclosure" },
                  { id: "financials", label: "5. Financial Terms" },
                  { id: "privacy", label: "6. Privacy Policy" },
                  { id: "termination", label: "7. Termination" },
                ].map((item) => (
                  <button
                    key={item.id}
                    onClick={() => scrollToSection(item.id)}
                    className={`w-full text-left px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 flex items-center justify-between group ${
                      activeSection === item.id
                        ? "bg-green-50 text-[#45B20A]"
                        : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                    }`}
                  >
                    {item.label}
                    {activeSection === item.id && (
                      <ChevronRight className="w-4 h-4" />
                    )}
                  </button>
                ))}
              </nav>

              <div className="mt-8 p-4 bg-slate-50 rounded-xl border border-slate-100">
                <p className="text-xs text-slate-500 mb-3">
                  Need clarification?
                </p>
                <button className="w-full py-2 bg-slate-900 text-white rounded-lg text-sm font-bold hover:bg-[#45B20A] transition-colors">
                  Contact Legal Team
                </button>
              </div>
            </div>
          </div>

          {/* --- Document Content --- */}
          <div className="lg:col-span-8 xl:col-span-9 space-y-8">
            {/* 1. Introduction */}
            <section
              id="introduction"
              className="bg-white rounded-3xl p-8 shadow-sm border border-slate-100 scroll-mt-24"
            >
              <SectionHeader icon={FileText} title="1. Introduction" />
              <div className="space-y-4 text-slate-600 leading-relaxed">
                <p>
                  Welcome to <strong>AgroLink</strong> ("Platform", "we", "us").
                  By accessing our website, mobile application, or using our
                  services, you agree to be bound by these Terms and Conditions.
                </p>
                <p>
                  AgroLink acts as a technological intermediary connecting
                  agricultural producers ("Farmers") with capital providers
                  ("Investors"). We are not a bank, and we do not hold deposits.
                  We facilitate partnership agreements based on profit-sharing
                  models.
                </p>
              </div>
            </section>

            {/* 2. Definitions */}
            <section
              id="definitions"
              className="bg-white rounded-3xl p-8 shadow-sm border border-slate-100 scroll-mt-24"
            >
              <SectionHeader icon={Scale} title="2. Key Definitions" />
              <ul className="space-y-4">
                <li className="flex gap-4">
                  <span className="flex-shrink-0 w-24 font-bold text-slate-900">
                    Project
                  </span>
                  <span className="text-slate-600">
                    A specific cultivation cycle proposed by a Farmer requiring
                    funding.
                  </span>
                </li>
                <li className="flex gap-4">
                  <span className="flex-shrink-0 w-24 font-bold text-slate-900">
                    Harvest
                  </span>
                  <span className="text-slate-600">
                    The final agricultural produce generated from a funded
                    Project.
                  </span>
                </li>
                <li className="flex gap-4">
                  <span className="flex-shrink-0 w-24 font-bold text-slate-900">
                    Smart Contract
                  </span>
                  <span className="text-slate-600">
                    The automated digital agreement that governs the release of
                    funds and distribution of profits.
                  </span>
                </li>
              </ul>
            </section>

            {/* 3. Eligibility */}
            <section
              id="eligibility"
              className="bg-white rounded-3xl p-8 shadow-sm border border-slate-100 scroll-mt-24"
            >
              <SectionHeader icon={Users} title="3. User Eligibility" />
              <div className="grid md:grid-cols-2 gap-6">
                <div className="p-6 bg-green-50/50 rounded-2xl border border-green-100">
                  <h3 className="font-bold text-slate-900 mb-3 flex items-center gap-2">
                    <Sprout className="w-5 h-5 text-[#45B20A]" /> For Farmers
                  </h3>
                  <ul className="list-disc list-inside space-y-2 text-sm text-slate-600">
                    <li>Must be a citizen of Sri Lanka.</li>
                    <li>Must possess valid National Identity Card (NIC).</li>
                    <li>
                      Must provide proof of land ownership or valid lease.
                    </li>
                    <li>Must be registered with local Agrarian Services.</li>
                  </ul>
                </div>
                <div className="p-6 bg-slate-50 rounded-2xl border border-slate-200">
                  <h3 className="font-bold text-slate-900 mb-3 flex items-center gap-2">
                    <Coins className="w-5 h-5 text-slate-700" /> For Investors
                  </h3>
                  <ul className="list-disc list-inside space-y-2 text-sm text-slate-600">
                    <li>Must be at least 18 years of age.</li>
                    <li>Can be local or international individuals/entities.</li>
                    <li>Must pass KYC (Know Your Customer) verification.</li>
                    <li>Must acknowledge the risks involved in agriculture.</li>
                  </ul>
                </div>
              </div>
            </section>

            {/* 4. Risk Disclosure */}
            <section
              id="risks"
              className="bg-white rounded-3xl p-8 shadow-sm border border-slate-100 scroll-mt-24 border-l-4 border-l-yellow-400"
            >
              <SectionHeader icon={AlertTriangle} title="4. Risk Disclosure" />
              <p className="text-slate-600 mb-4">
                Agriculture is subject to natural variables. While AgroLink uses
                AI to mitigate risks, Investors must acknowledge the following:
              </p>
              <div className="space-y-3">
                {[
                  "Weather anomalies (droughts, floods) may affect yield.",
                  "Pest attacks or diseases may impact crop quality.",
                  "Market price fluctuations at the time of harvest.",
                ].map((risk, idx) => (
                  <div
                    key={idx}
                    className="flex items-start gap-3 p-3 bg-yellow-50 rounded-lg text-yellow-800 text-sm"
                  >
                    <AlertTriangle className="w-4 h-4 mt-0.5 flex-shrink-0" />
                    {risk}
                  </div>
                ))}
              </div>
              <p className="mt-4 text-sm text-slate-500 italic">
                * AgroLink offers optional crop insurance add-ons to protect the
                principal investment amount.
              </p>
            </section>

            {/* 5. Financial Terms */}
            <section
              id="financials"
              className="bg-white rounded-3xl p-8 shadow-sm border border-slate-100 scroll-mt-24"
            >
              <SectionHeader icon={Coins} title="5. Financial Terms" />
              <div className="space-y-4 text-slate-600">
                <p>
                  <strong>Profit Sharing:</strong> Profits are distributed
                  automatically upon the sale of the harvest. The standard split
                  is governed by the specific contract of each project (e.g.,
                  40% Investor, 50% Farmer, 10% Platform Fee).
                </p>
                <p>
                  <strong>Platform Fees:</strong> AgroLink charges a service fee
                  of 5-10% on successful harvest sales only. We do not charge
                  upfront fees to Farmers.
                </p>
                <p>
                  <strong>Refunds:</strong> Investment funds are locked in a
                  smart contract. If a project is cancelled before cultivation
                  begins, funds are returned 100% to the Investor.
                </p>
              </div>
            </section>

            {/* 6. Privacy */}
            <section
              id="privacy"
              className="bg-white rounded-3xl p-8 shadow-sm border border-slate-100 scroll-mt-24"
            >
              <SectionHeader icon={Lock} title="6. Privacy & Data Security" />
              <p className="text-slate-600 mb-4">
                We take your data privacy seriously. Your personal information
                is encrypted and stored securely.
              </p>
              <ul className="grid sm:grid-cols-2 gap-4">
                <li className="flex items-center gap-2 text-sm text-slate-700">
                  <Shield className="w-4 h-4 text-[#45B20A]" /> End-to-end
                  Encryption
                </li>
                <li className="flex items-center gap-2 text-sm text-slate-700">
                  <Shield className="w-4 h-4 text-[#45B20A]" /> GDPR Compliant
                </li>
                <li className="flex items-center gap-2 text-sm text-slate-700">
                  <Shield className="w-4 h-4 text-[#45B20A]" /> No Data Selling
                </li>
                <li className="flex items-center gap-2 text-sm text-slate-700">
                  <Shield className="w-4 h-4 text-[#45B20A]" /> Blockchain
                  Transparency
                </li>
              </ul>
            </section>

            {/* 7. Termination */}
            <section
              id="termination"
              className="bg-white rounded-3xl p-8 shadow-sm border border-slate-100 scroll-mt-24"
            >
              <SectionHeader icon={Shield} title="7. Termination" />
              <p className="text-slate-600">
                AgroLink reserves the right to suspend or terminate accounts
                that violate these terms, engage in fraudulent activity, or
                misuse the platform. Farmers found falsifying harvest data will
                be permanently banned and reported to relevant authorities.
              </p>
            </section>
          </div>
        </div>
      </div>

      {/* --- Footer --- */}
      <footer className="bg-white border-t border-slate-200 mt-20 py-12">
        <div className="container mx-auto px-6 text-center">
          <p className="text-slate-500 mb-4">
            By using AgroLink, you acknowledge that you have read, understood,
            and agree to be bound by these Terms and Conditions.
          </p>
          <div className="flex justify-center gap-6 text-sm font-medium text-slate-900">
            <a href="#" className="hover:text-[#45B20A]">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-[#45B20A]">
              Cookie Policy
            </a>
            <a href="#" className="hover:text-[#45B20A]">
              Help Center
            </a>
          </div>
          <p className="text-slate-400 text-sm mt-8">
            © 2025 AgroLink PLC. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
