'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles } from 'lucide-react';

const Hero = () => {
  return (
    <div className="relative min-h-[90vh] flex flex-col items-center justify-center pt-42 pb-32 overflow-hidden bg-[#FFFCF8]"> {/* Warm off-white background */}

      {/* Background Decor - keeping it very subtle as per image */}
      <div className="absolute inset-0 bg-radial-[at_50%_50%] from-white via-[#fffafa] to-[#fff5f5] opacity-80" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="relative max-w-5xl mx-auto flex flex-col items-center text-center pt-20">
          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-6xl md:text-8xl lg:text-[100px] font-bold text-slate-900 leading-[1.1] mb-8"
          >
            Launch Your <br />
            Tech Career that <br />
            <span className="text-brand-red font-black">First Your Life</span>
          </motion.h1>

          {/* Subtext */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-slate-500 text-lg md:text-xl mb-8 max-w-3xl mx-auto leading-relaxed opacity-90"
          >
            Join the most structured recruitment program in the region. We identify high-potential graduates and nurture them into global tech leaders through hands-on mentorship and high-impact projects.
          </motion.p>

          {/* Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-6 mb-24"
          >
            <motion.a
              href="#apply"
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.98 }}
              className="bg-brand-red text-white px-10 py-5 rounded-2xl font-bold text-xl transition-all duration-300 flex items-center justify-center gap-3 min-w-[240px]"
            >
              Start Application <Sparkles size={22} />
            </motion.a>
            <motion.a
              href="#learn-more"
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.98 }}
              className="bg-white text-slate-900 border-2 border-slate-100 px-10 py-5 rounded-2xl font-bold text-xl hover:border-slate-200 hover:bg-slate-50 transition-all duration-300 flex items-center justify-center gap-3 min-w-[240px] shadow-sm"
            >
              Learn More <ArrowRight size={22} />
            </motion.a>
          </motion.div>

        </div>
      </div>
    </div>
  );
};

export default Hero;
