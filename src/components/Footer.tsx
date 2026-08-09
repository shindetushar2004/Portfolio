"use client";

import { Mail, Phone, MapPin, ArrowUp } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";

const quickLinks = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Education", href: "#education" },
  { label: "Certifications", href: "#certifications" },
  { label: "Contact", href: "#contact" },
];

const contactInfo = [
  {
    icon: <Mail size={16} />,
    text: "shindetu2004@gmail.com",
    href: "mailto:shindet035@gmail.com",
    iconClass: "text-blue-400 group-hover:bg-blue-500",
  },
  {
    icon: <Phone size={16} />,
    text: "+91 7385499420",
    href: "tel:+91 7385499420",
    iconClass: "text-indigo-400 group-hover:bg-indigo-500",
  },
  {
    icon: <MapPin size={16} />,
    text: "Nagpur, Maharashtra, India",
    href: null,
    iconClass: "text-purple-400 group-hover:bg-purple-500",
  },
];

const socialLinks = [
  {
    icon: <FaGithub size={18} />,
    href: "https://github.com/shindetushar2004",
    label: "GitHub",
  },
  {
    icon: <FaLinkedin size={18} />,
    href: "https://www.linkedin.com/in/tushar-shinde-b274382b7/",
    label: "LinkedIn",
  },
  {
    icon: <Mail size={18} />,
    href: "mailto:shindet035gmail.com",
    label: "Email",
  },
];

function scrollToSection(href: string) {
  const id = href.replace("#", "");
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: "smooth" });
}

export default function Footer() {
  return (
    <footer className="relative bg-[#0B1120] text-slate-300 overflow-hidden pt-8 md:pt-10">
      {/* Top Gradient Border Accent */}
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-500 opacity-80" />
      
      {/* Background Radial Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full max-w-4xl bg-blue-500/5 blur-[120px] rounded-full pointer-events-none" />

      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8 lg:gap-6 text-center sm:text-left">
          
          {/* Column 1 – Branding */}
          <div className="flex flex-col gap-2 items-center sm:items-start lg:pr-6">
            <span className="text-3xl font-bold tracking-tight text-white">
              Portfolio<span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-500">.</span>
            </span>
            <p className="text-slate-400 text-sm leading-relaxed max-w-xs">
              Full Stack Developer passionate about building modern, scalable,
              and user-friendly web applications.
            </p>
          </div>

          {/* Column 2 – Quick Links */}
          <div className="flex flex-col gap-2 items-center sm:items-start">
            <h4 className="text-white font-semibold text-sm uppercase tracking-wider">
              Quick Links
            </h4>
            <ul className="flex flex-col gap-1.5 items-center sm:items-start">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <button
                    onClick={() => scrollToSection(link.href)}
                    className="group flex items-center text-slate-400 hover:text-blue-400 text-sm transition-all duration-300"
                  >
                    <span className="relative pb-0.5">
                      {link.label}
                      <span className="absolute left-0 bottom-0 w-0 h-px bg-blue-400 transition-all duration-300 group-hover:w-full"></span>
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3 – Contact Information */}
          <div className="flex flex-col gap-2 items-center sm:items-start">
            <h4 className="text-white font-semibold text-sm uppercase tracking-wider">
              Contact
            </h4>
            <ul className="flex flex-col gap-2 items-center sm:items-start">
              {contactInfo.map((item, idx) => (
                <li key={idx}>
                  {item.href ? (
                    <a
                      href={item.href}
                      className="group flex items-center gap-3 text-slate-400 hover:text-white text-sm transition-all duration-300 hover:-translate-y-0.5"
                    >
                      <span className={`flex items-center justify-center w-8 h-8 rounded-full bg-slate-800/80 group-hover:text-white transition-colors duration-300 shrink-0 ${item.iconClass}`}>
                        {item.icon}
                      </span>
                      {item.text}
                    </a>
                  ) : (
                    <span className="group flex items-center gap-3 text-slate-400 hover:text-white text-sm transition-all duration-300 hover:-translate-y-0.5 cursor-default">
                      <span className={`flex items-center justify-center w-8 h-8 rounded-full bg-slate-800/80 group-hover:text-white transition-colors duration-300 shrink-0 ${item.iconClass}`}>
                        {item.icon}
                      </span>
                      {item.text}
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4 – Social Links */}
          <div className="flex flex-col gap-2 items-center sm:items-start">
            <h4 className="text-white font-semibold text-sm uppercase tracking-wider">
              Follow Me
            </h4>
            <div className="flex gap-3 justify-center sm:justify-start">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="group relative flex items-center justify-center w-8 h-8 md:w-9 md:h-9 rounded-xl bg-slate-800/50 border border-slate-700 hover:border-blue-500/50 text-slate-400 hover:text-white transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_4px_20px_rgba(59,130,246,0.3)]"
                >
                  <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-blue-500/10 to-purple-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
                  <span className="relative z-10 group-hover:drop-shadow-[0_0_8px_rgba(255,255,255,0.5)]">
                    {social.icon}
                  </span>
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="mt-6 md:mt-8 mb-4">
          <div className="w-full h-px bg-gradient-to-r from-transparent via-slate-700/60 to-transparent"></div>
        </div>

        {/* Copyright Area */}
        <div className="pb-4 flex flex-col sm:flex-row items-center justify-between gap-2 md:gap-3 text-center sm:text-left">
          <p className="text-slate-500 text-xs font-medium tracking-wide">
            © 2026 Tushar Shinde. All Rights Reserved.
          </p>
          <p className="text-slate-500 text-xs font-medium flex items-center gap-1.5 tracking-wide">
            Built with <span className="text-white font-semibold">Next.js</span> & <span className="text-white font-semibold">Tailwind CSS</span>
          </p>
        </div>
      </div>

      {/* Back to Top Button */}
      <button
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        aria-label="Back to top"
        className="absolute bottom-4 right-4 sm:bottom-6 sm:right-6 w-8 h-8 sm:w-10 sm:h-10 flex items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 via-indigo-500 to-purple-500 text-white shadow-[0_4px_14px_rgba(59,130,246,0.4)] hover:shadow-[0_6px_20px_rgba(99,102,241,0.5)] transition-all duration-300 hover:-translate-y-1 active:scale-[0.95]"
      >
        <ArrowUp size={18} />
      </button>
    </footer>
  );
}
