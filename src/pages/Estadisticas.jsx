import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
  CartesianGrid,
  PieChart,
  Pie,
  Cell,
} from 'recharts';
import {
  TrendingUp,
  TrendingDown,
  Users,
  AlertCircle,
  Bike,
  Car,
  Shield,
  AlertTriangle,
  MapPin,
  Calendar,
  Activity,
  ExternalLink,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';
import { cn } from '../utils/cn';

// ─── Datos oficiales (Fuente: ANSV / ONSV - Q1 2025) ─────────────────────────
const muertesPorAnio = [
  { year: '2017', deaths: 7159 },
  { year: '2018', deaths: 7079 },
  { year: '2019', deaths: 7121 },
  { year: '2020', deaths: 5654 },
  { year: '2021', deaths: 7267 },
  { year: '2022', deaths: 8469 },
  { year: '2023', deaths: 8546 },
  { year: '2024', deaths: 8271 },
];

const muertesPorActor2024 = [
  { name: 'Motociclistas', value: 61.35, fill: '#facc15' },
  { name: 'Peatones', value: 22.1, fill: '#fb923c' },
  { name: 'Conductores', value: 11.2, fill: '#38bdf8' },
  { name: 'Ciclistas', value: 4.1, fill: '#10b981' },
  { name: 'Otros', value: 1.25, fill: '#a1a1aa' },
];

const tendencia2025 = [
  { mes: 'Ene', reduccion: 3 },
  { mes: 'Feb', reduccion: 5 },
  { mes: 'Mar', reduccion: 5 },
];

const ciudadesMejora2025 = [
  { ciudad: 'Ibagué', pct: -71 },
  { ciudad: 'Chocó (dpto.)', pct: -60 },
  { ciudad: 'Neiva', pct: -42 },
  { ciudad: 'Arauca', pct: -33 },
  { ciudad: 'Tolima (dpto.)', pct: -23 },
  { ciudad: 'Medellín', pct: -12 },
];

const causasPrincipales = [
  { causa: 'Desobedecer señales de tránsito', pct: 50, barClass: 'bg-red-500' },
  { causa: 'Exceso de velocidad', pct: 23.6, barClass: 'bg-amber-500' },
  { causa: 'Exceso de horas de conducción', pct: 5.2, barClass: 'bg-primary' },
  { causa: 'Malas condiciones de la vía', pct: 5.2, barClass: 'bg-sky-400' },
  { causa: 'Otras causas', pct: 16, barClass: 'bg-muted-foreground/60' },
];

const KPI_TONES = {
  danger: {
    iconWrap: 'bg-red-500/12 text-red-500 border-red-500/20',
  },
  primary: {
    iconWrap: 'bg-primary/15 text-primary border-primary/25',
  },
  safe: {
    iconWrap: 'bg-emerald-500/12 text-emerald-500 border-emerald-500/20',
  },
  warn: {
    iconWrap: 'bg-amber-500/12 text-amber-500 border-amber-500/20',
  },
};

function ChartTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null;

  return (
    <div className="rounded-xl border border-border bg-surface-elevated px-3.5 py-2.5 shadow-xl">
      {label && (
        <p className="text-xs font-semibold text-primary tabular-nums">
          {label}
        </p>
      )}
      {payload.map((entry, idx) => (
        <p
          key={idx}
          className="mt-0.5 text-xs font-medium text-foreground tabular-nums"
        >
          {entry.name === 'deaths'
            ? `${new Intl.NumberFormat('es-CO').format(entry.value)} fallecidos`
            : entry.name === 'reduccion'
              ? `${entry.value}% de reducción`
              : `${entry.name}: ${entry.value}%`}
        </p>
      ))}
    </div>
  );
}

