"use client";

import { Briefcase, Calendar, CheckCircle2, MapPin } from "lucide-react";

const experienceData = [
  {
    role: "Software Developer Intern",
    company: "Botmartz AI Solutions",
    location: "Indore",
    duration: "March-2026 - Present",
    isCurrent: true,
    bullets: [
      "Working as a Software Developer Intern at Botmartz Technologies, contributing to the development of full-stack web applications using the MERN Stack, Python, and AWS.",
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
    bullets: [
      "Successfully completed a 1-month MERN Stack internship at Automechano Technologies, contributing to full-stack module development.",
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
    <section id="experience" className="py-16 md:py-24 bg-slate-50 dark:bg-slate-900/50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <h2 className="text-3xl md:text-4xl font-bold text-center text-slate-900 dark:text-white mb-10 md:mb-16">
          My <span className="text-blue-400">Experience</span>
        </h2>

        {/* Timeline wrapper */}
        <div className="relative">
          {/* Vertical timeline line */}
          <div
            className="absolute left-8 top-0 bottom-0 w-px hidden md:block"
            style={{
              background:
                "linear-gradient(to bottom, #3b82f6 0%, #8b5cf6 50%, #3b82f6 100%)",
              opacity: 0.4,
            }}
          />

          <div className="space-y-8 md:space-y-10">
            {experienceData.map((exp, idx) => (
              <div key={idx} className="relative flex gap-6 items-start group">
                {/* Timeline Icon marker */}
                <div className="hidden md:flex flex-col items-center shrink-0 relative z-10">
                  <div
                    className="w-16 h-16 rounded-2xl flex items-center justify-center transition-all duration-300 group-hover:scale-105"
                    style={{
                      background:
                        "linear-gradient(135deg, rgba(59,130,246,0.14), rgba(139,92,246,0.14))",
                      border: "1.5px solid rgba(99,102,241,0.28)",
                      boxShadow: "0 4px 18px rgba(59,130,246,0.10)",
                    }}
                  >
                    <Briefcase
                      className="text-blue-400"
                      size={28}
                      strokeWidth={1.75}
                    />
                  </div>
                  {/* dot connector */}
                  <div
                    className="mt-2 w-2.5 h-2.5 rounded-full border-2 border-white dark:border-slate-900"
                    style={{
                      background: "linear-gradient(135deg, #3b82f6, #8b5cf6)",
                    }}
                  />
                </div>

                {/* Card */}
                <div
                  className="
                    flex-1 relative overflow-hidden rounded-3xl p-5 md:p-7
                    bg-gradient-to-br from-white/97 to-blue-50/80
                    dark:from-slate-800/95 dark:to-slate-900/90
                    border border-slate-200/70 dark:border-slate-700/50
                    shadow-[0_4px_24px_rgba(59,130,246,0.07)]
                    transition-all duration-300
                    hover:-translate-y-1
                    hover:shadow-[0_10px_40px_rgba(59,130,246,0.18),0_0_0_1px_rgba(147,197,253,0.3)]
                    hover:border-blue-200/60 dark:hover:border-blue-500/30
                  "
                >
                  {/* Gradient left border */}
                  <div
                    className="absolute left-0 top-0 bottom-0 w-[3px] rounded-l-3xl"
                    style={{
                      background: "linear-gradient(to bottom, #3b82f6, #8b5cf6)",
                    }}
                  />

                  {/* Top row: role + badges */}
                  <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-3 mb-2 pl-4">
                    <h3 className="text-lg md:text-xl font-bold text-slate-900 dark:text-white leading-snug">
                      {exp.role}
                    </h3>

                    {/* Right badges stack */}
                    <div className="flex flex-wrap items-center md:flex-col md:items-end gap-2 shrink-0">
                      {/* Date pill badge */}
                      <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold text-blue-500 dark:text-blue-300 border border-blue-200/60 dark:border-blue-500/30 bg-blue-50/90 dark:bg-blue-900/30">
                        <Calendar size={11} strokeWidth={2.2} />
                        {exp.duration}
                      </span>

                      {/* Status badge */}
                      {exp.isCurrent ? (
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium text-emerald-600 dark:text-emerald-400 border border-emerald-200/60 dark:border-emerald-500/30 bg-emerald-50/80 dark:bg-emerald-900/20">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                          Current
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium text-emerald-600 dark:text-emerald-400 border border-emerald-200/60 dark:border-emerald-500/30 bg-emerald-50/80 dark:bg-emerald-900/20">
                          <CheckCircle2 size={11} strokeWidth={2.5} />
                          Completed
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Company */}
                  <h4 className="text-sm md:text-base font-semibold text-slate-600 dark:text-slate-300 pl-4 mb-1">
                    {exp.company}
                  </h4>

                  {/* Location */}
                  <p className="inline-flex items-center gap-1 text-xs text-slate-400 dark:text-slate-500 pl-4 mb-4">
                    <MapPin size={11} strokeWidth={2} />
                    {exp.location}
                  </p>

                  {/* Bullet points */}
                  <ul className="space-y-2 mb-5 pl-4">
                    {exp.bullets.map((point, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span
                          className="mt-1.5 w-1.5 h-1.5 rounded-full shrink-0"
                          style={{
                            background:
                              "linear-gradient(135deg, #3b82f6, #8b5cf6)",
                          }}
                        />
                        <span className="text-xs md:text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
                          {point}
                        </span>
                      </li>
                    ))}
                  </ul>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2 pl-4">
                    {exp.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 md:px-3 py-1 rounded-full text-[10px] md:text-xs font-medium text-blue-500 dark:text-blue-300 border border-blue-200/50 dark:border-blue-500/25 bg-blue-50/70 dark:bg-blue-900/20 transition-colors duration-200 hover:bg-blue-100/80 dark:hover:bg-blue-900/40"
                      >
                        {tag}
                      </span>
                    ))}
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
