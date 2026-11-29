import { useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Shield,
  AlertTriangle,
  Eye,
  Wrench,
  BookOpen,
  Clock,
  CheckCircle2,
  XCircle,
  Users,
  MapPin,
  ChevronLeft,
  ChevronRight,
  ClipboardCheck,
  FileCheck2,
  Info,
} from 'lucide-react';
import { cn } from '../../utils/cn';
import conductorImg from '../../assets/conductor.webp';
import libroImg from '../../assets/libro.webp';
import señalesImg from '../../assets/señales.webp';
import posicionImg from '../../assets/posicion.webp';
import herramientasImg from '../../assets/herramientas.avif';
import documentosImg from '../../assets/documentos.webp';

const sections = [
  {
    id: 'normas',
    step: '01',
    title: 'Normas Generales',
    subtitle: 'Ley 769, equipamiento y restricciones',
    icon: Shield,
  },
  {
    id: 'senales',
    step: '02',
    title: 'Señales de Tránsito',
    subtitle: 'Reglamentarias, preventivas e informativas',
    icon: AlertTriangle,
  },
  {
    id: 'defensiva',
    step: '03',
    title: 'Conducción Defensiva',
    subtitle: 'Postura, frenado, curvas y clima',
    icon: Eye,
  },
  {
    id: 'mantenimiento',
    step: '04',
    title: 'Mantenimiento',
    subtitle: 'Inspección diaria, periódica y alertas',
    icon: Wrench,
  },
  {
    id: 'licencias',
    step: '05',
    title: 'Licencias y Documentos',
    subtitle: 'Categorías A1, A2 y porte obligatorio',
    icon: BookOpen,
  },
  {
    id: 'infracciones',
    step: '06',
    title: 'Infracciones Comunes',
    subtitle: 'Faltas frecuentes y sanciones legales',
    icon: XCircle,
  },
];

function EditorialFigure({ src, alt, caption, compact = false }) {
  return (
    <figure className="overflow-hidden rounded-2xl border border-border/70 bg-surface/80 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.05)]">
      <div className="relative overflow-hidden bg-surface-elevated/50">
        <img
          src={src}
          alt={alt}
          loading="lazy"
          decoding="async"
          className={cn(
            'w-full object-cover transition-transform duration-500 hover:scale-[1.02]',
            compact ? 'h-56 sm:h-64' : 'h-60 sm:h-72 lg:h-80'
          )}
        />
      </div>
      <figcaption className="flex items-center justify-between gap-3 border-t border-border/60 px-4 py-2.5 text-xs text-muted-foreground">
        <span>{caption}</span>
        <span className="shrink-0 font-medium text-primary/90">Colombia</span>
      </figcaption>
    </figure>
  );
}

