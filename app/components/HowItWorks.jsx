'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { FileText, Target, HelpCircle, ArrowRight } from 'lucide-react';

const HowItWorks = () => {
  return (
    <section className="py-24 relative overflow-hidden" id="curriculum">
      {/* Background decorative blob */}
      <div className="absolute top-1/2 left-0 w-[500px] h-[500px] bg-emerald-500/5 rounded-xl blur-[120px] -translate-y-1/2 -translate-x-1/2" />

      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="bg-[#023333] rounded-[2rem] p-8 md:p-20 relative overflow-hidden shadow-2xl shadow-emerald-900/20"
        >
          <div className="flex flex-col lg:flex-row gap-16 lg:gap-24">

            {/* Left Content */}
            <div className="lg:w-1/3 flex flex-col justify-between z-10">
              <div>
                <motion.div
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: 0.2 }}
                  className="w-16 h-1.5 bg-brand-red mb-4 origin-left"
                />
                <h2 className="text-4xl md:text-6xl font-bold text-white mb-6 leading-[0.95]">
                  How BTRP <br />
                  <span className="text-emerald-400">Works</span>
                </h2>
                <p className="text-emerald-100/80 mt-6 text-lg leading-relaxed font-medium max-w-sm">
                  Our multi-stage evaluation process is designed to find potential, not just experience.
                </p>
              </div>

              <motion.a
                href="#curriculum"
                whileHover={{ x: 5 }}
                className="inline-flex items-center gap-3 text-white font-bold tracking-widest text-sm mt-12 hover:text-emerald-400 transition-colors uppercase group"
              >
                Full Curriculum <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </motion.a>
            </div>

            {/* Right Content - Cards */}
            <div className="lg:w-2/3 grid grid-cols-1 md:grid-cols-3 gap-6 z-10">

              {[
                {
                  icon: FileText,
                  title: "Skill Scoring",
                  desc: "Automated platform reviews your logic and algorithmic foundation."
                },
                {
                  icon: Target,
                  title: "Fit Analysis",
                  desc: "We map your interests to the most suitable international projects."
                },
                {
                  icon: HelpCircle,
                  title: "Onboarding",
                  desc: "Premium dedicated HR support to guide you into your first tech role."
                }
              ].map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.2 + (i * 0.1) }}
                  whileHover={{ y: -5 }}
                  className="bg-[#054444] rounded-3xl p-8 hover:bg-[#065050] transition-colors border border-[#0a5e5e] group"
                >
                  <div className="w-12 h-12 rounded-xl border border-emerald-500/30 bg-emerald-900/20 flex items-center justify-center mb-8 group-hover:bg-emerald-500/20 transition-colors">
                    <item.icon className="text-emerald-400" size={20} />
                  </div>
                  <h3 className="text-white text-xl font-bold mb-4">{item.title}</h3>
                  <p className="text-emerald-100/60 text-sm leading-relaxed font-medium">
                    {item.desc}
                  </p>
                </motion.div>
              ))}

            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default HowItWorks;
