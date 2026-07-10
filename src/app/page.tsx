"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import Reveal from "@/components/Reveal";
import StaggerContainer from "@/components/StaggerContainer";
import StaggerItem from "@/components/StaggerItem";
import SectionTitle from "@/components/SectionTitle";
import AnimatedCounter from "@/components/AnimatedCounter";

const materials = [
  {
    title: "Vidrio",
    desc: "El vidrio puede reciclarse infinitamente sin perder calidad. Un material noble que merece una segunda vida.",
    href: "/vidrio",
    gradient: "from-cyan-500 to-blue-600",
    lightGradient: "from-cyan-50 to-blue-50",
    accent: "text-cyan-600",
    hover: "group-hover:text-cyan-600",
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
      </svg>
    ),
  },
  {
    title: "Cartón",
    desc: "El cartón y el papel son algunos de los materiales más reciclados. Cada tonelada salva 17 árboles.",
    href: "/carton",
    gradient: "from-amber-500 to-orange-600",
    lightGradient: "from-amber-50 to-orange-50",
    accent: "text-amber-600",
    hover: "group-hover:text-amber-600",
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
      </svg>
    ),
  },
  {
    title: "Plástico",
    desc: "El plástico tarda cientos de años en degradarse. Reciclarlo es urgente para nuestro planeta.",
    href: "/plastico",
    gradient: "from-emerald-500 to-teal-600",
    lightGradient: "from-emerald-50 to-teal-50",
    accent: "text-emerald-600",
    hover: "group-hover:text-emerald-600",
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 6l3 1m0 0l-3 9a5.002 5.002 0 006.001 0M6 7l3 9M6 7l6-2m6 2l3-1m-3 1l-3 9a5.002 5.002 0 006.001 0M18 7l3 9m-3-9l-6-2m0-2v2m0 16V5m0 16H9m3 0h3" />
      </svg>
    ),
  },
];

const stats = [
  { value: 100, suffix: "%", label: "Reciclable infinito (vidrio)" },
  { value: 17, suffix: "", label: "Árboles salvados por tonelada" },
  { value: 450, suffix: "", label: "Años degradación del plástico" },
  { value: 75, suffix: "%", label: "Menos energía reciclando" },
];

