#!/bin/bash

echo "Criando estrutura..."

mkdir -p src/{assets,data,hooks,types}

mkdir -p src/components/{Navbar,Hero,Services,Projects,WhyUs,Testimonials,FAQ,Contact,Footer}

# =========================
# TYPES
# =========================

cat <<EOF > src/types/index.ts
export interface Project {
  title: string;
  stack: string[];
  category: string;
  color: string;
}

export interface Testimonial {
  name: string;
  role: string;
  quote: string;
  avatar: string;
  stars: number;
}

export interface FaqItem {
  id: number;
  question: string;
  answer: string;
}

export interface Service {
  title: string;
  desc: string;
  tags: string[];
  accent: string;
}
EOF

# =========================
# PROJECTS DATA
# =========================

cat <<EOF > src/data/projects.ts
import { Project } from "../types";

export const PROJECTS: Project[] = [
  {
    title: "E-commerce Moda",
    stack: ["React", "WooCommerce"],
    category: "E-commerce",
    color: "from-indigo-500/20 to-violet-500/20",
  },

  {
    title: "SaaS Dashboard",
    stack: ["React", "TypeScript"],
    category: "Web App",
    color: "from-emerald-500/20 to-teal-500/20",
  },

  {
    title: "Portal de Notícias",
    stack: ["WordPress", "TypeScript"],
    category: "Blog",
    color: "from-cyan-500/20 to-blue-500/20",
  },
];
EOF

# =========================
# FAQ DATA
# =========================

cat <<EOF > src/data/faq.ts
import { FaqItem } from "../types";

export const FAQS: FaqItem[] = [
  {
    id: 1,
    question: "Vocês trabalham com React e TypeScript?",
    answer: "Sim. Todos os projetos frontend modernos são desenvolvidos utilizando React e TypeScript.",
  },

  {
    id: 2,
    question: "Os projetos são responsivos?",
    answer: "Sim. Todos os layouts são adaptados para desktop, tablet e mobile.",
  },
];
EOF

# =========================
# HOOK
# =========================

cat <<EOF > src/hooks/useReveal.ts
import { useEffect, useRef, useState } from "react";

export function useReveal(threshold = 0.15) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
        }
      },
      { threshold }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, [threshold]);

  return [ref, visible] as const;
}
EOF

# =========================
# NAVBAR
# =========================

cat <<EOF > src/components/Navbar/Navbar.tsx
export default function Navbar() {
  return (
    <header className="fixed top-0 left-0 right-0 bg-zinc-950 border-b border-zinc-800 z-50">
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
        <h1 className="text-white font-bold text-xl">
          FORMA Studio
        </h1>

        <nav className="flex gap-6 text-sm text-zinc-400">
          <a href="#services">Serviços</a>
          <a href="#projects">Projetos</a>
          <a href="#contact">Contato</a>
        </nav>
      </div>
    </header>
  );
}
EOF

# =========================
# HERO
# =========================

cat <<EOF > src/components/Hero/Hero.tsx
import { ArrowRight } from "lucide-react";

export default function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center px-4 bg-zinc-950">
      <div className="max-w-4xl text-center">
        <h1 className="text-6xl font-black text-white leading-tight mb-6">
          Sites que convertem.
        </h1>

        <p className="text-zinc-400 text-lg mb-8">
          Desenvolvendo experiências modernas com React,
          TypeScript e WordPress.
        </p>

        <button className="bg-white text-zinc-900 px-6 py-3 rounded-xl font-bold flex items-center gap-2 mx-auto">
          Ver projetos
          <ArrowRight size={18} />
        </button>
      </div>
    </section>
  );
}
EOF

# =========================
# SERVICES
# =========================

