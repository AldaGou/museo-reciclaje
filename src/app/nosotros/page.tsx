"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Reveal from "@/components/Reveal";
import StaggerContainer from "@/components/StaggerContainer";
import StaggerItem from "@/components/StaggerItem";
import SectionTitle from "@/components/SectionTitle";

const values = [
  {
    title: "Educación",
    desc: "Creemos que el conocimiento es la herramienta más poderosa para impulsar el cambio ambiental.",
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
      </svg>
    ),
  },
  {
    title: "Sostenibilidad",
    desc: "Promovemos prácticas sostenibles que protegen nuestros recursos naturales para las generaciones futuras.",
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
  {
    title: "Innovación",
    desc: "Buscamos constantemente nuevas formas de abordar los desafíos ambientales con creatividad y tecnología.",
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
      </svg>
    ),
  },
  {
    title: "Comunidad",
    desc: "Trabajamos junto a escuelas, empresas y gobiernos para construir una cultura de reciclaje inclusiva.",
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
      </svg>
    ),
  },
];

export default function NosotrosPage() {
  return (
    <>
      <Header />
      <main>
        <section className="relative min-h-[80vh] flex items-center pt-24 pb-16 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-forest-900 via-[#0a2e1a] to-clay-900" />
          <div className="absolute inset-0 leaf-pattern opacity-20" />
          <div className="absolute inset-0 bg-gradient-to-t from-forest-900/80 via-transparent to-transparent" />
          <div className="absolute top-1/3 -left-20 w-96 h-96 bg-forest-500/10 rounded-full blur-3xl" />
          <div className="absolute bottom-1/3 -right-20 w-80 h-80 bg-forest-400/10 rounded-full blur-3xl" />

          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
            <div className="max-w-3xl">
              <Reveal>
                <span className="inline-block text-forest-400 font-semibold text-xs tracking-[0.2em] uppercase mb-4 bg-white/10 px-4 py-1.5 rounded-full backdrop-blur-sm">
                  Sobre Nosotros
                </span>
              </Reveal>
              <Reveal delay={0.15}>
                <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black text-white leading-[0.95] mb-6 tracking-tight">
                  Educando para un{" "}
                  <span className="text-gradient">futuro sostenible</span>
                </h1>
              </Reveal>
              <Reveal delay={0.3}>
                <p className="text-white/50 text-lg leading-relaxed mb-6">
                  El Museo del Reciclaje nace con la misión de transformar la manera en que las
                  personas entienden y practican el reciclaje. Creemos que la educación ambiental
                  es la clave para construir un futuro más limpio, justo y sostenible para todos.
                </p>
              </Reveal>
              <Reveal delay={0.45}>
                <Link
                  href="#mision"
                  className="group relative inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-forest-500 to-forest-600 text-white font-semibold shadow-xl shadow-forest-500/20 hover:shadow-forest-500/40 transition-all duration-500 overflow-hidden"
                >
                  <span className="relative z-10">Conoce Nuestra Historia</span>
                  <svg className="w-4 h-4 relative z-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -skew-x-12"
                    initial={{ x: "-100%" }}
                    whileHover={{ x: "200%" }}
                    transition={{ duration: 0.8 }}
                  />
                </Link>
              </Reveal>
            </div>
          </div>
        </section>

        <section id="mision" className="relative py-24 lg:py-36 bg-white overflow-hidden">
          <div className="absolute inset-0 grid-pattern" />
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
              <Reveal delay={0.15}>
                <div className="relative aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl">
                  <img
                    src="https://images.unsplash.com/photo-1573164713714-d95e436ab8d6?w=800&q=85"
                    alt="Equipo del Museo del Reciclaje"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-forest-900/30 to-transparent" />
                </div>
              </Reveal>
              <div>
                <Reveal>
                  <span className="inline-block text-forest-600 font-semibold text-xs tracking-[0.2em] uppercase mb-3 bg-forest-50 px-4 py-1.5 rounded-full">
                    Nuestra Misión
                  </span>
                </Reveal>
                <Reveal delay={0.15}>
                  <h2 className="text-4xl sm:text-5xl font-black text-clay-900 leading-tight mb-6 tracking-tight">
                    Transformando conciencias,{" "}
                    <span className="text-gradient">protegiendo el planeta</span>
                  </h2>
                </Reveal>
                <Reveal delay={0.3}>
                  <p className="text-clay-600 leading-relaxed mb-5 text-lg">
                    En el Museo del Reciclaje trabajamos cada día para hacer del conocimiento
                    ambiental una herramienta accesible para todos. Nuestra misión es educar,
                    inspirar y empoderar a las personas para que tomen decisiones conscientes
                    sobre el consumo y la gestión de residuos.
                  </p>
                </Reveal>
                <Reveal delay={0.45}>
                  <p className="text-clay-500 leading-relaxed text-lg">
                    Creemos firmemente que el cambio comienza con la comprensión. Por eso,
                    ofrecemos recursos educativos, talleres interactivos y exposiciones que
                    muestran el ciclo completo de los materiales, desde su origen hasta su
                    transformación en nuevos productos.
                  </p>
                </Reveal>
              </div>
            </div>
          </div>
        </section>

        <section className="relative py-24 lg:py-36 bg-clay-50 overflow-hidden">
          <div className="absolute inset-0 leaf-pattern opacity-[0.03]" />
          <SectionTitle
            label="Valores"
            title="Nuestros pilares"
            subtitle="Los principios que guían cada iniciativa y proyecto que emprendemos."
          />

          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <StaggerContainer staggerDelay={0.12}>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
                {values.map((val) => (
                  <StaggerItem key={val.title}>
                    <div className="bg-white rounded-3xl p-8 text-center border border-clay-150 hover:border-forest-200 hover:shadow-lg hover:-translate-y-1 transition-all duration-500">
                      <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-forest-400 to-forest-600 flex items-center justify-center text-white mb-6 mx-auto shadow-lg shadow-forest-500/20">
                        {val.icon}
                      </div>
                      <h3 className="text-xl font-bold text-clay-900 mb-3">{val.title}</h3>
                      <p className="text-clay-500 leading-relaxed text-sm">{val.desc}</p>
                    </div>
                  </StaggerItem>
                ))}
              </div>
            </StaggerContainer>
          </div>
        </section>

        <section className="relative py-24 lg:py-36 bg-white overflow-hidden">
          <div className="absolute inset-0 grid-pattern" />
          <SectionTitle
            label="Trayectoria"
            title="Nuestra historia"
            subtitle="Un recorrido por los hitos que han marcado nuestro camino hacia la educación ambiental."
          />

          <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <StaggerContainer staggerDelay={0.15}>
              <div className="space-y-8 lg:space-y-12">
                {[
                  { year: "2018", title: "Fundación", desc: "El Museo del Reciclaje abre sus puertas con una pequeña exposición sobre el ciclo de vida de los materiales reciclables." },
                  { year: "2020", title: "Expansión Digital", desc: "Lanzamos nuestra plataforma educativa en línea, llevando el conocimiento ambiental a hogares de todo el país." },
                  { year: "2022", title: "Reconocimiento Nacional", desc: "Recibimos el premio a la Innovación Educativa Ambiental por nuestro enfoque interactivo y accesible." },
                  { year: "2024", title: "Proyección Internacional", desc: "Establecemos alianzas con museos y centros educativos de América Latina para compartir nuestra metodología." },
                ].map((milestone, i) => (
                  <StaggerItem key={i}>
                    <div className="relative pl-0 md:pl-24">
                      <div className="hidden md:flex absolute left-0 w-20 h-20 rounded-2xl bg-gradient-to-br from-forest-400 to-forest-600 items-center justify-center text-white font-black text-lg shadow-lg shadow-forest-500/20">
                        {milestone.year}
                      </div>
                      <div className="bg-clay-50 rounded-2xl border border-clay-150 hover:border-forest-200 transition-all duration-300 overflow-hidden">
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-0">
                          <div className="md:col-span-1 relative h-48 md:h-auto">
                            <img
                              src={
                                milestone.year === "2018"
                                  ? "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=400&q=80"
                                  : milestone.year === "2020"
                                  ? "https://images.unsplash.com/photo-1559027615-cd4628902d4a?w=400&q=80"
                                  : milestone.year === "2022"
                                  ? "https://images.unsplash.com/photo-1573164713714-d95e436ab8d6?w=400&q=80"
                                  : "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=400&q=80"
                              }
                              alt={milestone.title}
                              className="w-full h-full object-cover"
                            />
                            <div className="absolute inset-0 bg-gradient-to-tr from-forest-900/40 to-transparent" />
                          </div>
                          <div className="md:col-span-2 p-6 lg:p-8">
                            <div className="flex md:hidden items-center gap-3 mb-3">
                              <div className="px-3 py-1 rounded-lg bg-gradient-to-br from-forest-400 to-forest-600 text-white font-bold text-xs shadow-md">
                                {milestone.year}
                              </div>
                              <h3 className="font-bold text-clay-900">{milestone.title}</h3>
                            </div>
                            <h3 className="hidden md:block font-bold text-lg text-clay-900 mb-2">{milestone.title}</h3>
                            <p className="text-clay-500 leading-relaxed">{milestone.desc}</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </StaggerItem>
                ))}
              </div>
            </StaggerContainer>
          </div>
        </section>

        <section className="relative py-20 lg:py-28 bg-gradient-to-br from-forest-900 via-[#0a3d1f] to-clay-900 text-white overflow-hidden">
          <div className="absolute inset-0 leaf-pattern opacity-10" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-forest-500/10 rounded-full blur-3xl" />
          <div className="relative max-w-3xl mx-auto px-4 text-center">
            <Reveal>
              <h2 className="text-4xl sm:text-5xl font-black mb-6 leading-tight tracking-tight">
                ¿Quieres ser parte del{" "}
                <span className="text-gradient">cambio</span>?
              </h2>
            </Reveal>
            <Reveal delay={0.2}>
              <p className="text-white/50 text-lg sm:text-xl max-w-2xl mx-auto mb-12 leading-relaxed font-light">
                Explora nuestros recursos sobre reciclaje y descubre cómo puedes contribuir
                a un futuro más sostenible desde tu hogar, escuela o lugar de trabajo.
              </p>
            </Reveal>
            <Reveal delay={0.4}>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Link
                  href="/vidrio"
                  className="group relative px-8 py-4 rounded-xl bg-white text-clay-900 font-semibold hover:bg-forest-50 transition-all duration-500 shadow-2xl overflow-hidden"
                >
                  <span className="relative z-10 flex items-center gap-2">
                    Explorar Materiales
                    <motion.svg
                      className="w-4 h-4"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      animate={{ x: [0, 4, 0] }}
                      transition={{ duration: 1.5, repeat: Infinity }}
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </motion.svg>
                  </span>
                </Link>
                <Link
                  href="/"
                  className="px-8 py-4 rounded-xl glass text-white font-medium hover:bg-white/10 transition-all duration-500 border border-white/10"
                >
                  Volver al Inicio
                </Link>
              </div>
            </Reveal>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
