import React, { useState } from "react";
import {
  Mail,
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";
import { assets } from "../assets/assets";
import { Link } from "react-router-dom";

export default function Login() {
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  return (
    <div className="min-h-screen flex bg-white font-sans">
      {/* --- Left Column: Visual & Trust (Hidden on Mobile) --- */}
      <div className="hidden lg:flex lg:w-1/2 relative bg-slate-900 overflow-hidden">
        {/* Background Image */}
        <div
          className="absolute inset-0 bg-cover bg-center opacity-60 mix-blend-overlay"
          style={{ backgroundImage: "url('./background.jpg')" }} // Using same bg as hero
        ></div>

        {/* Green Overlay Gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-green-900/90 to-[#45B20A]/80"></div>

        {/* Content Overlay */}
        <div className="relative z-10 w-full flex flex-col justify-between p-16 text-white">
          <div>
            <img src={assets.logo} alt="AgroLink Logo" className="w-60" />
          </div>

          <div className="space-y-6">
            <h2 className="text-4xl font-bold leading-tight">
              Empowering the hands <br /> that feed the nation.
            </h2>
            <p className="text-green-50 text-lg max-w-md leading-relaxed opacity-90">
              Join thousands of investors and farmers creating a sustainable,
              debt-free agricultural ecosystem in Sri Lanka.
            </p>

            {/* Trust Badges */}
            <div className="flex flex-col space-y-3 pt-4">
              <div className="flex items-center space-x-3 text-sm font-medium bg-white/10 w-max px-4 py-2 rounded-full backdrop-blur-md">
                <CheckCircle2 className="w-5 h-5 text-[#45B20A]" />
                <span>Government Verified Projects</span>
              </div>
              <div className="flex items-center space-x-3 text-sm font-medium bg-white/10 w-max px-4 py-2 rounded-full backdrop-blur-md">
                <CheckCircle2 className="w-5 h-5 text-[#45B20A]" />
                <span>Secure Blockchain Payments</span>
              </div>
            </div>
          </div>

          <div className="text-sm opacity-60">
            © 2025 AgroLink. All rights reserved.
          </div>
        </div>
      </div>

      {/* --- Right Column: Login Form --- */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-6 sm:p-12 lg:p-24 bg-white relative">
        {/* Mobile Header Decoration (Only visible on small screens) */}
        <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-[#45B20A] to-green-700 lg:hidden"></div>

        <div className="w-full max-w-md space-y-8">
          {/* Header */}
          <div className="text-center lg:text-left">
            {/* Mobile Logo */}
            <img
              src={assets.logo}
              alt="Logo"
              className="w-24 mx-auto lg:mx-0 mb-6 lg:hidden"
            />

            <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight mb-2">
              Welcome back!
            </h2>
            <p className="text-slate-500">
              Please enter your details to access your dashboard.
            </p>
          </div>

          {/* Form */}
          <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
            {/* Email Input */}
            <div className="space-y-2">
              <label className="text-sm font-bold text-slate-700 ml-1">
                Email or Phone
              </label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <Mail className="h-5 w-5 text-slate-400 group-focus-within:text-[#45B20A] transition-colors" />
                </div>
                <input
                  type="text"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="block w-full pl-12 pr-4 py-3.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#45B20A]/50 focus:border-[#45B20A] transition-all font-medium"
                  placeholder="farmer@example.com"
                />
              </div>
            </div>

            {/* Password Input */}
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
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="block w-full pl-12 pr-12 py-3.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#45B20A]/50 focus:border-[#45B20A] transition-all font-medium"
                  placeholder="••••••••"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-0 pr-4 flex items-center text-slate-400 hover:text-slate-600 cursor-pointer"
                >
                  {showPassword ? (
                    <EyeOff className="h-5 w-5" />
                  ) : (
                    <Eye className="h-5 w-5" />
                  )}
                </button>
              </div>
            </div>

            {/* Remember & Forgot Password */}
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <input
                  id="remember-me"
                  name="remember-me"
                  type="checkbox"
                  className="h-4 w-4 text-[#45B20A] focus:ring-[#45B20A] border-gray-300 rounded cursor-pointer"
                />
                <label
                  htmlFor="remember-me"
                  className="ml-2 block text-sm font-medium text-slate-600 cursor-pointer"
                >
                  Remember me
                </label>
              </div>

              <div className="text-sm">
                <a
                  href="#"
                  className="font-bold text-[#45B20A] hover:text-green-700 transition-colors"
                >
                  Forgot password?
                </a>
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="group w-full flex items-center justify-center py-4 px-4 border border-transparent rounded-xl shadow-lg text-lg font-bold text-white bg-slate-900 hover:bg-[#45B20A] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#45B20A] transition-all duration-300 transform hover:-translate-y-0.5"
            >
              Sign in
              <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </button>
          </form>

          {/* Social Login Divider */}
          <div className="relative my-6">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-slate-200"></div>
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-4 bg-white text-slate-500 font-medium">
                Or continue with
              </span>
            </div>
          </div>

          {/* Sign Up Link */}
          <p className="mt-8 text-center text-sm text-slate-600">
            Don't have an account?{" "}
            <Link
              to="/signup"
              className="font-bold text-[#45B20A] hover:text-green-700 transition-colors"
            >
              Create free account
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
