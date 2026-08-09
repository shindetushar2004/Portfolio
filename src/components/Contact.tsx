"use client";

import { Send, Mail, Phone, MapPin } from "lucide-react";
import { GithubIcon as Github, LinkedinIcon as Linkedin } from "./Icons";
import { useState } from "react";
import toast, { Toaster } from 'react-hot-toast';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        toast.success("Message sent successfully!");
        setFormData({ name: "", email: "", message: "" });
      } else {
        toast.error("Failed to send message. Please try again.");
      }
    } catch (error) {
      toast.error("An error occurred. Please try again later.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const contactInfo = [
    {
      icon: <Mail className="w-5 h-5 text-blue-500 dark:text-blue-400" />,
      label: "Email",
      value: "shindetu2004@gmail.com",
      href: "mailto:shindetu2004@gmail.com"
    },
    {
      icon: <Phone className="w-5 h-5 text-indigo-500 dark:text-indigo-400" />,
      label: "Phone",
      value: "+91 7385499420",
      href: "tel:+917385499420"
    },
    {
      icon: <MapPin className="w-5 h-5 text-purple-500 dark:text-purple-400" />,
      label: "Location",
      value: "Nagpur, Maharashtra, India",
      href: null
    }
  ];

  return (
    <section id="contact" className="relative py-20 md:py-32 bg-white dark:bg-slate-950 overflow-hidden">
      <Toaster position="bottom-right" />
      
      {/* Background Effects */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-500/10 dark:bg-blue-600/10 rounded-full blur-[100px] -z-10 pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-500/10 dark:bg-purple-600/10 rounded-full blur-[100px] -z-10 pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="text-center mb-16 md:mb-24">
          <h2 className="text-3xl md:text-5xl font-bold text-slate-900 dark:text-white mb-4 tracking-tight">
            Get In <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-500">Touch</span>
          </h2>
          <p className="text-sm md:text-base text-slate-500 dark:text-slate-400 font-medium tracking-wide max-w-2xl mx-auto">
            Have a project in mind or looking for a software developer? Let's connect.
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-12 lg:gap-20 items-start">
          {/* Left Side: Contact Information */}
          <div className="w-full lg:w-5/12 space-y-8 animate-fade-in-up">
            <div>
              <h3 className="text-2xl md:text-3xl font-bold text-slate-900 dark:text-white mb-4">
                Let's Connect
              </h3>
              <p className="text-slate-600 dark:text-slate-400 text-sm md:text-base leading-relaxed">
                I'm always open to discussing new opportunities, projects, collaborations, and interesting ideas.
              </p>
            </div>

            {/* Availability Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-200 dark:border-emerald-800/30">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
              </span>
              <span className="text-xs md:text-sm font-semibold text-emerald-700 dark:text-emerald-400">
                Available for Full-Time Opportunities
              </span>
            </div>

            {/* Contact Info Cards */}
            <div className="space-y-4 pt-4">
              {contactInfo.map((info, idx) => (
                <div 
                  key={idx}
                  className="flex items-center gap-4 p-4 rounded-2xl bg-white/80 dark:bg-slate-900/60 border border-slate-200/60 dark:border-slate-800/60 shadow-[0_4px_24px_rgba(59,130,246,0.05)] hover:shadow-[0_12px_40px_rgba(99,102,241,0.15)] hover:border-indigo-300/50 dark:hover:border-indigo-500/40 hover:-translate-y-1 transition-all duration-300 group"
                >
                  <div className="flex items-center justify-center w-12 h-12 rounded-full bg-white dark:bg-slate-800 shadow-sm border border-slate-100 dark:border-slate-700 group-hover:scale-110 transition-transform duration-300">
                    {info.icon}
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-0.5">
                      {info.label}
                    </p>
                    {info.href ? (
                      <a href={info.href} className="text-sm md:text-base font-medium text-slate-800 dark:text-slate-200 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                        {info.value}
                      </a>
                    ) : (
                      <p className="text-sm md:text-base font-medium text-slate-800 dark:text-slate-200">
                        {info.value}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Social Links */}
            <div className="pt-4">
              <div className="flex items-center gap-4">
                <a
                  href="https://www.linkedin.com/in/tushar-shinde-b274382b7/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center w-12 h-12 rounded-full bg-transparent border border-blue-500/50 dark:border-indigo-500/50 text-slate-800 dark:text-slate-200 hover:bg-blue-50 dark:hover:bg-indigo-900/20 hover:text-blue-700 dark:hover:text-indigo-400 transition-all duration-300 hover:-translate-y-[2px] active:scale-[0.98] shadow-[0_4px_14px_rgba(59,130,246,0.05)] hover:shadow-[0_6px_20px_rgba(99,102,241,0.15)]"
                  aria-label="LinkedIn"
                >
                  <Linkedin size={20} />
                </a>
                <a
                  href="https://github.com/shindetushar2004"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center w-12 h-12 rounded-full bg-transparent border border-blue-500/50 dark:border-indigo-500/50 text-slate-800 dark:text-slate-200 hover:bg-blue-50 dark:hover:bg-indigo-900/20 hover:text-blue-700 dark:hover:text-indigo-400 transition-all duration-300 hover:-translate-y-[2px] active:scale-[0.98] shadow-[0_4px_14px_rgba(59,130,246,0.05)] hover:shadow-[0_6px_20px_rgba(99,102,241,0.15)]"
                  aria-label="GitHub"
                >
                  <Github size={20} />
                </a>
              </div>
            </div>
          </div>

          {/* Right Side: Contact Form */}
          <div className="w-full lg:w-7/12">
            <div className="bg-white/80 dark:bg-slate-900/60 backdrop-blur-xl p-8 md:p-10 rounded-3xl border border-slate-200/60 dark:border-slate-800/60 shadow-[0_4px_24px_rgba(59,130,246,0.05)] hover:shadow-[0_12px_40px_rgba(99,102,241,0.15)] hover:border-indigo-300/50 dark:hover:border-indigo-500/40 transition-all duration-300">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
                    Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-5 py-3.5 bg-slate-50 dark:bg-slate-950/50 border border-slate-200 dark:border-slate-800 rounded-xl text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 transition-all placeholder-slate-400 text-sm md:text-base hover:border-slate-300 dark:hover:border-slate-700"
                    placeholder="Enter your name"
                  />
                </div>
                
                <div>
                  <label htmlFor="email" className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-5 py-3.5 bg-slate-50 dark:bg-slate-950/50 border border-slate-200 dark:border-slate-800 rounded-xl text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 transition-all placeholder-slate-400 text-sm md:text-base hover:border-slate-300 dark:hover:border-slate-700"
                    placeholder="Enter your email"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    className="w-full px-5 py-3.5 bg-slate-50 dark:bg-slate-950/50 border border-slate-200 dark:border-slate-800 rounded-xl text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 transition-all placeholder-slate-400 resize-none text-sm md:text-base hover:border-slate-300 dark:hover:border-slate-700"
                    placeholder="Tell me about your project or opportunity..."
                  ></textarea>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="group w-full flex items-center justify-center gap-2 px-8 py-4 bg-gradient-to-br from-blue-500 via-indigo-500 to-purple-500 text-white rounded-xl font-semibold text-sm md:text-base transition-all duration-300 shadow-[0_4px_14px_rgba(59,130,246,0.3)] hover:shadow-[0_6px_20px_rgba(99,102,241,0.4)] hover:-translate-y-[2px] active:scale-[0.98] cursor-pointer disabled:opacity-70 disabled:cursor-not-allowed disabled:hover:translate-y-0"
                >
                  <Send size={18} className={`transition-transform duration-300 ${isSubmitting ? "translate-x-2 -translate-y-2 opacity-0" : "group-hover:translate-x-1 group-hover:-translate-y-1"}`} />
                  {isSubmitting ? "Sending..." : "Send Message"}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
