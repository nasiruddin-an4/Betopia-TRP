"use client";

import React from "react";
import {
  Facebook,
  Twitter,
  Linkedin,
  Instagram,
  Youtube,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-[#F1F1F1] text-slate-600 py-10 md:py-20 pb-8 md:pb-24">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-16 items-start">
          {/* Left Column: Logo & Community */}
          <div className="flex flex-col items-center md:items-start text-center md:text-left">
            <img
              src="/footerLogo.png"
              alt="Logo"
              className="h-auto w-36 md:w-48 mb-4"
            />

            <div className="space-y-4 md:space-y-6">
              <p className="text-sm font-semibold text-slate-500 tracking-tight">
                Join Betopia Community
              </p>
              <div className="flex gap-3 justify-center md:justify-start">
                {[
                  { Icon: Linkedin, href: "#" },
                  { Icon: Facebook, href: "#" },
                  { Icon: Twitter, href: "#" },
                  { Icon: Youtube, href: "#" },
                  { Icon: Instagram, href: "#" },
                ].map((social, idx) => (
                  <a
                    key={idx}
                    href={social.href}
                    className="w-9 h-9 bg-slate-600 rounded-full flex items-center justify-center text-white hover:opacity-80 transition-opacity"
                  >
                    <social.Icon size={16} />
                  </a>
                ))}
              </div>
            </div>

            <div className="mt-6">
              <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">
                Copyright © 2026 betopia group{" "}
                <a href="#" className="hover:underline ml-2">
                  Privacy Policy
                </a>
              </p>
            </div>
          </div>

          {/* Middle Column: Links */}
          <div className="flex flex-col items-center pt-0 md:pt-4">
            <div className="w-full max-w-[280px] md:max-w-[320px]">
              {[
                "Vision & Purpose",
                "Core Beliefs",
                "Impact & Responsibility",
                "News & Stories",
                "Career",
              ].map((link, idx) => (
                <div
                  key={idx}
                  className={`py-3 md:py-4 text-center text-lg md:text-xl text-slate-500 hover:text-slate-900 cursor-pointer transition-colors border-dashed border-slate-300 ${
                    idx === 0 ? "border-y" : "border-b"
                  }`}
                >
                  {link}
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Reach Out */}
          <div className="flex flex-col items-center md:items-start text-center md:text-left space-y-6 md:space-y-8 md:pl-20 pt-0 md:pt-4">
            <h4 className="text-sm font-black text-slate-600 uppercase tracking-widest">
              Reach Out
            </h4>

            <div className="space-y-5 md:space-y-6">
              <div className="flex flex-col md:flex-row items-center gap-2 md:gap-4 group">
                <div className="w-8 h-8 rounded-full bg-slate-600 flex items-center justify-center text-white shrink-0 group-hover:opacity-80 transition-opacity">
                  <Mail size={14} />
                </div>
                <p className="text-base md:text-xl text-slate-500">
                  info@betopiagroup.com
                </p>
              </div>

              <div className="flex flex-col md:flex-row items-center gap-2 md:gap-4 group">
                <div className="w-8 h-8 rounded-full bg-slate-600 flex items-center justify-center text-white shrink-0 group-hover:opacity-80 transition-opacity">
                  <MapPin size={14} />
                </div>
                <p className="text-base md:text-xl leading-relaxed text-slate-500">
                  Level 6, 59 & 61, South Avenue, Lotus Kamal
                  <br />
                  Tower-2, Gulshan Ave, Dhaka 1212.
                </p>
              </div>

              <div className="flex flex-col md:flex-row items-center gap-2 md:gap-4 group">
                <div className="w-8 h-8 rounded-full bg-slate-600 flex items-center justify-center text-white shrink-0 group-hover:opacity-80 transition-opacity">
                  <Phone size={14} />
                </div>
                <p className="text-base md:text-xl text-slate-500">
                  +8801332840800
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
