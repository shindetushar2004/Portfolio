export default function About() {
  return (
    <section id="about" className="py-12 md:py-24 bg-slate-50 dark:bg-slate-900/50">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-6 md:mb-8">
            About <span className="text-blue-400">Me</span>
          </h2>
          <div className="bg-slate-100 dark:bg-slate-800/50 p-6 md:p-12 rounded-3xl border border-slate-300 dark:border-slate-700/50 shadow-2xl backdrop-blur-sm">
            <p className="text-slate-700 dark:text-slate-300 text-base md:text-xl leading-relaxed mb-4 md:mb-6 text-left">
              I am a Computer Science and Engineering graduate with a strong
              interest in software development and cloud technologies. I have
              hands-on experience in Python, the MERN Stack (MongoDB,
              Express.js, React.js, and Node.js), and Amazon Web Services (AWS).
              I enjoy building responsive, user-friendly, and scalable web
              applications while continuously improving my technical skills.
            </p>
            <p className="text-slate-700 dark:text-slate-300 text-base md:text-xl leading-relaxed text-left">
              I am passionate about learning new technologies, solving
              real-world problems, and creating impactful digital solutions. I
              am currently seeking opportunities where I can contribute, grow as
              a software developer, and expand my expertise in full-stack
              development and cloud computing.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
