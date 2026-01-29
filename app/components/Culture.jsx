'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Camera } from 'lucide-react';

const Culture = () => {
  return (
    <section className="py-32 bg-white" id="culture">
      <div className="container mx-auto px-6">

        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="flex items-center gap-2 mb-4">
              <div className="p-1.5 bg-indigo-50 rounded-lg text-indigo-600">
                <Camera size={16} />
              </div>
              <span className="text-indigo-600 font-bold text-xs uppercase tracking-widest">
                Culture & Community
              </span>
            </div>
            <h2 className="text-4xl md:text-6xl font-black text-slate-900 tracking-tight leading-tight">
              Life Beyond <br />
              the Screen
            </h2>
          </motion.div>
          <motion.p
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="md:max-w-md text-slate-500 font-medium text-lg leading-relaxed"
          >
            Work-life integration is at the heart of our culture. We build strong bonds through collaboration and celebration.
          </motion.p>
        </div>

        {/* Grid Layout */}
        <div className="flex flex-col lg:flex-row gap-6 h-auto lg:h-[600px]">

          {/* Left Block (Grid of 4) */}
          <div className="flex-1 flex flex-col gap-6">

            {/* Row 1 */}
            <div className="flex flex-col md:flex-row gap-6 h-1/2">
              {/* Collaborative Hubs - Wide */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="relative md:w-2/3 rounded-4xl overflow-hidden group cursor-pointer"
              >
                <img
                  src="https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2301&auto=format&fit=crop"
                  alt="Collaborative Hubs"
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/20 to-transparent opacity-80 group-hover:opacity-60 transition-opacity" />
                <div className="absolute bottom-6 left-6">
                  <h3 className="text-white font-bold text-lg">Collaborative Hubs</h3>
                </div>
              </motion.div>

              {/* Focused Growth - Smaller */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="relative md:w-1/3 rounded-4xl overflow-hidden group cursor-pointer"
              >
                <img
                  src="https://images.unsplash.com/photo-1531482615713-2afd69097998?q=80&w=2370&auto=format&fit=crop"
                  alt="Focused Growth"
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/20 to-transparent opacity-80 group-hover:opacity-60 transition-opacity" />
                <div className="absolute bottom-6 left-6">
                  <h3 className="text-white font-bold text-lg">Focused Growth</h3>
                </div>
              </motion.div>
            </div>

            {/* Row 2 */}
            <div className="flex flex-col md:flex-row gap-6 h-1/2">
              {/* Social/Laughing - Smaller */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="relative md:w-1/3 rounded-4xl overflow-hidden group cursor-pointer"
              >
                <img
                  src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=2371&auto=format&fit=crop"
                  alt="Team Culture"
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-linear-to-t from-black/60 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity" />
              </motion.div>

              {/* Project Milestones - Wide */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="relative md:w-2/3 rounded-4xl overflow-hidden group cursor-pointer"
              >
                <img
                  src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=2370&auto=format&fit=crop"
                  alt="Project Milestones"
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/20 to-transparent opacity-80 group-hover:opacity-60 transition-opacity" />
                <div className="absolute bottom-6 left-6">
                  <h3 className="text-white font-bold text-lg">Project Milestones</h3>
                </div>
              </motion.div>
            </div>

          </div>

          {/* Right Block (Tall Card) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="lg:w-1/3 relative rounded-4xl overflow-hidden group h-[400px] lg:h-full cursor-pointer"
          >
            <img
              src="https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?q=80&w=2370&auto=format&fit=crop"
              alt="Mentorship"
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-linear-to-t from-black/80 via-transparent to-transparent opacity-80 group-hover:opacity-60 transition-opacity" />
            <div className="absolute bottom-8 left-8">
              <div className="bg-white/10 backdrop-blur-md p-4 rounded-2xl border border-white/20 inline-block mb-4 group-hover:bg-white/20 transition-colors">
                <span className="text-white font-bold">1:1 Guidance</span>
              </div>
              <h3 className="text-white font-bold text-2xl -rotate-90 origin-bottom-left absolute bottom-0 left-8 translate-x-8 hidden lg:block tracking-widest opacity-80">
                MENTORSHIP
              </h3>
              <h3 className="text-white font-bold text-3xl lg:hidden">
                Mentorship
              </h3>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Culture;
