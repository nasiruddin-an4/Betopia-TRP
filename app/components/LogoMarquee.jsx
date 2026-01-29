'use client';

import React from 'react';
import { motion } from 'framer-motion';

const companies = [
  { name: "BDcalling Academy", logo: "/logo/BDcallingAcademy@4x.png" },
  { name: "Back Bencher Studio", logo: "/logo/backBencherStudio@4x.png" },
  { name: "BDcalling Enterprise", logo: "/logo/bdcallingEnterprise@4x.png" },
  { name: "BeUp", logo: "/logo/beUp@4x.png" },
  { name: "Clay Stone", logo: "/logo/clayStone@4x.png" },
  { name: "Data Insight", logo: "/logo/dataInsight@4x.png" },
  { name: "Fire AI", logo: "/logo/fireAi@4x.png" },
  { name: "Opsoriegro", logo: "/logo/opsoriegro@4x.png" },
  { name: "Pixelors Studio", logo: "/logo/pixelorsStudio@4x.png" },
  { name: "Pulse Grid", logo: "/logo/pulseGrid@4x.png" },
  { name: "ScaleUp", logo: "/logo/scaleUp@4x.png" },
  { name: "SM Technology", logo: "/logo/smTechonology@4x.png" },
  { name: "Softvence", logo: "/logo/softvence@4x.png" },
  { name: "Sparktech Agency", logo: "/logo/sparktechAgency@4x.png" },
  { name: "Zenex Cloud", logo: "/logo/zenexcloud@4x.png" },
];

const LogoMarquee = () => {
  return (
    <div className="w-full py-8 bg-white overflow-hidden relative">
      {/* Side Fades for smooth entry/exit */}
      <div className="absolute inset-y-0 left-0 w-32 bg-linear-to-r from-white to-transparent z-10 pointer-events-none" />
      <div className="absolute inset-y-0 right-0 w-32 bg-linear-to-l from-white to-transparent z-10 pointer-events-none" />

      <div className="flex">
        <motion.div
          animate={{ x: ["0%", "-50%"] }}
          transition={{
            duration: 120,
            repeat: Infinity,
            ease: "linear",
          }}
          className="flex gap-20 md:gap-20 items-center whitespace-nowrap shrink-0 px-10"
        >
          {[...companies, ...companies].map((company, index) => (
            <img
              key={index}
              src={company.logo}
              alt={company.name}
              className="h-16 md:h-20 w-auto object-contain duration-500 cursor-pointer"
            />
          ))}
        </motion.div>
      </div>
    </div>
  );
};

export default LogoMarquee;
