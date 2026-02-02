"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  FileText,
  Target,
  HelpCircle,
  CheckCircle,
  Rocket,
  Users,
  MessageSquare,
  Briefcase,
} from "lucide-react";

const iconMap = {
  FileText,
  Target,
  HelpCircle,
  CheckCircle,
  Rocket,
  Users,
  MessageSquare,
  Briefcase,
};

const HowItWorks = () => {
  const [content, setContent] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchContent = async () => {
      try {
        const res = await fetch("/api/content/howItWorks");
        const data = await res.json();
        if (data.success) {
          setContent(data.data);
        }
      } catch (err) {
        console.error("Failed to fetch how it works:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchContent();
  }, []);

  // Default steps
  const defaultSteps = [
    {
      icon: "FileText",
      title: "Skill Scoring",
      description:
        "Automated platform reviews your logic and algorithmic foundation.",
    },
    {
      icon: "Target",
      title: "Fit Analysis",
      description:
        "We map your interests to the most suitable international projects.",
    },
    {
      icon: "HelpCircle",
      title: "Onboarding",
      description:
        "Premium dedicated HR support to guide you into your first tech role.",
    },
  ];

  const steps = content?.steps || defaultSteps;

  return (
    <section
      className="py-10 md:py-24 relative overflow-hidden"
      id="curriculum"
    >
      {/* Background decorative blob */}
      <div className="absolute top-1/2 left-0 w-[500px] h-[500px] bg-emerald-500/5 rounded-xl blur-[120px] -translate-y-1/2 -translate-x-1/2" />

      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="bg-[#41bfb8] rounded-[2rem] p-8 md:p-20 relative overflow-hidden"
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
                  className="w-16 h-1.5 bg-white mb-4 origin-left"
                />
                <h2 className="text-4xl md:text-6xl font-bold text-white mb-6 leading-[0.95]">
                  {content?.title || "How BTRP"} <br />
                  <span className="text-white">Works</span>
                </h2>
                <p className="text-white mt-6 text-lg leading-relaxed font-medium max-w-sm">
                  {content?.subtitle ||
                    "Our multi-stage evaluation process is designed to find potential, not just experience."}
                </p>
              </div>
            </div>

            {/* Right Content - Cards */}
            <div className="lg:w-2/3 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 z-10">
              {steps.slice(0, 3).map((step, i) => {
                const IconComponent = iconMap[step.icon] || FileText;
                return (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.2 + i * 0.1 }}
                    whileHover={{ y: -5 }}
                    className="bg-slate-900/20 rounded-3xl p-8 hover:bg-[#065050] transition-colors group"
                  >
                    <div className="w-12 h-12 rounded-xl bg-slate-900/20 flex items-center justify-center mb-8 group-hover:bg-emerald-500/20 transition-colors">
                      <IconComponent className="text-emerald-400" size={20} />
                    </div>
                    <h3 className="text-white text-xl font-bold mb-4">
                      {step.title}
                    </h3>
                    <p className="text-slate-200 text-sm leading-relaxed font-medium">
                      {step.description}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default HowItWorks;
