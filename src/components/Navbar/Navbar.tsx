import { motion } from "framer-motion";

const links = [
  {
    label: "Serviços",
    href: "#services",
  },

  {
    label: "Projetos",
    href: "#projects",
  },

  {
    label: "Contato",
    href: "#contact",
  },
];

export default function Navbar() {
  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.7 }}
      className="
      fixed
      top-0
      left-0
      right-0
      z-50
      border-b
      border-white/10
      bg-[#0B1120]/70
      backdrop-blur-xl
      "
    >
      <div className="max-w-7xl mx-auto h-20 px-8 flex items-center justify-between">

        {/* LOGO */}
        <motion.a
          href="#"
          whileHover={{ scale: 1.03 }}
          className="cursor-pointer"
        >
          <h1 className="text-3xl font-black tracking-tight text-white">
            FORMA
            <span className="text-[#00ABE4]">
              Studio
            </span>
          </h1>
        </motion.a>

        {/* LINKS */}
        <nav className="hidden md:flex items-center gap-10">
          {links.map((link) => (
            <motion.a
              key={link.label}
              href={link.href}
              whileHover={{ y: -2 }}
              className="
              relative
              text-[15px]
              font-semibold
              text-slate-300
              hover:text-white
              transition-all
              duration-300
              "
            >
              {link.label}

              <span
                className="
                absolute
                left-0
                -bottom-2
                h-[2px]
                w-0
                bg-[#00ABE4]
                transition-all
                duration-300
                hover:w-full
                "
              />
            </motion.a>
          ))}
        </nav>

        {/* BUTTON */}
        <motion.a
          href="#contact"
          whileHover={{
            scale: 1.04,
            boxShadow: "0px 10px 30px rgba(0,171,228,0.25)",
          }}
          whileTap={{ scale: 0.96 }}
          className="
          bg-[#00ABE4]
          hover:bg-[#0095C8]
          px-6
          py-3
          rounded-2xl
          text-sm
          font-semibold
          text-white
          transition-all
          duration-300
          cursor-pointer
          "
        >
          Solicitar orçamento
        </motion.a>
      </div>
    </motion.header>
  );
}