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
    title: "Reciclaje Infinito",
    desc: "El vidrio puede reciclarse infinitamente sin perder calidad ni pureza. Un envase reciclado hoy puede volver a ser un envase nuevo en tan solo 30 días.",
    icon: "♻️",
    gradient: "from-cyan-50 to-blue-50",
    accent: "text-cyan-600",
  },
  {
    title: "Ahorro Energético",
    desc: "Reciclar vidrio reduce el consumo de energía hasta en un 30% en comparación con la fabricación de vidrio nuevo a partir de materias primas vírgenes.",
    icon: "⚡",
    gradient: "from-cyan-50 to-blue-50",
    accent: "text-cyan-600",
  },
  {
    title: "Reducción de Emisiones",
    desc: "Por cada tonelada de vidrio reciclado, se evita la emisión de aproximadamente 300 kg de CO₂ a la atmósfera.",
    icon: "🌍",
    gradient: "from-cyan-50 to-blue-50",
    accent: "text-cyan-600",
  },
  {
    title: "Calidad Inalterable",
    desc: "A diferencia de otros materiales, el vidrio reciclado mantiene exactamente las mismas propiedades y calidad que el vidrio nuevo.",
    icon: "✨",
    gradient: "from-cyan-50 to-blue-50",
    accent: "text-cyan-600",
  },
];

const process = [
  { step: 1, title: "Recolección", desc: "Se recogen los envases de vidrio de los contenedores verdes (iglús) distribuidos en las ciudades.", color: "from-cyan-400 to-blue-500" },
  { step: 2, title: "Separación", desc: "El vidrio se separa por color (transparente, verde, ámbar) y se eliminan impurezas como tapas y etiquetas.", color: "from-cyan-400 to-blue-500" },
  { step: 3, title: "Trituración", desc: "El vidrio se tritura en pequeños fragmentos llamados calcín, listos para ser fundidos.", color: "from-cyan-400 to-blue-500" },
  { step: 4, title: "Fusión", desc: "El calcín se funde a altas temperaturas (aproximadamente 1500°C) en hornos especiales.", color: "from-cyan-400 to-blue-500" },
  { step: 5, title: "Nuevos Productos", desc: "El vidrio fundido se moldea para crear nuevos envases y productos completamente funcionales.", color: "from-cyan-400 to-blue-500" },
];

const facts = [
  { value: 4000, suffix: "", label: "Años tarda en degradarse" },
  { value: 30, suffix: "%", label: "Menos energía al reciclar" },
  { value: 300, suffix: "kg", label: "CO₂ evitados por tonelada" },
  { value: 100, suffix: "%", label: "Reciclable infinitamente" },
];

