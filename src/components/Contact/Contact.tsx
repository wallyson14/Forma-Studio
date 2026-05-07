import { motion } from "framer-motion";

import {
  Mail,
  Phone,
  MapPin,
  ArrowRight,
} from "lucide-react";

export default function Contact() {
  return (
    <section
      id="contact"
      className="
      relative
      py-32
      overflow-hidden
      "
    >
      {/* BACKGROUND GLOW */}
      <div
        className="
        absolute
        top-0
        left-1/2
        -translate-x-1/2
        w-[700px]
        h-[700px]
        bg-[#00ABE4]/10
        blur-[140px]
        rounded-full
        "
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6">

        {/* HEADER */}
        <div className="mb-20">
          <p
            className="
            text-[#00ABE4]
            font-semibold
            uppercase
            tracking-[0.2em]
            mb-4
            "
          >
            Contato
          </p>

          <h2
  className="
  text-5xl
  md:text-6xl
  font-black
  text-[#00ABE4]
  tracking-tight
  leading-[1]
  max-w-4xl
  "
>
  Vamos transformar sua ideia em uma experiência digital moderna.
</h2>
        </div>

        {/* GRID */}
        <div className="grid lg:grid-cols-2 gap-10">

          {/* LEFT */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className="
            rounded-[32px]
            border
            border-white/10
            bg-[#172033]
            backdrop-blur-xl
            p-10
            shadow-[0_10px_40px_rgba(0,0,0,0.35)]
            "
          >
            <h3
              className="
              text-3xl
              font-bold
              text-white
              mb-6
              "
            >
              Entre em contato
            </h3>

            <p
              className="
              text-slate-400
              text-lg
              leading-relaxed
              mb-10
              "
            >
              Me envie uma mensagem com detalhes do seu projeto,
              objetivo ou ideia. Vamos construir algo profissional,
              moderno e escalável.
            </p>

            <div className="space-y-6">

              <div className="flex items-start gap-4">
                <div
                  className="
                  w-14
                  h-14
                  rounded-2xl
                  bg-[#00ABE4]/10
                  border
                  border-[#00ABE4]/20
                  flex
                  items-center
                  justify-center
                  "
                >
                  <Mail className="text-[#00ABE4]" />
                </div>

                <div>
                  <p className="text-white font-semibold mb-1">
                    E-mail
                  </p>

                  <p className="text-slate-400">
                    contato@formastudio.dev
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div
                  className="
                  w-14
                  h-14
                  rounded-2xl
                  bg-[#00ABE4]/10
                  border
                  border-[#00ABE4]/20
                  flex
                  items-center
                  justify-center
                  "
                >
                  <Phone className="text-[#00ABE4]" />
                </div>

                <div>
                  <p className="text-white font-semibold mb-1">
                    Telefone
                  </p>

                  <p className="text-slate-400">
                    +55 (99) 99999-9999
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div
                  className="
                  w-14
                  h-14
                  rounded-2xl
                  bg-[#00ABE4]/10
                  border
                  border-[#00ABE4]/20
                  flex
                  items-center
                  justify-center
                  "
                >
                  <MapPin className="text-[#00ABE4]" />
                </div>

                <div>
                  <p className="text-white font-semibold mb-1">
                    Localização
                  </p>

                  <p className="text-slate-400">
                    São Luís • Maranhão • Brasil
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* RIGHT */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className="
            rounded-[32px]
            border
            border-white/10
            bg-[#172033]
            backdrop-blur-xl
            p-10
            shadow-[0_10px_40px_rgba(0,0,0,0.35)]
            "
          >
            <form className="space-y-6">

              <div>
                <label
                  className="
                  block
                  text-sm
                  font-medium
                  text-slate-300
                  mb-3
                  "
                >
                  Nome
                </label>

                <input
                  type="text"
                  placeholder="Seu nome"
                  className="
                  w-full
                  bg-[#0B1120]
                  border
                  border-white/10
                  rounded-2xl
                  px-5
                  py-4
                  text-white
                  outline-none
                  focus:border-[#00ABE4]
                  transition-all
                  "
                />
              </div>

              <div>
                <label
                  className="
                  block
                  text-sm
                  font-medium
                  text-slate-300
                  mb-3
                  "
                >
                  E-mail
                </label>

                <input
                  type="email"
                  placeholder="seuemail@email.com"
                  className="
                  w-full
                  bg-[#0B1120]
                  border
                  border-white/10
                  rounded-2xl
                  px-5
                  py-4
                  text-white
                  outline-none
                  focus:border-[#00ABE4]
                  transition-all
                  "
                />
              </div>

              <div>
                <label
                  className="
                  block
                  text-sm
                  font-medium
                  text-slate-300
                  mb-3
                  "
                >
                  Mensagem
                </label>

                <textarea
                  rows={6}
                  placeholder="Fale sobre seu projeto..."
                  className="
                  w-full
                  bg-[#0B1120]
                  border
                  border-white/10
                  rounded-2xl
                  px-5
                  py-4
                  text-white
                  outline-none
                  focus:border-[#00ABE4]
                  transition-all
                  resize-none
                  "
                />
              </div>

              <motion.button
                whileHover={{
                  scale: 1.03,
                  y: -2,
                }}
                whileTap={{ scale: 0.97 }}
                className="
                w-full
                bg-[#00ABE4]
                hover:bg-[#0095C8]
                py-5
                rounded-2xl
                text-white
                font-semibold
                text-lg
                flex
                items-center
                justify-center
                gap-3
                transition-all
                duration-300
                "
              >
                Enviar mensagem
                <ArrowRight size={20} />
              </motion.button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}