export default function Home() {
  return (
    <>
      <Header />
      <Hero />

      <section id="about" className="relative py-24 lg:py-36 bg-clay-50 overflow-hidden">
        <div className="absolute inset-0 leaf-pattern opacity-[0.03]" />
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-forest-500/5 rounded-full blur-3xl" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
            <div>
              <Reveal>
                <span className="inline-block text-forest-600 font-semibold text-xs tracking-[0.2em] uppercase mb-4 bg-forest-50 px-4 py-1.5 rounded-full">
                  ¿Qué es?
                </span>
              </Reveal>
              <Reveal delay={0.15}>
                <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black text-clay-900 leading-[1.05] mb-6 tracking-tight">
                  Un espacio dedicado a la{" "}
                  <span className="text-gradient">educación ambiental</span>
                </h2>
              </Reveal>
              <Reveal delay={0.3}>
                <p className="text-clay-600 leading-relaxed mb-5 text-lg">
                  El Museo del Reciclaje nace con la misión de concienciar y educar sobre la
                  importancia del reciclaje en nuestra sociedad. Creemos firmemente que el
                  conocimiento es el primer paso hacia el cambio, y que cada persona informada
                  puede convertirse en un agente de transformación para su comunidad.
                </p>
              </Reveal>
              <Reveal delay={0.45}>
                <p className="text-clay-500 leading-relaxed text-lg">
                  A través de nuestras exposiciones y recursos digitales, exploramos el ciclo de
                  vida de los materiales, desde su extracción hasta su transformación en nuevos
                  productos. Te invitamos a descubrir cómo tus decisiones diarias pueden
                  contribuir a un mundo más limpio y sostenible.
                </p>
              </Reveal>
            </div>
            <Reveal delay={0.3} direction="right">
              <div className="relative">
                <div className="relative aspect-square rounded-3xl overflow-hidden shadow-2xl">
                  <img
                    src="https://images.unsplash.com/photo-1604187351574-c75ca79f5807?w=800&q=85"
                    alt="Reciclaje"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-tr from-forest-900/50 via-transparent to-transparent" />
                </div>
                <motion.div
                  initial={{ scale: 0, opacity: 0 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ type: "spring", stiffness: 200, delay: 0.6 }}
                  className="absolute -bottom-6 -left-6 bg-white rounded-2xl shadow-xl shadow-black/5 p-6"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-forest-400 to-forest-600 flex items-center justify-center text-white font-black text-xl">
                      4+
                    </div>
                    <div>
                      <div className="font-bold text-clay-900">Materiales</div>
                      <div className="text-clay-500 text-sm">en exposición</div>
                    </div>
                  </div>
                </motion.div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="relative py-24 lg:py-36 bg-white overflow-hidden">
        <div className="absolute inset-0 grid-pattern" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle
            label="Explora"
            title="Materiales Reciclables"
            subtitle="Cada material tiene su propia historia y proceso de reciclaje. Conócelos y aprende a darles una segunda oportunidad."
          />

          <StaggerContainer staggerDelay={0.15}>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
              {materials.map((mat) => (
                <StaggerItem key={mat.title}>
                  <Link
                    href={mat.href}
                    className="group block bg-white rounded-3xl p-8 shadow-sm hover:shadow-xl transition-all duration-500 hover:-translate-y-2 border border-clay-150 hover:border-forest-200"
                  >
                    <div className="relative h-40 -mx-8 -mt-8 mb-6 overflow-hidden">
                      <img
                        src={
                          mat.title === "Vidrio"
                            ? "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=400&q=80"
                            : mat.title === "Cartón"
                            ? "https://images.unsplash.com/photo-1605600659873-3b8aa7c3b2f4?w=400&q=80"
                            : "https://images.unsplash.com/photo-1569163139599-0f4517e36f51?w=400&q=80"
                        }
                        alt={mat.title}
                        className="w-full h-full object-cover group-hover:scale-110 transition-all duration-700"
                      />
                      <div className={`absolute inset-0 bg-gradient-to-t ${mat.gradient} opacity-60`} />
                    </div>
                    <h3 className={`text-2xl font-bold text-clay-900 mb-3 transition-colors ${mat.hover}`}>
                      {mat.title}
                    </h3>
                    <p className="text-clay-500 leading-relaxed mb-6">
                      {mat.desc}
                    </p>
                    <div className={`inline-flex items-center gap-2 font-semibold text-sm ${mat.accent} group-hover:gap-3 transition-all`}>
                      <span>Aprender más</span>
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                      </svg>
                    </div>
                  </Link>
                </StaggerItem>
              ))}
            </div>
          </StaggerContainer>
        </div>
      </section>

      <section className="relative py-24 lg:py-36 bg-clay-50 overflow-hidden">
        <div className="absolute inset-0 leaf-pattern opacity-[0.03]" />
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-forest-500/5 rounded-full blur-3xl" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-12 items-center mb-16">
            <div className="lg:col-span-3">
              <SectionTitle
                label="Datos Impactantes"
                title="El Reciclaje en Cifras"
                subtitle="Números que hablan del impacto real que tiene el reciclaje en nuestro planeta."
              />
            </div>
            <div className="lg:col-span-2">
              <div className="relative aspect-[16/9] rounded-2xl overflow-hidden shadow-lg">
                <img
                  src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=600&q=80"
                  alt="Planeta Tierra"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-l from-forest-900/40 to-transparent" />
              </div>
            </div>
          </div>

          <StaggerContainer staggerDelay={0.12}>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
              {stats.map((stat) => (
                <StaggerItem key={stat.label}>
                  <div className="group bg-clay-50 rounded-3xl p-8 lg:p-10 text-center hover:bg-gradient-to-b hover:from-forest-50 hover:to-white transition-all duration-500 hover:shadow-lg hover:-translate-y-1">
                    <div className="text-4xl lg:text-5xl font-black text-forest-600 mb-3 tabular-nums">
                      <AnimatedCounter value={stat.value} suffix={stat.suffix} duration={2} />
                    </div>
                    <div className="text-clay-500 text-sm font-medium leading-tight max-w-[160px] mx-auto">
                      {stat.label}
                    </div>
                  </div>
                </StaggerItem>
              ))}
            </div>
          </StaggerContainer>
        </div>
      </section>

      <section className="relative py-24 lg:py-36 text-white overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200&q=80"
            alt=""
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-forest-900/90 via-[#0a3d1f]/90 to-clay-900/90" />
        </div>
        <div className="absolute inset-0 leaf-pattern opacity-10" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-forest-500/10 rounded-full blur-3xl" />

        <div className="relative max-w-4xl mx-auto px-4 text-center">
          <Reveal>
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black mb-6 leading-tight tracking-tight">
              Únete al{" "}
              <span className="text-gradient">Cambio</span>
            </h2>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="text-white/50 text-lg sm:text-xl max-w-2xl mx-auto mb-12 leading-relaxed font-light">
              El futuro del planeta depende de las acciones que tomemos hoy. Infórmate, comparte y actúa. Cada pequeño gesto cuenta en la construcción de un mundo más sostenible.
            </p>
          </Reveal>
          <Reveal delay={0.4}>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/vidrio"
                className="group relative px-8 py-4 rounded-xl bg-white text-clay-900 font-semibold hover:bg-forest-50 transition-all duration-500 shadow-2xl overflow-hidden"
              >
                <span className="relative z-10 flex items-center gap-2">
                  Comienza a Explorar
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
                href="/plastico"
                className="px-8 py-4 rounded-xl glass text-white font-medium hover:bg-white/10 transition-all duration-500 border border-white/10"
              >
                Impacto del Plástico
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <Footer />
    </>
  );
}