function FloatingParticles() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {Array.from({ length: 6 }).map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-2 h-2 rounded-full bg-cyan-400/20"
          style={{ left: `${10 + Math.random() * 80}%`, top: `${10 + Math.random() * 80}%` }}
          animate={{
            y: [0, -30, 0],
            opacity: [0.2, 0.6, 0.2],
            scale: [1, 1.5, 1],
          }}
          transition={{
            duration: 3 + Math.random() * 3,
            repeat: Infinity,
            delay: Math.random() * 2,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
}

export default function VidrioPage() {
  return (
    <>
      <Header />
      <main>
        <section className="relative min-h-[90vh] flex items-center pt-24 pb-16 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-[#0a1f2e] via-cyan-950 to-[#0a1628]" />
          <div className="absolute top-1/4 -left-20 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl" />
          <div className="absolute bottom-1/4 -right-20 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl" />
          <FloatingParticles />

          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
              <div>
                <Reveal>
                  <span className="inline-block text-cyan-400 font-semibold text-xs tracking-[0.2em] uppercase mb-4 bg-white/10 px-4 py-1.5 rounded-full backdrop-blur-sm">
                    Material
                  </span>
                </Reveal>
                <Reveal delay={0.15}>
                  <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black text-white leading-[0.95] mb-6 tracking-tight">
                    Reciclaje del{" "}
                    <span className="text-gradient-cyan">Vidrio</span>
                  </h1>
                </Reveal>
                <Reveal delay={0.3}>
                  <p className="text-white/50 text-lg leading-relaxed mb-6">
                    El reciclaje del vidrio transforma envases usados como botellas y frascos en nuevos productos
                    sin perder calidad. Es un proceso fundamental porque el vidrio puede reciclarse infinitamente,
                    convirtiéndolo en uno de los materiales más sostenibles que existen.
                  </p>
                </Reveal>
                <Reveal delay={0.45}>
                  <div className="flex flex-wrap gap-2">
                    {["♻️ 100% reciclable", "🔁 Ciclo infinito", "🌱 Eco-friendly"].map((tag) => (
                      <span key={tag} className="px-3 py-1.5 rounded-lg bg-white/10 text-white/60 text-sm border border-white/5">
                        {tag}
                      </span>
                    ))}
                  </div>
                </Reveal>
              </div>
              <Reveal delay={0.3} direction="right">
                <div className="relative aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl shadow-cyan-500/10">
                  <img
                    src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=85"
                    alt="Reciclaje de vidrio"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-cyan-900/50 to-transparent" />
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        <section className="relative py-24 lg:py-32 bg-white overflow-hidden">
          <div className="absolute inset-0 grid-pattern" />
          <SectionTitle
            label="Beneficios"
            title="¿Por qué reciclar vidrio?"
            subtitle="Descubre las razones por las que el vidrio es uno de los materiales más valiosos en la cadena del reciclaje."
          />

          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <StaggerContainer staggerDelay={0.12}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
                {benefits.map((ben) => (
                  <StaggerItem key={ben.title}>
                    <div className={`bg-gradient-to-br ${ben.gradient} rounded-3xl p-8 hover:shadow-lg transition-all duration-500 hover:-translate-y-1 group`}>
                      <span className="text-4xl mb-5 block">{ben.icon}</span>
                      <h3 className={`text-xl font-bold text-clay-900 mb-3 ${ben.accent} group-hover:opacity-100`}>{ben.title}</h3>
                      <p className="text-clay-600 leading-relaxed">{ben.desc}</p>
                    </div>
                  </StaggerItem>
                ))}
              </div>
            </StaggerContainer>
          </div>
        </section>

        <section className="relative py-24 lg:py-32 bg-clay-50 overflow-hidden">
          <div className="absolute inset-0 leaf-pattern opacity-[0.03]" />
          <SectionTitle
            label="Proceso"
            title="¿Cómo se recicla el vidrio?"
            subtitle="El viaje del vidrio desde tu hogar hasta convertirse en un nuevo producto."
          />

          <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="relative">
              <div className="absolute left-8 top-0 bottom-0 w-px bg-gradient-to-b from-cyan-400 via-cyan-300 to-transparent hidden md:block" />
              <StaggerContainer staggerDelay={0.15}>
                <div className="space-y-8 lg:space-y-12">
                  {process.map((step) => (
                    <StaggerItem key={step.step}>
                      <div className="relative pl-0 md:pl-20">
                        <div className="hidden md:flex absolute left-0 w-16 h-16 rounded-2xl bg-gradient-to-br from-cyan-400 to-blue-500 items-center justify-center text-white font-black text-xl shadow-lg shadow-cyan-500/20">
                          {step.step}
                        </div>
                        <div className="bg-white rounded-2xl shadow-sm hover:shadow-md transition-all border border-clay-150 overflow-hidden">
                          <div className="grid grid-cols-1 md:grid-cols-3 gap-0">
                            <div className="md:col-span-1 relative h-48 md:h-auto">
                              <img
                                src={
                                  step.step === 1
                                    ? "https://images.unsplash.com/photo-1582213782179-e0d53f98f2ca?w=400&q=80"
                                    : step.step === 2
                                    ? "https://images.unsplash.com/photo-1578575437130-527d3f2e28b0?w=400&q=80"
                                    : step.step === 3
                                    ? "https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?w=400&q=80"
                                    : step.step === 4
                                    ? "https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=400&q=80"
                                    : "https://images.unsplash.com/photo-1604187351574-c75ca79f5807?w=400&q=80"
                                }
                                alt={step.title}
                                className="w-full h-full object-cover"
                              />
                              <div className={`absolute inset-0 bg-gradient-to-tl ${step.color} opacity-30`} />
                            </div>
                            <div className="md:col-span-2 p-6 lg:p-8">
                              <div className="flex md:hidden items-center gap-3 mb-3">
                                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-400 to-blue-500 flex items-center justify-center text-white font-bold shadow-md">
                                  {step.step}
                                </div>
                                <h3 className="font-bold text-clay-900">{step.title}</h3>
                              </div>
                              <h3 className="hidden md:block font-bold text-lg text-clay-900 mb-2">{step.title}</h3>
                              <p className="text-clay-500 leading-relaxed">{step.desc}</p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </StaggerItem>
                  ))}
                </div>
              </StaggerContainer>
            </div>
          </div>
        </section>

        <section className="relative py-20 bg-clay-50 border-y border-clay-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <StaggerContainer staggerDelay={0.1}>
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
                {facts.map((fact) => (
                  <StaggerItem key={fact.label}>
                    <div className="bg-white rounded-2xl p-6 text-center shadow-sm hover:shadow-md transition-shadow border border-clay-150">
                      <div className="text-3xl lg:text-4xl font-black text-gradient-cyan mb-1 tabular-nums">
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

        <section className="relative py-20 lg:py-28 bg-gradient-to-r from-cyan-600 to-blue-600 overflow-hidden">
          <div className="absolute inset-0">
            <div className="absolute top-0 left-1/2 w-96 h-96 bg-white/10 rounded-full blur-3xl" />
          </div>
          <div className="relative max-w-3xl mx-auto px-4 text-center">
            <Reveal>
              <span className="inline-block text-white/80 font-semibold text-xs tracking-[0.2em] uppercase mb-4 bg-white/10 px-4 py-1.5 rounded-full">
                ¿Sabías qué...?
              </span>
            </Reveal>
            <Reveal delay={0.15}>
              <p className="text-white text-xl sm:text-2xl leading-relaxed mb-10 font-light">
                El vidrio tarda aproximadamente <strong className="font-bold text-white">4.000 años</strong> en degradarse
                en la naturaleza. Al reciclarlo, no solo evitamos que ocupe espacio en vertederos,
                sino que ahorramos recursos naturales y energía. ¡Cada botella cuenta!
              </p>
            </Reveal>
            <Reveal delay={0.3}>
              <Link
                href="/carton"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white text-cyan-700 font-semibold hover:bg-cyan-50 hover:scale-105 transition-all duration-300 shadow-xl"
              >
                Explorar Cartón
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
