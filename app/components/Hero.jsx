"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Sparkles, Loader2 } from "lucide-react";
import Image from "next/image";

const Hero = () => {
  const [content, setContent] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchContent = async () => {
      try {
        const res = await fetch("/api/content/hero");
        const data = await res.json();
        if (data.success) {
          setContent(data.data);
        }
      } catch (err) {
        console.error("Failed to fetch hero content:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchContent();
  }, []);

  // Default content while loading
  const defaultContent = {
    badge: "Leading Tech Recruitment Program",
    title: "Launch Your Tech Career that Fits Your Life",
    subtitle:
      "Join the region's most exclusive recruitment initiative. We don't just find jobs; we build careers through elite mentorship, high-impact projects, and global exposure.",
  };

  const data = content || defaultContent;

  return (
    <section className="relative min-h-[90vh] flex items-center pt-32 pb-20 overflow-hidden bg-white">
      {/* Decorative Background Elements */}
      <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-[600px] h-[600px] bg-brand-bright-orange/10 rounded-full blur-3xl opacity-50" />
      <div className="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-brand-red/10 rounded-full blur-3xl opacity-50" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Column: Text Content */}
          <div className="max-w-2xl text-left">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-50 border border-slate-100 text-slate-600 font-medium mb-6"
            >
              <Sparkles
                size={16}
                className="text-brand-bright-orange font-bold"
              />
              <span className="text-sm md:text-base">{data.badge}</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-5xl md:text-7xl font-extrabold text-slate-900 leading-[1.1] mb-8"
            >
              {data.title.split(" ").map((word, i) => (
                <React.Fragment key={i}>
                  {i === 4 && <br />}
                  {i > 4 ? (
                    <span className="text-brand-bright-orange">{word} </span>
                  ) : (
                    word + " "
                  )}
                </React.Fragment>
              ))}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-slate-500 text-lg md:text-xl leading-relaxed mb-10"
            >
              {data.subtitle}
            </motion.p>
          </div>

          {/* Right Column: Image/Visuals */}
          <div className="relative lg:pl-10">
            <motion.div
              initial={{ opacity: 0, scale: 0.9, x: 20 }}
              animate={{ opacity: 1, scale: 1.2, x: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="relative z-10 flex justify-center lg:justify-end"
            >
              <Image
                src="/BTRP-heroImg.png"
                alt="Tech Professionals"
                width={2000}
                height={2000}
                className="w-full max-w-[1200px] lg:max-w-none h-auto object-contain transform lg:scale-150"
                priority
              />
            </motion.div>

            {/* Background Decorative Blob for Image */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-brand-red/5 rounded-full blur-3xl -z-10" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
