import { FolderGit2, Code2, Briefcase, GraduationCap } from "lucide-react";
import { FaGithub } from "react-icons/fa";

export default function Statistics() {
  const stats = [
    {
      label: "Major Projects",
      value: "2+",
      icon: <FolderGit2 className="w-8 h-8 text-blue-500 mb-4" />,
    },
    {
      label: "Technologies",
      value: "10+",
      icon: <Code2 className="w-8 h-8 text-indigo-500 mb-4" />,
    },
    {
      label: "Internship",
      value: "1",
      icon: <Briefcase className="w-8 h-8 text-purple-500 mb-4" />,
    },
    {
      label: "GitHub Commits",
      value: "100+",
      icon: <FaGithub className="w-8 h-8 text-slate-700 dark:text-slate-300 mb-4" />,
    },
    {
      label: "Graduate",
      value: "2026",
      icon: <GraduationCap className="w-8 h-8 text-green-500 mb-4" />,
    },
  ];

  return (
    <section id="statistics" className="py-16 md:py-24 bg-white dark:bg-slate-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <h2 className="text-3xl md:text-4xl font-bold text-center text-slate-900 dark:text-white mb-10 md:mb-16">
          <span className="text-blue-400">Statistics</span>
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 md:gap-6">
          {stats.map((stat, idx) => (
            <div
              key={idx}
              className="flex flex-col items-center justify-center p-6 md:p-8 bg-white/80 dark:bg-slate-900/60 rounded-3xl border border-slate-200/60 dark:border-slate-800/60 shadow-[0_4px_24px_rgba(59,130,246,0.05)] hover:shadow-[0_12px_40px_rgba(99,102,241,0.15)] hover:border-indigo-300/50 dark:hover:border-indigo-500/40 hover:-translate-y-1 transition-all duration-300 text-center relative overflow-hidden group"
            >
              {/* Subtle top gradient accent */}
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-500 opacity-80 group-hover:opacity-100 transition-opacity"></div>

              {stat.icon}
              <h3 className="text-2xl md:text-3xl font-bold text-slate-900 dark:text-white mb-1 md:mb-2">
                {stat.value}
              </h3>
              <p className="text-slate-600 dark:text-slate-400 font-medium text-xs md:text-sm uppercase tracking-wide">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
