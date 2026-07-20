import Image from "next/image";
import { Eye } from "lucide-react";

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
    <section
      id="certifications"
      className="py-16 md:py-24 bg-slate-50 dark:bg-slate-900/50"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <h2 className="text-3xl md:text-4xl font-bold text-center text-slate-900 dark:text-white mb-10 md:mb-16">
          My <span className="text-blue-400">Certifications</span>
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-3xl mx-auto">
          {certifications.map((cert, idx) => (
            <a
              key={idx}
              href={cert.link || "#"}
              target={cert.link ? "_blank" : undefined}
              rel={cert.link ? "noopener noreferrer" : undefined}
              className={`relative p-[2px] rounded-3xl group shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300 h-[380px] md:h-[440px] flex flex-col ${!cert.link ? "pointer-events-none" : ""}`}
            >
              {/* Premium Animated Gradient Border */}
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-blue-400 to-purple-500 opacity-40 group-hover:opacity-100 transition-opacity duration-300 animate-pulse"></div>
              
              {/* Card Content */}
              <div className="relative flex-1 bg-white dark:bg-slate-800 rounded-[22px] overflow-hidden flex flex-col w-full h-full z-10">
                {/* 60% Thumbnail Image */}
                <div className="relative w-full h-[55%] md:h-[60%] shrink-0">
                  <Image
                    src={cert.image}
                    alt={cert.name}
                    fill
                    className="object-cover"
                    unoptimized
                  />
                </div>
                
                {/* Information Section */}
                <div className="p-5 md:p-6 flex flex-col items-center justify-center flex-1 text-center bg-white dark:bg-slate-800">
                  <h3 className="text-lg md:text-xl font-bold text-slate-900 dark:text-white mb-1.5 md:mb-2">
                    {cert.name}
                  </h3>
                  <p className="text-slate-700 dark:text-slate-300 font-medium text-xs md:text-sm mb-1">
                    {cert.organization}
                  </p>
                  <p className="text-slate-500 dark:text-slate-400 text-[10px] md:text-xs mb-3 md:mb-4">
                    {cert.date}
                  </p>

                  {/* View Certificate Button */}
                  {cert.link && (
                    <div className="flex items-center justify-center gap-1.5 md:gap-2 w-full py-2 md:py-2.5 bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 hover:bg-blue-100 dark:hover:bg-blue-900/40 rounded-xl font-semibold text-xs md:text-sm transition-colors mt-auto">
                      <Eye size={16} className="w-4 h-4 md:w-5 md:h-5" />
                      View Certificate
                    </div>
                  )}
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
