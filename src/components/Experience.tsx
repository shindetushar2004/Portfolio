"use client";

import { Briefcase, Calendar, CheckCircle2, MapPin, Target, Sparkles, Code2, ChevronRight } from "lucide-react";

const experienceData = [
  {
    role: "Software Developer Intern",
    company: "Botmartz AI Solutions",
    location: "Indore",
    duration: "March-2026 - Present",
    isCurrent: true,
    overview: "Working as a Software Developer Intern at Botmartz Technologies, contributing to the development of full-stack web applications using the MERN Stack, Python, and AWS.",
    contributions: [
      "Collaborating with the development team to build responsive user interfaces and integrate backend APIs.",
      "Optimizing application performance and delivering scalable, user-friendly solutions.",
    ],
    tags: [
      "MERN Stack",
      "React.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "PostgreSQL",
      "Python",
      "AWS",
      "Git",
    ],
  },
  {
    role: "Web Development",
    company: "Auto Mechano Technologies",
    location: "Nagpur",
    duration: "Feb-2024 - March-2024",
    isCurrent: false,
    overview: "Successfully completed a 1-month MERN Stack internship at Automechano Technologies, contributing to full-stack module development.",
    contributions: [
      "Built REST APIs, React-based UI components, Node.js backend logic, and MongoDB schema designs.",
      "Improved application responsiveness and functionality through testing and real-time debugging.",
    ],
    tags: [
      "React.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "REST API",
      "Git",
    ],
  },
];

export default function Experience() {
  return (
    <section id="experience" className="py-20 md:py-32 bg-white dark:bg-slate-950">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="text-center mb-16 md:mb-24">
          <h2 className="text-3xl md:text-5xl font-bold text-slate-900 dark:text-white mb-4 tracking-tight">
            My <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-500">Experience</span>
          </h2>
          <p className="text-sm md:text-base text-slate-500 dark:text-slate-400 font-medium tracking-wide">
            A journey of building, learning, and solving real-world problems.
          </p>
        </div>

        {/* Timeline wrapper */}
        <div className="relative">
          {/* Vertical timeline line */}
          <div className="absolute left-[27px] top-8 bottom-8 w-px bg-gradient-to-b from-blue-500/50 via-indigo-500/20 to-transparent hidden md:block" />

          <div className="space-y-8 md:space-y-12">
            {experienceData.map((exp, idx) => (
              <div key={idx} className="relative flex flex-col md:flex-row gap-6 md:gap-8 items-start group">
                {/* Timeline Icon marker */}
                <div className="hidden md:flex flex-col items-center shrink-0 relative z-10 w-14">
                  <div
                    className={`w-14 h-14 rounded-2xl flex items-center justify-center transition-all duration-500 
                      ${
                        exp.isCurrent
                          ? "bg-gradient-to-br from-blue-500 to-indigo-600 text-white shadow-[0_0_20px_rgba(59,130,246,0.4)] group-hover:shadow-[0_0_30px_rgba(59,130,246,0.6)] group-hover:scale-110"
                          : "bg-blue-500 border border-blue-500 text-white shadow-sm group-hover:bg-blue-600 group-hover:border-blue-600 group-hover:scale-110"
                      }`}
                  >
                    <Briefcase size={22} strokeWidth={1.75} />
                  </div>
                </div>

                {/* Card */}
                <div
                  className="flex-1 relative w-full rounded-3xl p-6 md:p-8 transition-all duration-300 hover:-translate-y-1 bg-white/80 dark:bg-slate-900/60 border border-slate-200/60 dark:border-slate-800/60 shadow-[0_4px_24px_rgba(59,130,246,0.05)] hover:shadow-[0_12px_40px_rgba(99,102,241,0.15)] hover:border-indigo-300/50 dark:hover:border-indigo-500/40 group/card"
                >
                  {/* Header part */}
                  <div className="flex flex-col xl:flex-row xl:items-start xl:justify-between gap-4 mb-8">
                    <div>
                      <h3 className="text-xl md:text-2xl font-bold text-slate-900 dark:text-white leading-tight mb-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                        {exp.role}
                      </h3>
                      <div className="flex flex-wrap items-center gap-3 md:gap-4 text-sm font-medium text-slate-600 dark:text-slate-300">
                        <span className="flex items-center gap-1.5 text-slate-800 dark:text-slate-200 font-semibold">
                          <span className="w-1.5 h-1.5 rounded-full bg-blue-500"></span>
                          {exp.company}
                        </span>
                        <span className="flex items-center gap-1.5 text-slate-500 dark:text-slate-400">
                          <MapPin size={14} />
                          {exp.location}
                        </span>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2 md:gap-3">
                      {/* Date Badge */}
                      <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold text-slate-600 dark:text-slate-300 bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
                        <Calendar size={14} />
                        {exp.duration}
                      </span>

                      {/* Status Badge */}
                      {exp.isCurrent ? (
                        <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold tracking-wide text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/30 border border-blue-200 dark:border-blue-500/30 shadow-[0_0_10px_rgba(59,130,246,0.15)]">
                          <span className="relative flex h-2 w-2">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
                          </span>
                          CURRENT
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold tracking-wide text-slate-500 dark:text-slate-400 bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700">
                          <CheckCircle2 size={14} className="bg-[#22C55E] text-white rounded-full" />
                          COMPLETED
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Content grid */}
                  <div className="space-y-6">
                    {/* Role Overview */}
                    <div>
                      <h4 className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-2.5">
                        <Target size={14} />
                        Role Overview
                      </h4>
                      <p className="text-sm md:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                        {exp.overview}
                      </p>
                    </div>

                    {/* Key Contributions */}
                    <div>
                      <h4 className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-3">
                        <Sparkles size={14} />
                        Key Contributions
                      </h4>
                      <ul className="space-y-2.5">
                        {exp.contributions.map((point, i) => (
                          <li key={i} className="flex items-start gap-3 text-sm md:text-base text-slate-600 dark:text-slate-300">
                            <ChevronRight size={16} className="mt-0.5 shrink-0 text-blue-500 dark:text-blue-400" />
                            <span className="leading-relaxed">{point}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Technologies */}
                    <div className="pt-2">
                      <h4 className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-3">
                        <Code2 size={14} />
                        Technologies
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {exp.tags.map((tag) => (
                          <span
                            key={tag}
                            className="px-3 py-1.5 rounded-lg text-xs font-medium text-blue-600 dark:text-blue-400 bg-blue-50/80 dark:bg-blue-900/20 border border-indigo-200/50 dark:border-indigo-500/30 transition-all duration-200 hover:-translate-y-0.5 hover:bg-indigo-50/90 dark:hover:bg-indigo-900/40 cursor-default"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