function KpiCard({ icon: Icon, value, label, sub, tone = 'primary', trend }) {
  const styles = KPI_TONES[tone];

  return (
    <article className="flex flex-col justify-between rounded-2xl border border-border/70 bg-surface/80 p-5 backdrop-blur-md shadow-[inset_0_1px_0_0_rgba(255,255,255,0.05)] transition-colors duration-200 hover:border-primary/40">
      <div className="flex items-center justify-between gap-2">
        <div
          className={cn(
            'flex size-10 items-center justify-center rounded-xl border',
            styles.iconWrap
          )}
        >
          <Icon className="size-5" aria-hidden="true" />
        </div>

        {typeof trend === 'number' && (
          <span
            className={cn(
              'inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-medium ring-1 ring-inset tabular-nums',
              trend < 0
                ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 ring-emerald-500/20'
                : 'bg-red-500/10 text-red-600 dark:text-red-400 ring-red-500/20'
            )}
          >
            {trend < 0 ? (
              <TrendingDown className="size-3" />
            ) : (
              <TrendingUp className="size-3" />
            )}
            {Math.abs(trend)}%
          </span>
        )}
      </div>

      <div className="mt-4">
        <p className="text-2xl font-semibold tracking-tight text-foreground tabular-nums sm:text-3xl">
          {value}
        </p>
        <p className="mt-1 text-xs font-semibold text-primary">{label}</p>
        {sub && (
          <p className="mt-1 text-xs leading-relaxed text-muted-foreground tabular-nums">
            {sub}
          </p>
        )}
      </div>
    </article>
  );
}

