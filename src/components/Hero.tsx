"use client";

import Typewriter from "typewriter-effect";
import toast, { Toaster } from "react-hot-toast";
import { Upload } from "lucide-react";
import Image from "next/image";

export default function Hero() {
  const handleDownload = () => {
    toast.success("Resume downloaded successfully.");
  };

  const scrollToContact = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const contactSection = document.getElementById("contact");
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center pt-20 overflow-hidden"
    >
      <Toaster position="bottom-right" />
      {/* Background gradients */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-blue-900/20 via-slate-50 dark:via-slate-900 to-slate-50 dark:to-slate-900 -z-10" />
      <div className="absolute top-1/4 -left-64 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl -z-10 animate-pulse" />
      <div className="absolute bottom-1/4 -right-64 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl -z-10 animate-pulse" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 w-full flex flex-col-reverse md:flex-row items-center gap-8 md:gap-24">
        {/* Left Side */}
        <div className="flex-1 flex flex-col items-center md:items-start text-center md:text-left">
          <span className="text-blue-400 font-semibold tracking-wider uppercase text-xs sm:text-sm mb-3 md:mb-4 block">
            Software Engineer
          </span>
          <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold text-slate-900 dark:text-white mb-3 md:mb-4 leading-tight">
            Hi, I'm{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-500">
              Tushar
            </span>
          </h1>

          <div className="flex flex-wrap items-center justify-center md:justify-start gap-2 text-xl sm:text-2xl md:text-3xl font-bold text-slate-700 dark:text-slate-300 mb-4 md:mb-6 min-h-[2.5rem]">
            <span>I am a</span>
            <Typewriter
              options={{
                strings: [
                  "Full Stack Developer",
                  "MERN Stack Developer",
                  "Python Developer",
                  "AWS Enthusiast",
                ],
                autoStart: true,
                loop: true,
                deleteSpeed: 50,
                delay: 80,
              }}
            />
          </div>

          <p className="text-slate-600 dark:text-slate-400 text-sm sm:text-base md:text-xl max-w-xl mb-8 md:mb-10 leading-relaxed px-1 md:px-0">
            I am a passionate Full Stack Developer with a Bachelor's degree in
            Computer Science and Engineering. I have hands-on experience in the
            Python, AWS and MERN Stack. I enjoy building modern, responsive, and
            scalable web applications while continuously learning new
            technologies to enhance my development skills. I am always eager to
            take on new challenges, solve real-world problems, and grow as a
            software developer.
          </p>

          <div className="flex flex-row items-center justify-center md:justify-start gap-3 md:gap-6 w-full md:w-auto">
            {/* Download CV Button */}
            <a
              href="/Resume123.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 md:flex-none flex items-center justify-center gap-1.5 md:gap-2 px-4 py-2.5 md:px-8 md:py-4 bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 text-white rounded-full font-medium transition-all shadow-[0_0_20px_rgba(79,70,229,0.3)] hover:shadow-[0_0_30px_rgba(79,70,229,0.5)] cursor-pointer text-xs sm:text-sm md:text-base"
            >
              <Upload className="w-3.5 h-3.5 md:w-5 md:h-5 rotate-180" />
              Download CV
            </a>

            {/* Contact Me Button */}
            <a
              href="#contact"
              onClick={scrollToContact}
              className="flex-1 md:flex-none flex items-center justify-center gap-1.5 md:gap-2 px-4 py-2.5 md:px-8 md:py-4 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-900 dark:text-white rounded-full font-medium transition-all border border-slate-300 dark:border-slate-700 shadow-lg cursor-pointer text-xs sm:text-sm md:text-base"
            >
              Contact Me
            </a>
          </div>
        </div>

        {/* Right Side */}
        <div className="flex-1 flex justify-center md:justify-end relative">
          {/* Abstract background blobs */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-full blur-3xl -z-10 animate-pulse"></div>
          {/* Profile Image Container */}
          <div className="relative w-56 h-56 sm:w-72 sm:h-72 md:w-[28rem] md:h-[28rem] rounded-full overflow-hidden border-4 border-slate-50 dark:border-slate-900 shadow-[0_0_40px_rgba(59,130,246,0.3)] hover:shadow-[0_0_60px_rgba(59,130,246,0.5)] transition-shadow duration-500 animate-[bounce_4s_ease-in-out_infinite]">
            <Image
              src="/Image/img-photo.jpeg"
              alt="Profile Photo"
              fill
              sizes="(max-width: 640px) 224px, (max-width: 768px) 288px, 448px"
              className="object-cover object-top"
              priority
            />
          </div>
        </div>
      </div>
    </section>
  );
}
