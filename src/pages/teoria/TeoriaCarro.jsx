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
  Car,
  Gauge,
  Navigation,
  FileText,
  ChevronLeft,
  ChevronRight,
  ClipboardCheck,
  CloudRain,
  Moon,
  CloudFog,
  Droplets,
  BatteryCharging,
} from 'lucide-react';
import { cn } from '../../utils/cn';

import carroHeroImg from '../../assets/conductorCarro.avif';
import libroImg from '../../assets/libro.webp';
import señalesImg from '../../assets/señales.webp';
import volantePosImg from '../../assets/volante.webp';
import herramientasImg from '../../assets/kitCarro.webp';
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
    title: 'Señales y Semáforos',
    subtitle: 'Señalización vertical, luces y marcas',
    icon: AlertTriangle,
  },
  {
    id: 'defensiva',
    step: '03',
    title: 'Conducción Defensiva',
    subtitle: 'Postura al volante, maniobras y clima',
    icon: Eye,
  },
  {
    id: 'mantenimiento',
    step: '04',
    title: 'Mantenimiento y RTM',
    subtitle: 'Inspección, kilometraje y CDA',
    icon: Wrench,
  },
  {
    id: 'licencias',
    step: '05',
    title: 'Licencias y Documentos',
    subtitle: 'Categorías B, C y porte obligatorio',
    icon: BookOpen,
  },
  {
    id: 'infracciones',
    step: '06',
    title: 'Infracciones Comunes',
    subtitle: 'Gravedad, comparendos y reincidencia',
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

export default function TeoriaCarro() {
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
    <div ref={contentTopRef} className="space-y-6">
      {/* Ficha rápida de categoría */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {[
          { icon: Shield, label: '6 Módulos', sub: 'Temario estructurado' },
          { icon: BookOpen, label: 'Ley 769 / 2002', sub: 'Código de Tránsito' },
          { icon: Car, label: 'Categoría B', sub: 'Vehículos hasta 3.500 kg' },
          { icon: CheckCircle2, label: 'Normativa Vigente', sub: 'Reglamentación Colombia' },
        ].map(({ icon: MetaIcon, label, sub }) => (
          <div
            key={label}
            className="flex items-center gap-3 rounded-xl border border-border/70 bg-surface/80 px-3.5 py-3 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.04)]"
          >
            <div className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-primary/12 text-primary">
              <MetaIcon className="size-4" aria-hidden="true" />
            </div>
            <div className="min-w-0">
              <p className="truncate text-xs font-semibold text-foreground tabular-nums">
                {label}
              </p>
              <p className="truncate text-[11px] text-muted-foreground tabular-nums">
                {sub}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Layout principal: Índice sticky + Contenido */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
        <aside className="lg:sticky lg:top-24 lg:col-span-4 xl:col-span-3">
          <div className="rounded-2xl border border-border/70 bg-surface/80 p-3 backdrop-blur-md shadow-[inset_0_1px_0_0_rgba(255,255,255,0.05)]">
            <div className="mb-2 hidden px-3 pt-1 lg:block">
              <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-muted-foreground">
                Temario Automóvil
              </p>
              <p className="mt-0.5 text-xs text-muted-foreground tabular-nums">
                Módulo {activeSection + 1} de {sections.length}
              </p>
            </div>

            <nav
              aria-label="Secciones de teoría para automóvil"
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

            {/* Barra de progreso */}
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

        {/* Panel de contenido */}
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
                        Normas Generales para Conductores
                      </h2>
                      <p className="max-w-prose text-sm leading-relaxed text-muted-foreground sm:text-base">
                        En Colombia, la conducción de automóviles está regulada por el{' '}
                        <span className="font-medium text-foreground">
                          Código Nacional de Tránsito (Ley 769 de 2002)
                        </span>
                        . La licencia particular <span className="font-medium text-primary">Categoría B</span> habilita la conducción de vehículos de hasta{' '}
                        <span className="font-medium text-foreground tabular-nums">3.500 kg</span> de peso bruto vehicular.
                      </p>
                    </div>

                    <div className="lg:col-span-5">
                      <EditorialFigure
                        src={carroHeroImg}
                        alt="Conductor de automóvil con cinturón de seguridad"
                        caption="Seguridad vial y conducción responsable"
                        compact
                      />
                    </div>
                  </div>

                  {/* Equipamiento Obligatorio */}
                  <section className="rounded-2xl border border-border/70 bg-surface/80 p-5 sm:p-6 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.05)]">
                    <div className="mb-5 flex items-center justify-between gap-3">
                      <div>
                        <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-primary">
                          Dotación reglamentaria
                        </p>
                        <h3 className="mt-1 text-lg font-semibold tracking-tight text-foreground">
                          Equipamiento Obligatorio en el Vehículo
                        </h3>
                      </div>
                      <CheckCircle2 className="size-5 text-primary" aria-hidden="true" />
                    </div>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                      {[
                        {
                          tag: 'Todos los ocupantes',
                          title: 'Cinturón de Seguridad',
                          desc: 'Obligatorio en plazas delanteras y traseras. Sillas infantiles exigidas para menores de 10 años o menos de 36 kg.',
                        },
                        {
                          tag: 'Art. 30 Ley 769',
                          title: 'Equipo de Prevención',
                          desc: 'Dos triángulos reflectivos, botiquín de primeros auxilios, extintor vigente, linterna, gato, cruceta y llanta de repuesto.',
                        },
                        {
                          tag: 'Visibilidad',
                          title: 'Luces Reglamentarias',
                          desc: 'Faros delanteros, luces de posición, direccionales, stop y luz de reversa en óptimo funcionamiento.',
                        },
                        {
                          tag: 'Labrado ≥ 1,6 mm',
                          title: 'Llantas en Buen Estado',
                          desc: 'Profundidad mínima reglamentaria de labrado, presión recomendada por el fabricante y sin cortes ni protuberancias.',
                        },
                        {
                          tag: 'Control acústico',
                          title: 'Bocina Homologada',
                          desc: 'Dispositivo acústico reglamentario; prohibido el uso de cornetas de aire o sirenas no autorizadas.',
                        },
                        {
                          tag: 'Campo visual',
                          title: 'Espejos Retrovisores',
                          desc: 'Espejo interior central y dos espejos laterales limpios, firmes y sin fisuras que distorsionen la visión.',
                        },
                      ].map((item) => (
                        <div
                          key={item.title}
                          className="rounded-xl border border-border/60 bg-surface-elevated/60 p-4"
                        >
                          <span className="text-[11px] font-semibold uppercase tracking-wider text-primary tabular-nums">
                            {item.tag}
                          </span>
                          <h4 className="mt-1.5 text-sm font-semibold text-foreground">
                            {item.title}
                          </h4>
                          <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground tabular-nums">
                            {item.desc}
                          </p>
                        </div>
                      ))}
                    </div>
                  </section>

                  {/* Restricciones por ciudades + Libro */}
                  <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
                    <section className="rounded-2xl border border-border/70 bg-surface/80 p-5 sm:p-6 lg:col-span-7 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.05)]">
                      <div className="mb-4 flex items-center gap-2.5">
                        <MapPin className="size-5 text-primary" aria-hidden="true" />
                        <h3 className="text-lg font-semibold tracking-tight text-foreground">
                          Restricciones por Ciudad
                        </h3>
                      </div>

                      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        {[
                          {
                            city: 'Bogotá',
                            rules: [
                              'Pico y placa según último dígito de la placa.',
                              'Medidas ambientales por alertas de calidad del aire.',
                              'Prohibición en carriles exclusivos de TransMilenio.',
                              'Límite máximo de 50 km/h en corredores arteriales.',
                            ],
                          },
                          {
                            city: 'Medellín',
                            rules: [
                              'Pico y placa rotativo según programación distrital.',
                              'Zonas de bajas emisiones en el centro de la ciudad.',
                              'Restricciones en corredores del sistema Metro.',
                              'Límites diferenciados en vías urbanas principales.',
                            ],
                          },
                          {
                            city: 'Cali',
                            rules: [
                              'Pico y placa en franjas de mayor congestión.',
                              'Prohibición de invasión en carriles del MIO.',
                              'Límite de 30 km/h en zonas escolares y residenciales.',
                              'Controles de emisiones en corredores industriales.',
                            ],
                          },
                          {
                            city: 'Otros Municipios',
                            rules: [
                              'Consultar decretos de la Secretaría de Tránsito local.',
                              'Respetar señalización temporal en frentes de obra.',
                              'Acatar desvíos por eventos culturales o deportivos.',
                              'Verificar zonas de estacionamiento regulado.',
                            ],
                          },
                        ].map((item) => (
                          <div
                            key={item.city}
                            className="rounded-xl border border-border/60 bg-surface-elevated/50 p-4"
                          >
                            <h4 className="text-sm font-semibold text-foreground">{item.city}</h4>
                            <ul className="mt-2.5 space-y-1.5 text-xs text-muted-foreground tabular-nums">
                              {item.rules.map((rule) => (
                                <li key={rule} className="flex items-start gap-2">
                                  <span className="mt-1 size-1.5 shrink-0 rounded-full bg-primary" />
                                  <span>{rule}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        ))}
                      </div>
                    </section>

                    <div className="flex flex-col justify-between gap-5 lg:col-span-5">
                      <EditorialFigure
                        src={libroImg}
                        alt="Código Nacional de Tránsito de Colombia"
                        caption="Código Nacional de Tránsito Terrestre"
                        compact
                      />

                      <div className="rounded-2xl border border-primary/25 bg-primary/4 p-5">
                        <h4 className="text-sm font-semibold text-foreground">
                          Documentos siempre a bordo
                        </h4>
                        <div className="mt-3 grid grid-cols-2 gap-2.5">
                          {[
                            { icon: BookOpen, title: 'Licencia Cat. B', desc: 'Vigente en RUNT' },
                            { icon: Shield, title: 'SOAT', desc: 'Póliza activa' },
                            { icon: FileText, title: 'Licencia Tránsito', desc: 'Tarjeta propiedad' },
                            { icon: Wrench, title: 'RTM', desc: 'Certificado CDA' },
                          ].map(({ icon: DocIcon, title, desc }) => (
                            <div
                              key={title}
                              className="rounded-xl border border-border/60 bg-surface/90 p-3"
                            >
                              <DocIcon className="size-4 text-primary" aria-hidden="true" />
                              <p className="mt-1.5 text-xs font-semibold text-foreground">{title}</p>
                              <p className="text-[11px] text-muted-foreground">{desc}</p>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </>
              )}

              {/* 02. SEÑALES DE TRÁNSITO Y SEMÁFOROS */}
              {activeSection === 1 && (
                <>
                  <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center">
                    <div className="space-y-4 lg:col-span-7">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary ring-1 ring-inset ring-primary/25">
                        <span className="size-1.5 rounded-full bg-current" />
                        Módulo 02 • Lenguaje Vial
                      </span>
                      <h2 className="text-2xl font-semibold tracking-[-0.02em] text-foreground sm:text-3xl">
                        Señales, Semáforos y Marcas Viales
                      </h2>
                      <p className="max-w-prose text-sm leading-relaxed text-muted-foreground sm:text-base">
                        Reconocer y obedecer la señalización vertical, luminosa y horizontal es obligatorio para prevenir colisiones en intersecciones y corredores viales.
                      </p>
                    </div>

                    <div className="lg:col-span-5">
                      <EditorialFigure
                        src={señalesImg}
                        alt="Señales de tránsito verticales en vía colombiana"
                        caption="Señalización vial reglamentaria y preventiva"
                        compact
                      />
                    </div>
                  </div>

                  {/* 3 categorías de señales */}
                  <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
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
                        Fondo blanco con orla roja. Indican prohibiciones, restricciones u obligaciones legales.
                      </p>
                      <ul className="mt-4 space-y-2 text-xs text-muted-foreground tabular-nums">
                        {[
                          'Señal de PARE (detención total obligatoria)',
                          'Ceda el paso en incorporaciones',
                          'Prohibición de giros a izquierda o derecha',
                          'Límites de velocidad (30, 50, 60, 80 km/h)',
                          'Prohibido adelantar en tramo crítico',
                          'Sentido único de circulación',
                        ].map((item) => (
                          <li key={item} className="flex items-start gap-2 rounded-lg bg-surface-elevated/50 px-3 py-2">
                            <span className="mt-1 size-1.5 shrink-0 rounded-full bg-red-500" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </section>

                    <section className="rounded-2xl border border-border/70 bg-surface/80 p-5 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.05)]">
                      <div className="flex items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-500/10 px-2.5 py-0.5 text-xs font-medium text-amber-600 dark:text-amber-400 ring-1 ring-inset ring-amber-500/20">
                          <span className="size-1.5 rounded-full bg-current" />
                          Precaución
                        </span>
                        <AlertTriangle className="size-4 text-amber-500 dark:text-amber-400" />
                      </div>
                      <h3 className="mt-3 text-base font-semibold text-foreground">
                        Señales Preventivas
                      </h3>
                      <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
                        Forma de rombo con fondo amarillo. Advierten peligros potenciales en la calzada.
                      </p>
                      <ul className="mt-4 space-y-2 text-xs text-muted-foreground">
                        {[
                          'Curva pronunciada o sucesión de curvas',
                          'Proximidad de zona escolar',
                          'Cruce peatonal demarcado',
                          'Pendiente fuerte de descenso o ascenso',
                          'Calzada resbaladiza',
                          'Proximidad de intersección semaforizada',
                        ].map((item) => (
                          <li key={item} className="flex items-start gap-2 rounded-lg bg-surface-elevated/50 px-3 py-2">
                            <span className="mt-1 size-1.5 shrink-0 rounded-full bg-amber-500" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </section>

                    <section className="rounded-2xl border border-border/70 bg-surface/80 p-5 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.05)]">
                      <div className="flex items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-sky-500/10 px-2.5 py-0.5 text-xs font-medium text-sky-600 dark:text-sky-400 ring-1 ring-inset ring-sky-500/20">
                          <span className="size-1.5 rounded-full bg-current" />
                          Orientación
                        </span>
                        <Navigation className="size-4 text-sky-500 dark:text-sky-400" />
                      </div>
                      <h3 className="mt-3 text-base font-semibold text-foreground">
                        Señales Informativas
                      </h3>
                      <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
                        Fondo azul o verde. Orientan sobre destinos, rutas, distancias y servicios auxiliares.
                      </p>
                      <ul className="mt-4 space-y-2 text-xs text-muted-foreground">
                        {[
                          'Nomenclatura urbana y destinos intermunicipales',
                          'Hospitales y puestos de primeros auxilios',
                          'Estaciones de servicio y áreas de descanso',
                          'Zonas autorizadas de estacionamiento',
                          'Postes de referencia kilométrica',
                          'Sitios de interés turístico y patrimonial',
                        ].map((item) => (
                          <li key={item} className="flex items-start gap-2 rounded-lg bg-surface-elevated/50 px-3 py-2">
                            <span className="mt-1 size-1.5 shrink-0 rounded-full bg-sky-500" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </section>
                  </div>

                  {/* Semáforos y Marcas Viales */}
                  <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
                    <section className="rounded-2xl border border-border/70 bg-surface/80 p-5 sm:p-6 lg:col-span-6">
                      <h3 className="text-base font-semibold text-foreground">
                        Semáforos y su Significado
                      </h3>
                      <div className="mt-4 space-y-3">
                        {[
                          {
                            dot: 'bg-red-500',
                            label: 'Luz Roja — Detención',
                            desc: 'Detente completamente antes de la línea de pare o sendero peatonal.',
                          },
                          {
                            dot: 'bg-amber-400',
                            label: 'Luz Amarilla — Prevención',
                            desc: 'Indica cambio inminente a rojo; detén el vehículo si cuentas con distancia segura.',
                          },
                          {
                            dot: 'bg-emerald-500',
                            label: 'Luz Verde — Paso habilitado',
                            desc: 'Avanza solo después de verificar que la intersección y el paso peatonal estén despejados.',
                          },
                        ].map((light) => (
                          <div
                            key={light.label}
                            className="flex items-start gap-3.5 rounded-xl border border-border/50 bg-surface-elevated/50 p-3.5"
                          >
                            <span className={cn('mt-1 size-3.5 shrink-0 rounded-full', light.dot)} />
                            <div>
                              <h4 className="text-sm font-semibold text-foreground">{light.label}</h4>
                              <p className="mt-0.5 text-xs leading-relaxed text-muted-foreground">{light.desc}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </section>

                    <section className="rounded-2xl border border-border/70 bg-surface/80 p-5 sm:p-6 lg:col-span-6">
                      <h3 className="text-base font-semibold text-foreground">
                        Demarcación Horizontal (Marcas Viales)
                      </h3>
                      <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                        {[
                          {
                            bar: 'bg-foreground',
                            title: 'Línea continua blanca',
                            desc: 'Separa carriles del mismo sentido; prohibido cambiar de carril.',
                          },
                          {
                            bar: 'bg-primary',
                            title: 'Línea continua amarilla',
                            desc: 'Separa sentidos opuestos; prohibido adelantar o cruzar.',
                          },
                          {
                            bar: 'border-t-2 border-dashed border-foreground bg-transparent',
                            title: 'Línea discontinua',
                            desc: 'Permite cambio de carril o rebase cuando existe visibilidad.',
                          },
                          {
                            bar: 'bg-foreground/80',
                            title: 'Cebra peatonal',
                            desc: 'Paso exclusivo con prioridad absoluta para los peatones.',
                          },
                        ].map((mark) => (
                          <div
                            key={mark.title}
                            className="rounded-xl border border-border/50 bg-surface-elevated/50 p-3.5"
                          >
                            <div className={cn('h-1.5 w-12 rounded-full', mark.bar)} />
                            <h4 className="mt-3 text-xs font-semibold text-foreground">{mark.title}</h4>
                            <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{mark.desc}</p>
                          </div>
                        ))}
                      </div>
                    </section>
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
                        Conducción Defensiva en Automóvil
                      </h2>
                      <p className="max-w-prose text-sm leading-relaxed text-muted-foreground sm:text-base">
                        Consiste en anticipar situaciones de riesgo, mantener el control del vehículo y conservar márgenes de reacción ante imprevistos del entorno o errores de otros conductores.
                      </p>
                    </div>

                    <div className="lg:col-span-5">
                      <EditorialFigure
                        src={volantePosImg}
                        alt="Posición ergonómica correcta de manos en el volante"
                        caption="Ergonomía y postura de control al volante"
                        compact
                      />
                    </div>
                  </div>

                  {/* Principios y Ergonomía */}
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
                            desc: 'Revisa espejos cada 5 a 8 segundos, verifica puntos ciegos antes de girar y mantén el parabrisas limpio.',
                          },
                          {
                            icon: Clock,
                            title: 'Anticipación Visual',
                            desc: 'Proyecta la mirada al menos 15 segundos hacia adelante para detectar frenadas o cruces con antelación.',
                          },
                          {
                            icon: Shield,
                            title: 'Regla de los 3 Segundos',
                            desc: 'Conserva mínimo 3 segundos de separación con el vehículo precedente en condiciones secas.',
                          },
                        ].map(({ icon: PrincipleIcon, title, desc }) => (
                          <div key={title} className="flex items-start gap-3">
                            <div className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-lg bg-primary/12 text-primary">
                              <PrincipleIcon className="size-4" aria-hidden="true" />
                            </div>
                            <div>
                              <h4 className="text-sm font-semibold text-foreground">{title}</h4>
                              <p className="mt-0.5 text-xs leading-relaxed text-muted-foreground tabular-nums">
                                {desc}
                              </p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </section>

                    <section className="rounded-2xl border border-border/70 bg-surface/80 p-5 sm:p-6">
                      <h3 className="text-base font-semibold text-foreground">
                        Posición Correcta al Volante
                      </h3>
                      <div className="mt-4 space-y-3">
                        <div className="rounded-xl border border-border/50 bg-surface-elevated/60 p-4">
                          <h4 className="text-xs font-semibold uppercase tracking-wider text-primary">
                            Postura Corporal
                          </h4>
                          <ul className="mt-2 space-y-1.5 text-xs text-muted-foreground tabular-nums">
                            <li>• Espalda apoyada completamente contra el espaldar.</li>
                            <li>• Manos ubicadas en posición 9 y 3 (o 10 y 2) sobre el aro.</li>
                            <li>• Rodillas ligeramente flexionadas al presionar a fondo los pedales.</li>
                          </ul>
                        </div>
                        <div className="rounded-xl border border-border/50 bg-surface-elevated/60 p-4">
                          <h4 className="text-xs font-semibold uppercase tracking-wider text-primary">
                            Ajuste del Puesto
                          </h4>
                          <ul className="mt-2 space-y-1.5 text-xs text-muted-foreground">
                            <li>• Apoyacabezas alineado con la parte superior de la cabeza.</li>
                            <li>• Espejos ajustados antes de iniciar la marcha.</li>
                            <li>• Cinturón ajustado sobre clavícula y cadera, sin holguras.</li>
                          </ul>
                        </div>
                      </div>
                    </section>
                  </div>

                  {/* 3 Maniobras */}
                  <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                    {[
                      {
                        title: 'Frenado Seguro',
                        items: [
                          { label: 'Frenado progresivo', value: 'Presión gradual anticipada' },
                          { label: 'Sistema ABS', value: 'Mantener firme el pedal sin bombear' },
                          { label: 'Frenada en curva', value: 'Reducir velocidad antes de girar' },
                        ],
                      },
                      {
                        title: 'Cambio de Carril',
                        items: [
                          { label: 'Señalización', value: 'Activar direccional con 30 m de antelación' },
                          { label: 'Espejos y punto ciego', value: 'Retrovisor + giro rápido de cabeza' },
                          { label: 'Trayectoria suave', value: 'Evitar movimientos bruscos del volante' },
                        ],
                      },
                      {
                        title: 'Adelantamientos',
                        items: [
                          { label: 'Visibilidad libre', value: 'Mínimo 200 m despejados en carretera' },
                          { label: 'Demarcación', value: 'Solo en línea discontinua permitida' },
                          { label: 'Incorporación', value: 'Regresar al carril al ver el vehículo en espejo' },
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

                  {/* Condiciones Especiales */}
                  <section className="rounded-2xl border border-border/70 bg-surface/80 p-5 sm:p-6">
                    <h3 className="text-base font-semibold text-foreground">
                      Conducción en Condiciones Especiales
                    </h3>
                    <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                      {[
                        {
                          icon: CloudRain,
                          title: 'Lluvia',
                          tips: [
                            'Reducir velocidad entre 20% y 30%',
                            'Duplicar distancia de seguimiento',
                            'Evitar frenazos sobre charcos (aquaplaning)',
                          ],
                        },
                        {
                          icon: Moon,
                          title: 'Noche',
                          tips: [
                            'Luces bajas en perímetro urbano',
                            'Cambio a bajas al cruzar otro vehículo',
                            'Atención extra a peatones y ciclistas',
                          ],
                        },
                        {
                          icon: CloudFog,
                          title: 'Niebla',
                          tips: [
                            'Luces bajas y exploradoras antiniebla',
                            'No encender luces altas (reflejan)',
                            'Guiarse por la línea derecha del borde',
                          ],
                        },
                        {
                          icon: Car,
                          title: 'Tráfico Pesado',
                          tips: [
                            'Evitar cambios constantes de carril',
                            'No bloquear intersecciones ni cebras',
                            'Vigilar puntos ciegos frente a motocicletas',
                          ],
                        },
                      ].map(({ icon: CondIcon, title, tips }) => (
                        <div
                          key={title}
                          className="rounded-xl border border-border/60 bg-surface-elevated/50 p-4"
                        >
                          <div className="flex items-center gap-2">
                            <CondIcon className="size-4 text-primary" aria-hidden="true" />
                            <h4 className="text-sm font-semibold text-foreground">{title}</h4>
                          </div>
                          <ul className="mt-2.5 space-y-1.5 text-xs text-muted-foreground tabular-nums">
                            {tips.map((tip) => (
                              <li key={tip}>• {tip}</li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  </section>
                </>
              )}

              {/* 04. MANTENIMIENTO Y RTM */}
              {activeSection === 3 && (
                <>
                  <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center">
                    <div className="space-y-4 lg:col-span-7">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary ring-1 ring-inset ring-primary/25">
                        <span className="size-1.5 rounded-full bg-current" />
                        Módulo 04 • Seguridad Mecánica
                      </span>
                      <h2 className="text-2xl font-semibold tracking-[-0.02em] text-foreground sm:text-3xl">
                        Mantenimiento Preventivo y RTM
                      </h2>
                      <p className="max-w-prose text-sm leading-relaxed text-muted-foreground sm:text-base">
                        Verificar los fluidos, el sistema de frenos y los neumáticos antes de viajar previene varadas en carretera y asegura el cumplimiento de la Revisión Técnico-Mecánica.
                      </p>
                    </div>

                    <div className="lg:col-span-5">
                      <EditorialFigure
                        src={herramientasImg}
                        alt="Kit de herramientas y prevención en automóvil"
                        caption="Kit de carretera y mantenimiento preventivo"
                        compact
                      />
                    </div>
                  </div>

                  {/* Revisión Pre-operacional */}
                  <section className="rounded-2xl border border-border/70 bg-surface/80 p-5 sm:p-6">
                    <h3 className="text-base font-semibold text-foreground">
                      Revisión Pre-operacional (Antes de Conducir)
                    </h3>
                    <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                      {[
                        {
                          icon: Eye,
                          title: 'Aceite de Motor',
                          items: ['Varilla entre marcas MIN y MAX', 'Sin fugas bajo el cárter', 'Controlar en superficie plana'],
                        },
                        {
                          icon: Droplets,
                          title: 'Líquidos',
                          items: ['Refrigerante en nivel óptimo', 'Líquido de frenos y embrague', 'Agua del limpiaparabrisas'],
                        },
                        {
                          icon: BatteryCharging,
                          title: 'Batería y Luces',
                          items: ['Faros, direccionales y stop', 'Testigos del tablero apagados', 'Bornes limpios y ajustados'],
                        },
                        {
                          icon: Gauge,
                          title: 'Llantas y Frenos',
                          items: ['Presión PSI según fabricante', 'Freno de estacionamiento firme', 'Sin vibraciones al frenar'],
                        },
                      ].map(({ icon: CheckIcon, title, items }) => (
                        <div
                          key={title}
                          className="rounded-xl border border-border/60 bg-surface-elevated/50 p-4"
                        >
                          <div className="flex items-center gap-2">
                            <div className="flex size-7 items-center justify-center rounded-lg bg-primary/15 text-primary">
                              <CheckIcon className="size-4" aria-hidden="true" />
                            </div>
                            <h4 className="text-sm font-semibold text-foreground">{title}</h4>
                          </div>
                          <ul className="mt-3 space-y-1.5 text-xs text-muted-foreground">
                            {items.map((item) => (
                              <li key={item} className="flex items-start gap-2">
                                <CheckCircle2 className="mt-0.5 size-3.5 shrink-0 text-safe" aria-hidden="true" />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  </section>

                  {/* Mantenimiento por Kilometraje */}
                  <section className="rounded-2xl border border-border/70 bg-surface/80 p-5 sm:p-6">
                    <div className="mb-4 flex items-center gap-2.5">
                      <Gauge className="size-5 text-primary" aria-hidden="true" />
                      <h3 className="text-base font-semibold text-foreground">
                        Plan de Mantenimiento por Kilometraje
                      </h3>
                    </div>

                    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                      {[
                        {
                          km: 'Cada 5.000 km',
                          badge: 'Básico',
                          items: [
                            'Cambio de aceite y filtro de motor',
                            'Inspección de niveles de fluidos',
                            'Calibración de presión de neumáticos',
                          ],
                        },
                        {
                          km: 'Cada 10.000 km',
                          badge: 'Periódico',
                          items: [
                            'Reemplazo de filtro de aire y cabina',
                            'Alineación, rotación y balanceo de llantas',
                            'Medición de espesor de pastillas de freno',
                          ],
                        },
                        {
                          km: 'Cada 30.000 km',
                          badge: 'Intermedio',
                          items: [
                            'Revisión o cambio de bujías',
                            'Sustitución de líquido de frenos',
                            'Limpieza de cuerpo de aceleración e inyectores',
                          ],
                        },
                        {
                          km: 'Cada 60.000 km',
                          badge: 'Mayor',
                          items: [
                            'Cambio de kit de repartición (correa/tensores)',
                            'Inspección de suspensión y amortiguadores',
                            'Revisión general de embrague y sistema eléctrico',
                          ],
                        },
                      ].map((plan) => (
                        <div
                          key={plan.km}
                          className="rounded-xl border border-border/60 bg-surface-elevated/50 p-4"
                        >
                          <div className="flex items-center justify-between gap-2">
                            <h4 className="text-sm font-semibold text-foreground tabular-nums">
                              {plan.km}
                            </h4>
                            <span className="rounded-full bg-primary/15 px-2.5 py-0.5 text-[11px] font-semibold text-primary">
                              {plan.badge}
                            </span>
                          </div>
                          <ul className="mt-3 space-y-1.5 text-xs text-muted-foreground">
                            {plan.items.map((item) => (
                              <li key={item} className="flex items-start gap-2">
                                <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-primary" />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  </section>

                  {/* Revisión Técnico-Mecánica */}
                  <section className="rounded-2xl border border-primary/25 bg-primary/4 p-5 sm:p-6">
                    <h3 className="text-base font-semibold text-foreground">
                      Revisión Técnico-Mecánica y de Emisiones (RTM)
                    </h3>
                    <div className="mt-4 grid grid-cols-1 gap-6 md:grid-cols-2">
                      <div>
                        <h4 className="text-xs font-semibold uppercase tracking-wider text-primary">
                          Sistemas evaluados en el CDA
                        </h4>
                        <ul className="mt-3 space-y-2 text-xs text-muted-foreground">
                          {[
                            'Eficacia de frenado, pedal y freno de estacionamiento',
                            'Alineación de dirección y estado de suspensión',
                            'Intensidad e inclinación de luces reglamentarias',
                            'Control de emisiones de gases contaminantes',
                            'Integridad estructural de chasis, carrocería y vidrios',
                          ].map((check) => (
                            <li key={check} className="flex items-start gap-2">
                              <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-safe" aria-hidden="true" />
                              <span>{check}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div>
                        <h4 className="text-xs font-semibold uppercase tracking-wider text-primary">
                          Periodicidad Vigente
                        </h4>
                        <div className="mt-3 space-y-2">
                          {[
                            { tipo: 'Vehículo particular nuevo', freq: 'Primera a los 5 años' },
                            { tipo: 'Particular después de 5 años', freq: 'Cada año' },
                            { tipo: 'Vehículo de servicio público', freq: 'Primera a los 2 años, luego anual' },
                          ].map((row) => (
                            <div
                              key={row.tipo}
                              className="flex items-center justify-between gap-3 rounded-xl border border-border/60 bg-surface/90 px-3.5 py-2.5 text-xs"
                            >
                              <span className="text-muted-foreground">{row.tipo}</span>
                              <span className="font-semibold text-foreground tabular-nums">
                                {row.freq}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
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
                        Licencias y Documentos Obligatorios
                      </h2>
                      <p className="max-w-prose text-sm leading-relaxed text-muted-foreground sm:text-base">
                        Conoce las categorías de licencia para vehículos particulares y de carga, junto con los documentos exigidos para circular legalmente en Colombia.
                      </p>
                    </div>

                    <div className="lg:col-span-5">
                      <EditorialFigure
                        src={documentosImg}
                        alt="Documentación vehicular y licencia de conducción"
                        caption="Documentos oficiales verificables en RUNT"
                        compact
                      />
                    </div>
                  </div>

                  {/* Categorías B y C */}
                  <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                    <section className="rounded-2xl border border-border/70 bg-surface/80 p-5 sm:p-6">
                      <div className="flex items-center justify-between gap-2">
                        <h3 className="text-lg font-semibold text-foreground">Categoría B (B1 / B2 / B3)</h3>
                        <span className="rounded-full bg-primary/15 px-3 py-1 text-xs font-semibold text-primary">
                          Servicio Particular
                        </span>
                      </div>
                      <p className="mt-2 text-xs text-muted-foreground tabular-nums">
                        Automóviles, motocarros, cuatrimotos, camperos, camionetas y microbuses de servicio particular (B1 hasta 3.500 kg).
                      </p>
                      <ul className="mt-4 space-y-2.5 text-xs text-muted-foreground">
                        {[
                          'Edad mínima: 16 años cumplidos (autorización de padres para menores).',
                          'Certificado de aptitud en conducción expedido por CEA autorizado.',
                          'Examen físico, mental y de coordinación motriz en CRC.',
                          'Aprobación de prueba teórica y práctica e inscripción en RUNT.',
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
                        <h3 className="text-lg font-semibold text-foreground">Categoría C (C1 / C2 / C3)</h3>
                        <span className="rounded-full bg-primary/15 px-3 py-1 text-xs font-semibold text-primary">
                          Servicio Público
                        </span>
                      </div>
                      <p className="mt-2 text-xs text-muted-foreground">
                        Habilita la conducción de automóviles, camperos, camionetas, microbuses, buses y camiones de servicio público.
                      </p>
                      <ul className="mt-4 space-y-2.5 text-xs text-muted-foreground">
                        {[
                          'Edad mínima: 18 años cumplidos con documento de identidad.',
                          'Curso de formación o recategorización en centro avalado.',
                          'Certificado médico psicosensométrico vigente.',
                          'Estar a paz y salvo por multas e infracciones de tránsito.',
                        ].map((req) => (
                          <li key={req} className="flex items-start gap-2">
                            <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-safe" aria-hidden="true" />
                            <span>{req}</span>
                          </li>
                        ))}
                      </ul>
                    </section>
                  </div>

                  {/* 4 Documentos */}
                  <section className="rounded-2xl border border-border/70 bg-surface/80 p-5 sm:p-6">
                    <h3 className="text-base font-semibold text-foreground">
                      Verificación de Porte Obligatorio
                    </h3>
                    <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                      {[
                        {
                          icon: BookOpen,
                          title: 'Licencia de Conducción',
                          points: ['Categoría acorde al vehículo', 'Vigente y sin suspensiones', 'Registrada en RUNT'],
                        },
                        {
                          icon: Shield,
                          title: 'SOAT Vigente',
                          points: ['Cobertura médica a víctimas', 'Placa y datos exactos', 'Verificable en línea'],
                        },
                        {
                          icon: FileText,
                          title: 'Licencia de Tránsito',
                          points: ['Acredita propiedad legal', 'Datos técnicos del automotor', 'Traspaso actualizado'],
                        },
                        {
                          icon: Wrench,
                          title: 'Certificado RTM',
                          points: ['Expedido por CDA avalado', 'Vigente según matrícula', 'Emisiones aprobadas'],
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
                      Conoce las conductas sancionadas con mayor frecuencia en automóviles particulares y su impacto en tu historial de conductor.
                    </p>
                  </div>

                  {/* Lista estructurada de infracciones */}
                  <section className="rounded-2xl border border-border/70 bg-surface/80 p-5 sm:p-6">
                    <h3 className="text-base font-semibold text-foreground">
                      Principales Infracciones y Sanciones
                    </h3>
                    <div className="mt-4 divide-y divide-border/50">
                      {[
                        {
                          infraccion: 'No respetar luz roja del semáforo o señal de PARE',
                          gravedad: 'Gravísima',
                          sancion: 'Multa categoría D + inmovilización en caso de motocicleta',
                        },
                        {
                          infraccion: 'Conducir bajo el influjo del alcohol o sustancias psicoactivas',
                          gravedad: 'Gravísima',
                          sancion: 'Multa máxima + suspensión o cancelación de licencia + inmovilización',
                        },
                        {
                          infraccion: 'Exceso de velocidad en zona urbana o carretera',
                          gravedad: 'Grave',
                          sancion: 'Multa categoría C + registro en historial RUNT',
                        },
                        {
                          infraccion: 'Manipular dispositivos móviles mientras conduce',
                          gravedad: 'Grave',
                          sancion: 'Multa categoría C (solo se permite uso de manos libres)',
                        },
                        {
                          infraccion: 'Circular sin SOAT vigente',
                          gravedad: 'Grave',
                          sancion: 'Multa categoría D + inmovilización inmediata del automóvil',
                        },
                        {
                          infraccion: 'Adelantar en berma, curva o zona de línea continua',
                          gravedad: 'Grave',
                          sancion: 'Multa categoría D + alto riesgo de colisión frontal',
                        },
                        {
                          infraccion: 'No respetar la prelación en pasos peatonales',
                          gravedad: 'Grave',
                          sancion: 'Multa categoría C + responsabilidad civil en caso de siniestro',
                        },
                        {
                          infraccion: 'No usar cinturón de seguridad (conductor o pasajeros)',
                          gravedad: 'Moderada',
                          sancion: 'Multa categoría C por incumplimiento de seguridad pasiva',
                        },
                        {
                          infraccion: 'Estacionar en sitios prohibidos o bloqueando rampas',
                          gravedad: 'Moderada',
                          sancion: 'Multa categoría C + traslado con grúa a patios',
                        },
                      ].map(({ infraccion, gravedad, sancion }) => {
                        const badgeStyle =
                          gravedad === 'Gravísima'
                            ? 'bg-red-500/10 text-red-600 dark:text-red-400 ring-red-500/20'
                            : gravedad === 'Grave'
                              ? 'bg-amber-500/10 text-amber-600 dark:text-amber-400 ring-amber-500/20'
                              : 'bg-sky-500/10 text-sky-600 dark:text-sky-400 ring-sky-500/20';

                        return (
                          <div
                            key={infraccion}
                            className="flex flex-col justify-between gap-2.5 py-3.5 first:pt-0 last:pb-0 sm:flex-row sm:items-center"
                          >
                            <div className="min-w-0">
                              <h4 className="text-sm font-medium text-foreground">{infraccion}</h4>
                              <p className="mt-0.5 text-xs text-muted-foreground">{sancion}</p>
                            </div>
                            <span
                              className={cn(
                                'inline-flex w-fit shrink-0 items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium ring-1 ring-inset',
                                badgeStyle
                              )}
                            >
                              <span className="size-1.5 rounded-full bg-current" />
                              {gravedad}
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  </section>

                  {/* Consecuencias acumuladas */}
                  <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                    {[
                      {
                        level: 'Nivel 1',
                        title: 'Primera infracción',
                        items: [
                          'Comparendo y multa económica',
                          'Opción de descuento realizando curso pedagógico',
                          'Registro en el historial del SIMIT y RUNT',
                        ],
                      },
                      {
                        level: 'Nivel 2',
                        title: 'Reincidencia en 6 meses',
                        items: [
                          'Suspensión de la licencia por 6 meses (Art. 124)',
                          'Obligación de realizar cursos de reeducación vial',
                          'Bloqueo para trámites de renovación o traspaso',
                        ],
                      },
                      {
                        level: 'Nivel 3',
                        title: 'Faltas gravísimas',
                        items: [
                          'Suspensión de 1 a 10 años o cancelación definitiva',
                          'Inmovilización con costos de grúa y patios',
                          'Responsabilidad penal en siniestros con lesionados',
                        ],
                      },
                    ].map((tier) => (
                      <section
                        key={tier.title}
                        className="rounded-2xl border border-border/70 bg-surface/80 p-5"
                      >
                        <span className="text-[11px] font-semibold uppercase tracking-[0.08em] text-primary">
                          {tier.level}
                        </span>
                        <h3 className="mt-1 text-base font-semibold text-foreground">{tier.title}</h3>
                        <ul className="mt-3 space-y-2 text-xs text-muted-foreground tabular-nums">
                          {tier.items.map((item) => (
                            <li key={item} className="flex items-start gap-2">
                              <span className="mt-1 size-1.5 shrink-0 rounded-full bg-red-500" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </section>
                    ))}
                  </div>
                </>
              )}

              {/* Navegación secuencial inferior */}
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
    </div>
  );
}