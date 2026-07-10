"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Reveal from "@/components/Reveal";
import StaggerContainer from "@/components/StaggerContainer";
import StaggerItem from "@/components/StaggerItem";
import SectionTitle from "@/components/SectionTitle";
import AnimatedCounter from "@/components/AnimatedCounter";

const benefits = [
  {
    title: "Salvemos Árboles",
    desc: "Cada tonelada de papel reciclado evita la tala de aproximadamente 17 árboles adultos. Conservamos nuestros bosques y la biodiversidad que albergan.",
    icon: "🌳",
  },
  {
    title: "Ahorro de Agua",
    desc: "La producción de papel reciclado consume hasta un 50% menos de agua que la fabricación de papel a partir de fibra virgen.",
    icon: "💧",
  },
  {
    title: "Menos Energía",
    desc: "Reciclar papel y cartón requiere hasta un 65% menos de energía que producirlos desde cero, reduciendo significativamente la huella de carbono.",
    icon: "⚡",
  },
  {
    title: "Reducción de Residuos",
    desc: "El papel y el cartón representan aproximadamente el 30% de los residuos sólidos urbanos. Reciclarlos alivia la presión sobre los vertederos.",
    icon: "🗑️",
  },
];

const tips = [
  "Deposita las cajas de cartón plegadas para optimizar el espacio en el contenedor azul.",
  "Retira las cintas adhesivas, etiquetas y grapas antes de reciclar el cartón.",
  "No recicles cartón contaminado con grasa o alimentos (como cajas de pizza sucias).",
  "Aplana las cajas grandes para que ocupen menos espacio y faciliten su transporte.",
  "Separa el papel del cartón, ya que a menudo se procesan por separado.",
  "Reutiliza las cajas de cartón para almacenaje o mudanzas antes de reciclarlas.",
];

const facts = [
  { value: 17, suffix: "", label: "Árboles salvados por tonelada" },
  { value: 50, suffix: "%", label: "Menos agua al reciclar" },
  { value: 65, suffix: "%", label: "Menos energía al reciclar" },
  { value: 30, suffix: "%", label: "De los residuos urbanos" },
];

