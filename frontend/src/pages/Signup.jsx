import React, { useState } from "react";
import {
  User,
  Lock,
  CreditCard,
  Tractor,
  ArrowRight,
  CheckCircle2,
  Eye,
  EyeOff,
} from "lucide-react";
import { assets } from "../assets/assets";
import { Link } from "react-router-dom";

export default function Signup() {
  const [isFarmer, setIsFarmer] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  // Form State
  const [formData, setFormData] = useState({
    username: "",
    nic: "",
    farmerId: "",
    password: "",
    confirmPassword: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="min-h-screen flex bg-white font-sans selection:bg-green-100 selection:text-green-900">
      {/* --- Left Column: Visual & Trust (Hidden on Mobile) --- */}
      <div className="hidden lg:flex lg:w-1/2 relative bg-slate-900 overflow-hidden">
        {/* Background Image */}
        <div
          className="absolute inset-0 bg-cover bg-center opacity-60 mix-blend-overlay"
          style={{ backgroundImage: "url('./background.jpg')" }}
        ></div>

        {/* Green Overlay Gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#1a4a25] to-[#45B20A]/80"></div>

        {/* Content Overlay */}
        <div className="relative z-10 w-full flex flex-col justify-between p-16 text-white">
          <div>
            <img src={assets.logo} alt="AgroLink Logo" className="w-60" />
          </div>

          <div className="space-y-6">
            <h2 className="text-4xl font-bold leading-tight tracking-tight">
              Start your journey <br /> with AgroLink today.
            </h2>
            <p className="text-green-50 text-lg max-w-md leading-relaxed opacity-90">
              Create an account to access fair funding, verified projects, and a
              transparent agricultural marketplace.
            </p>

            {/* Steps / Benefits */}
            <div className="space-y-4 pt-6">
              {[
                "Instant AI-based Eligibility Check",
                "Direct Farmer-to-Investor Connection",
                "Zero Hidden Fees",
              ].map((item, index) => (
                <div key={index} className="flex items-center space-x-3">
                  <div className="p-1 bg-white/20 rounded-full">
                    <CheckCircle2 className="w-4 h-4 text-white" />
                  </div>
                  <span className="font-medium">{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="text-sm opacity-60">
            © 2025 AgroLink. All rights reserved.
          </div>
        </div>
      </div>

      {/* --- Right Column: Signup Form --- */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-6 sm:p-12 lg:p-16 bg-white relative overflow-y-auto">
        {/* Mobile Header Decoration */}
        <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-[#45B20A] to-green-700 lg:hidden"></div>

        <div className="w-full max-w-lg space-y-8 my-auto">
          {/* Header */}
          <div className="text-center lg:text-left">
            <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight mb-2">
              Create Account
            </h2>
            <p className="text-slate-500">
              Join the community revolutionizing agriculture.
            </p>
          </div>

          {/* Role Toggle Switch */}
          <div
            onClick={() => setIsFarmer(!isFarmer)}
            className={`
              relative flex items-center justify-between p-4 rounded-2xl border-2 cursor-pointer transition-all duration-300 group
              ${
                isFarmer
                  ? "border-[#45B20A] bg-green-50/50"
                  : "border-slate-100 bg-slate-50 hover:border-slate-300"
              }
            `}
          >
            <div className="flex items-center space-x-4">
              <div
                className={`
                w-12 h-12 rounded-full flex items-center justify-center transition-colors duration-300
                ${
                  isFarmer
                    ? "bg-[#45B20A] text-white shadow-lg shadow-green-200"
                    : "bg-white text-slate-400 border border-slate-200"
                }
              `}
              >
                <Tractor className="w-6 h-6" />
              </div>
              <div className="text-left">
                <p
                  className={`font-bold text-lg transition-colors ${
                    isFarmer ? "text-slate-900" : "text-slate-600"
                  }`}
                >
                  I am a Farmer
                </p>
                <p className="text-xs text-slate-500">
                  Enable to register with your agricultural ID
                </p>
              </div>
            </div>

            {/* Switch Visual */}
            <div
              className={`
              w-14 h-8 rounded-full transition-colors duration-300 flex items-center px-1
              ${isFarmer ? "bg-[#45B20A]" : "bg-slate-300"}
            `}
            >
              <div
                className={`
                w-6 h-6 bg-white rounded-full shadow-md transform transition-transform duration-300
                ${isFarmer ? "translate-x-6" : "translate-x-0"}
              `}
              ></div>
            </div>
          </div>

          {/* Form */}
          <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
            {/* Username */}
            <div className="space-y-2">
              <label className="text-sm font-bold text-slate-700 ml-1">
                Full Name
              </label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <User className="h-5 w-5 text-slate-400 group-focus-within:text-[#45B20A] transition-colors" />
                </div>
                <input
                  type="text"
                  name="username"
                  className="block w-full pl-12 pr-4 py-3.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#45B20A]/50 focus:border-[#45B20A] transition-all font-medium"
                  placeholder="John Doe"
                />
              </div>
            </div>

            {/* NIC Number */}
            <div className="space-y-2">
              <label className="text-sm font-bold text-slate-700 ml-1">
                NIC Number
              </label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <CreditCard className="h-5 w-5 text-slate-400 group-focus-within:text-[#45B20A] transition-colors" />
                </div>
                <input
                  type="text"
                  name="nic"
                  className="block w-full pl-12 pr-4 py-3.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#45B20A]/50 focus:border-[#45B20A] transition-all font-medium"
                  placeholder="199012345678"
                />
              </div>
            </div>

            {/* CONDITIONAL FIELD: Farmer ID */}
            <div
              className={`
              overflow-hidden transition-all duration-500 ease-in-out
              ${isFarmer ? "max-h-[100px] opacity-100" : "max-h-0 opacity-0"}
            `}
            >
              <div className="space-y-2 pt-1 pb-1">
                <label className="text-sm font-bold text-[#45B20A] ml-1 flex items-center gap-2">
                  <Tractor className="w-4 h-4" /> Farmer Registration Number
                </label>
                <div className="relative group">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <Tractor className="h-5 w-5 text-[#45B20A] opacity-60" />
                  </div>
                  <input
                    type="text"
                    name="farmerId"
                    className="block w-full pl-12 pr-4 py-3.5 bg-green-50 border border-green-200 rounded-xl text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#45B20A]/50 focus:border-[#45B20A] transition-all font-medium"
                    placeholder="AGR-2025-XXXX"
                  />
                </div>
              </div>
            </div>

            {/* Password Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {/* Password */}
              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700 ml-1">
                  Password
                </label>
                <div className="relative group">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <Lock className="h-5 w-5 text-slate-400 group-focus-within:text-[#45B20A] transition-colors" />
                  </div>
                  <input
                    type={showPassword ? "text" : "password"}
                    className="block w-full pl-12 pr-10 py-3.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#45B20A]/50 focus:border-[#45B20A] transition-all font-medium"
                    placeholder="••••••••"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-400 hover:text-slate-600 cursor-pointer"
                  >
                    {showPassword ? (
                      <EyeOff className="h-4 w-4" />
                    ) : (
                      <Eye className="h-4 w-4" />
                    )}
                  </button>
                </div>
              </div>

              {/* Confirm Password */}
              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700 ml-1">
                  Confirm Password
                </label>
                <div className="relative group">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <Lock className="h-5 w-5 text-slate-400 group-focus-within:text-[#45B20A] transition-colors" />
                  </div>
                  <input
                    type={showConfirmPassword ? "text" : "password"}
                    className="block w-full pl-12 pr-10 py-3.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#45B20A]/50 focus:border-[#45B20A] transition-all font-medium"
                    placeholder="••••••••"
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-400 hover:text-slate-600 cursor-pointer"
                  >
                    {showConfirmPassword ? (
                      <EyeOff className="h-4 w-4" />
                    ) : (
                      <Eye className="h-4 w-4" />
                    )}
                  </button>
                </div>
              </div>
            </div>

            {/* Terms Checkbox */}
            <div className="flex items-start pt-2">
              <div className="flex items-center h-5">
                <input
                  id="terms"
                  type="checkbox"
                  className="h-4 w-4 text-[#45B20A] focus:ring-[#45B20A] border-gray-300 rounded cursor-pointer"
                />
              </div>
              <div className="ml-3 text-sm">
                <label
                  htmlFor="terms"
                  className="font-medium text-slate-600 cursor-pointer"
                >
                  I agree to the{" "}
                  <a href="#" className="text-[#45B20A] hover:underline">
                    Terms of Service
                  </a>{" "}
                  and{" "}
                  <a href="#" className="text-[#45B20A] hover:underline">
                    Privacy Policy
                  </a>
                </label>
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="group w-full flex items-center justify-center py-4 px-4 border border-transparent rounded-xl shadow-lg text-lg font-bold text-white bg-slate-900 hover:bg-[#45B20A] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#45B20A] transition-all duration-300 transform hover:-translate-y-0.5"
            >
              Create Account
              <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </button>
          </form>

          {/* Login Link */}
          <p className="mt-8 text-center text-sm text-slate-600">
            Already have an account?{" "}
            <Link
              to={"/login"}
              className="font-bold text-[#45B20A] hover:text-green-700 transition-colors"
            >
              Log in here
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