cat <<EOF > src/components/Services/Services.tsx
export default function Services() {
  return (
    <section
      id="services"
      className="py-24 bg-zinc-900"
    >
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-4xl font-black text-white mb-10">
          Serviços
        </h2>

        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-zinc-800 p-6 rounded-2xl">
            <h3 className="text-white font-bold mb-2">
              React + TypeScript
            </h3>

            <p className="text-zinc-400 text-sm">
              Desenvolvimento frontend moderno utilizando arquitetura componentizada.
            </p>
          </div>

          <div className="bg-zinc-800 p-6 rounded-2xl">
            <h3 className="text-white font-bold mb-2">
              WordPress
            </h3>

            <p className="text-zinc-400 text-sm">
              Criação de sites institucionais e blogs personalizados.
            </p>
          </div>

          <div className="bg-zinc-800 p-6 rounded-2xl">
            <h3 className="text-white font-bold mb-2">
              UI/UX
            </h3>

            <p className="text-zinc-400 text-sm">
              Interfaces modernas, responsivas e focadas em experiência do usuário.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
EOF

# =========================
# PROJECTS
# =========================

cat <<EOF > src/components/Projects/Projects.tsx
import { PROJECTS } from "../../data/projects";

export default function Projects() {
  return (
    <section
      id="projects"
      className="py-24 bg-zinc-950"
    >
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-4xl font-black text-white mb-10">
          Projetos
        </h2>

        <div className="grid md:grid-cols-3 gap-6">
          {PROJECTS.map((project) => (
            <div
              key={project.title}
              className="bg-zinc-900 border border-zinc-800 p-6 rounded-2xl"
            >
              <h3 className="text-white font-bold mb-4">
                {project.title}
              </h3>

              <div className="flex gap-2 flex-wrap">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="bg-zinc-800 text-zinc-300 text-xs px-3 py-1 rounded-lg"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
EOF

# =========================
# CONTACT
# =========================

cat <<EOF > src/components/Contact/Contact.tsx
export default function Contact() {
  return (
    <section
      id="contact"
      className="py-24 bg-zinc-900"
    >
      <div className="max-w-4xl mx-auto px-4">
        <h2 className="text-4xl font-black text-white mb-6">
          Vamos conversar
        </h2>

        <p className="text-zinc-400 mb-8">
          Entre em contato para desenvolver seu próximo projeto.
        </p>

        <div className="grid gap-4">
          <input
            placeholder="Seu nome"
            className="bg-zinc-800 border border-zinc-700 rounded-xl px-4 py-3 text-white"
          />

          <input
            placeholder="Seu e-mail"
            className="bg-zinc-800 border border-zinc-700 rounded-xl px-4 py-3 text-white"
          />

          <textarea
            placeholder="Fale sobre seu projeto"
            rows={5}
            className="bg-zinc-800 border border-zinc-700 rounded-xl px-4 py-3 text-white"
          />

          <button className="bg-white text-zinc-900 font-bold py-3 rounded-xl">
            Enviar mensagem
          </button>
        </div>
      </div>
    </section>
  );
}
EOF

# =========================
# FOOTER
# =========================

cat <<EOF > src/components/Footer/Footer.tsx
export default function Footer() {
  return (
    <footer className="py-8 border-t border-zinc-800 bg-zinc-950">
      <div className="max-w-6xl mx-auto px-4 text-center text-zinc-500 text-sm">
        © 2025 FORMA Studio · React · TypeScript · Tailwind CSS
      </div>
    </footer>
  );
}
EOF

# =========================
# PLACEHOLDER COMPONENTS
# =========================

echo 'export default function WhyUs() { return <div></div>; }' > src/components/WhyUs/WhyUs.tsx

echo 'export default function Testimonials() { return <div></div>; }' > src/components/Testimonials/Testimonials.tsx

echo 'export default function FAQ() { return <div></div>; }' > src/components/FAQ/FAQ.tsx

# =========================
# APP
# =========================

cat <<EOF > src/App.tsx
import Navbar from "./components/Navbar/Navbar";
import Hero from "./components/Hero/Hero";
import Services from "./components/Services/Services";
import Projects from "./components/Projects/Projects";
import Contact from "./components/Contact/Contact";
import Footer from "./components/Footer/Footer";

export default function App() {
  return (
    <div className="bg-zinc-950 text-white">
      <Navbar />
      <Hero />
      <Services />
      <Projects />
      <Contact />
      <Footer />
    </div>
  );
}
EOF

# =========================
# INDEX CSS
# =========================

cat <<EOF > src/index.css
@import "tailwindcss";

html {
  scroll-behavior: smooth;
}

body {
  margin: 0;
  background: #09090b;
  font-family: Inter, sans-serif;
}
EOF

# =========================
# VITE CONFIG
# =========================

cat <<EOF > vite.config.ts
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
  ],
})
EOF

echo "Estrutura criada com sucesso!"