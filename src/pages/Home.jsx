import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Car,
  Bike,
  Lightbulb,
  ClipboardCheck,
  BarChart3,
  ArrowRight,
  ShieldCheck,
  BookOpen,
} from 'lucide-react';
import { cn } from '../utils/cn';

const fadeUp = {
  hidden: { opacity: 0, y: 12 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.35, delay, ease: [0.22, 1, 0.36, 1] },
  }),
};

const bentoFeatures = [
  {
    title: 'Formación Teórica Normativa',
    description:
      'Señales reglamentarias, preventivas e informativas, prelación en intersecciones y reglas esenciales del Código Nacional de Tránsito.',
    tag: 'Módulo base',
    icon: BookOpen,
    to: '/teoria',
    span: 'md:col-span-7',
    highlights: ['Señalización vial', 'Límites de velocidad', 'Documentación al día'],
  },
  {
    title: 'Simulador de Evaluación',
    description:
      'Pon a prueba tus conocimientos con cuestionarios tipo examen y retroalimentación inmediata en cada respuesta.',
    tag: 'Práctica',
    icon: ClipboardCheck,
    to: '/evaluaciones',
    span: 'md:col-span-5',
    highlights: ['Corrección al instante'],
  },
  {
    title: 'Consejos de Conducción Defensiva',
    description:
      'Guías prácticas para lluvia, conducción nocturna, puntos ciegos y mantenimiento preventivo antes de rodar.',
    tag: 'Prevención',
    icon: Lightbulb,
    to: '/tips',
    span: 'md:col-span-5',
    highlights: ['Carro y motocicleta'],
  },
  {
    title: 'Estadísticas y Seguimiento',
    description:
      'Analiza tu desempeño por categoría temática, detecta temas por reforzar y mide tu evolución en cada intento.',
    tag: 'Diagnóstico',
    icon: BarChart3,
    to: '/estadisticas',
    span: 'md:col-span-7',
    highlights: ['Historial de aciertos', 'Áreas de mejora'],
  },
];

