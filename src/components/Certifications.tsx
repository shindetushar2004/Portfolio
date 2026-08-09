import Image from "next/image";
import { ExternalLink, Award } from "lucide-react";

export default function Certifications() {
  const certifications = [
    {
      name: "AI-ML Cohort",
      organization: "Tech Organization",
      date: "August 2025",
      link: "/AI-ML(Cohort-11) Certificate.pdf",
      image: "/Image/AIML.png",
    },
    {
      name: "Networking CISCO",
      organization: "CISCO",
      date: "July 2024",
      link: "/NetworkingCertificate.pdf",
      image: "/Image/Networking.png",
    },
  ];

  return (
    <section id="certifications" className="py-20 md:py-32 bg-slate-50 dark:bg-slate-900/50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="text-center mb-16 md:mb-24">
          <h2 className="text-3xl md:text-5xl font-bold text-slate-900 dark:text-white mb-4 tracking-tight">
            My <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-500">Certifications</span>
          </h2>
          <p className="text-sm md:text-base text-slate-500 dark:text-slate-400 font-medium tracking-wide max-w-2xl mx-auto">
            Certifications that reflect my continuous learning and technical growth.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 max-w-5xl mx-auto">
          {certifications.map((cert, idx) => (
            <div
              key={idx}
              className="group relative bg-white/80 dark:bg-slate-900/60 rounded-[2rem] p-3 md:p-4 shadow-[0_4px_24px_rgba(59,130,246,0.05)] border border-slate-200/60 dark:border-slate-800/60 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_12px_40px_rgba(99,102,241,0.15)] hover:border-indigo-300/50 dark:hover:border-indigo-500/40 flex flex-col h-full"
            >
              {/* Image Container */}
              <div className="relative w-full aspect-[4/3] rounded-[1.5rem] overflow-hidden bg-slate-100 dark:bg-slate-950 mb-6">
                <Image
                  src={cert.image}
                  alt={cert.name}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  unoptimized
                />
                <div className="absolute inset-0 ring-1 ring-inset ring-black/5 dark:ring-white/10 rounded-[1.5rem] pointer-events-none"></div>
              </div>

              {/* Content Container */}
              <div className="flex flex-col flex-1 px-3 md:px-5 pb-4">
                <div className="flex items-center gap-2 mb-3">
                  <Award size={16} className="text-blue-500 dark:text-blue-400" />
                  <span className="text-[11px] md:text-xs font-bold uppercase tracking-widest text-slate-400 dark:text-slate-500">
                    Certification
                  </span>
                </div>

                <h3 className="text-xl md:text-2xl font-bold text-slate-900 dark:text-white mb-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                  {cert.name}
                </h3>
                
                <div className="flex flex-col gap-1 mb-8">
                  <p className="text-sm md:text-base font-semibold text-slate-700 dark:text-slate-300">
                    {cert.organization}
                  </p>
                  <p className="text-xs md:text-sm text-slate-500 dark:text-slate-400">
                    Issued {cert.date}
                  </p>
                </div>

                {/* View Button */}
                {cert.link && (
                  <a
                    href={cert.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-auto flex items-center justify-center gap-2 w-full py-3.5 md:py-4 bg-gradient-to-br from-blue-500 via-indigo-500 to-purple-500 text-white rounded-xl font-semibold text-sm transition-all duration-300 shadow-[0_4px_14px_rgba(59,130,246,0.3)] hover:shadow-[0_6px_20px_rgba(99,102,241,0.4)] hover:-translate-y-[2px] active:scale-[0.98]"
                  >
                    View Certificate
                    <ExternalLink size={16} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
