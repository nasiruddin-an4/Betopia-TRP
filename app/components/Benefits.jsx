"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  Banknote,
  Award,
  PieChart,
  Rocket,
  Heart,
  TrendingUp,
  Globe,
  ShieldCheck,
  Briefcase,
  Clock,
  Users,
  Star,
  Shield,
} from "lucide-react";

// Icon mapping for dynamic icons from database
const iconMap = {
  Banknote,
  Award,
  PieChart,
  Rocket,
  Heart,
  TrendingUp,
  Globe,
  ShieldCheck,
  Briefcase,
  Clock,
  Users,
  Star,
  Shield,
};

const Benefits = () => {
  const [content, setContent] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchContent = async () => {
      try {
        const res = await fetch("/api/content/benefits");
        const data = await res.json();
        if (data.success) {
          setContent(data.data);
        }
      } catch (err) {
        console.error("Failed to fetch benefits:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchContent();
  }, []);

  // Default benefits
  const defaultBenefits = [
    {
      icon: "Banknote",
      title: "BDT 45,000 Salary",
      description: "Post-probation base salary for successful candidates.",
      highlight: true,
    },
    {
      icon: "Award",
      title: "Dual Festival Bonus",
      description: "Standard semi-annual bonuses for all major festivals.",
    },
    {
      icon: "PieChart",
      title: "Profit Sharing",
      description: "Annual bonus based on global company performance.",
    },
    {
      icon: "Rocket",
      title: "KPI Incentives",
      description: "Merit-based bonuses tied to individual performance.",
    },
    {
      icon: "Heart",
      title: "Welfare Fund",
      description: "Health, wellness, and grade-based corporate perks.",
    },
    {
      icon: "TrendingUp",
      title: "Fast-Track Career",
      description: "Accelerated promotions for high-potential talents.",
    },
    {
      icon: "Globe",
      title: "Global Projects",
      description: "Direct impact on international scale technologies.",
    },
    {
      icon: "ShieldCheck",
      title: "Direct Mentoring",
      description: "1-on-1 guidance from principal engineering staff.",
    },
  ];

  const benefits = content?.items || defaultBenefits;

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 },
  };

  return (
    <section
      className="py-20 bg-slate-100 relative overflow-hidden"
      id="benefits"
    >
      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-white rounded-full blur-[100px] -translate-y-1/2 translate-x-1/3 pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-20">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-4xl md:text-6xl font-bold text-slate-900 mb-2 tracking-wide leading-[1.1]"
          >
            {content?.title || "Our Program Offers Diverse"} <br />
            <span className="text-brand-bright-orange">
              Benefits & Career Paths
            </span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-slate-500 font-medium text-xl max-w-2xl mx-auto"
          >
            {content?.subtitle ||
              "Explore the opportunities that await you at Betopia."}
          </motion.p>
        </div>

        {/* Benefits Grid */}
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {benefits.map((benefit, index) => {
            const IconComponent = iconMap[benefit.icon] || Award;
            const isHighlight = index === 0 || benefit.highlight;

            return (
              <motion.div
                key={index}
                variants={item}
                className={`p-10 rounded-2xl flex flex-col items-start gap-6 transition-all duration-500 group cursor-default ${
                  isHighlight
                    ? "bg-brand-bright-orange hover:shadow-red-300 transform hover:-translate-y-2"
                    : "bg-white hover:bg-brand-bright-orange border duration-200 border-transparent hover:text-white hover:border-slate-100 hover:-translate-y-2"
                }`}
              >
                <div
                  className={`w-14 h-14 rounded-2xl flex items-center justify-center transition-transform duration-500 group-hover:scale-110 ${
                    isHighlight
                      ? "bg-white/20 text-white"
                      : "bg-white border border-slate-200"
                  }`}
                >
                  <IconComponent
                    size={24}
                    className={isHighlight ? "text-white" : "text-emerald-600"}
                  />
                </div>

                <div>
                  <h3
                    className={`text-xl font-bold mb-3 ${
                      isHighlight
                        ? "text-white"
                        : "text-slate-900 group-hover:text-white duration-200"
                    }`}
                  >
                    {benefit.title}
                  </h3>
                  <p
                    className={`text-sm leading-relaxed font-medium ${
                      isHighlight
                        ? "text-red-100"
                        : "text-slate-500 group-hover:text-white duration-200"
                    }`}
                  >
                    {benefit.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};

export default Benefits;
