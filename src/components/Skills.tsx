"use client";

import { useEffect, useRef, useState } from "react";
import { Globe, Server, Terminal, Code2 } from "lucide-react";
import {
  SiHtml5,
  SiCss,
  SiJavascript,
  SiReact,
  SiTailwindcss,
  SiNodedotjs,
  SiExpress,
  SiPostgresql,
  SiMongodb,
  SiPython,
  SiC,
  SiGit,
  SiGithub,
  SiDocker,
  SiVscodium,
  SiVercel,
  SiNetlify,
} from "react-icons/si";
import { FaAws } from "react-icons/fa";

// Animated counter hook
function useCountUp(target: number, duration = 1200, start = false) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!start) return;
    let startTime: number | null = null;
    const step = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      setCount(Math.floor(progress * target));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [start, target, duration]);
  return count;
}

export default function Skills() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.15 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const techCount = useCountUp(19, 1200, visible);

  const skillCategories = [
    {
      title: "Frontend Development",
      count: 5,
      icon: <Globe size={24} className="text-white" />,
      accent: "from-blue-500 to-cyan-400",
      bgAccent: "bg-blue-500/5",
      borderAccent: "group-hover:border-blue-400/50",
      glowAccent: "group-hover:shadow-[0_8px_30px_rgba(59,130,246,0.12)]",
      skills: [
        { name: "HTML", icon: <SiHtml5 className="text-[#E34F26]" /> },
        { name: "CSS", icon: <SiCss className="text-[#1572B6]" /> },
        { name: "JavaScript", icon: <SiJavascript className="text-[#F7DF1E]" /> },
        { name: "React.js", icon: <SiReact className="text-[#61DAFB]" /> },
        { name: "Tailwind CSS", icon: <SiTailwindcss className="text-[#06B6D4]" /> },
      ],
    },
    {
      title: "Backend Development",
      count: 6,
      icon: <Server size={24} className="text-white" />,
      accent: "from-indigo-500 to-blue-500",
      bgAccent: "bg-indigo-500/5",
      borderAccent: "group-hover:border-indigo-400/50",
      glowAccent: "group-hover:shadow-[0_8px_30px_rgba(99,102,241,0.12)]",
      skills: [
        { name: "Node.js", icon: <SiNodedotjs className="text-[#339939]" /> },
        { name: "Express.js", icon: <SiExpress className="text-slate-700 dark:text-slate-200" /> },
        { name: "PostgreSQL", icon: <SiPostgresql className="text-[#4169E1]" /> },
        { name: "MongoDB", icon: <SiMongodb className="text-[#47A248]" /> },
        { name: "AWS", icon: <FaAws className="text-[#FF9900]" /> },
      ],
    },
    {
      title: "Languages",
      count: 3,
      icon: <Terminal size={24} className="text-white" />,
      accent: "from-purple-500 to-indigo-500",
      bgAccent: "bg-purple-500/5",
      borderAccent: "group-hover:border-purple-400/50",
      glowAccent: "group-hover:shadow-[0_8px_30px_rgba(168,85,247,0.12)]",
      skills: [
        { name: "Python", icon: <SiPython className="text-[#3776AB]" /> },
        { name: "JavaScript", icon: <SiJavascript className="text-[#F7DF1E]" /> },
        { name: "C", icon: <SiC className="text-[#A8B9CC]" /> },
      ],
    },
    {
      title: "Tools & Others",
      count: 5,
      icon: <Code2 size={24} className="text-white" />,
      accent: "from-blue-600 to-indigo-600",
      bgAccent: "bg-blue-600/5",
      borderAccent: "group-hover:border-blue-500/50",
      glowAccent: "group-hover:shadow-[0_8px_30px_rgba(37,99,235,0.12)]",
      skills: [
        { name: "Git & GitHub", icon: <SiGit className="text-[#F05032]" /> },
        { name: "Docker", icon: <SiDocker className="text-[#2496ED]" /> },
        { name: "VS Code", icon: <SiVscodium className="text-[#007ACC]" /> },
        { name: "Vercel", icon: <SiVercel className="text-slate-700 dark:text-slate-200" /> },
        { name: "Netlify", icon: <SiNetlify className="text-[#00C7B7]" /> },
      ],
    },
  ];

  return (
    <section id="skills" className="relative py-20 md:py-32 overflow-hidden bg-transparent" ref={sectionRef}>
      {/* Background Decorators */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full max-w-5xl pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-[100px]" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-[100px]" />
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 relative z-10">
        
        {/* Section Header */}
        <div className={`flex flex-col items-center text-center mb-16 md:mb-20 transition-all duration-1000 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <h2 className="text-3xl md:text-5xl font-extrabold text-slate-900 dark:text-white mb-6 tracking-tight relative inline-block">
            My <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">Skills</span>
            <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 w-1/2 h-1 bg-gradient-to-r from-transparent via-blue-500 to-transparent rounded-full opacity-70" />
          </h2>

          <p className="text-base md:text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto leading-relaxed mb-8">
            Technologies and tools I use to build modern, scalable, and high-performance web applications.
          </p>

          {/* Premium Tech Count Badge */}
          <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-white/60 dark:bg-slate-900/60 backdrop-blur-md border border-indigo-200/50 dark:border-indigo-500/30 shadow-[0_4px_14px_rgba(59,130,246,0.08)]">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-gradient-to-br from-blue-500 to-indigo-600"></span>
            </span>
            <span className="text-sm font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-700 to-indigo-700 dark:from-blue-400 dark:to-indigo-400">
              {techCount}+ Technologies
            </span>
          </div>
        </div>

        {/* Category Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
          {skillCategories.map((category, idx) => (
            <div
              key={idx}
              className={`
                group relative flex flex-col p-6 sm:p-8
                bg-white/80 dark:bg-slate-900/60 backdrop-blur-xl
                border border-slate-200/80 dark:border-slate-800/80
                rounded-3xl shadow-[0_4px_24px_rgba(59,130,246,0.04)]
                transition-all duration-500 ease-out
                hover:-translate-y-1.5 ${category.borderAccent} ${category.glowAccent}
                ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"}
              `}
              style={{ transitionDelay: `${idx * 150}ms` }}
            >
              {/* Subtle category tint overlay */}
              <div className={`absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 ${category.bgAccent} pointer-events-none`} />

              {/* Category Header */}
              <div className="flex items-center justify-between mb-8 relative z-10">
                <div className="flex items-center gap-4">
                  {/* Icon Container */}
                  <div className={`flex items-center justify-center w-12 h-12 rounded-2xl bg-gradient-to-br ${category.accent} shadow-lg transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3`}>
                    {category.icon}
                  </div>
                  <h3 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white tracking-tight">
                    {category.title}
                  </h3>
                </div>
                
                {/* Count Pill */}
                <div className="px-3 py-1.5 rounded-full bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shrink-0">
                  <span className="text-xs font-bold text-slate-600 dark:text-slate-300">
                    {category.count} Skills
                  </span>
                </div>
              </div>

              {/* Technology Pills Wrapper */}
              <div className="flex flex-wrap gap-2.5 relative z-10 mt-auto">
                {category.skills.map((skill, i) => (
                  <div
                    key={i}
                    className="
                      flex items-center gap-2 px-3 py-2 sm:px-4 sm:py-2.5
                      rounded-xl text-sm font-semibold
                      text-slate-700 dark:text-slate-200
                      bg-slate-50 dark:bg-slate-800/50
                      border border-slate-200/80 dark:border-slate-700/80
                      transition-all duration-200 ease-in-out
                      hover:-translate-y-[2px]
                      hover:bg-blue-50 dark:hover:bg-indigo-900/30
                      hover:border-blue-300 dark:hover:border-indigo-500/50
                      hover:text-blue-700 dark:hover:text-indigo-300
                      hover:shadow-[0_4px_12px_rgba(59,130,246,0.1)]
                      cursor-default
                      group/pill
                    "
                  >
                    <span className="text-base sm:text-lg shrink-0 transition-transform duration-200 group-hover/pill:scale-110">
                      {skill.icon}
                    </span>
                    <span>{skill.name}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
