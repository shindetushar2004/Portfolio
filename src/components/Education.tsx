"use client";

import { GraduationCap, Calendar, CheckCircle2 } from "lucide-react";

const educationData = [
  {
    degree: "B.Tech in Computer Science and Engineering",
    college: "Priyadarshini Bhagwati College of Engineering, Nagpur ",
    year: "2022 - 2026",
    description:
      "I completed my Bachelor of Technology (B.Tech) in Computer Science and Engineering (CSE) from Priyadarshini Bhagwati College of Engineering (PBCOE), Nagpur. The college provides well-equipped computer labs, experienced faculty, and a supportive environment for technical growth.",
    tags: ["Bachelor of Technology", "Computer Science", "Engineering", "CSE"],
  },
  {
    degree: "12th Science",
    college: "BNB Science College, Digras",
    year: "Aug-2020 - May-2022",
    description:
      "Completed my Higher Secondary Education (12th) in 2022 from Bapuraoji Butle Arts, Narayanrao Bhat Commerce and Bapusaheb Patil Science College, Digras.",
    tags: ["Higher Secondary", "Science"],
  },
  {
    degree: "10th",
    college: "Dinbai Vidyalaya, Digras",
    year: "May-2014 - Mar-2020",
    description:
      "Completed my Secondary School Certificate (10th) in March 2020 from Dinbai Vidyalaya, Digras.",
    tags: ["Secondary Education", "SSC"],
  },
];

export default function Education() {
  return (
    <section id="education" className="py-16 md:py-24 bg-slate-50 dark:bg-slate-900/50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <h2 className="text-3xl md:text-4xl font-bold text-center text-slate-900 dark:text-white mb-10 md:mb-16">
          My <span className="text-blue-400">Education</span>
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
            {educationData.map((edu, idx) => (
              <div key={idx} className="relative flex gap-6 items-start group">
                {/* Timeline Icon marker */}
                <div className="hidden md:flex flex-col items-center shrink-0 relative z-10">
                  <div
                    className="w-16 h-16 rounded-2xl flex items-center justify-center transition-all duration-300 group-hover:scale-105"
                    style={{
                      background:
                        "linear-gradient(135deg, rgba(59,130,246,0.14), rgba(139,92,246,0.14))",
                      border: "1.5px solid rgba(99,102,241,0.28)",
                      boxShadow:
                        "0 4px 18px rgba(59,130,246,0.10)",
                    }}
                  >
                    <GraduationCap
                      className="text-blue-400"
                      size={30}
                      strokeWidth={1.75}
                    />
                  </div>
                  {/* small dot connector */}
                  <div
                    className="mt-2 w-2.5 h-2.5 rounded-full border-2 border-white dark:border-slate-900"
                    style={{
                      background:
                        "linear-gradient(135deg, #3b82f6, #8b5cf6)",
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
                      background:
                        "linear-gradient(to bottom, #3b82f6, #8b5cf6)",
                    }}
                  />

                  {/* Top row: degree + badges */}
                  <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-3 mb-3 pl-3 md:pl-4">
                    <h3 className="text-lg md:text-xl font-bold text-slate-900 dark:text-white leading-snug">
                      {edu.degree}
                    </h3>

                    {/* Right badges stack */}
                    <div className="flex flex-wrap items-center md:flex-col md:items-end gap-2 shrink-0">
                      {/* Date pill badge */}
                      <span
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[10px] md:text-xs font-semibold text-blue-500 dark:text-blue-300 border border-blue-200/60 dark:border-blue-500/30 bg-blue-50/90 dark:bg-blue-900/30"
                      >
                        <Calendar size={11} strokeWidth={2.2} />
                        {edu.year}
                      </span>

                      {/* Completed status badge */}
                      <span
                        className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-[10px] md:text-xs font-medium text-emerald-600 dark:text-emerald-400 border border-emerald-200/60 dark:border-emerald-500/30 bg-emerald-50/80 dark:bg-emerald-900/20"
                      >
                        <CheckCircle2 size={11} strokeWidth={2.5} />
                        Completed
                      </span>
                    </div>
                  </div>

                  {/* Institution */}
                  <h4 className="text-sm md:text-base font-semibold text-slate-600 dark:text-slate-300 mb-2 md:mb-3 pl-3 md:pl-4">
                    {edu.college}
                  </h4>

                  {/* Description */}
                  <p className="text-xs md:text-sm text-slate-500 dark:text-slate-400 leading-relaxed mb-4 md:mb-5 pl-3 md:pl-4">
                    {edu.description}
                  </p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-1.5 md:gap-2 pl-3 md:pl-4">
                    {edu.tags.map((tag) => (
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
