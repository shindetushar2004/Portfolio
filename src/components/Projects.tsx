"use client";

import { ExternalLink } from "lucide-react";
import { GithubIcon as Github } from "./Icons";
import Image from "next/image";

export default function Projects() {
  const projects = [
    {
      title: "Trello Clone",
      description:
        "A full-stack project management application inspired by Trello, featuring boards, lists, cards, task management, team collaboration, role-based access control, authentication, and real-time updates. Developed using the MERN stack with a focus on performance and scalability.",
      tech: [
        "Next.js",
        "React.js",
        "Tailwind CSS",
        "Stripe",
        "PostgreSQL",
        "TypeScript",
      ],
      github: "https://github.com/shindetushar2004/trello-clone",
      live: "https://trello-clone-tushar.vercel.app/",
      imageColor: "bg-slate-100 dark:bg-slate-800",
      image: "/Image/trello-clone.png",
    },
    {
      title: "Blog Website",
      description:
        "A modern and responsive full-stack blog platform where users can create, edit, publish, and manage blog posts with a clean and intuitive interface. The application includes user authentication, category-based organization, and a seamless reading experience, delivering a fast, secure, and user-friendly blogging platform.",
      tech: ["React", "Node.js", "Typescript", "Firebase", "Tailwind CSS"],
      github: "https://github.com/shindetushar2004/blog-website",
      live: "https://blog-website-tushar.vercel.app/",
      imageColor: "bg-slate-100 dark:bg-slate-800",
      image: "/Image/blog-website.png",
    },
  ];

  return (
    <section id="projects" className="py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Heading */}
        <h2 className="text-3xl md:text-4xl font-bold text-center text-slate-900 dark:text-white mb-3">
          Featured <span className="text-blue-400">Projects</span>
        </h2>

        {/* Subtitle */}
        <p className="text-center text-sm md:text-base text-slate-500 dark:text-slate-400 mb-10 md:mb-12 max-w-xl mx-auto leading-relaxed px-2">
          Some of my best full-stack projects built using modern web technologies.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 max-w-4xl mx-auto">
          {projects.map((project, idx) => (
            <div
              key={idx}
              className="
                flex flex-col rounded-3xl overflow-hidden
                bg-gradient-to-br from-white/97 to-blue-50/80
                dark:from-slate-800/95 dark:to-slate-900/90
                border border-slate-200/70 dark:border-slate-700/50
                shadow-[0_4px_24px_rgba(59,130,246,0.07)]
                transition-all duration-300
                hover:-translate-y-1.5
                hover:shadow-[0_12px_40px_rgba(59,130,246,0.18),0_0_0_1px_rgba(147,197,253,0.3)]
                hover:border-blue-200/60 dark:hover:border-blue-500/30
                group
              "
            >
              {/* Image container */}
              <div
                className={`w-full h-36 sm:h-44 md:h-52 ${project.imageColor} relative overflow-hidden`}
              >
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  unoptimized
                  className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                />
                {/* Dark overlay on hover */}
                <div className="absolute inset-0 bg-slate-900/0 group-hover:bg-slate-900/15 transition-colors duration-400 pointer-events-none" />

                {/* Featured badge */}
                <span
                  className="absolute top-3 right-3 px-2 md:px-3 py-1 rounded-full text-[10px] md:text-xs font-semibold text-white shadow-md"
                  style={{
                    background: "linear-gradient(135deg, #3b82f6, #8b5cf6)",
                  }}
                >
                  Featured
                </span>
              </div>

              {/* Card content */}
              <div className="p-4 md:p-6 flex flex-col flex-1">
                {/* Title */}
                <h3 className="text-lg md:text-xl font-bold text-slate-900 dark:text-white mb-1.5 md:mb-2">
                  {project.title}
                </h3>

                {/* Description — clamped to ~5-6 lines */}
                <p className="text-[11px] sm:text-xs md:text-sm text-slate-600 dark:text-slate-400 mb-3 md:mb-4 leading-relaxed line-clamp-3 md:line-clamp-5 flex-1">
                  {project.description}
                </p>

                {/* Tech badges */}
                <div className="flex flex-wrap gap-1.5 md:gap-2 mb-4 md:mb-5">
                  {project.tech.map((tech, i) => (
                    <span
                      key={i}
                      className="
                        px-2.5 md:px-3 py-0.5 md:py-1 rounded-full text-[10px] md:text-xs font-semibold
                        text-blue-500 dark:text-blue-300
                        bg-blue-50/90 dark:bg-blue-900/25
                        border border-blue-200/60 dark:border-blue-500/25
                        transition-all duration-200
                        hover:-translate-y-0.5
                        hover:bg-blue-100/80 dark:hover:bg-blue-900/40
                        hover:shadow-[0_3px_10px_rgba(59,130,246,0.15)]
                        hover:border-blue-300/60 dark:hover:border-blue-400/40
                        cursor-default
                      "
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Action buttons */}
                <div className="flex flex-row items-center gap-2 md:gap-3 mt-auto">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    className="
                      flex-1 flex items-center justify-center gap-1.5 md:gap-2
                      px-3 py-2 md:px-4 md:py-2.5 rounded-lg md:rounded-xl font-medium text-xs md:text-sm
                      bg-slate-100 dark:bg-slate-700/80
                      text-slate-800 dark:text-white
                      border border-slate-300/70 dark:border-slate-600/50
                      transition-all duration-200
                      hover:bg-slate-200 dark:hover:bg-slate-700
                      hover:shadow-[0_4px_14px_rgba(0,0,0,0.12)]
                      hover:scale-[1.02]
                      active:scale-[0.98]
                    "
                  >
                    <Github size={16} className="w-3.5 h-3.5 md:w-5 md:h-5" />
                    GitHub
                  </a>
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noreferrer"
                    className="
                      flex-1 flex items-center justify-center gap-1.5 md:gap-2
                      px-3 py-2 md:px-4 md:py-2.5 rounded-lg md:rounded-xl font-medium text-xs md:text-sm
                      text-white
                      transition-all duration-200
                      hover:shadow-[0_6px_20px_rgba(59,130,246,0.35)]
                      hover:scale-[1.02]
                      active:scale-[0.98]
                    "
                    style={{
                      background: "linear-gradient(135deg, #3b82f6, #6366f1)",
                    }}
                  >
                    <ExternalLink size={16} className="w-3.5 h-3.5 md:w-5 md:h-5" />
                    Live Demo
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