export default function Home() {
  return (
    <div className="relative overflow-hidden">

      {/* Hero Section */}
      <section className="mx-auto max-w-6xl px-4 pt-14 pb-16 sm:px-6 sm:pt-20 sm:pb-24 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <motion.div
            initial="hidden"
            animate="visible"
            custom={0}
            variants={fadeUp}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-border/80 bg-surface/80 px-3.5 py-1.5 text-xs font-medium text-muted-foreground shadow-xs backdrop-blur-md"
          >
            <span className="size-1.5 rounded-full bg-primary" />
            <span>Plataforma de Educación y Seguridad Vial</span>
          </motion.div>

          <motion.h1
            initial="hidden"
            animate="visible"
            custom={0.06}
            variants={fadeUp}
            className="text-3xl font-semibold tracking-[-0.03em] text-foreground sm:text-5xl lg:text-[54px] lg:leading-[1.1]"
          >
            Conduce con criterio,{' '}
            <span className="text-primary">domina la vía</span> con seguridad.
          </motion.h1>

          <motion.p
            initial="hidden"
            animate="visible"
            custom={0.12}
            variants={fadeUp}
            className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg"
          >
            Aprende la normativa colombiana de tránsito, aplica técnicas de conducción preventiva y valida tu preparación antes de salir a rodar.
          </motion.p>

          <motion.div
            initial="hidden"
            animate="visible"
            custom={0.18}
            variants={fadeUp}
            className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row"
          >
            <Link
              to="/teoria"
              className="group inline-flex min-h-11 w-full sm:w-auto items-center justify-center gap-2 rounded-xl bg-primary px-6 py-2.5 text-sm font-semibold text-primary-foreground shadow-xs transition-all duration-150 hover:brightness-110 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            >
              <span>Comenzar formación</span>
              <ArrowRight className="size-4 transition-transform duration-150 group-hover:translate-x-0.5" />
            </Link>

            <Link
              to="/evaluaciones"
              className="inline-flex min-h-11 w-full sm:w-auto items-center justify-center gap-2 rounded-xl border border-border bg-surface/80 px-6 py-2.5 text-sm font-medium text-foreground transition-colors duration-150 hover:bg-surface-elevated active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50"
            >
              <ClipboardCheck className="size-4 text-muted-foreground" />
              <span>Realizar simulacro</span>
            </Link>
          </motion.div>
        </div>

        {/* Selector rápido por categoría de vehículo */}
        <motion.div
          initial="hidden"
          animate="visible"
          custom={0.24}
          variants={fadeUp}
          className="mx-auto mt-12 grid max-w-3xl grid-cols-1 gap-4 sm:grid-cols-2"
        >
          <Link
            to="/teoria"
            className="group flex items-center justify-between rounded-2xl border border-border/70 bg-surface/80 p-4 backdrop-blur-md shadow-[inset_0_1px_0_0_rgba(255,255,255,0.05)] transition-colors duration-200 hover:border-primary/40 hover:bg-surface"
          >
            <div className="flex items-center gap-3.5">
              <div className="flex size-11 shrink-0 items-center justify-center rounded-xl border border-border/80 bg-surface-elevated text-primary transition-colors group-hover:border-primary/30">
                <Car className="size-5" aria-hidden="true" />
              </div>
              <div>
                <p className="text-sm font-semibold text-foreground">
                  Teoría para Automóvil
                </p>
                <p className="text-xs text-muted-foreground">
                  Señales, maniobras y conducción urbana
                </p>
              </div>
            </div>
            <ArrowRight className="size-4 text-muted-foreground transition-transform duration-150 group-hover:translate-x-0.5 group-hover:text-primary" />
          </Link>

          <Link
            to="/teoria"
            className="group flex items-center justify-between rounded-2xl border border-border/70 bg-surface/80 p-4 backdrop-blur-md shadow-[inset_0_1px_0_0_rgba(255,255,255,0.05)] transition-colors duration-200 hover:border-primary/40 hover:bg-surface"
          >
            <div className="flex items-center gap-3.5">
              <div className="flex size-11 shrink-0 items-center justify-center rounded-xl border border-border/80 bg-surface-elevated text-primary transition-colors group-hover:border-primary/30">
                <Bike className="size-5" aria-hidden="true" />
              </div>
              <div>
                <p className="text-sm font-semibold text-foreground">
                  Teoría para Motocicleta
                </p>
                <p className="text-xs text-muted-foreground">
                  Equipamiento, visibilidad y frenado seguro
                </p>
              </div>
            </div>
            <ArrowRight className="size-4 text-muted-foreground transition-transform duration-150 group-hover:translate-x-0.5 group-hover:text-primary" />
          </Link>
        </motion.div>
      </section>

      {/* Bento Grid de Módulos */}
      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-primary">
              Ecosistema de aprendizaje
            </p>
            <h2 className="mt-1.5 text-2xl font-semibold tracking-[-0.02em] text-foreground sm:text-3xl">
              Todo lo esencial en un solo lugar
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-muted-foreground">
            Estructura progresiva diseñada para estudiar la norma, reforzar hábitos preventivos y medir tu nivel real.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-12">
          {bentoFeatures.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.32,
                  delay: idx * 0.06,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={cn(item.span)}
              >
                <Link
                  to={item.to}
                  className="group flex h-full flex-col justify-between rounded-2xl border border-border/70 bg-surface/80 p-6 backdrop-blur-md shadow-[inset_0_1px_0_0_rgba(255,255,255,0.05)] transition-colors duration-200 hover:border-primary/40 hover:bg-surface"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex size-10 items-center justify-center rounded-xl border border-border/80 bg-surface-elevated text-primary transition-colors group-hover:border-primary/30 group-hover:bg-primary/10">
                        <Icon className="size-5" aria-hidden="true" />
                      </div>
                      <span className="rounded-full border border-border/80 bg-surface-elevated/80 px-2.5 py-0.5 text-[11px] font-medium text-muted-foreground">
                        {item.tag}
                      </span>
                    </div>

                    <h3 className="mt-5 text-lg font-semibold tracking-tight text-foreground group-hover:text-primary transition-colors">
                      {item.title}
                    </h3>

                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                      {item.description}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-border/50 pt-4">
                    <div className="flex flex-wrap gap-1.5">
                      {item.highlights.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-md bg-surface-elevated px-2 py-0.5 text-xs text-muted-foreground"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    <span className="inline-flex items-center gap-1 text-xs font-medium text-foreground group-hover:text-primary">
                      Explorar
                      <ArrowRight className="size-3.5 transition-transform duration-150 group-hover:translate-x-0.5" />
                    </span>
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* CTA Final Minimalista */}
      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-20 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="relative overflow-hidden rounded-3xl border border-border/80 bg-surface p-8 sm:p-12 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.06)]"
        >
          <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
            <div className="max-w-xl">
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.08em] text-primary">
                <ShieldCheck className="size-4" />
                <span>Compromiso en cada trayecto</span>
              </div>
              <h2 className="mt-2 text-2xl font-semibold tracking-[-0.02em] text-foreground sm:text-3xl">
                ¿Listo para poner a prueba tus conocimientos?
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground sm:text-base">
                Inicia por los fundamentos teóricos o pasa directamente al simulador de evaluación para verificar tu dominio de las señales y normas.
              </p>
            </div>

            <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
              <Link
                to="/teoria"
                className="group inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-primary px-6 py-2.5 text-sm font-semibold text-primary-foreground transition-all duration-150 hover:brightness-110 active:scale-[0.98]"
              >
                <span>Ir a Teoría Vial</span>
                <ArrowRight className="size-4 transition-transform duration-150 group-hover:translate-x-0.5" />
              </Link>
            </div>
          </div>
        </motion.div>
      </section>
    </div>
  );
}