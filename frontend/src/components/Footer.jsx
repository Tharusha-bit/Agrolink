import React from "react";
import {
  Facebook,
  Instagram,
  Linkedin,
  Mail,
  Phone,
  MapPin,
} from "lucide-react";
import { assets } from "../assets/assets";

export default function Footer() {
  return (
    <footer className="bg-gradient-to-br from-green-400 via-green-500 to-green-600 text-white">
      <div className="container mx-auto px-12 py-16">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
            {/* Logo and Description */}
            <div className="col-span-1">
              <div className="flex items-center space-x-3 mb-6">
                <div className="w-[125px] bg-white rounded-full shadow-lg flex items-center justify-center p-3">
                  <img src={assets.logo} alt="" />
                </div>
              </div>
              <h3 className="text-2xl font-bold mb-3">Agrolink.lk</h3>
              <p className="text-green-50 text-sm leading-relaxed">
                Future of Agri-Finance. Connecting farmers and investors for
                sustainable agricultural growth.
              </p>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="text-xl font-bold mb-6">Quick Links</h4>
              <ul className="space-y-3">
                <li>
                  <a
                    href="#about"
                    className="text-green-50 hover:text-white transition-colors flex items-center group"
                  >
                    <span className="mr-2 group-hover:mr-3 transition-all">
                      →
                    </span>
                    About
                  </a>
                </li>
                <li>
                  <a
                    href="#how-it-works"
                    className="text-green-50 hover:text-white transition-colors flex items-center group"
                  >
                    <span className="mr-2 group-hover:mr-3 transition-all">
                      →
                    </span>
                    How it works ?
                  </a>
                </li>
                <li>
                  <a
                    href="#terms"
                    className="text-green-50 hover:text-white transition-colors flex items-center group"
                  >
                    <span className="mr-2 group-hover:mr-3 transition-all">
                      →
                    </span>
                    Terms and condition
                  </a>
                </li>
                <li>
                  <a
                    href="#login"
                    className="text-green-50 hover:text-white transition-colors flex items-center group"
                  >
                    <span className="mr-2 group-hover:mr-3 transition-all">
                      →
                    </span>
                    Login
                  </a>
                </li>
              </ul>
            </div>

            {/* Contact Info */}
            <div>
              <h4 className="text-xl font-bold mb-6">Contact Us</h4>
              <ul className="space-y-4">
                <li className="flex items-start space-x-3">
                  <Mail className="w-5 h-5 mt-1 flex-shrink-0" />
                  <div>
                    <p className="text-green-50 text-sm">Email</p>
                    <a
                      href="mailto:Email@email.com"
                      className="font-medium hover:underline"
                    >
                      Email@email.com
                    </a>
                  </div>
                </li>
                <li className="flex items-start space-x-3">
                  <Phone className="w-5 h-5 mt-1 flex-shrink-0" />
                  <div>
                    <p className="text-green-50 text-sm">Phone</p>
                    <a
                      href="tel:070-xxx-xxxx"
                      className="font-medium hover:underline"
                    >
                      070-xxx-xxxx
                    </a>
                  </div>
                </li>
                <li className="flex items-start space-x-3">
                  <MapPin className="w-5 h-5 mt-1 flex-shrink-0" />
                  <div>
                    <p className="text-green-50 text-sm">Address</p>
                    <p className="font-medium">Colombo, Sri Lanka</p>
                  </div>
                </li>
              </ul>
            </div>

            {/* Social Media */}
            <div>
              <h4 className="text-xl font-bold mb-6">Follow Us</h4>
              <p className="text-green-50 text-sm mb-6">
                Stay connected with us on social media for updates and news.
              </p>
              <div className="flex space-x-4">
                <a
                  href="#facebook"
                  className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white hover:text-green-600 transition-all duration-300 transform hover:scale-110"
                  aria-label="Facebook"
                >
                  <Facebook className="w-6 h-6" />
                </a>
                <a
                  href="#instagram"
                  className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white hover:text-green-600 transition-all duration-300 transform hover:scale-110"
                  aria-label="Instagram"
                >
                  <Instagram className="w-6 h-6" />
                </a>
                <a
                  href="#linkedin"
                  className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white hover:text-green-600 transition-all duration-300 transform hover:scale-110"
                  aria-label="LinkedIn"
                >
                  <Linkedin className="w-6 h-6" />
                </a>
              </div>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="border-t border-white/20 pt-8 mt-8">
            <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
              <p className="text-green-50 text-sm">
                © All rights reserved 2025 - AgroLink Platform
              </p>
              <div className="flex space-x-6 text-sm">
                <a
                  href="#privacy"
                  className="text-green-50 hover:text-white transition-colors"
                >
                  Privacy Policy
                </a>
                <span className="text-green-50">|</span>
                <a
                  href="#terms"
                  className="text-green-50 hover:text-white transition-colors"
                >
                  Terms of Service
                </a>
                <span className="text-green-50">|</span>
                <a
                  href="#cookies"
                  className="text-green-50 hover:text-white transition-colors"
                >
                  Cookie Policy
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Decorative Wave */}
      <div className="h-2 bg-gradient-to-r from-green-400 via-green-500 to-green-600"></div>
    </footer>
  );
}
