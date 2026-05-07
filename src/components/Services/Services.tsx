import { motion } from "framer-motion";

import {
  Code2,
  LayoutDashboard,
  Globe,
  Smartphone,
} from "lucide-react";

const services = [
  {
    icon: <Code2 size={34} />,
    title: "Frontend Moderno",
    description:
      "Aplicações performáticas com React, TypeScript e arquitetura escalável.",
    image:
      "https://images.unsplash.com/photo-1461749280684-dccba630e2f6",
  },

  {
    icon: <LayoutDashboard size={34} />,
    title: "Dashboards",
    description:
      "Interfaces modernas com foco em UX, performance e componentização.",
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71",
  },

  {
    icon: <Globe size={34} />,
    title: "Landing Pages",
    description:
      "Páginas profissionais com foco em conversão e design premium.",
    image:
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085",
  },

  {
    icon: <Smartphone size={34} />,
    title: "Responsividade",
    description:
      "Layouts adaptados para desktop, tablet e dispositivos móveis.",
    image:
      "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c",
  },
];

export default function Services() {
  return (
    <section
      id="services"
      className="
      py-32
      px-6
      "
    >
      <div className="max-w-7xl mx-auto">

        {/* HEADER */}
        <div className="mb-20 text-center">
          <p
            className="
            uppercase
            tracking-[0.2em]
            text-[#00ABE4]
            font-semibold
            mb-5
            "
          >
            Serviços
          </p>

        <h2
  className="
  text-5xl
  md:text-6xl
  font-black
  mb-6
  bg-gradient-to-r
  from-[#00ABE4]
  to-[#7DD3FC]
  bg-clip-text
  text-transparent
  "
>
  Soluções modernas para web
</h2>

          <p
            className="
            text-slate-400
            text-xl
            max-w-3xl
            mx-auto
            "
          >
            Desenvolvimento frontend profissional com foco
            em performance, experiência do usuário e design moderno.
          </p>
        </div>

        {/* GRID */}
        <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-8">

          {services.map((service, index) => (
            <motion.div
              key={index}
              whileHover={{
                y: -10,
                scale: 1.02,
              }}
              transition={{ duration: 0.3 }}
              className="
              group
              relative
              overflow-hidden
              rounded-[30px]
              border
              border-white/10
              bg-[#172033]
              shadow-[0_10px_40px_rgba(0,0,0,0.35)]
              transition-all
              duration-500
              hover:-translate-y-3
              hover:border-[#00ABE4]/30
              "
            >
              {/* IMAGE */}
              <div className="h-56 overflow-hidden">
                <img
                  src={service.image}
                  alt={service.title}
                  className="
                  w-full
                  h-full
                  object-cover
                  group-hover:scale-110
                  transition-all
                  duration-700
                  "
                />
              </div>

              {/* CONTENT */}
              <div className="p-8">

                <div
                  className="
                  w-16
                  h-16
                  rounded-2xl
                  bg-[#00ABE4]/10
                  text-[#00ABE4]
                  flex
                  items-center
                  justify-center
                  mb-6
                  "
                >
                  {service.icon}
                </div>

                <h3
                  className="
                  text-2xl
                  font-bold
                  text-white
                  mb-4
                  "
                >
                  {service.title}
                </h3>

                <p
                  className="
                  text-slate-400
                  leading-relaxed
                  text-lg
                  "
                >
                  {service.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}