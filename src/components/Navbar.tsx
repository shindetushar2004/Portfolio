"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X, Sun, Moon } from "lucide-react";
import { useTheme } from "next-themes";
import { GithubIcon as Github, LinkedinIcon as Linkedin } from "./Icons";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const { theme, setTheme, systemTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const currentTheme = theme === "system" ? systemTheme : theme;

  const toggleTheme = () => {
    setTheme(currentTheme === "dark" ? "light" : "dark");
  };

  const navLinks = [
    { name: "About", href: "#about" },
    { name: "Skills", href: "#skills" },
    { name: "Experience", href: "#experience" },
    { name: "Projects", href: "#projects" },
    { name: "Education", href: "#education" },
    { name: "Contact", href: "#contact" },
  ];

  // Scroll handler for navbar background and scroll spy
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);

      // Scroll Spy Logic
      const sections = navLinks.map((link) => link.href.substring(1));
      let current = "";
      
      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const rect = el.getBoundingClientRect();
          // Adjust threshold as needed
          if (rect.top <= 150 && rect.bottom >= 150) {
            current = section;
            break;
          }
        }
      }
      setActiveSection(current);
    };

    window.addEventListener("scroll", handleScroll);
    // Trigger once on mount
    handleScroll();
    
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu on resize to desktop
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) setMobileMenuOpen(false);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-slate-50 dark:bg-slate-900/80 backdrop-blur-md shadow-lg py-4"
          : "bg-transparent py-6"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <Link
          href="#"
          className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-indigo-500"
        >
          Portfolio
        </Link>

        <div className="flex items-center gap-4 md:gap-8">
          {/* Desktop Nav */}
          <div className="hidden md:flex gap-8 items-center">
            {navLinks.map((link) => {
              const isActive = activeSection === link.href.substring(1);
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className="relative group text-slate-700 dark:text-slate-300 hover:text-blue-500 dark:hover:text-blue-400 transition-all duration-300 text-sm font-medium tracking-wide inline-block hover:-translate-y-[2px]"
                >
                  {link.name}
                  
                  {/* Hover Blue Underline */}
                  <span
                    className={`absolute left-0 bottom-[-4px] h-[2px] bg-blue-500 transition-all duration-300 ${
                      isActive ? "w-0 opacity-0" : "w-0 group-hover:w-full opacity-100"
                    }`}
                  />
                  
                  {/* Active Black/White Underline */}
                  <span
                    className={`absolute left-0 bottom-[-4px] h-[2px] bg-slate-900 dark:bg-white transition-all duration-300 ${
                      isActive ? "w-full opacity-100" : "w-0 opacity-0"
                    }`}
                  />
                </Link>
              );
            })}
          </div>

          {/* Social Links & Theme Toggle */}
          <div className="flex items-center gap-2">
            <a
              href="https://github.com/shindetushar2004/"
              target="_blank"
              rel="noreferrer"
              className="p-2 rounded-full bg-slate-100 dark:bg-slate-800/50 text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-200 dark:hover:bg-slate-700/50 transition-all duration-200"
              aria-label="GitHub"
            >
              <Github size={20} />
            </a>
            <a
              href="https://www.linkedin.com/in/tushar-shinde-b274382b7/"
              target="_blank"
              rel="noreferrer"
              className="p-2 rounded-full bg-slate-100 dark:bg-slate-800/50 text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-200 dark:hover:bg-slate-700/50 transition-all duration-200"
              aria-label="LinkedIn"
            >
              <Linkedin size={20} />
            </a>

            {mounted ? (
              <button
                onClick={toggleTheme}
                className="relative flex items-center justify-between w-[52px] h-7 p-1 rounded-full bg-slate-200 dark:bg-slate-700 transition-colors duration-300 focus:outline-none ml-1 cursor-pointer"
                aria-label="Toggle Theme"
              >
                <Sun size={14} className={`text-amber-500 z-10 transition-opacity duration-300 ${currentTheme === 'dark' ? 'opacity-50' : 'opacity-100'}`} />
                <Moon size={14} className={`text-blue-300 z-10 transition-opacity duration-300 ${currentTheme === 'dark' ? 'opacity-100' : 'opacity-50'}`} />
                
                {/* Animated Circle */}
                <span
                  className={`absolute left-1 top-1 w-5 h-5 bg-white dark:bg-slate-900 rounded-full shadow-md transition-transform duration-300 ease-in-out ${
                    currentTheme === "dark" ? "translate-x-[24px]" : "translate-x-0"
                  }`}
                />
              </button>
            ) : (
              <div className="w-[52px] h-7 ml-1" />
            )}
          </div>

          {/* Mobile Nav Toggle */}
          <button
            className="md:hidden text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white transition-colors"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu — animated slide-down */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out ${
          mobileMenuOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="absolute top-full left-0 w-full bg-slate-50 dark:bg-slate-900/95 backdrop-blur-xl border-t border-slate-200 dark:border-slate-800 shadow-xl py-4 flex flex-col items-center gap-5">
          {navLinks.map((link) => {
            const isActive = activeSection === link.href.substring(1);
            return (
              <Link
                key={link.name}
                href={link.href}
                className={`relative group transition-all duration-300 text-base font-medium w-full text-center py-1 flex justify-center items-center ${
                  isActive ? "text-slate-900 dark:text-white" : "text-slate-700 dark:text-slate-300 hover:text-blue-500 dark:hover:text-blue-400"
                }`}
                onClick={() => setMobileMenuOpen(false)}
              >
                <span className="relative inline-block hover:-translate-y-[2px] transition-transform duration-300">
                  {link.name}
                  
                  {/* Hover Blue Underline */}
                  <span
                    className={`absolute left-0 bottom-[-4px] h-[2px] bg-blue-500 transition-all duration-300 ${
                      isActive ? "w-0 opacity-0" : "w-0 group-hover:w-full opacity-100"
                    }`}
                  />
                  
                  {/* Active Black/White Underline */}
                  <span
                    className={`absolute left-0 bottom-[-4px] h-[2px] bg-slate-900 dark:bg-white transition-all duration-300 ${
                      isActive ? "w-full opacity-100" : "w-0 opacity-0"
                    }`}
                  />
                </span>
              </Link>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
