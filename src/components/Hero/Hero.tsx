import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden px-4">

      {/* GRID */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            "linear-gradient(#000 1px, transparent 1px), linear-gradient(90deg, #000 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      {/* GLOW */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[700px] h-[300px] bg-[#00ABE4]/10 blur-[140px] rounded-full" />

      <motion.div
        initial={{ opacity: 0, y: 80 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="relative max-w-6xl text-center z-10"
      >
        {/* BADGE */}
        <div className="inline-flex items-center gap-2 border border-[#D6E4F0] bg-white/70 backdrop-blur-md text-slate-700 px-5 py-2 rounded-full text-sm mb-8">
          <div className="w-2 h-2 bg-[#00ABE4] rounded-full animate-pulse" />
          React • TypeScript • WordPress
        </div>

        {/* TITLE */}
        <h1
          className="
          text-6xl
          md:text-8xl
          font-black
          leading-[0.95]
          tracking-[-4px]
          mb-8
          text-slate-900
          "
        >
          Desenvolvendo
          <span
            className="
            block
            bg-gradient-to-r
            from-[#00ABE4]
            via-sky-400
            to-cyan-500
            text-transparent
            bg-clip-text
            "
          >
            experiências digitais
          </span>

          modernas.
        </h1>

        {/* DESC */}
        <p className="text-slate-600 text-xl max-w-3xl mx-auto leading-relaxed mb-12">
          Landing pages, aplicações web e interfaces modernas
          utilizando React, TypeScript e arquitetura frontend escalável.
        </p>

        {/* BUTTONS */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-5">

          <motion.a
            href="#projects"
            whileHover={{
              scale: 1.04,
              y: -3,
              boxShadow: "0px 15px 40px rgba(0,171,228,0.25)",
            }}
            whileTap={{ scale: 0.96 }}
            className="
            bg-[#00ABE4]
            hover:bg-[#0099cc]
            px-9
            py-5
            rounded-2xl
            text-lg
            font-semibold
            text-white
            flex
            items-center
            gap-3
            transition-all
            duration-300
            "
          >
            Ver Projetos
            <ArrowRight size={22} />
          </motion.a>

          <motion.a
            href="#contact"
            whileHover={{
              scale: 1.03,
            }}
            whileTap={{ scale: 0.97 }}
            className="
            border
            border-[#D6E4F0]
            bg-white/60
            px-9
            py-5
            rounded-2xl
            text-lg
            font-semibold
            text-slate-700
            "
          >
            Entrar em contato
          </motion.a>
        </div>

        {/* IMAGE */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mt-20 relative"
        >
          <img
            src="https://images.unsplash.com/photo-1498050108023-c5249f4df085"
            alt="workspace"
            className="
            relative
            rounded-3xl
            border
            border-[#D6E4F0]
            shadow-2xl
            w-full
            max-w-5xl
            mx-auto
            object-cover
            h-[500px]
            "
          />
        </motion.div>
      </motion.div>
    </section>
  );
}