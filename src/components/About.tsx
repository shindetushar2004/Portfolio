export default function About() {
  return (
    <section id="about" className="py-12 md:py-24 bg-slate-50 dark:bg-slate-900/50">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-6 md:mb-8">
            About <span className="text-blue-400">Me</span>
          </h2>
          <div className="bg-white/80 dark:bg-slate-900/60 p-6 md:p-12 rounded-3xl border border-slate-200/60 dark:border-slate-800/60 shadow-[0_4px_24px_rgba(59,130,246,0.05)] backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_12px_40px_rgba(99,102,241,0.15)] hover:border-indigo-300/50 dark:hover:border-indigo-500/40 relative overflow-hidden group">
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-500 opacity-80 group-hover:opacity-100 transition-opacity"></div>
            <p className="text-slate-700 dark:text-slate-300 text-base md:text-xl leading-relaxed text-left relative z-10">
              I am a Full Stack Developer with a Bachelor's degree in Computer Science and Engineering. I specialize in building scalable web applications using the MERN Stack, Python, PostgreSQL, and AWS. During my internship, I worked on real-world projects, developed REST APIs, optimized application performance, and collaborated with development teams. I enjoy transforming ideas into responsive, high-performance products while continuously learning modern technologies.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
