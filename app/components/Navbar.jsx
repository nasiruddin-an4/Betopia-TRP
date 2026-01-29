"use client";

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Overview', href: '/#overview' },
    { name: 'Benefits', href: '/#benefits' },
    { name: 'Criteria', href: '/#criteria' },
    { name: 'Culture', href: '/#culture' },
    { name: 'Contact', href: '/contact' },
  ];

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-white backdrop-blur-xl py-4 shadow-sm' : 'bg-transparent py-6'}`}>
      <div className="container mx-auto px-6 flex justify-between items-center">
        {/* Logo */}
        <a href="#home" className="flex items-center gap-1">
          <span className="text-2xl font-bold text-slate-900 tracking-tight">Betopia</span>
          <span className="text-2xl font-bold text-brand-red tracking-tight">BTRP</span>
        </a>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex items-center space-x-10">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-lg font-medium text-slate-600 hover:text-brand-red transition-colors"
            >
              {link.name}
            </a>
          ))}
        </div>

        {/* Auth Buttons */}
        <div className="hidden md:flex items-center space-x-4">
          <a
            href="#login"
            className="text-lg font-bold text-slate-900 px-6 py-2.5 rounded-lg border border-slate-300 hover:bg-slate-50 transition-colors"
          >
            Log In
          </a>
          <a
            href="#apply"
            className="text-lg font-bold text-white bg-brand-red px-6 py-2.5 rounded-lg hover:bg-brand-red/90 transition-all"
          >
            Apply Now
          </a>
        </div>

        {/* Mobile Toggle */}
        <button className="lg:hidden p-2 text-slate-900" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop Overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 bg-slate-900/60 backdrop-blur-md z-40"
            />

            {/* Slide-out Menu */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed top-0 right-0 h-screen w-[80%] bg-white backdrop-blur-2xl z-50 shadow-2xl flex flex-col pt-24"
            >
              <div className="absolute top-6 right-6">
                <button className="p-2 text-slate-900" onClick={() => setIsOpen(false)}>
                  <X size={28} />
                </button>
              </div>

              <div className="px-10 py-10 flex flex-col space-y-6">
                {navLinks.map((link) => (
                  <motion.a
                    key={link.name}
                    href={link.href}
                    className="text-2xl font-black text-slate-900 tracking-tight"
                    onClick={() => setIsOpen(false)}
                    initial={{ x: 20, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: 0.1 }}
                  >
                    {link.name}
                  </motion.a>
                ))}

                <motion.div
                  className="flex flex-col gap-4 pt-10"
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.2 }}
                >
                  <a href="#login" onClick={() => setIsOpen(false)} className="block w-full text-center border-2 border-slate-200 text-slate-900 font-bold py-4 rounded-2xl text-lg">
                    Log In
                  </a>
                  <a href="#apply" onClick={() => setIsOpen(false)} className="block w-full text-center bg-brand-red text-white font-bold py-4 rounded-2xl text-lg shadow-xl shadow-brand-red/20">
                    Apply Now
                  </a>
                </motion.div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
