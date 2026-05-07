import { motion } from "framer-motion";
import { PROJECTS } from "../../data/projects";

export default function Projects() {
  return (
    <section
      id="projects"
      className="py-32 bg-zinc-950"
    >
      <div className="max-w-7xl mx-auto px-6">
        
        <div className="mb-16">
          <p className="text-indigo-400 font-semibold mb-4 uppercase tracking-widest">
            Projetos
          </p>

          <h2 className="text-6xl font-black text-white tracking-tight">
            Trabalhos recentes
          </h2>
        </div>

        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-8">
          {PROJECTS.map((project) => (
            <motion.div
              whileHover={{
                y: -12,
                scale: 1.02,
              }}
              transition={{ duration: 0.3 }}
              key={project.title}
              className="
              group
              relative
              overflow-hidden
              rounded-3xl
              border
              border-slate-700/50
              bg-slate-800/60
              backdrop-blur-xl
              h-[360px]
              "
            >
              {/* Gradient */}
              <div
                className="
                absolute
                inset-0
                opacity-20
                group-hover:opacity-20
                transition-all
                duration-500
                bg-gradient-to-br
                from-indigo-500
                via-cyan-500
                to-emerald-500
                "
              />
<img
  src={project.image}
  alt={project.title}
  className="
  absolute
  inset-0
  w-full
  h-full
  object-cover
  opacity-30
  group-hover:scale-105
  transition-all
  duration-700
  "
/>

<div
  className="
  absolute
  inset-0
  bg-gradient-to-t
  from-slate-950
  via-slate-950/60
  to-transparent
  "
/>

              {/* Content */}
              <div className="absolute bottom-0 p-6">
                <h3 className="text-2xl font-bold text-white mb-4">
                  {project.title}
                </h3>

                <div className="flex flex-wrap gap-2">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="
                      bg-white/10
                      border
                      border-white/10
                      px-3
                      py-1
                      rounded-lg
                      text-sm
                      text-zinc-300
                      "
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}