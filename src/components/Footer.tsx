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
  },
  {
    icon: <Phone size={16} />,
    text: "+91 7385499420",
    href: "tel:+91 7385499420",
  },
  {
    icon: <MapPin size={16} />,
    text: "Nagpur, Maharashtra, India",
    href: null,
  },
];

const socialLinks = [
  {
    icon: <FaGithub size={20} />,
    href: "https://github.com/shindetushar2004",
    label: "GitHub",
  },
  {
    icon: <FaLinkedin size={20} />,
    href: "https://www.linkedin.com/in/tushar-shinde-b274382b7/",
    label: "LinkedIn",
  },
  {
    icon: <Mail size={20} />,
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
    <footer className="relative bg-gradient-to-b from-slate-900 via-[#0a0f1e] to-black text-white overflow-hidden">
      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-6 pb-4 md:pt-8 md:pb-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 lg:gap-6 text-center sm:text-left">
          {/* Column 1 – Branding */}
          <div className="flex flex-col gap-2 md:gap-2 items-center sm:items-start">
            <span className="text-2xl sm:text-2xl font-bold tracking-tight">
              Portfolio<span className="text-blue-400">.</span>
            </span>
            <p className="text-slate-400 text-xs sm:text-sm leading-relaxed max-w-xs sm:max-w-none">
              Full Stack Developer passionate about building modern, scalable,
              and user-friendly web applications.
            </p>
          </div>

          {/* Column 2 – Quick Links */}
          <div className="flex flex-col gap-2 md:gap-2 items-center sm:items-start">
            <h4 className="text-white font-semibold text-xs sm:text-sm uppercase tracking-wider">
              Quick Links
            </h4>
            <ul className="flex flex-col gap-1 items-center sm:items-start">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <button
                    onClick={() => scrollToSection(link.href)}
                    className="text-slate-400 hover:text-blue-400 text-xs sm:text-sm transition-all duration-200 hover:-translate-y-0.5 inline-block cursor-pointer"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3 – Contact Information */}
          <div className="flex flex-col gap-2 md:gap-2 items-center sm:items-start">
            <h4 className="text-white font-semibold text-xs sm:text-sm uppercase tracking-wider">
              Contact
            </h4>
            <ul className="flex flex-col gap-2 items-center sm:items-start">
              {contactInfo.map((item, idx) => (
                <li key={idx}>
                  {item.href ? (
                    <a
                      href={item.href}
                      className="flex items-center justify-center sm:justify-start gap-2 sm:gap-3 text-slate-400 hover:text-blue-400 text-xs sm:text-sm transition-all duration-200 hover:-translate-y-0.5"
                    >
                      <span className="text-blue-400 shrink-0">
                        {item.icon}
                      </span>
                      {item.text}
                    </a>
                  ) : (
                    <span className="flex items-center justify-center sm:justify-start gap-2 sm:gap-3 text-slate-400 text-xs sm:text-sm">
                      <span className="text-blue-400 shrink-0">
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
          <div className="flex flex-col gap-2 md:gap-2 items-center sm:items-start">
            <h4 className="text-white font-semibold text-xs sm:text-sm uppercase tracking-wider">
              Follow Me
            </h4>
            <div className="flex gap-3 sm:gap-4 justify-center sm:justify-start">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="w-9 h-9 md:w-11 md:h-11 flex items-center justify-center rounded-xl bg-slate-800 hover:bg-blue-600 text-slate-400 hover:text-white transition-all duration-200 hover:-translate-y-1 border border-slate-700 hover:border-blue-500"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-slate-800 mt-6 md:mt-5 pt-3 md:pt-3 flex flex-col sm:flex-row items-center justify-between gap-1.5 md:gap-1">
          <p className="text-slate-500 text-[10px] sm:text-xs text-center sm:text-left">
            © 2026 Tushar Shinde. All Rights Reserved.
          </p>
          <p className="text-slate-600 text-[10px] sm:text-xs">
            Built with Next.js & Tailwind CSS
          </p>
        </div>
      </div>

      {/* Back to Top Button */}
      <button
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        aria-label="Back to top"
        className="absolute bottom-3 right-3 sm:bottom-6 sm:right-6 w-8 h-8 sm:w-10 sm:h-10 flex items-center justify-center rounded-full bg-blue-600 hover:bg-blue-500 text-white shadow-lg hover:shadow-blue-500/40 transition-all duration-300 hover:-translate-y-1"
      >
        <ArrowUp size={16} className="sm:w-5 sm:h-5" />
      </button>
    </footer>
  );
}
