"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { CheckCircle2, GraduationCap, Zap, BookOpen } from "lucide-react";

const Criteria = () => {
  const [content, setContent] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchContent = async () => {
      try {
        const res = await fetch("/api/content/criteria");
        const data = await res.json();
        if (data.success) {
          setContent(data.data);
        }
      } catch (err) {
        console.error("Failed to fetch criteria:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchContent();
  }, []);

  // Default requirements
  const defaultRequirements = [
    "BSc in Computer Science or relevant technical field",
    "Fresh graduates or students in their final academic semester",
    "Exceptional logical reasoning & analytical capabilities",
    "Strong grasp of Data Structures and Algorithm fundamentals",
    "High proficiency in at least one modern programming stack",
    "Commitment to ownership and professional accountability",
  ];

  const requirements =
    content?.items?.map((item) => item.title) || defaultRequirements;

  return (
    <section className="py-32 bg-white relative overflow-hidden" id="criteria">
      {/* Subtle Background Elements */}
      <div className="absolute left-0 bottom-0 w-[600px] h-[600px] bg-slate-50 rounded-full blur-[120px] translate-y-1/2 -translate-x-1/2 pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col lg:flex-row gap-16 lg:gap-24 items-center">
          {/* Left Side: Intro & Core Values */}
          <div className="lg:w-1/2">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-4xl md:text-6xl font-bold text-slate-900 mb-8 tracking-tight leading-[1.05]"
            >
              {content?.title || "Who are we looking for?"}
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-slate-500 text-lg mb-12 leading-relaxed font-medium"
            >
              {content?.subtitle ||
                "We seek high-potential innovators who are ready to push boundaries and build scalable technology for the global market."}
            </motion.p>

            <div className="space-y-4">
              {/* Card 1 */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
                whileHover={{ x: 10, backgroundColor: "#f1f5f9" }}
                className="bg-slate-50 p-6 rounded-2xl flex items-center gap-6 transition-colors group cursor-default"
              >
                <div className="w-14 h-14 bg-white rounded-2xl shadow-sm flex items-center justify-center text-blue-500 group-hover:scale-110 transition-transform duration-300">
                  <GraduationCap size={28} />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 text-lg">
                    Academic Excellence
                  </h4>
                  <p className="text-sm text-slate-500 font-medium">
                    Strong foundation in CSE.
                  </p>
                </div>
              </motion.div>

              {/* Card 2 */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4 }}
                whileHover={{ x: 10, backgroundColor: "#f1f5f9" }}
                className="bg-slate-50 p-6 rounded-2xl flex items-center gap-6 transition-colors group cursor-default"
              >
                <div className="w-14 h-14 bg-white rounded-2xl shadow-sm flex items-center justify-center text-emerald-500 group-hover:scale-110 transition-transform duration-300">
                  <Zap size={28} />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 text-lg">
                    Growth Mindset
                  </h4>
                  <p className="text-sm text-slate-500 font-medium">
                    Fast learner & problem solver.
                  </p>
                </div>
              </motion.div>
            </div>
          </div>

          {/* Right Side: Minimum Requirements Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:w-1/2 w-full"
          >
            <div className="bg-[#41bfb8] rounded-[2rem] p-10 md:p-14 text-white shadow-2xl shadow-slate-300/50 hover:shadow-slate-400/50 transition-shadow duration-500">
              <div className="flex items-center gap-5 mb-12">
                <h3 className="text-3xl font-bold tracking-tight">
                  Minimum Requirements
                </h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-10 mb-14">
                {requirements.map((req, i) => (
                  <div key={i} className="flex gap-4 items-start group">
                    <CheckCircle2
                      className="text-white shrink-0 mt-1 group-hover:scale-110 transition-transform"
                      size={20}
                    />
                    <p className="text-white text-md leading-relaxed group-hover:text-white transition-colors">
                      {req}
                    </p>
                  </div>
                ))}
              </div>

              <div className="bg-slate-900/20 rounded-xl p-6 md:p-8 flex flex-col md:flex-row gap-4 md:gap-6 items-center md:items-start text-center md:text-left border border-white/5 hover:border-white/10 transition-colors">
                <div className="w-14 h-14 rounded-full bg-slate-200 text-brand-bright-orange flex items-center justify-center shrink-0">
                  <BookOpen size={28} />
                </div>
                <div>
                  <h4 className="font-bold text-white mb-2 text-lg">
                    Final-Semester Students Welcome
                  </h4>
                  <p className="text-white text-sm leading-relaxed">
                    We value fresh talent. If you&apos;re graduating in the next
                    3–6 months, you are encouraged to apply.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Criteria;