export default function TeoriaMoto() {
  const [activeSection, setActiveSection] = useState(0);
  const contentTopRef = useRef(null);

  const handleChangeSection = (index) => {
    setActiveSection(index);
    if (contentTopRef.current) {
      const y = contentTopRef.current.getBoundingClientRect().top + window.scrollY - 96;
      window.scrollTo({ top: Math.max(0, y), behavior: 'smooth' });
    }
  };

  const currentMeta = sections[activeSection];

  return (
    <div ref={contentTopRef} className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
      {/* Índice de navegación: horizontal en móvil, sidebar sticky en desktop */}
      <aside className="lg:sticky lg:top-24 lg:col-span-4 xl:col-span-3">
        <div className="rounded-2xl border border-border/70 bg-surface/80 p-3 backdrop-blur-md shadow-[inset_0_1px_0_0_rgba(255,255,255,0.05)]">
          <div className="mb-2 hidden px-3 pt-1 lg:block">
            <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-muted-foreground">
              Temario Motocicleta
            </p>
            <p className="mt-0.5 text-xs text-muted-foreground tabular-nums">
              Módulo {activeSection + 1} de {sections.length}
            </p>
          </div>

          <nav
            aria-label="Secciones de teoría para motocicleta"
            className="flex gap-1.5 overflow-x-auto pb-1 lg:flex-col lg:overflow-visible lg:pb-0"
          >
            {sections.map((section, index) => {
              const Icon = section.icon;
              const isActive = activeSection === index;
              return (
                <button
                  key={section.id}
                  type="button"
                  onClick={() => handleChangeSection(index)}
                  aria-current={isActive ? 'step' : undefined}
                  className={cn(
                    'group relative flex min-h-11 shrink-0 items-center gap-3 rounded-xl px-3.5 py-2.5 text-left transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 lg:w-full',
                    isActive
                      ? 'bg-primary/12 text-foreground ring-1 ring-inset ring-primary/35'
                      : 'text-muted-foreground hover:bg-surface-elevated/80 hover:text-foreground'
                  )}
                >
                  <div
                    className={cn(
                      'flex size-8 shrink-0 items-center justify-center rounded-lg border text-xs font-semibold transition-colors',
                      isActive
                        ? 'border-primary/40 bg-primary text-primary-foreground'
                        : 'border-border/80 bg-surface-elevated text-muted-foreground group-hover:text-foreground'
                    )}
                  >
                    <Icon className="size-4" aria-hidden="true" />
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <span className="text-[11px] font-semibold tabular-nums text-primary">
                        {section.step}
                      </span>
                      <span className="truncate text-sm font-medium">
                        {section.title}
                      </span>
                    </div>
                    <p className="hidden truncate text-xs text-muted-foreground lg:block">
                      {section.subtitle}
                    </p>
                  </div>
                </button>
              );
            })}
          </nav>

          {/* Barra de progreso del temario */}
          <div className="mt-3 hidden border-t border-border/60 px-3 pt-3 lg:block">
            <div className="flex items-center justify-between text-xs text-muted-foreground">
              <span>Progreso de lectura</span>
              <span className="font-medium text-foreground tabular-nums">
                {Math.round(((activeSection + 1) / sections.length) * 100)}%
              </span>
            </div>
            <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-surface-elevated">
              <div
                className="h-full rounded-full bg-primary transition-all duration-300"
                style={{ width: `${((activeSection + 1) / sections.length) * 100}%` }}
              />
            </div>
          </div>
        </div>
      </aside>

      {/* Panel principal de contenido */}
      <div className="min-w-0 lg:col-span-8 xl:col-span-9">
        <AnimatePresence mode="wait">
          <motion.article
            key={currentMeta.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-8"
          >
            {/* 01. NORMAS GENERALES */}
            {activeSection === 0 && (
              <>
                <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center">
                  <div className="space-y-4 lg:col-span-7">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary ring-1 ring-inset ring-primary/25">
                      <span className="size-1.5 rounded-full bg-current" />
                      Módulo 01 • Marco Normativo
                    </span>
                    <h2 className="text-2xl font-semibold tracking-[-0.02em] text-foreground sm:text-3xl">
                      Normas Generales para Motociclistas
                    </h2>
                    <p className="max-w-prose text-sm leading-relaxed text-muted-foreground sm:text-base">
                      En Colombia, la conducción de motocicletas está regulada por el{' '}
                      <span className="font-medium text-foreground">
                        Código Nacional de Tránsito (Ley 769 de 2002
                      </span>{' '}
                      y sus modificaciones). Conocer estos deberes protege tu integridad y la de los demás actores viales.
                    </p>
                  </div>

                  <div className="lg:col-span-5">
                    <EditorialFigure
                      src={conductorImg}
                      alt="Motociclista con equipo de protección reglamentario"
                      caption="Seguridad vial y equipamiento en motocicleta"
                      compact
                    />
                  </div>
                </div>

                {/* Equipamiento Obligatorio */}
                <section className="rounded-2xl border border-border/70 bg-surface/80 p-5 sm:p-6 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.05)]">
                  <div className="mb-5 flex items-center justify-between gap-3">
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-primary">
                        Protección personal
                      </p>
                      <h3 className="mt-1 text-lg font-semibold tracking-tight text-foreground">
                        Equipamiento Obligatorio
                      </h3>
                    </div>
                    <CheckCircle2 className="size-5 text-primary" aria-hidden="true" />
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                    <div className="rounded-xl border border-border/60 bg-surface-elevated/60 p-4">
                      <span className="text-[11px] font-semibold uppercase tracking-wider text-primary tabular-nums">
                        NTC 4533 / DOT
                      </span>
                      <h4 className="mt-1.5 text-sm font-semibold text-foreground">
                        Casco Certificado
                      </h4>
                      <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
                        Obligatorio para conductor y acompañante, correctamente abrochado en todo momento.
                      </p>
                    </div>

                    <div className="rounded-xl border border-border/60 bg-surface-elevated/60 p-4">
                      <span className="text-[11px] font-semibold uppercase tracking-wider text-primary tabular-nums">
                        6:00 PM – 6:00 AM
                      </span>
                      <h4 className="mt-1.5 text-sm font-semibold text-foreground">
                        Prendas Reflectivas
                      </h4>
                      <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
                        Chaleco o bandas reflectivas exigidas en horario nocturno o condiciones de baja visibilidad.
                      </p>
                    </div>

                    <div className="rounded-xl border border-border/60 bg-surface-elevated/60 p-4">
                      <span className="text-[11px] font-semibold uppercase tracking-wider text-primary tabular-nums">
                        24 Horas
                      </span>
                      <h4 className="mt-1.5 text-sm font-semibold text-foreground">
                        Sistema de Luces
                      </h4>
                      <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
                        Luz delantera encendida permanentemente; luz trasera y direccionales operativas.
                      </p>
                    </div>
                  </div>
                </section>

                {/* Restricciones por ciudades + Libro */}
                <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
                  <section className="rounded-2xl border border-border/70 bg-surface/80 p-5 sm:p-6 lg:col-span-7 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.05)]">
                    <div className="mb-4 flex items-center gap-2.5">
                      <MapPin className="size-5 text-primary" aria-hidden="true" />
                      <h3 className="text-lg font-semibold tracking-tight text-foreground">
                        Restricciones Especiales por Ciudad
                      </h3>
                    </div>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div className="rounded-xl border border-border/60 bg-surface-elevated/50 p-4">
                        <h4 className="text-sm font-semibold text-foreground">Bogotá</h4>
                        <ul className="mt-2.5 space-y-2 text-xs text-muted-foreground">
                          <li className="flex items-start gap-2">
                            <span className="mt-1 size-1.5 shrink-0 rounded-full bg-primary" />
                            <span>Regulación de acompañante según normativa distrital vigente.</span>
                          </li>
                          <li className="flex items-start gap-2">
                            <span className="mt-1 size-1.5 shrink-0 rounded-full bg-primary" />
                            <span className="tabular-nums">Restricción nocturna (11:00 PM – 4:00 AM).</span>
                          </li>
                          <li className="flex items-start gap-2">
                            <span className="mt-1 size-1.5 shrink-0 rounded-full bg-primary" />
                            <span>Prohibición de tránsito por carriles de TransMilenio y ciclorrutas.</span>
                          </li>
                          <li className="flex items-start gap-2">
                            <span className="mt-1 size-1.5 shrink-0 rounded-full bg-primary" />
                            <span>Pico y placa según último dígito de la placa.</span>
                          </li>
                        </ul>
                      </div>

                      <div className="rounded-xl border border-border/60 bg-surface-elevated/50 p-4">
                        <h4 className="text-sm font-semibold text-foreground">Medellín</h4>
                        <ul className="mt-2.5 space-y-2 text-xs text-muted-foreground">
                          <li className="flex items-start gap-2">
                            <span className="mt-1 size-1.5 shrink-0 rounded-full bg-primary" />
                            <span>Restricción de acompañante en zonas delimitadas.</span>
                          </li>
                          <li className="flex items-start gap-2">
                            <span className="mt-1 size-1.5 shrink-0 rounded-full bg-primary" />
                            <span>Prohibición en corredores exclusivos del Metro.</span>
                          </li>
                          <li className="flex items-start gap-2">
                            <span className="mt-1 size-1.5 shrink-0 rounded-full bg-primary" />
                            <span>Zonas de control especial en el centro de la ciudad.</span>
                          </li>
                          <li className="flex items-start gap-2">
                            <span className="mt-1 size-1.5 shrink-0 rounded-full bg-primary" />
                            <span>Controles operativos en puentes e intercambiadores.</span>
                          </li>
                        </ul>
                      </div>
                    </div>
                  </section>

                  <div className="lg:col-span-5">
                    <EditorialFigure
                      src={libroImg}
                      alt="Código Nacional de Tránsito de Colombia"
                      caption="Código Nacional de Tránsito Terrestre"
                      compact
                    />
                  </div>
                </div>

                {/* Resumen de documentos */}
                <section className="rounded-2xl border border-primary/25 bg-primary/4 p-5 sm:p-6">
                  <h3 className="text-base font-semibold text-foreground">
                    Documentos que siempre debes portar
                  </h3>
                  <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
                    {[
                      { icon: BookOpen, title: 'Licencia A1 / A2', desc: 'Vigente según cilindraje' },
                      { icon: Shield, title: 'SOAT', desc: 'Seguro obligatorio activo' },
                      { icon: Users, title: 'Cédula', desc: 'Documento de identidad' },
                      { icon: Wrench, title: 'Tecno-mecánica', desc: 'Certificado CDA vigente' },
                    ].map(({ icon: ItemIcon, title, desc }) => (
                      <div
                        key={title}
                        className="rounded-xl border border-border/60 bg-surface/90 p-3.5"
                      >
                        <div className="flex size-8 items-center justify-center rounded-lg bg-primary/15 text-primary">
                          <ItemIcon className="size-4" aria-hidden="true" />
                        </div>
                        <h4 className="mt-2.5 text-sm font-semibold text-foreground">{title}</h4>
                        <p className="mt-0.5 text-xs text-muted-foreground">{desc}</p>
                      </div>
                    ))}
                  </div>
                </section>
              </>
            )}

            {/* 02. SEÑALES DE TRÁNSITO */}
            {activeSection === 1 && (
              <>
                <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center">
                  <div className="space-y-4 lg:col-span-7">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary ring-1 ring-inset ring-primary/25">
                      <span className="size-1.5 rounded-full bg-current" />
                      Módulo 02 • Lenguaje Vial
                    </span>
                    <h2 className="text-2xl font-semibold tracking-[-0.02em] text-foreground sm:text-3xl">
                      Señales de Tránsito
                    </h2>
                    <p className="max-w-prose text-sm leading-relaxed text-muted-foreground sm:text-base">
                      Las señales verticales y horizontales regulan la circulación, advierten riesgos y orientan en la ruta. Su cumplimiento es obligatorio para todos los usuarios de la vía.
                    </p>
                  </div>

                  <div className="lg:col-span-5">
                    <EditorialFigure
                      src={señalesImg}
                      alt="Señalización vial en carretera colombiana"
                      caption="Clasificación oficial de señales de tránsito"
                      compact
                    />
                  </div>
                </div>

                {/* 3 categorías con estilo soft-tinted */}
                <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
                  {/* Reglamentarias */}
                  <section className="rounded-2xl border border-border/70 bg-surface/80 p-5 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.05)]">
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-red-500/10 px-2.5 py-0.5 text-xs font-medium text-red-600 dark:text-red-400 ring-1 ring-inset ring-red-500/20">
                        <span className="size-1.5 rounded-full bg-current" />
                        Obligatorias
                      </span>
                      <XCircle className="size-4 text-red-500 dark:text-red-400" />
                    </div>
                    <h3 className="mt-3 text-base font-semibold text-foreground">
                      Señales Reglamentarias
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
                      Indican prohibiciones o restricciones. Desobedecerlas constituye infracción de tránsito.
                    </p>
                    <div className="mt-4 space-y-2">
                      {[
                        { name: 'PARE (SR-01)', detail: 'Detención total obligatoria antes de la línea.' },
                        { name: 'Ceda el Paso (SR-02)', detail: 'Prioridad absoluta a vehículos de la vía principal.' },
                        { name: 'Prohibido Adelantar', detail: 'Tramo sin visibilidad o de alto riesgo.' },
                        { name: 'Velocidad Máxima', detail: 'Límite legal permitido en el corredor.' },
                      ].map((item) => (
                        <div key={item.name} className="rounded-xl border border-border/50 bg-surface-elevated/60 p-3">
                          <h4 className="text-xs font-semibold text-foreground">{item.name}</h4>
                          <p className="mt-0.5 text-xs text-muted-foreground">{item.detail}</p>
                        </div>
                      ))}
                    </div>
                  </section>

                  {/* Preventivas */}
                  <section className="rounded-2xl border border-border/70 bg-surface/80 p-5 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.05)]">
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-500/10 px-2.5 py-0.5 text-xs font-medium text-amber-600 dark:text-amber-400 ring-1 ring-inset ring-amber-500/20">
                        <span className="size-1.5 rounded-full bg-current" />
                        Advertencia
                      </span>
                      <AlertTriangle className="size-4 text-amber-500 dark:text-amber-400" />
                    </div>
                    <h3 className="mt-3 text-base font-semibold text-foreground">
                      Señales Preventivas
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
                      Alertan con anticipación sobre peligros o cambios en las condiciones de la vía.
                    </p>
                    <div className="mt-4 space-y-2">
                      {[
                        { name: 'Curva Peligrosa', detail: 'Reducir velocidad antes de ingresar al giro.' },
                        { name: 'Pendiente Pronunciada', detail: 'Descenso o ascenso fuerte; usar freno motor.' },
                        { name: 'Cruce de Peatones', detail: 'Zona escolar o de alta afluencia peatonal.' },
                        { name: 'Zona de Derrumbes', detail: 'Posible caída de rocas o material en la calzada.' },
                      ].map((item) => (
                        <div key={item.name} className="rounded-xl border border-border/50 bg-surface-elevated/60 p-3">
                          <h4 className="text-xs font-semibold text-foreground">{item.name}</h4>
                          <p className="mt-0.5 text-xs text-muted-foreground">{item.detail}</p>
                        </div>
                      ))}
                    </div>
                  </section>

                  {/* Informativas */}
                  <section className="rounded-2xl border border-border/70 bg-surface/80 p-5 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.05)]">
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-sky-500/10 px-2.5 py-0.5 text-xs font-medium text-sky-600 dark:text-sky-400 ring-1 ring-inset ring-sky-500/20">
                        <span className="size-1.5 rounded-full bg-current" />
                        Orientación
                      </span>
                      <Info className="size-4 text-sky-500 dark:text-sky-400" />
                    </div>
                    <h3 className="mt-3 text-base font-semibold text-foreground">
                      Señales Informativas
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
                      Guían al conductor sobre destinos, distancias, nomenclatura y servicios cercanos.
                    </p>
                    <div className="mt-4 space-y-2">
                      {[
                        { name: 'Destinos y Direcciones', detail: 'Ubicación de municipios y salidas viales.' },
                        { name: 'Servicios en la Vía', detail: 'Hospitales, estaciones de servicio y auxilio.' },
                        { name: 'Postes de Referencia', detail: 'Kilometraje exacto del corredor nacional.' },
                        { name: 'Rutas Alternas', detail: 'Desvíos habilitados y corredores opcionales.' },
                      ].map((item) => (
                        <div key={item.name} className="rounded-xl border border-border/50 bg-surface-elevated/60 p-3">
                          <h4 className="text-xs font-semibold text-foreground">{item.name}</h4>
                          <p className="mt-0.5 text-xs text-muted-foreground">{item.detail}</p>
                        </div>
                      ))}
                    </div>
                  </section>
                </div>

                {/* Recordatorio Legal */}
                <div className="flex items-start gap-3.5 rounded-2xl border border-primary/30 bg-primary/5 p-5">
                  <Shield className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden="true" />
                  <div>
                    <h3 className="text-sm font-semibold text-foreground">Recordatorio Legal</h3>
                    <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                      El desconocimiento de las señales de tránsito <strong className="font-medium text-foreground">no exime de su cumplimiento</strong>. Es deber de todo conductor identificar y acatar la señalización vial.
                    </p>
                  </div>
                </div>
              </>
            )}

            {/* 03. CONDUCCIÓN DEFENSIVA */}
            {activeSection === 2 && (
              <>
                <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center">
                  <div className="space-y-4 lg:col-span-7">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary ring-1 ring-inset ring-primary/25">
                      <span className="size-1.5 rounded-full bg-current" />
                      Módulo 03 • Prevención Activa
                    </span>
                    <h2 className="text-2xl font-semibold tracking-[-0.02em] text-foreground sm:text-3xl">
                      Técnicas de Conducción Defensiva
                    </h2>
                    <p className="max-w-prose text-sm leading-relaxed text-muted-foreground sm:text-base">
                      Conducir a la defensiva consiste en anticipar maniobras imprevistas de otros actores viales y gestionar el espacio y la velocidad para evitar siniestros.
                    </p>
                  </div>

                  <div className="lg:col-span-5">
                    <EditorialFigure
                      src={posicionImg}
                      alt="Postura ergonómica correcta en motocicleta"
                      caption="Posición corporal y control visual del conductor"
                      compact
                    />
                  </div>
                </div>

                {/* Principios y Postura */}
                <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                  <section className="rounded-2xl border border-border/70 bg-surface/80 p-5 sm:p-6">
                    <h3 className="text-base font-semibold text-foreground">
                      Principios Fundamentales
                    </h3>
                    <div className="mt-4 space-y-4">
                      {[
                        {
                          icon: Eye,
                          title: 'Visibilidad Constante',
                          desc: 'Evita ubicarte en puntos ciegos de buses y camiones; usa luces y prendas visibles.',
                        },
                        {
                          icon: Clock,
                          title: 'Anticipación',
                          desc: 'Escanea intersecciones, peatones y vehículos detenidos con varios segundos de ventaja.',
                        },
                        {
                          icon: Shield,
                          title: 'Colchón de Seguridad',
                          desc: 'Conserva distancia frontal y lateral para maniobrar ante frenadas repentinas.',
                        },
                      ].map(({ icon: PrincipleIcon, title, desc }) => (
                        <div key={title} className="flex items-start gap-3">
                          <div className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-lg bg-primary/12 text-primary">
                            <PrincipleIcon className="size-4" aria-hidden="true" />
                          </div>
                          <div>
                            <h4 className="text-sm font-semibold text-foreground">{title}</h4>
                            <p className="mt-0.5 text-xs leading-relaxed text-muted-foreground">{desc}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </section>

                  <section className="rounded-2xl border border-border/70 bg-surface/80 p-5 sm:p-6">
                    <h3 className="text-base font-semibold text-foreground">
                      Ergonomía y Control Visual
                    </h3>
                    <div className="mt-4 space-y-3">
                      <div className="rounded-xl border border-border/50 bg-surface-elevated/60 p-4">
                        <h4 className="text-xs font-semibold uppercase tracking-wider text-primary">
                          Postura Corporal
                        </h4>
                        <ul className="mt-2 space-y-1.5 text-xs text-muted-foreground">
                          <li>• Espalda erguida y rodillas sujetando ligeramente el tanque.</li>
                          <li>• Brazos relajados con semiflexión en los codos.</li>
                          <li>• Ambas manos sobre el manillar y pies apoyados en los posapiés.</li>
                        </ul>
                      </div>
                      <div className="rounded-xl border border-border/50 bg-surface-elevated/60 p-4">
                        <h4 className="text-xs font-semibold uppercase tracking-wider text-primary">
                          Control Visual
                        </h4>
                        <ul className="mt-2 space-y-1.5 text-xs text-muted-foreground">
                          <li>• Mirada proyectada lejos hacia la trayectoria, nunca al suelo.</li>
                          <li>• Revisión frecuente de espejos retrovisores y giro rápido de cabeza.</li>
                        </ul>
                      </div>
                    </div>
                  </section>
                </div>

                {/* 3 técnicas clave */}
                <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                  {[
                    {
                      title: 'Frenado Seguro',
                      items: [
                        { label: 'Reparto progresivo', value: '70% delantero / 30% trasero' },
                        { label: 'Control de tracción', value: 'Presión gradual sin bloquear ruedas' },
                        { label: 'Regla de seguimiento', value: 'Mínimo 3 segundos de distancia' },
                      ],
                    },
                    {
                      title: 'Toma de Curvas',
                      items: [
                        { label: 'Antes del giro', value: 'Reducir velocidad en línea recta' },
                        { label: 'Trazo estable', value: 'Inclinación progresiva mirando la salida' },
                        { label: 'Salida de curva', value: 'Aceleración suave al enderezar' },
                      ],
                    },
                    {
                      title: 'Puntos Ciegos y Adelantamientos',
                      items: [
                        { label: 'Ubicación en carril', value: 'Tercio visible en espejos del vehículo' },
                        { label: 'Cambio de carril', value: 'Espejo, direccional y verificación' },
                        { label: 'Rebase seguro', value: 'Solo por la izquierda y en zona permitida' },
                      ],
                    },
                  ].map((block) => (
                    <section
                      key={block.title}
                      className="rounded-2xl border border-border/70 bg-surface/80 p-5"
                    >
                      <h3 className="text-base font-semibold text-foreground">{block.title}</h3>
                      <div className="mt-3.5 space-y-2.5">
                        {block.items.map((item) => (
                          <div
                            key={item.label}
                            className="rounded-xl border border-border/50 bg-surface-elevated/50 p-3"
                          >
                            <p className="text-xs font-semibold text-primary">{item.label}</p>
                            <p className="mt-0.5 text-xs text-muted-foreground tabular-nums">
                              {item.value}
                            </p>
                          </div>
                        ))}
                      </div>
                    </section>
                  ))}
                </div>

                {/* Condiciones especiales */}
                <section className="rounded-2xl border border-border/70 bg-surface/80 p-5 sm:p-6">
                  <h3 className="text-base font-semibold text-foreground">
                    Conducción en Condiciones Especiales
                  </h3>
                  <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    {[
                      {
                        title: 'Lluvia y Calzada Húmeda',
                        tips: [
                          'Reducir velocidad entre 20% y 30%',
                          'Duplicar distancia de frenado',
                          'Evitar pintura vial y tapas metálicas',
                        ],
                      },
                      {
                        title: 'Conducción Nocturna',
                        tips: [
                          'Prenda reflectiva obligatoria',
                          'Verificar alineación de farola',
                          'Evitar encandilamiento con luces altas',
                        ],
                      },
                      {
                        title: 'Niebla Densa',
                        tips: [
                          'Circular con luz baja encendida',
                          'Guiarse por la demarcación lateral',
                          'No realizar adelantamientos',
                        ],
                      },
                      {
                        title: 'Tráfico Congestionado',
                        tips: [
                          'Evitar zigzaguear entre vehículos',
                          'Respetar pasos peatonales y cebras',
                          'Mantener dedos listos en el freno',
                        ],
                      },
                    ].map((cond) => (
                      <div
                        key={cond.title}
                        className="rounded-xl border border-border/60 bg-surface-elevated/50 p-4"
                      >
                        <h4 className="text-sm font-semibold text-foreground">{cond.title}</h4>
                        <ul className="mt-2.5 space-y-1.5 text-xs text-muted-foreground tabular-nums">
                          {cond.tips.map((tip) => (
                            <li key={tip}>• {tip}</li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </section>
              </>
            )}

            {/* 04. MANTENIMIENTO */}
            {activeSection === 3 && (
              <>
                <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center">
                  <div className="space-y-4 lg:col-span-7">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary ring-1 ring-inset ring-primary/25">
                      <span className="size-1.5 rounded-full bg-current" />
                      Módulo 04 • Seguridad Mecánica
                    </span>
                    <h2 className="text-2xl font-semibold tracking-[-0.02em] text-foreground sm:text-3xl">
                      Mantenimiento Preventivo
                    </h2>
                    <p className="max-w-prose text-sm leading-relaxed text-muted-foreground sm:text-base">
                      Una inspección pre-operacional de <span className="font-medium text-foreground tabular-nums">5 minutos</span> antes de iniciar la marcha previene fallas mecánicas críticas y prolonga la vida útil de tu motocicleta.
                    </p>
                  </div>

                  <div className="lg:col-span-5">
                    <EditorialFigure
                      src={herramientasImg}
                      alt="Herramientas básicas de mantenimiento para motocicleta"
                      caption="Inspección mecánica preventiva"
                      compact
                    />
                  </div>
                </div>

                {/* Checklist diario */}
                <section className="rounded-2xl border border-border/70 bg-surface/80 p-5 sm:p-6">
                  <h3 className="text-base font-semibold text-foreground">
                    Revisión Pre-operacional Diaria
                  </h3>
                  <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {[
                      {
                        icon: Eye,
                        title: 'Luces y Señales',
                        checks: ['Farola delantera', 'Luz trasera y stop', 'Direccionales y pito'],
                      },
                      {
                        icon: Shield,
                        title: 'Sistema de Frenos',
                        checks: ['Firmeza en manigueta y pedal', 'Sin ruidos metálicos', 'Nivel de líquido de frenos'],
                      },
                      {
                        icon: Wrench,
                        title: 'Llantas',
                        checks: ['Presión recomendada (PSI)', 'Profundidad de labrado', 'Sin cortes ni objetos incrustados'],
                      },
                      {
                        icon: Clock,
                        title: 'Kit de Arrastre',
                        checks: ['Holgura adecuada de cadena', 'Lubricación limpia', 'Dientes de piñones sin desgaste'],
                      },
                      {
                        icon: AlertTriangle,
                        title: 'Niveles y Fluidos',
                        checks: ['Nivel de aceite de motor', 'Refrigerante (si aplica)', 'Sin fugas bajo el cárter'],
                      },
                      {
                        icon: Users,
                        title: 'Mandos y Espejos',
                        checks: ['Espejos limpios y ajustados', 'Giro libre del manillar', 'Acelerador con retorno suave'],
                      },
                    ].map(({ icon: CheckIcon, title, checks }) => (
                      <div
                        key={title}
                        className="rounded-xl border border-border/60 bg-surface-elevated/50 p-4"
                      >
                        <div className="flex items-center gap-2.5">
                          <div className="flex size-7 items-center justify-center rounded-lg bg-primary/15 text-primary">
                            <CheckIcon className="size-4" aria-hidden="true" />
                          </div>
                          <h4 className="text-sm font-semibold text-foreground">{title}</h4>
                        </div>
                        <ul className="mt-3 space-y-1.5 text-xs text-muted-foreground">
                          {checks.map((item) => (
                            <li key={item} className="flex items-center gap-2">
                              <CheckCircle2 className="size-3.5 shrink-0 text-safe" aria-hidden="true" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </section>

                {/* Mantenimiento semanal y mensual */}
                <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                  <section className="rounded-2xl border border-border/70 bg-surface/80 p-5 sm:p-6">
                    <span className="text-[11px] font-semibold uppercase tracking-[0.08em] text-primary">
                      Cada 7 días
                    </span>
                    <h3 className="mt-1 text-base font-semibold text-foreground">
                      Mantenimiento Semanal
                    </h3>
                    <div className="mt-4 space-y-3">
                      <div className="rounded-xl border border-border/50 bg-surface-elevated/50 p-3.5">
                        <h4 className="text-sm font-semibold text-foreground">Limpieza e Inspección</h4>
                        <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                          Retira barro o grasa acumulada, revisa tornillería visible y comprueba el estado del filtro de aire.
                        </p>
                      </div>
                      <div className="rounded-xl border border-border/50 bg-surface-elevated/50 p-3.5">
                        <h4 className="text-sm font-semibold text-foreground">Lubricación de Cadena</h4>
                        <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                          Limpia la cadena en frío y aplica lubricante específico girando la rueda manualmente.
                        </p>
                      </div>
                    </div>
                  </section>

                  <section className="rounded-2xl border border-border/70 bg-surface/80 p-5 sm:p-6">
                    <span className="text-[11px] font-semibold uppercase tracking-[0.08em] text-primary">
                      Según kilometraje
                    </span>
                    <h3 className="mt-1 text-base font-semibold text-foreground">
                      Mantenimiento Mensual
                    </h3>
                    <div className="mt-4 space-y-3">
                      <div className="rounded-xl border border-border/50 bg-surface-elevated/50 p-3.5">
                        <h4 className="text-sm font-semibold text-foreground">Aceite y Filtro</h4>
                        <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                          Verifica viscosidad, color y nivel; reemplaza según el manual del fabricante.
                        </p>
                      </div>
                      <div className="rounded-xl border border-border/50 bg-surface-elevated/50 p-3.5">
                        <h4 className="text-sm font-semibold text-foreground">Desgaste de Frenos</h4>
                        <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                          Comprueba el espesor de pastillas o bandas y purga el sistema hidráulico si pierde presión.
                        </p>
                      </div>
                    </div>
                  </section>
                </div>

                {/* Señales de alerta */}
                <section className="rounded-2xl border border-red-500/25 bg-red-500/4 p-5 sm:p-6">
                  <div className="flex items-center gap-2.5 text-red-600 dark:text-red-400">
                    <AlertTriangle className="size-5" aria-hidden="true" />
                    <h3 className="text-base font-semibold">
                      Señales de Alerta — Revisión Inmediata
                    </h3>
                  </div>
                  <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
                    {[
                      { title: 'Ruidos Anómalos', desc: 'Chirridos al frenar, golpeteos metálicos en motor o chasquidos en la cadena.' },
                      { title: 'Sobrecalentamiento', desc: 'Testigo de temperatura activo, vapor en radiador o pérdida súbita de fuerza.' },
                      { title: 'Vibraciones Inusuales', desc: 'Inestabilidad en el manillar al frenar o pérdida de trayectoria en curvas.' },
                    ].map((alert) => (
                      <div key={alert.title} className="rounded-xl border border-red-500/20 bg-surface/90 p-3.5">
                        <h4 className="text-sm font-semibold text-foreground">{alert.title}</h4>
                        <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{alert.desc}</p>
                      </div>
                    ))}
                  </div>
                </section>
              </>
            )}

            {/* 05. LICENCIAS Y DOCUMENTOS */}
            {activeSection === 4 && (
              <>
                <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center">
                  <div className="space-y-4 lg:col-span-7">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary ring-1 ring-inset ring-primary/25">
                      <span className="size-1.5 rounded-full bg-current" />
                      Módulo 05 • Trámites y Porte Legal
                    </span>
                    <h2 className="text-2xl font-semibold tracking-[-0.02em] text-foreground sm:text-3xl">
                      Licencias y Documentación
                    </h2>
                    <p className="max-w-prose text-sm leading-relaxed text-muted-foreground sm:text-base">
                      Conoce las categorías habilitadas para motocicleta en Colombia y los documentos vigentes exigidos en cualquier puesto de control.
                    </p>
                  </div>

                  <div className="lg:col-span-5">
                    <EditorialFigure
                      src={documentosImg}
                      alt="Documentos legales de tránsito en Colombia"
                      caption="Documentación obligatoria del vehículo y conductor"
                      compact
                    />
                  </div>
                </div>

                {/* Categorías A1 y A2 */}
                <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                  <section className="rounded-2xl border border-border/70 bg-surface/80 p-5 sm:p-6">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="text-lg font-semibold text-foreground">Categoría A1</h3>
                      <span className="rounded-full bg-primary/15 px-3 py-1 text-xs font-semibold text-primary tabular-nums">
                        Hasta 125 cc
                      </span>
                    </div>
                    <p className="mt-2 text-xs text-muted-foreground">
                      Habilita la conducción de motocicletas con cilindraje igual o inferior a 125 centímetros cúbicos.
                    </p>
                    <ul className="mt-4 space-y-2.5 text-xs text-muted-foreground">
                      {[
                        'Edad mínima: 16 años cumplidos (con autorización de padres si es menor de edad).',
                        'Certificado de aptitud en conducción (20 horas teóricas y 20 prácticas).',
                        'Examen físico, mental y de coordinación motriz en CRC autorizado.',
                        'Aprobación de evaluación teórico-práctica e inscripción en el RUNT.',
                      ].map((req) => (
                        <li key={req} className="flex items-start gap-2">
                          <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-safe" aria-hidden="true" />
                          <span>{req}</span>
                        </li>
                      ))}
                    </ul>
                  </section>

                  <section className="rounded-2xl border border-border/70 bg-surface/80 p-5 sm:p-6">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="text-lg font-semibold text-foreground">Categoría A2</h3>
                      <span className="rounded-full bg-primary/15 px-3 py-1 text-xs font-semibold text-primary tabular-nums">
                        Más de 125 cc
                      </span>
                    </div>
                    <p className="mt-2 text-xs text-muted-foreground">
                      Autoriza conducir motocicletas, motociclos y mototriciclos de cualquier cilindraje.
                    </p>
                    <ul className="mt-4 space-y-2.5 text-xs text-muted-foreground">
                      {[
                        'Edad mínima: 18 años cumplidos con cédula de ciudadanía.',
                        'Curso de formación o recategorización en centro de enseñanza avalado.',
                        'Certificado médico psicosensométrico vigente en RUNT.',
                        'Examen práctico en motocicleta de cilindraje superior a 125 cc.',
                      ].map((req) => (
                        <li key={req} className="flex items-start gap-2">
                          <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-safe" aria-hidden="true" />
                          <span>{req}</span>
                        </li>
                      ))}
                    </ul>
                  </section>
                </div>

                {/* 4 Documentos detallados */}
                <section className="rounded-2xl border border-border/70 bg-surface/80 p-5 sm:p-6">
                  <h3 className="text-base font-semibold text-foreground">
                    Verificación de Documentos Obligatorios
                  </h3>
                  <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    {[
                      {
                        icon: BookOpen,
                        title: 'Licencia de Conducción',
                        points: ['Vigente en RUNT', 'Categoría acorde al cilindraje', 'Sin suspensiones activas'],
                      },
                      {
                        icon: Shield,
                        title: 'SOAT Vigente',
                        points: ['Cobertura de atención médica', 'Placa y datos correctos', 'Verificable digitalmente'],
                      },
                      {
                        icon: FileCheck2,
                        title: 'Licencia de Tránsito',
                        points: ['Acredita propiedad', 'Número de motor y chasis', 'Traspaso actualizado'],
                      },
                      {
                        icon: Wrench,
                        title: 'Técnico-Mecánica',
                        points: ['Expedida por CDA autorizado', 'Vigencia anual', 'Emisiones y frenos aprobados'],
                      },
                    ].map(({ icon: DocIcon, title, points }) => (
                      <div key={title} className="rounded-xl border border-border/60 bg-surface-elevated/50 p-4">
                        <div className="flex size-8 items-center justify-center rounded-lg bg-primary/15 text-primary">
                          <DocIcon className="size-4" aria-hidden="true" />
                        </div>
                        <h4 className="mt-3 text-sm font-semibold text-foreground">{title}</h4>
                        <ul className="mt-2 space-y-1 text-xs text-muted-foreground">
                          {points.map((pt) => (
                            <li key={pt}>✓ {pt}</li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </section>
              </>
            )}

            {/* 06. INFRACCIONES COMUNES */}
            {activeSection === 5 && (
              <>
                <div className="space-y-3">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary ring-1 ring-inset ring-primary/25">
                    <span className="size-1.5 rounded-full bg-current" />
                    Módulo 06 • Régimen Sancionatorio
                  </span>
                  <h2 className="text-2xl font-semibold tracking-[-0.02em] text-foreground sm:text-3xl">
                    Infracciones Comunes y Consecuencias
                  </h2>
                  <p className="max-w-prose text-sm leading-relaxed text-muted-foreground sm:text-base">
                    Identifica las conductas que generan mayor siniestralidad y las medidas administrativas que conllevan en Colombia.
                  </p>
                </div>

                <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
                  <section className="rounded-2xl border border-border/70 bg-surface/80 p-5 sm:p-6 lg:col-span-7">
                    <h3 className="text-base font-semibold text-foreground">
                      Faltas de Mayor Frecuencia
                    </h3>
                    <div className="mt-4 space-y-3">
                      {[
                        {
                          code: 'C.29',
                          title: 'Exceso de velocidad',
                          desc: 'Superar los límites urbanos o en carretera reduce drásticamente el tiempo de reacción.',
                        },
                        {
                          code: 'C.24',
                          title: 'Conducir sin casco reglamentario',
                          desc: 'No portar el casco certificado o llevarlo desabrochado acarrea multa e inmovilización.',
                        },
                        {
                          code: 'D.02',
                          title: 'Circular sin SOAT vigente',
                          desc: 'Conlleva sanción económica severa e inmovilización inmediata del vehículo.',
                        },
                        {
                          code: 'D.04',
                          title: 'No respetar señales o semáforos',
                          desc: 'Omitir señales de PARE o cruzar con luz roja pone en riesgo directo a peatones y vehículos.',
                        },
                        {
                          code: 'F',
                          title: 'Conducir bajo efectos del alcohol',
                          desc: 'Suspensión o cancelación de la licencia, multas elevadas e inmovilización.',
                        },
                      ].map((inf) => (
                        <div
                          key={inf.title}
                          className="flex items-start gap-3 rounded-xl border border-border/50 bg-surface-elevated/50 p-3.5"
                        >
                          <span className="mt-0.5 rounded-md bg-primary/15 px-2 py-0.5 text-xs font-semibold text-primary tabular-nums">
                            {inf.code}
                          </span>
                          <div>
                            <h4 className="text-sm font-semibold text-foreground">{inf.title}</h4>
                            <p className="mt-0.5 text-xs leading-relaxed text-muted-foreground">{inf.desc}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </section>

                  <section className="flex flex-col justify-between rounded-2xl border border-red-500/25 bg-red-500/4 p-5 sm:p-6 lg:col-span-5">
                    <div>
                      <div className="flex items-center gap-2 text-red-600 dark:text-red-400">
                        <AlertTriangle className="size-5" aria-hidden="true" />
                        <h3 className="text-base font-semibold">Consecuencias Legales</h3>
                      </div>
                      <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                        Además del riesgo físico, el incumplimiento de las normas acarrea sanciones progresivas:
                      </p>
                      <ul className="mt-4 space-y-2.5 text-xs text-muted-foreground">
                        <li className="flex items-start gap-2">
                          <span className="mt-1 size-1.5 shrink-0 rounded-full bg-red-500" />
                          <span>Comparendos y multas económicas según gravedad (categorías A a F).</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <span className="mt-1 size-1.5 shrink-0 rounded-full bg-red-500" />
                          <span>Inmovilización de la motocicleta y costos de grúa y patios.</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <span className="mt-1 size-1.5 shrink-0 rounded-full bg-red-500" />
                          <span>Suspensión o cancelación de la licencia por reincidencia o embriaguez.</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <span className="mt-1 size-1.5 shrink-0 rounded-full bg-red-500" />
                          <span>Bloqueo para trámites de traspaso o renovación en el RUNT.</span>
                        </li>
                      </ul>
                    </div>

                    <div className="mt-6 rounded-xl border border-border/60 bg-surface/90 p-4">
                      <p className="text-xs font-medium text-foreground">
                        ¿Listo para validar lo aprendido?
                      </p>
                      <p className="mt-1 text-xs text-muted-foreground">
                        Pon a prueba tus conocimientos en el simulador interactivo.
                      </p>
                      <Link
                        to="/evaluaciones"
                        className="mt-3 inline-flex min-h-10 w-full items-center justify-center gap-2 rounded-xl bg-primary px-4 py-2 text-xs font-semibold text-primary-foreground transition-all hover:brightness-110 active:scale-[0.98]"
                      >
                        <ClipboardCheck className="size-4" />
                        <span>Iniciar evaluación</span>
                      </Link>
                    </div>
                  </section>
                </div>
              </>
            )}

            {/* Barra de navegación inferior entre módulos */}
            <div className="flex flex-col justify-between gap-3 border-t border-border/60 pt-6 sm:flex-row sm:items-center">
              <button
                type="button"
                disabled={activeSection === 0}
                onClick={() => handleChangeSection(activeSection - 1)}
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-border bg-surface px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-surface-elevated disabled:pointer-events-none disabled:opacity-40"
              >
                <ChevronLeft className="size-4" />
                <span>Módulo anterior</span>
              </button>

              {activeSection < sections.length - 1 ? (
                <button
                  type="button"
                  onClick={() => handleChangeSection(activeSection + 1)}
                  className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-primary px-5 py-2 text-sm font-semibold text-primary-foreground transition-all hover:brightness-110 active:scale-[0.98]"
                >
                  <span>Siguiente: {sections[activeSection + 1].title}</span>
                  <ChevronRight className="size-4" />
                </button>
              ) : (
                <Link
                  to="/evaluaciones"
                  className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-primary px-5 py-2 text-sm font-semibold text-primary-foreground transition-all hover:brightness-110 active:scale-[0.98]"
                >
                  <ClipboardCheck className="size-4" />
                  <span>Ir a Evaluaciones</span>
                </Link>
              )}
            </div>
          </motion.article>
        </AnimatePresence>
      </div>
    </div>
  );
}