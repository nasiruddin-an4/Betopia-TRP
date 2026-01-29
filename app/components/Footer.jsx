
import React from 'react';
import { Facebook, Twitter, Linkedin, Instagram, Github } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-[#0A0D12] text-slate-400 pt-24 pb-12 border-t border-slate-900">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-20">
          <div className="lg:col-span-1">
            <a href="#home" className="flex items-center space-x-2 mb-8 group">
              <div className="w-10 h-10 bg-emerald rounded-xl flex items-center justify-center text-white font-bold text-xl group-hover:rotate-12 transition-transform italic">
                B
              </div>
              <span className="text-2xl font-black tracking-tight text-white">
                Betopia<span className="text-coral">Tech</span>
              </span>
            </a>
            <p className="text-base leading-relaxed mb-8 text-slate-500 font-medium">
              Empowering the next generation of technologists and leaders. Our recruitment program is designed to build the pillars of tomorrow's digital ecosystem.
            </p>
            <div className="flex gap-4">
              {[Linkedin, Twitter, Facebook, Instagram, Github].map((Icon, idx) => (
                <a key={idx} href="#" className="w-12 h-12 bg-slate-900/50 rounded-2xl flex items-center justify-center border border-slate-800 hover:bg-emerald hover:text-white hover:border-emerald transition-all duration-300">
                  <Icon size={20} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-white font-bold text-lg mb-8 tracking-tight">Quick Links</h4>
            <ul className="space-y-4 text-sm font-semibold">
              <li><a href="#overview" className="hover:text-emerald transition-colors">Program Overview</a></li>
              <li><a href="#benefits" className="hover:text-emerald transition-colors">Benefits & Perks</a></li>
              <li><a href="#eligibility" className="hover:text-emerald transition-colors">Eligibility</a></li>
              <li><a href="#life" className="hover:text-emerald transition-colors">Life at Betopia</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold text-lg mb-8 tracking-tight">Recruitment</h4>
            <ul className="space-y-4 text-sm font-semibold">
              <li><a href="#apply" className="hover:text-emerald transition-colors">Application Portal</a></li>
              <li><a href="#" className="hover:text-emerald transition-colors">Hiring Process</a></li>
              <li><a href="#" className="hover:text-emerald transition-colors">Candidate FAQs</a></li>
              <li><a href="#contact" className="hover:text-emerald transition-colors">Support Center</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold text-lg mb-8 tracking-tight">Join Newsletter</h4>
            <p className="text-sm mb-6 text-slate-500 font-medium">Get the latest updates on BTRP enrollment and tech insights.</p>
            <form className="space-y-3">
              <input type="email" placeholder="Email Address" className="bg-slate-900/50 border border-slate-800 rounded-xl px-4 py-3 w-full text-sm focus:outline-none focus:border-emerald transition-colors" />
              <button className="bg-emerald text-white w-full py-3 rounded-xl text-sm font-bold hover:bg-[#064e45] transition-all shadow-lg shadow-emerald/10">Subscribe Now</button>
            </form>
          </div>
        </div>

        <div className="pt-12 border-t border-slate-900 flex flex-col md:flex-row justify-between items-center gap-8">
          <p className="text-sm text-slate-600 font-medium">
            © {new Date().getFullYear()} Betopia Tech Recruitment Program. Designed with ❤️ for future leaders.
          </p>
          <div className="flex gap-10 text-xs font-bold uppercase tracking-[0.2em]">
            <a href="#" className="hover:text-white transition-colors">Privacy</a>
            <a href="#" className="hover:text-white transition-colors">Terms</a>
            <a href="#" className="hover:text-white transition-colors">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