export default function Estadisticas() {
  const [expandCausas, setExpandCausas] = useState(false);

  const visibleCausas = expandCausas
    ? causasPrincipales
    : causasPrincipales.slice(0, 3);

  return (
    <div className="relative overflow-hidden">
      <div className="mx-auto max-w-6xl px-4 pt-10 pb-16 sm:px-6 sm:pt-14 lg:px-8">
        {/* Action Header */}
        <header className="flex flex-col justify-between gap-6 border-b border-border/60 pb-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.08em] text-primary">
              <Activity className="size-3.5" aria-hidden="true" />
              <span>Observatorio Nacional de Seguridad Vial • ANSV / ONSV</span>
            </div>
            <h1 className="mt-2 text-2xl font-semibold tracking-[-0.02em] text-foreground sm:text-4xl">
              Estadísticas de Siniestralidad Vial en Colombia
            </h1>
            <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground sm:text-base">
              Panorama cuantitativo sobre víctimas fatales, vulnerabilidad por actor vial, causas principales y evolución territorial (corte Q1 2025).
            </p>
          </div>

          <a
            href="https://www.ansv.gov.co/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 w-full shrink-0 items-center justify-center gap-2 rounded-xl border border-border bg-surface/80 px-4 py-2 text-xs font-semibold text-foreground transition-colors hover:border-primary/40 hover:text-primary active:scale-[0.98] sm:w-auto"
          >
            <ExternalLink className="size-4 text-primary" aria-hidden="true" />
            <span>Portal oficial ANSV</span>
          </a>
        </header>

        {/* KPIs Principales */}
        <motion.section
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          aria-label="Indicadores clave"
          className="mt-8"
        >
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <KpiCard
              icon={AlertCircle}
              value="8.271"
              label="Fallecidos en 2024"
              sub="Descenso frente a 8.546 en 2023"
              tone="danger"
              trend={-3.2}
            />
            <KpiCard
              icon={Bike}
              value="61,35%"
              label="Víctimas motociclistas"
              sub="17.128 lesionados de 27.924 totales en 2024"
              tone="primary"
            />
            <KpiCard
              icon={Shield}
              value="98 vidas"
              label="Salvadas en Q1 2025"
              sub="Reducción del 5% frente a Q1 2024"
              tone="safe"
              trend={-5}
            />
            <KpiCard
              icon={Users}
              value="22 / día"
              label="Promedio diario de muertes"
              sub="Registradas durante 2024 en el país"
              tone="warn"
            />
          </div>
        </motion.section>

        {/* Serie Histórica 2017 - 2024 */}
        <motion.section
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
          className="mt-8 rounded-2xl border border-border/70 bg-surface/80 p-5 sm:p-6 backdrop-blur-md shadow-[inset_0_1px_0_0_rgba(255,255,255,0.05)]"
        >
          <div className="flex flex-col justify-between gap-4 border-b border-border/50 pb-5 sm:flex-row sm:items-center">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-primary">
                Serie histórica 2017–2024
              </p>
              <h2 className="mt-1 text-lg font-semibold tracking-tight text-foreground sm:text-xl">
                Fallecidos por año en siniestros viales
              </h2>
            </div>

            <div className="inline-flex items-center gap-2 self-start rounded-xl border border-border/70 bg-surface-elevated/70 px-3 py-1.5 text-xs text-muted-foreground sm:self-auto">
              <Calendar className="size-3.5 text-primary" aria-hidden="true" />
              <span>Fuente: ANSV / Medicina Legal</span>
            </div>
          </div>

          <div className="mt-6 h-72.5 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={muertesPorAnio} barSize={34}>
                <CartesianGrid
                  strokeDasharray="3 3"
                  stroke="var(--color-border)"
                  vertical={false}
                />
                <XAxis
                  dataKey="year"
                  stroke="var(--color-muted-foreground)"
                  tick={{ fontSize: 12, fill: 'var(--color-muted-foreground)' }}
                  axisLine={false}
                  tickLine={false}
                />
                <YAxis
                  stroke="var(--color-muted-foreground)"
                  tick={{ fontSize: 12, fill: 'var(--color-muted-foreground)' }}
                  axisLine={false}
                  tickLine={false}
                  tickFormatter={(v) =>
                    new Intl.NumberFormat('es-CO').format(v)
                  }
                />
                <Tooltip
                  content={<ChartTooltip />}
                  cursor={{ fill: 'rgba(250, 204, 21, 0.06)' }}
                />
                <Bar dataKey="deaths" name="deaths" radius={[6, 6, 0, 0]}>
                  {muertesPorAnio.map((entry) => (
                    <Cell
                      key={entry.year}
                      fill={
                        entry.year === '2020'
                          ? '#38bdf8'
                          : entry.year === '2024'
                            ? '#10b981'
                            : '#facc15'
                      }
                      fillOpacity={entry.year === '2024' ? 1 : 0.85}
                    />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-5 border-t border-border/50 pt-4 text-xs text-muted-foreground">
            <span className="inline-flex items-center gap-2">
              <span className="size-2.5 rounded-xs bg-[#facc15]" />
              Años regulares
            </span>
            <span className="inline-flex items-center gap-2">
              <span className="size-2.5 rounded-xs bg-[#38bdf8]" />
              2020 — reducción por restricción de movilidad
            </span>
            <span className="inline-flex items-center gap-2">
              <span className="size-2.5 rounded-xs bg-safe" />
              2024 — primer descenso pospandemia
            </span>
          </div>
        </motion.section>

        {/* Bento Grid: Distribución por Actor Vial (5 cols + 7 cols) */}
        <section className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Donut Chart */}
          <div className="flex flex-col justify-between rounded-2xl border border-border/70 bg-surface/80 p-5 sm:p-6 lg:col-span-5 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.05)]">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-primary">
                Participación 2024
              </p>
              <h2 className="mt-1 text-lg font-semibold tracking-tight text-foreground">
                Fallecidos por actor vial
              </h2>
            </div>

            <div className="relative my-4 h-55 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={muertesPorActor2024}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={88}
                    paddingAngle={3}
                    dataKey="value"
                    stroke="none"
                  >
                    {muertesPorActor2024.map((entry) => (
                      <Cell key={entry.name} fill={entry.fill} />
                    ))}
                  </Pie>
                  <Tooltip content={<ChartTooltip />} />
                </PieChart>
              </ResponsiveContainer>
              <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center">
                <span className="text-xl font-semibold text-foreground tabular-nums">
                  61,35%
                </span>
                <span className="text-[11px] text-muted-foreground">
                  Motociclistas
                </span>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-2 border-t border-border/50 pt-4 sm:grid-cols-2">
              {muertesPorActor2024.map(({ name, value, fill }) => (
                <div
                  key={name}
                  className="flex items-center justify-between gap-2 rounded-lg bg-surface-elevated/50 px-2.5 py-1.5 text-xs"
                >
                  <span className="flex items-center gap-2 text-muted-foreground">
                    <span
                      className="size-2.5 shrink-0 rounded-full"
                      style={{ backgroundColor: fill }}
                    />
                    {name}
                  </span>
                  <span className="font-semibold text-foreground tabular-nums">
                    {value}%
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Hallazgos clave */}
          <div className="flex flex-col justify-between gap-4 lg:col-span-7">
            {[
              {
                icon: Bike,
                title: 'Motociclistas — actor más vulnerable',
                badge: '61,35% de los fallecidos',
                badgeClass:
                  'bg-primary/15 text-primary ring-primary/25',
                text: 'En 2024 se registraron 17.128 motociclistas lesionados (61,35% del total). Entre 2020 y 2024 las muertes en este segmento crecieron un 113,67% al ritmo de la motorización urbana.',
              },
              {
                icon: Users,
                title: 'Población joven entre 15 y 35 años',
                badge: '44% de las víctimas',
                badgeClass:
                  'bg-amber-500/10 text-amber-600 dark:text-amber-400 ring-amber-500/20',
                text: 'Casi la mitad de las víctimas fatales en las vías del país pertenecen a este rango de edad, donde confluyen menor experiencia al volante y conductas de riesgo.',
              },
              {
                icon: AlertCircle,
                title: 'Brecha en judicialización',
                badge: 'Solo 4% llega a juicio',
                badgeClass:
                  'bg-red-500/10 text-red-600 dark:text-red-400 ring-red-500/20',
                text: 'Menos del 4% de los siniestros viales mortales derivan en un proceso judicial formal, evidenciando retos pendientes en investigación y sanción efectiva.',
              },
            ].map(({ icon: CardIcon, title, badge, badgeClass, text }) => (
              <article
                key={title}
                className="flex flex-1 items-start gap-4 rounded-2xl border border-border/70 bg-surface/80 p-5 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.05)] transition-colors hover:border-primary/35"
              >
                <div className="flex size-10 shrink-0 items-center justify-center rounded-xl border border-border/80 bg-surface-elevated text-primary">
                  <CardIcon className="size-5" aria-hidden="true" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="text-sm font-semibold text-foreground sm:text-base">
                      {title}
                    </h3>
                    <span
                      className={cn(
                        'inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium ring-1 ring-inset tabular-nums',
                        badgeClass
                      )}
                    >
                      <span className="size-1.5 rounded-full bg-current" />
                      {badge}
                    </span>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-muted-foreground sm:text-sm tabular-nums">
                    {text}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Tendencia Positiva Q1 2025 */}
        <section className="mt-6 rounded-2xl border border-border/70 bg-surface/80 p-5 sm:p-6 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.05)]">
          <div className="flex flex-col justify-between gap-4 border-b border-border/50 pb-5 sm:flex-row sm:items-center">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-emerald-500">
                Corte Primer Trimestre 2025
              </p>
              <h2 className="mt-1 text-lg font-semibold tracking-tight text-foreground sm:text-xl">
                Reducción sostenida de fallecidos frente a 2024
              </h2>
            </div>

            <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-600 dark:text-emerald-400 ring-1 ring-inset ring-emerald-500/20 tabular-nums">
              <span className="size-1.5 rounded-full bg-current" />
              98 vidas salvadas en Q1 2025
            </span>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Línea mensual */}
            <div className="lg:col-span-5">
              <p className="mb-3 text-xs font-medium text-muted-foreground">
                Variación porcentual mensual vs mismo mes de 2024
              </p>
              <div className="h-50 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={tendencia2025}>
                    <CartesianGrid
                      strokeDasharray="3 3"
                      stroke="var(--color-border)"
                      vertical={false}
                    />
                    <XAxis
                      dataKey="mes"
                      stroke="var(--color-muted-foreground)"
                      tick={{ fontSize: 12, fill: 'var(--color-muted-foreground)' }}
                      axisLine={false}
                      tickLine={false}
                    />
                    <YAxis
                      stroke="var(--color-muted-foreground)"
                      tick={{ fontSize: 12, fill: 'var(--color-muted-foreground)' }}
                      domain={[0, 8]}
                      axisLine={false}
                      tickLine={false}
                      tickFormatter={(v) => `${v}%`}
                    />
                    <Tooltip content={<ChartTooltip />} />
                    <Line
                      type="monotone"
                      dataKey="reduccion"
                      name="reduccion"
                      stroke="#10b981"
                      strokeWidth={2.5}
                      dot={{ fill: '#10b981', r: 4 }}
                      activeDot={{ r: 6 }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Barras territoriales */}
            <div className="lg:col-span-7">
              <div className="mb-3 flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
                <MapPin className="size-3.5 text-primary" aria-hidden="true" />
                <span>Ciudades y departamentos con mayor reducción</span>
              </div>

              <div className="space-y-3">
                {ciudadesMejora2025.map(({ ciudad, pct }) => (
                  <div key={ciudad} className="flex items-center gap-3">
                    <span className="w-28 shrink-0 text-xs font-medium text-foreground sm:w-32">
                      {ciudad}
                    </span>
                    <div className="h-2 flex-1 overflow-hidden rounded-full bg-surface-elevated">
                      <div
                        className="h-full rounded-full bg-emerald-500 transition-all duration-500"
                        style={{ width: `${Math.abs(pct)}%` }}
                      />
                    </div>
                    <span className="w-11 text-right text-xs font-semibold text-emerald-500 tabular-nums">
                      {pct}%
                    </span>
                  </div>
                ))}
              </div>

              <p className="mt-3 text-xs text-muted-foreground">
                Chocó, Tolima, Caldas, Boyacá y Antioquia lideraron la reducción departamental.
              </p>
            </div>
          </div>

          {/* Desglose vidas salvadas */}
          <div className="mt-6 grid grid-cols-1 gap-4 border-t border-border/50 pt-6 sm:grid-cols-3">
            {[
              { label: 'Motociclistas', vidas: '+40', icon: Bike },
              { label: 'Conductores de vehículo', vidas: '+35', icon: Car },
              { label: 'Peatones', vidas: '+23', icon: Users },
            ].map(({ label, vidas, icon: ActorIcon }) => (
              <div
                key={label}
                className="flex items-center gap-3.5 rounded-xl border border-border/60 bg-surface-elevated/50 p-4"
              >
                <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-emerald-500/12 text-emerald-500">
                  <ActorIcon className="size-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xl font-semibold text-foreground tabular-nums">
                    {vidas}{' '}
                    <span className="text-xs font-normal text-muted-foreground">
                      vidas salvadas
                    </span>
                  </p>
                  <p className="text-xs font-medium text-primary">{label}</p>
                </div>
              </div>
            ))}
          </div>

          <p className="mt-4 flex items-center gap-2 text-xs text-muted-foreground tabular-nums">
            <AlertTriangle className="size-3.5 shrink-0 text-amber-500" />
            <span>
              Excepción reportada: el grupo de ciclistas registró un incremento del 22% en enero–febrero de 2025.
            </span>
          </p>
        </section>

        {/* Bento Row 4: Causas principales (7 cols) + Contexto regional (5 cols) */}
        <section className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Causas principales */}
          <div className="flex flex-col justify-between rounded-2xl border border-border/70 bg-surface/80 p-5 sm:p-6 lg:col-span-7 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.05)]">
            <div>
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-primary">
                    Factores determinantes
                  </p>
                  <h2 className="mt-1 text-lg font-semibold tracking-tight text-foreground">
                    Causas principales de siniestros fatales
                  </h2>
                </div>

                <button
                  type="button"
                  onClick={() => setExpandCausas((prev) => !prev)}
                  className="inline-flex min-h-9 items-center gap-1.5 rounded-xl border border-border bg-surface-elevated px-3 text-xs font-medium text-foreground transition-colors hover:border-primary/40"
                >
                  <span>{expandCausas ? 'Ver menos' : 'Ver todas'}</span>
                  {expandCausas ? (
                    <ChevronUp className="size-3.5" />
                  ) : (
                    <ChevronDown className="size-3.5" />
                  )}
                </button>
              </div>

              <div className="mt-5 space-y-4">
                {visibleCausas.map(({ causa, pct, barClass }) => (
                  <div key={causa}>
                    <div className="mb-1.5 flex items-center justify-between text-xs sm:text-sm">
                      <span className="font-medium text-foreground">{causa}</span>
                      <span className="font-semibold text-primary tabular-nums">
                        {pct}%
                      </span>
                    </div>
                    <div className="h-2 w-full overflow-hidden rounded-full bg-surface-elevated">
                      <div
                        className={cn(
                          'h-full rounded-full transition-all duration-500',
                          barClass
                        )}
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-3 border-t border-border/50 pt-5 sm:grid-cols-2">
              <div className="rounded-xl border border-border/50 bg-surface-elevated/50 p-3.5 text-xs leading-relaxed text-muted-foreground tabular-nums">
                <span className="font-semibold text-foreground">Días con mayor mejora:</span>{' '}
                Los martes presentaron una reducción del 35,6% en 2025, seguidos por los lunes con 12,4%.
              </div>
              <div className="rounded-xl border border-border/50 bg-surface-elevated/50 p-3.5 text-xs leading-relaxed text-muted-foreground">
                <span className="font-semibold text-foreground">Corredores concesionados:</span>{' '}
                IP Antioquia–Bolívar, IP Cesar–Guajira y Rumichaca–Pasto concentran mayor siniestralidad.
              </div>
            </div>
          </div>

          {/* Contexto regional y global */}
          <div className="flex flex-col justify-between rounded-2xl border border-border/70 bg-surface/80 p-5 sm:p-6 lg:col-span-5 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.05)]">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-primary">
                Dimensión del problema
              </p>
              <h2 className="mt-1 text-lg font-semibold tracking-tight text-foreground">
                Contexto regional y nacional
              </h2>

              <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-1">
                {[
                  {
                    stat: '103.000+',
                    desc: 'Fallecidos acumulados en Colombia durante los últimos 15 años.',
                  },
                  {
                    stat: '145.000',
                    desc: 'Muertes viales en las Américas en 2021 (12% del total global — OPS).',
                  },
                  {
                    stat: '27.924',
                    desc: 'Personas lesionadas (no fatales) en vías colombianas durante 2024.',
                  },
                  {
                    stat: '652',
                    desc: 'Fallecidos y 4.902 lesionados registrados en Bogotá durante 2024.',
                  },
                ].map(({ stat, desc }) => (
                  <div
                    key={stat}
                    className="rounded-xl border border-border/60 bg-surface-elevated/50 p-3.5"
                  >
                    <p className="text-xl font-semibold text-primary tabular-nums">
                      {stat}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-muted-foreground tabular-nums">
                      {desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Fuente oficial */}
        <footer className="mt-10 flex flex-col items-start justify-between gap-4 rounded-2xl border border-border/70 bg-surface/60 p-5 sm:flex-row sm:items-center">
          <p className="text-xs leading-relaxed text-muted-foreground">
            Cifras consolidadas a partir de boletines estadísticos de la{' '}
            <strong className="font-medium text-foreground">
              Agencia Nacional de Seguridad Vial (ANSV)
            </strong>{' '}
            y el{' '}
            <strong className="font-medium text-foreground">
              Observatorio Nacional de Seguridad Vial (ONSV)
            </strong>
            .
          </p>
          <a
            href="https://www.ansv.gov.co/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-10 shrink-0 items-center gap-2 rounded-xl bg-primary px-4 py-2 text-xs font-semibold text-primary-foreground transition-all hover:brightness-110 active:scale-[0.98]"
          >
            <ExternalLink className="size-3.5" />
            <span>Consultar informes ANSV</span>
          </a>
        </footer>
      </div>
    </div>
  );
}