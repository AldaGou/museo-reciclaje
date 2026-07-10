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

const problems = [
  {
    title: "Larga Degradación",
    desc: "Una botella de plástico tarda entre 100 y 450 años en degradarse en la naturaleza. Durante ese tiempo, se fragmenta en microplásticos que contaminan suelos y océanos.",
    icon: "⏳",
  },
  {
    title: "Impacto en la Vida Marina",
    desc: "Se estima que para 2050 habrá más plástico que peces en el océano. Millones de animales marinos mueren cada año por ingestión o enredo en residuos plásticos.",
    icon: "🐋",
  },
  {
    title: "Microplásticos",
    desc: "Los microplásticos han sido encontrados en el agua potable, los alimentos e incluso en el aire que respiramos. Su impacto en la salud humana aún se está investigando.",
    icon: "🔬",
  },
  {
    title: "Consumo de Petróleo",
    desc: "La producción de plástico consume aproximadamente el 8% de la producción mundial de petróleo, un recurso no renovable cuya extracción daña gravemente el medio ambiente.",
    icon: "🛢️",
  },
];

const solutions = [
  { letter: "R", title: "Reducir", desc: "Disminuir el consumo de plásticos de un solo uso. Opta por productos reutilizables.", color: "from-emerald-400 to-emerald-500" },
  { letter: "R", title: "Reutilizar", desc: "Da una segunda vida a los envases plásticos antes de desecharlos.", color: "from-emerald-500 to-emerald-600" },
  { letter: "R", title: "Reciclar", desc: "Separa correctamente los plásticos reciclables y deposítalos en el contenedor amarillo.", color: "from-emerald-600 to-emerald-700" },
  { letter: "R", title: "Recuperar", desc: "Apoya tecnologías que recuperan energía de plásticos no reciclables.", color: "from-teal-400 to-teal-500" },
  { letter: "R", title: "Rediseñar", desc: "Elige marcas y productos que utilicen diseños eco-inteligentes y menos empaques.", color: "from-teal-500 to-teal-600" },
];

const plasticTypes = [
  { code: "PET 1", name: "Tereftalato de polietileno", example: "Botellas de agua y refrescos", recyclable: true },
  { code: "HDPE 2", name: "Polietileno de alta densidad", example: "Envases de shampoo y detergente", recyclable: true },
  { code: "PVC 3", name: "Cloruro de polivinilo", example: "Tuberías y juguetes", recyclable: false },
  { code: "LDPE 4", name: "Polietileno de baja densidad", example: "Bolsas de plástico y films", recyclable: true },
  { code: "PP 5", name: "Polipropileno", example: "Tapas de botellas y pajitas", recyclable: true },
  { code: "PS 6", name: "Poliestireno", example: "Vasos desechables y espuma", recyclable: false },
  { code: "Otros 7", name: "Mezcla de plásticos", example: "Biberones y CD", recyclable: false },
];

const facts = [
  { value: 400, suffix: "M+", label: "Toneladas producidas al año" },
  { value: 9, suffix: "%", label: "Se recicla actualmente" },
  { value: 8, suffix: "%", label: "Del petróleo mundial" },
  { value: 2050, suffix: "", label: "Más plástico que peces en el mar" },
];