export default function CartonPage() {
  return (
    <>
      <Header />
      <main>
        <section className="relative min-h-[90vh] flex items-center pt-24 pb-16 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-[#1a0f0a] via-amber-950 to-[#1a0a0a]" />
          <div className="absolute top-1/3 -left-20 w-80 h-80 bg-amber-500/10 rounded-full blur-3xl" />
          <div className="absolute bottom-1/3 -right-20 w-96 h-96 bg-orange-500/10 rounded-full blur-3xl" />

          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
              <div>
                <Reveal>
                  <span className="inline-block text-amber-400 font-semibold text-xs tracking-[0.2em] uppercase mb-4 bg-white/10 px-4 py-1.5 rounded-full backdrop-blur-sm">
                    Material
                  </span>
                </Reveal>
                <Reveal delay={0.15}>
                  <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black text-white leading-[0.95] mb-6 tracking-tight">
                    Reciclaje del{" "}
                    <span className="text-gradient-amber">Cartón</span>
                  </h1>
                </Reveal>
                <Reveal delay={0.3}>
                  <p className="text-white/50 text-lg leading-relaxed mb-6">
                    El cartón y el papel se encuentran entre los materiales más reciclados del mundo.
                    Fabricados a partir de fibra de celulosa, pueden reciclarse varias veces antes de
                    que las fibras se acorten demasiado. Su reciclaje es uno de los pilares de la
                    economía circular y tiene un impacto ambiental enormemente positivo.
                  </p>
                </Reveal>
                <Reveal delay={0.45}>
                  <div className="flex flex-wrap gap-2">
                    {["📦 100% reciclable", "🌳 Salva árboles", "💧 Ahorra agua"].map((tag) => (
                      <span key={tag} className="px-3 py-1.5 rounded-lg bg-white/10 text-white/60 text-sm border border-white/5">
                        {tag}
                      </span>
                    ))}
                  </div>
                </Reveal>
              </div>
              <Reveal delay={0.3} direction="right">
                <div className="relative aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl shadow-amber-500/10">
                  <img
                    src="https://images.unsplash.com/photo-1605600659873-3b8aa7c3b2f4?w=800&q=85"
                    alt="Reciclaje de cartón"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-amber-900/50 to-transparent" />
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        <section className="relative py-24 lg:py-32 bg-white overflow-hidden">
          <div className="absolute inset-0 grid-pattern" />
          <SectionTitle
            label="Beneficios"
            title="¿Por qué reciclar cartón?"
            subtitle="El reciclaje de papel y cartón es una de las formas más efectivas de reducir nuestro impacto ambiental."
          />

          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <StaggerContainer staggerDelay={0.12}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
                {benefits.map((ben) => (
                  <StaggerItem key={ben.title}>
                    <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-3xl p-8 hover:shadow-lg transition-all duration-500 hover:-translate-y-1">
                      <span className="text-4xl mb-5 block">{ben.icon}</span>
                      <h3 className="text-xl font-bold text-clay-900 mb-3">{ben.title}</h3>
                      <p className="text-clay-600 leading-relaxed">{ben.desc}</p>
                    </div>
                  </StaggerItem>
                ))}
              </div>
            </StaggerContainer>
          </div>
        </section>

        <section className="relative py-20 bg-clay-50 border-y border-clay-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <StaggerContainer staggerDelay={0.1}>
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
                {facts.map((fact) => (
                  <StaggerItem key={fact.label}>
                    <div className="bg-white rounded-2xl p-6 text-center shadow-sm hover:shadow-md transition-shadow border border-clay-150">
                      <div className="text-3xl lg:text-4xl font-black text-gradient-amber mb-1 tabular-nums">
                        <AnimatedCounter value={fact.value} suffix={fact.suffix} duration={2} />
                      </div>
                      <div className="text-clay-500 text-xs font-medium">{fact.label}</div>
                    </div>
                  </StaggerItem>
                ))}
              </div>
            </StaggerContainer>
          </div>
        </section>

        <section className="relative py-24 lg:py-32 bg-clay-50 overflow-hidden">
          <div className="absolute inset-0 leaf-pattern opacity-[0.03]" />
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-12 items-center mb-16">
            <div className="lg:col-span-3">
              <SectionTitle
                label="Consejos Prácticos"
                title="Tips para reciclar cartón correctamente"
                subtitle="Pequeñas acciones que marcan la diferencia en la calidad del reciclaje."
              />
            </div>
            <div className="lg:col-span-2">
              <div className="relative aspect-[16/9] rounded-2xl overflow-hidden shadow-lg">
                <img
                  src="https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?w=600&q=80"
                  alt="Reciclaje de cartón"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-l from-amber-900/40 to-transparent" />
              </div>
            </div>
          </div>

          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <StaggerContainer staggerDelay={0.08}>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {tips.map((tip, i) => (
                  <StaggerItem key={i}>
                    <div className="bg-white rounded-xl p-5 flex items-start gap-3 shadow-sm hover:shadow-md transition-all border border-clay-150 h-full">
                      <div className="w-8 h-8 rounded-full bg-amber-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <svg className="w-4 h-4 text-amber-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                        </svg>
                      </div>
                      <p className="text-clay-600 text-sm leading-relaxed">{tip}</p>
                    </div>
                  </StaggerItem>
                ))}
              </div>
            </StaggerContainer>
          </div>
        </section>

        <section className="relative py-20 lg:py-28 bg-gradient-to-r from-amber-600 to-orange-600 overflow-hidden">
          <div className="absolute inset-0">
            <div className="absolute top-0 right-1/2 w-96 h-96 bg-white/10 rounded-full blur-3xl" />
          </div>
          <div className="relative max-w-3xl mx-auto px-4 text-center">
            <Reveal>
              <span className="inline-block text-white/80 font-semibold text-xs tracking-[0.2em] uppercase mb-4 bg-white/10 px-4 py-1.5 rounded-full">
                ¿Sabías qué...?
              </span>
            </Reveal>
            <Reveal delay={0.15}>
              <p className="text-white text-xl sm:text-2xl leading-relaxed mb-10 font-light">
                Cada ciudadano consume aproximadamente <strong className="font-bold text-white">150 kg</strong> de papel
                y cartón al año. De esa cantidad, más del <strong className="font-bold text-white">70%</strong> puede ser
                reciclado. Si todos reciclásemos, reduciríamos drásticamente la deforestación y la contaminación del agua.
              </p>
            </Reveal>
            <Reveal delay={0.3}>
              <Link
                href="/plastico"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white text-amber-700 font-semibold hover:bg-amber-50 hover:scale-105 transition-all duration-300 shadow-xl"
              >
                Explorar Plástico
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
            </Reveal>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
