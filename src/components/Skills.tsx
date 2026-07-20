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
      { threshold: 0.2 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const techCount = useCountUp(19, 1200, visible);

  const skillCategories = [
    {
      title: "Frontend Development",
      count: 5,
      icon: <Globe className="text-blue-400" size={30} />,
      accentColor: "from-blue-500 to-indigo-500",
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
      icon: <Server className="text-indigo-400" size={30} />,
      accentColor: "from-indigo-500 to-purple-500",
      skills: [
        { name: "Node.js", icon: <SiNodedotjs className="text-[#339939]" /> },
        { name: "Express.js", icon: <SiExpress className="text-slate-900 dark:text-white" /> },
        { name: "PostgreSQL", icon: <SiPostgresql className="text-[#4169E1]" /> },
        { name: "MongoDB", icon: <SiMongodb className="text-[#47A248]" /> },
        { name: "AWS", icon: <FaAws className="text-[#FF9900]" /> },
      ],
    },
    {
      title: "Languages",
      count: 3,
      icon: <Terminal className="text-green-400" size={30} />,
      accentColor: "from-green-500 to-teal-500",
      skills: [
        { name: "Python", icon: <SiPython className="text-[#3776AB]" /> },
        { name: "JavaScript", icon: <SiJavascript className="text-[#F7DF1E]" /> },
        { name: "C", icon: <SiC className="text-[#A8B9CC]" /> },
      ],
    },
    {
      title: "Tools & Others",
      count: 5,
      icon: <Code2 className="text-pink-400" size={30} />,
      accentColor: "from-pink-500 to-rose-500",
      skills: [
        { name: "Git & GitHub", icon: <SiGit className="text-[#F05032]" /> },
        { name: "Docker", icon: <SiDocker className="text-[#2496ED]" /> },
        { name: "VS Code", icon: <SiVscodium className="text-[#007ACC]" /> },
        { name: "Vercel", icon: <SiVercel className="text-slate-900 dark:text-white" /> },
        { name: "Netlify", icon: <SiNetlify className="text-[#00C7B7]" /> },
      ],
    },
  ];

  return (
    <section id="skills" className="py-16 md:py-24" ref={sectionRef}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Heading */}
        <h2 className="text-3xl md:text-4xl font-bold text-center text-slate-900 dark:text-white mb-3">
          My <span className="text-blue-400">Skills</span>
        </h2>

        {/* Subtitle */}
        <p className="text-center text-sm md:text-base text-slate-500 dark:text-slate-400 mb-6 max-w-xl mx-auto leading-relaxed px-2">
          Technologies and tools I use to build modern, scalable, and high-performance web applications.
        </p>

        {/* Animated counter */}
        <div className="flex justify-center mb-10 md:mb-14">
          <span
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold text-blue-500 dark:text-blue-300 border border-blue-200/60 dark:border-blue-500/30 bg-blue-50/90 dark:bg-blue-900/30"
          >
            <span
              className="w-2 h-2 rounded-full animate-pulse"
              style={{ background: "linear-gradient(135deg,#3b82f6,#8b5cf6)" }}
            />
            {techCount}+ Technologies
          </span>
        </div>

        {/* Category grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
          {skillCategories.map((category, idx) => (
            <div
              key={idx}
              className="
                relative overflow-hidden rounded-3xl p-5 sm:p-8
                bg-gradient-to-br from-white/97 to-blue-50/80
                dark:from-slate-800/95 dark:to-slate-900/90
                border border-slate-200/70 dark:border-slate-700/50
                shadow-[0_4px_24px_rgba(59,130,246,0.07)]
                transition-all duration-300
                hover:-translate-y-1
                hover:shadow-[0_10px_40px_rgba(59,130,246,0.17),0_0_0_1px_rgba(147,197,253,0.3)]
                hover:border-blue-200/60 dark:hover:border-blue-500/30
                group
              "
            >
              {/* Blurred decoration blob top-right */}
              <div
                className="absolute -top-6 -right-6 w-28 h-28 rounded-full opacity-[0.07] blur-2xl pointer-events-none"
                style={{
                  background: "linear-gradient(135deg,#3b82f6,#8b5cf6)",
                }}
              />

              {/* Top row: icon + title + count badge */}
              <div className="flex items-start justify-between mb-3 relative z-10">
                <div className="flex items-center gap-2 sm:gap-3">
                  <div
                    className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-105"
                    style={{
                      background:
                        "linear-gradient(135deg, rgba(59,130,246,0.12), rgba(139,92,246,0.12))",
                      border: "1.5px solid rgba(99,102,241,0.22)",
                    }}
                  >
                    {category.icon}
                  </div>
                  <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white leading-tight">
                    {category.title}
                  </h3>
                </div>

                {/* Skill count badge */}
                <span
                  className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold text-blue-500 dark:text-blue-300 border border-blue-200/60 dark:border-blue-500/30 bg-blue-50/90 dark:bg-blue-900/30 shrink-0 ml-2"
                >
                  {category.count} Skills
                </span>
              </div>

              {/* Gradient divider */}
              <div
                className="h-px w-full mb-4 sm:mb-6 rounded-full relative z-10"
                style={{
                  background:
                    "linear-gradient(to right, #3b82f6, #8b5cf6, transparent)",
                  opacity: 0.45,
                }}
              />

              {/* Skills grid — 2 cols on very small, 3 cols on sm+ */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 sm:gap-2.5 relative z-10">
                {category.skills.map((skill, i) => (
                  <span
                    key={i}
                    className="
                      flex flex-row items-center gap-1.5 sm:gap-2 px-2.5 sm:px-3 py-3 sm:py-3.5
                      rounded-xl text-xs font-medium
                      text-slate-700 dark:text-slate-300
                      bg-white/80 dark:bg-slate-900/60
                      border border-slate-200/70 dark:border-slate-700/50
                      shadow-[0_2px_8px_rgba(0,0,0,0.04)]
                      transition-all duration-250
                      hover:-translate-y-0.5
                      hover:shadow-[0_4px_16px_rgba(59,130,246,0.15)]
                      hover:border-blue-300/50 dark:hover:border-blue-500/40
                      hover:bg-blue-50/60 dark:hover:bg-blue-900/20
                      cursor-default
                    "
                  >
                    <span className="text-base shrink-0">{skill.icon}</span>
                    <span className="leading-tight text-xs sm:text-sm font-semibold text-slate-800 dark:text-slate-200 truncate">
                      {skill.name}
                    </span>
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