export default function PlasticoPage() {
  return (
    <>
      <Header />
      <main>
        <section className="relative min-h-[90vh] flex items-center pt-24 pb-16 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-[#0a1a14] via-emerald-950 to-[#0a1414]" />
          <div className="absolute top-1/4 -left-20 w-80 h-80 bg-emerald-500/10 rounded-full blur-3xl" />
          <div className="absolute bottom-1/3 -right-20 w-96 h-96 bg-teal-500/10 rounded-full blur-3xl" />

          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
              <div>
                <Reveal>
                  <span className="inline-block text-emerald-400 font-semibold text-xs tracking-[0.2em] uppercase mb-4 bg-white/10 px-4 py-1.5 rounded-full backdrop-blur-sm">
                    Material
                  </span>
                </Reveal>
                <Reveal delay={0.15}>
                  <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black text-white leading-[0.95] mb-6 tracking-tight">
                    Reciclaje del{" "}
                    <span className="text-gradient-emerald">Plástico</span>
                  </h1>
                </Reveal>
                <Reveal delay={0.3}>
                  <p className="text-white/50 text-lg leading-relaxed mb-6">
                    El plástico es uno de los mayores desafíos ambientales de nuestra era. Su producción
                    masiva y lenta degradación lo convierten en una amenaza para los ecosistemas de todo
                    el planeta. Sin embargo, con buenas prácticas de reciclaje y consumo responsable,
                    podemos reducir significativamente su impacto.
                  </p>
                </Reveal>
                <Reveal delay={0.45}>
                  <div className="flex flex-wrap gap-2">
                    {["⚠️ Urgente", "♻️ Reciclable selectivo", "🌊 Impacto oceánico"].map((tag) => (
                      <span key={tag} className="px-3 py-1.5 rounded-lg bg-white/10 text-white/60 text-sm border border-white/5">
                        {tag}
                      </span>
                    ))}
                  </div>
                </Reveal>
              </div>
              <Reveal delay={0.3} direction="right">
                <div className="relative aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl shadow-emerald-500/10">
                  <img
                    src="https://images.unsplash.com/photo-1569163139599-0f4517e36f51?w=800&q=85"
                    alt="Reciclaje de plástico"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-emerald-900/50 to-transparent" />
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        <section className="relative py-24 lg:py-32 bg-white overflow-hidden">
          <div className="absolute inset-0 grid-pattern" />
          <SectionTitle
            label="El Problema"
            title="La crisis del plástico"
            subtitle="El plástico es un material útil pero problemático. Conoce las razones por las que debemos actuar ahora."
          />

          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <StaggerContainer staggerDelay={0.12}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
                {problems.map((prob) => (
                  <StaggerItem key={prob.title}>
                    <div className="bg-gradient-to-br from-emerald-50 to-teal-50 rounded-3xl p-8 hover:shadow-lg transition-all duration-500 hover:-translate-y-1">
                      <span className="text-4xl mb-5 block">{prob.icon}</span>
                      <h3 className="text-xl font-bold text-clay-900 mb-3">{prob.title}</h3>
                      <p className="text-clay-600 leading-relaxed">{prob.desc}</p>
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
                      <div className="text-3xl lg:text-4xl font-black text-gradient-emerald mb-1 tabular-nums">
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

        <section className="relative py-24 lg:py-32 bg-white overflow-hidden">
          <div className="absolute inset-0 grid-pattern" />
          <SectionTitle
            label="Tipos de Plástico"
            title="Identifica los plásticos"
            subtitle="No todos los plásticos son iguales. Aprende a identificarlos por su código de reciclaje."
          />

          <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <Reveal>
              <div className="overflow-hidden rounded-2xl shadow-sm border border-clay-150">
                <div className="overflow-x-auto">
                  <table className="w-full text-left">
                    <thead>
                      <tr className="bg-clay-100">
                        <th className="px-6 py-4 text-clay-900 font-semibold text-sm">Código</th>
                        <th className="px-6 py-4 text-clay-900 font-semibold text-sm">Nombre</th>
                        <th className="px-6 py-4 text-clay-900 font-semibold text-sm hidden sm:table-cell">Ejemplos</th>
                        <th className="px-6 py-4 text-clay-900 font-semibold text-sm">Reciclable</th>
                      </tr>
                    </thead>
                    <tbody>
                      {plasticTypes.map((type, i) => (
                        <motion.tr
                          key={type.code}
                          initial={{ opacity: 0, x: -20 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          viewport={{ once: true }}
                          transition={{ delay: i * 0.05 }}
                          className={`${i % 2 === 0 ? "bg-white" : "bg-clay-50/50"} hover:bg-clay-50 transition-colors`}
                        >
                          <td className="px-6 py-4">
                            <span className="font-mono font-bold text-clay-900 text-sm bg-clay-100 px-2 py-1 rounded">{type.code}</span>
                          </td>
                          <td className="px-6 py-4 text-clay-600 text-sm">{type.name}</td>
                          <td className="px-6 py-4 text-clay-500 text-sm hidden sm:table-cell">{type.example}</td>
                          <td className="px-6 py-4">
                            {type.recyclable ? (
                              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-green-100 text-green-700 text-xs font-semibold">
                                <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                                </svg>
                                Sí
                              </span>
                            ) : (
                              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-100 text-red-700 text-xs font-semibold">
                                <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
                                </svg>
                                No
                              </span>
                            )}
                          </td>
                        </motion.tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        <section className="relative py-24 lg:py-32 bg-clay-50 overflow-hidden">
          <div className="absolute inset-0 leaf-pattern opacity-[0.03]" />
          <SectionTitle
            label="Solución"
            title="Las 5 R del plástico"
            subtitle="Un marco sencillo para repensar nuestra relación con el plástico."
          />

          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <StaggerContainer staggerDelay={0.12}>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
                {solutions.map((sol) => (
                  <StaggerItem key={sol.title}>
                    <div className={`bg-gradient-to-b ${sol.color} rounded-2xl p-6 text-white text-center hover:-translate-y-2 transition-all duration-500 shadow-lg hover:shadow-xl min-h-[220px] flex flex-col items-center justify-center`}>
                      <div className="w-14 h-14 rounded-full bg-white/20 flex items-center justify-center mx-auto mb-5 text-2xl font-black backdrop-blur-sm">
                        {sol.letter}
                      </div>
                      <h3 className="font-bold text-lg mb-2">{sol.title}</h3>
                      <p className="text-white/70 text-sm leading-relaxed">{sol.desc}</p>
                    </div>
                  </StaggerItem>
                ))}
              </div>
            </StaggerContainer>
          </div>
        </section>

        <section className="relative py-20 lg:py-28 bg-gradient-to-r from-emerald-600 to-teal-600 overflow-hidden">
          <div className="absolute inset-0">
            <div className="absolute bottom-0 left-1/3 w-96 h-96 bg-white/10 rounded-full blur-3xl" />
          </div>
          <div className="relative max-w-3xl mx-auto px-4 text-center">
            <Reveal>
              <span className="inline-block text-white/80 font-semibold text-xs tracking-[0.2em] uppercase mb-4 bg-white/10 px-4 py-1.5 rounded-full">
                ¿Sabías qué...?
              </span>
            </Reveal>
            <Reveal delay={0.15}>
              <p className="text-white text-xl sm:text-2xl leading-relaxed mb-10 font-light">
                Se producen más de <strong className="font-bold text-white">400 millones de toneladas</strong> de plástico
                cada año, de las cuales solo se recicla aproximadamente el <strong className="font-bold text-white">9%</strong>.
                El resto termina en vertederos, incineradoras o en el medio ambiente. ¡Tú puedes ser parte de la solución!
              </p>
            </Reveal>
            <Reveal delay={0.3}>
              <Link
                href="/"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white text-emerald-700 font-semibold hover:bg-emerald-50 hover:scale-105 transition-all duration-300 shadow-xl"
              >
                Volver al Inicio
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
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
