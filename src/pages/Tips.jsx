import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Lightbulb,
  ShieldCheck,
  AlertTriangle,
  Users,
  Heart,
  BookOpen,
  Info,
  CloudRain,
  Bike,
  Zap,
  Eye,
  Clock,
  Umbrella,
  CloudDrizzle,
  Activity,
  Car,
  Moon,
  Sun,
  Search,
  Copy,
  Check,
  Navigation,
  Wrench,
  MapPin,
  Coffee,
  Gauge,
  Wind,
  Flame,
  Star,
  X,
} from 'lucide-react';
import { cn } from '../utils/cn';

const ALL_TIPS = [
  // GENERAL
  {
    category: 'General',
    icon: ShieldCheck,
    title: 'Mantén tu distancia de seguridad',
    description:
      'Conserva al menos 3 segundos de distancia con el vehículo de adelante. En lluvia o mal tiempo, duplica ese margen.',
    priority: 'alta',
  },
  {
    category: 'General',
    icon: Eye,
    title: 'Anticipa el entorno vial',
    description:
      'Escanea la vía 15 segundos hacia adelante. Observa retrovisores cada 5–8 segundos y revisa los puntos ciegos antes de maniobrar.',
    priority: 'alta',
  },
  {
    category: 'General',
    icon: Users,
    title: 'Respeta siempre a los peatones',
    description:
      'Cede el paso en cruces peatonales aunque el semáforo te favorezca. Reduce velocidad en zonas escolares y parques.',
    priority: 'alta',
  },
  {
    category: 'General',
    icon: Clock,
    title: 'Evita conducir con sueño',
    description:
      'La fatiga reduce tus reflejos hasta un 50%. Haz pausas de 15 minutos cada 2 horas. Si bostezas más de 3 veces seguidas, detente.',
    priority: 'alta',
  },
  {
    category: 'General',
    icon: BookOpen,
    title: 'Conoce el Código Nacional de Tránsito',
    description:
      'La Ley 769 de 2002 establece tus derechos y deberes. Mantenerse actualizado evita sanciones y te hace un conductor más seguro.',
    priority: 'media',
  },
  {
    category: 'General',
    icon: Heart,
    title: 'Conduce con empatía',
    description:
      'La cortesía vial reduce el estrés colectivo. Cede el paso, usa el pito solo cuando sea necesario y agradece con las luces.',
    priority: 'media',
  },
  {
    category: 'General',
    icon: Zap,
    title: 'Cero teléfono al conducir',
    description:
      'Usar el celular multiplica por 4 el riesgo de accidente. Si debes atender una llamada, detente en un lugar seguro.',
    priority: 'alta',
  },
  {
    category: 'General',
    icon: Navigation,
    title: 'Señaliza siempre tus maniobras',
    description:
      'Usa los direccionales al menos 30 metros antes de girar o cambiar de carril. Nunca asumas que los demás adivinarán tu intención.',
    priority: 'alta',
  },
  {
    category: 'General',
    icon: Gauge,
    title: 'Respeta los límites de velocidad',
    description:
      '30 km/h en zonas escolares, 50 km/h en vías urbanas, 80 km/h en vías secundarias y 100–120 km/h en autopistas según señalización.',
    priority: 'alta',
  },
  {
    category: 'General',
    icon: Info,
    title: 'No conduzcas bajo el efecto del alcohol',
    description:
      'En Colombia el límite es 0.0 grados. Incluso una copa altera la percepción del riesgo y el tiempo de reacción.',
    priority: 'alta',
  },

  // LLUVIA
  {
    category: 'Lluvia',
    icon: AlertTriangle,
    title: 'Reduce la velocidad en un 30%',
    description:
      'En lluvia la distancia de frenado puede triplicarse. Baja la velocidad progresivamente antes de llegar a zonas mojadas.',
    priority: 'alta',
  },
  {
    category: 'Lluvia',
    icon: Umbrella,
    title: 'Evita frenar bruscamente',
    description:
      'Frena con suavidad y de forma progresiva. En motos, aplica freno trasero antes que delantero para evitar deslizamientos.',
    priority: 'alta',
  },
  {
    category: 'Lluvia',
    icon: CloudDrizzle,
    title: 'Verifica el estado de las llantas',
    description:
      'El labrado mínimo es 1,6 mm. Llantas desgastadas generan hidroplaneo incluso con poca lluvia. Revísalas mensualmente.',
    priority: 'alta',
  },
  {
    category: 'Lluvia',
    icon: CloudRain,
    title: 'Duplica la distancia de seguridad',
    description:
      'Aumenta a 6 segundos la distancia con el vehículo de adelante. El agua en el pavimento elimina la fricción habitual.',
    priority: 'alta',
  },
  {
    category: 'Lluvia',
    icon: Lightbulb,
    title: 'Enciende luces de posición',
    description:
      'En Colombia es obligatorio circular con luces encendidas en lluvia o baja visibilidad. Las luces altas empeoran la visibilidad en niebla.',
    priority: 'media',
  },
  {
    category: 'Lluvia',
    icon: Zap,
    title: 'Evita charcos y encharcamientos',
    description:
      'Un charco de 10 cm puede ocultar un hueco que dañe la llanta o desestabilice el vehículo. Rodea siempre que sea posible.',
    priority: 'media',
  },
  {
    category: 'Lluvia',
    icon: Wind,
    title: 'Cuidado con el viento lateral',
    description:
      'La lluvia intensa suele venir acompañada de viento. Afirma bien el volante o el manubrio al cruzar puentes o zonas descubiertas.',
    priority: 'media',
  },
  {
    category: 'Lluvia',
    icon: Eye,
    title: 'Mantén el parabrisas limpio',
    description:
      'Revisa los limpiaparabrisas y el nivel de líquido lavaparabrisas periódicamente para asegurar visibilidad inmediata bajo lluvia.',
    priority: 'baja',
  },
  {
    category: 'Lluvia',
    icon: MapPin,
    title: 'Identifica zonas de inundación frecuente',
    description:
      'Conoce los puntos críticos de tu ciudad en época de lluvias. Evita rutas propensas a inundaciones aunque sean más cortas.',
    priority: 'media',
  },

  // MOTOCICLISTAS
  {
    category: 'Motociclistas',
    icon: Lightbulb,
    title: 'Usa ropa reflectiva siempre',
    description:
      'El chaleco reflectivo es obligatorio entre 6 PM y 6 AM en Colombia. De día también mejora tu visibilidad ante otros conductores.',
    priority: 'alta',
  },
  {
    category: 'Motociclistas',
    icon: Bike,
    title: 'Evita los puntos ciegos de camiones',
    description:
      'Si no ves los espejos del camionero, él no te ve a ti. Nunca te quedes en el lateral trasero de un bus o camión.',
    priority: 'alta',
  },
  {
    category: 'Motociclistas',
    icon: ShieldCheck,
    title: 'Casco certificado: sin excepciones',
    description:
      'El casco debe cumplir la norma NTC 4533 o DOT. Un casco sin certificación no protege en impactos reales. Cambia el casco tras un golpe.',
    priority: 'alta',
  },
  {
    category: 'Motociclistas',
    icon: Activity,
    title: 'Revisión pre-operacional diaria',
    description:
      'Antes de arrancar: frenos, luces, llantas (presión y labrado), cadena, nivel de aceite y combustible. Dura menos de 5 minutos.',
    priority: 'alta',
  },
  {
    category: 'Motociclistas',
    icon: Clock,
    title: 'Cero distracciones en movimiento',
    description:
      'Los auriculares aíslan sonidos de emergencia (sirenas, bocinas). En moto la distracción tiene consecuencias más graves que en carro.',
    priority: 'alta',
  },
  {
    category: 'Motociclistas',
    icon: Navigation,
    title: 'Posición correcta al frenar en curva',
    description:
      'Frena ANTES de entrar a la curva, nunca durante. Aplica 70% freno delantero y 30% trasero de forma progresiva en línea recta.',
    priority: 'alta',
  },
  {
    category: 'Motociclistas',
    icon: Gauge,
    title: 'Mantén presión correcta en llantas',
    description:
      'Llantas desinfladas aumentan el consumo, reducen el agarre y desgastan el aro. Revisa la presión en frío, al menos una vez por semana.',
    priority: 'media',
  },
  {
    category: 'Motociclistas',
    icon: Users,
    title: 'Equipa bien a tu parrillero',
    description:
      'El pasajero también debe usar casco certificado, ropa protectora y sujetarse al conductor o a los agarraderos.',
    priority: 'media',
  },
  {
    category: 'Motociclistas',
    icon: Moon,
    title: 'Extrema precaución de noche',
    description:
      'Reduce velocidad un 20% adicional. Evita circular por vías no iluminadas a alta velocidad.',
    priority: 'alta',
  },
  {
    category: 'Motociclistas',
    icon: Flame,
    title: 'No zigzaguees entre carriles',
    description:
      'Circular entre carriles en movimiento es una infracción en Colombia y una de las causas más frecuentes de accidentes de moto.',
    priority: 'alta',
  },

  // AUTOMÓVIL
  {
    category: 'Automóvil',
    icon: Car,
    title: 'Cinturón: siempre y para todos',
    description:
      'Todos los ocupantes deben llevar el cinturón. En caso de colisión, el cinturón reduce la mortalidad hasta en un 50%.',
    priority: 'alta',
  },
  {
    category: 'Automóvil',
    icon: Eye,
    title: 'Ajusta los espejos antes de arrancar',
    description:
      'Espejo interior centrado en la luneta trasera. Espejos laterales ajustados para minimizar el punto ciego. Nunca mientras conduces.',
    priority: 'alta',
  },
  {
    category: 'Automóvil',
    icon: ShieldCheck,
    title: 'Usa el sistema ABS correctamente',
    description:
      'Con ABS, presiona el freno a fondo y mantén la presión. No sueltes el pedal: el sistema modula la frenada automáticamente.',
    priority: 'media',
  },
  {
    category: 'Automóvil',
    icon: Navigation,
    title: 'Manos en posición 9 y 3',
    description:
      'La posición 9 y 3 ofrece mayor control de giro y mantiene los brazos fuera de la zona de despliegue del airbag frontal.',
    priority: 'media',
  },
  {
    category: 'Automóvil',
    icon: Users,
    title: 'Silla infantil homologada',
    description:
      'Obligatoria en Colombia para menores de 10 años o menos de 36 kg. Instálala siempre en el asiento trasero.',
    priority: 'alta',
  },
  {
    category: 'Automóvil',
    icon: Lightbulb,
    title: 'Luces bajas en ciudad, siempre',
    description:
      'En Colombia es obligatorio circular con luces encendidas. Usa luces altas solo en carretera abierta sin vehículos de frente.',
    priority: 'media',
  },
  {
    category: 'Automóvil',
    icon: Gauge,
    title: 'No bloquees el paso de emergencias',
    description:
      'Al escuchar sirenas, desplázate a la derecha y detente si es necesario. Obstruir ambulancias o bomberos es una infracción grave.',
    priority: 'alta',
  },
  {
    category: 'Automóvil',
    icon: Activity,
    title: 'Regla de los 3 pasos al cambiar de carril',
    description:
      '1. Señaliza. 2. Verifica espejos. 3. Gira la cabeza para revisar el punto ciego antes de desplazarte.',
    priority: 'alta',
  },
  {
    category: 'Automóvil',
    icon: MapPin,
    title: 'Estaciona correctamente',
    description:
      'No obstruyas rampas de accesibilidad, hidrantes, garajes ni señales. El parqueo en doble fila genera accidentes y multas.',
    priority: 'media',
  },
  {
    category: 'Automóvil',
    icon: Coffee,
    title: 'Adapta la conducción al estado emocional',
    description:
      'La ira o el estrés intenso afectan la toma de decisiones. Si estás alterado, detente unos minutos antes de continuar.',
    priority: 'media',
  },

  // MANTENIMIENTO
  {
    category: 'Mantenimiento',
    icon: Zap,
    title: 'Revisa los frenos cada 10.000 km',
    description:
      'Pastillas, discos y líquido de frenos. El líquido se cambia cada 2 años ya que absorbe humedad y reduce la eficiencia de frenado.',
    priority: 'alta',
  },
  {
    category: 'Mantenimiento',
    icon: BookOpen,
    title: 'Sigue el plan de mantenimiento del fabricante',
    description:
      'El manual del vehículo indica intervalos exactos de cambio de aceite, filtros y correas para prolongar la vida útil.',
    priority: 'alta',
  },
  {
    category: 'Mantenimiento',
    icon: Eye,
    title: 'Verifica todas las luces mensualmente',
    description:
      'Faros, stop, direccionales, marcha atrás y luces de posición. Una luz fundida reduce tu visibilidad y acarrea comparendo.',
    priority: 'media',
  },
  {
    category: 'Mantenimiento',
    icon: Umbrella,
    title: 'Presión de llantas: revisa en frío',
    description:
      'Mide la presión cuando las llantas estén frías según los valores recomendados en el marco de la puerta o el manual.',
    priority: 'media',
  },
  {
    category: 'Mantenimiento',
    icon: CloudRain,
    title: 'Cambia filtros de aire y combustible',
    description:
      'Cada 15.000–30.000 km según el fabricante. Un filtro obstruido incrementa el consumo y reduce la respuesta del motor.',
    priority: 'media',
  },
  {
    category: 'Mantenimiento',
    icon: Heart,
    title: 'Revisa amortiguadores y suspensión',
    description:
      'Amortiguadores deteriorados aumentan la distancia de frenado un 20% y reducen estabilidad en curvas.',
    priority: 'media',
  },
  {
    category: 'Mantenimiento',
    icon: Activity,
    title: 'Controla el nivel del refrigerante',
    description:
      'Verifica el depósito de expansión cada 2 semanas en frío y utiliza únicamente refrigerante especificado.',
    priority: 'alta',
  },
  {
    category: 'Mantenimiento',
    icon: Wrench,
    title: 'Rota y balancea las llantas',
    description:
      'Cada 10.000 km. La rotación homogeniza el desgaste y puede extender la vida útil de las llantas hasta un 30%.',
    priority: 'media',
  },
  {
    category: 'Mantenimiento',
    icon: Gauge,
    title: 'Atiende los testigos del tablero',
    description:
      'Un testigo encendido (aceite, batería, temperatura, ABS) requiere diagnóstico oportuno para evitar daños mayores.',
    priority: 'alta',
  },
  {
    category: 'Mantenimiento',
    icon: Zap,
    title: 'Revisa la batería cada 2 años',
    description:
      'Solicita una prueba de carga periódica, especialmente si notas demora en el encendido en frío.',
    priority: 'media',
  },

  // HORARIO
  {
    category: 'Horario',
    icon: Clock,
    title: 'Evita las horas pico si puedes',
    description:
      'El tráfico denso multiplica la exposición al riesgo. Salir 30 minutos antes reduce el estrés y mejora tu margen de tiempo.',
    priority: 'media',
  },
  {
    category: 'Horario',
    icon: Activity,
    title: 'Planifica tu ruta con anticipación',
    description:
      'Consulta aplicaciones de tráfico antes de arrancar para anticipar cierres viales o congestiones.',
    priority: 'media',
  },
  {
    category: 'Horario',
    icon: Info,
    title: 'Conoce las horas de mayor siniestralidad',
    description:
      'En Colombia los siniestros graves se concentran entre 6 PM y 2 AM, especialmente fines de semana. Extrema precaución.',
    priority: 'alta',
  },
  {
    category: 'Horario',
    icon: Users,
    title: 'Coordina viajes compartidos',
    description:
      'Compartir trayectos habituales disminuye la congestión vehicular y los costos de desplazamiento.',
    priority: 'baja',
  },
  {
    category: 'Horario',
    icon: Umbrella,
    title: 'Revisa el pronóstico del tiempo antes de salir',
    description:
      'Anticipar lluvias fuertes permite ajustar la velocidad, la ruta y el tiempo estimado de viaje.',
    priority: 'media',
  },
  {
    category: 'Horario',
    icon: Moon,
    title: 'Prepárate diferente para conducir de noche',
    description:
      'Limpia faros y parabrisas, verifica la alineación de luces y reduce la velocidad un 20% en vías poco iluminadas.',
    priority: 'alta',
  },
  {
    category: 'Horario',
    icon: Sun,
    title: 'Cuidado con el sol al amanecer y atardecer',
    description:
      'El sol bajo puede deslumbrar repentinamente. Mantén el vidrio limpio y utiliza el parasol.',
    priority: 'media',
  },
  {
    category: 'Horario',
    icon: Coffee,
    title: 'No conduzcas si no has dormido bien',
    description:
      'Dormir menos de 5 horas deteriora la atención y los reflejos de forma similar al consumo de alcohol.',
    priority: 'alta',
  },

  // PLANIFICACIÓN
  {
    category: 'Planificación',
    icon: Activity,
    title: 'Revisa el estado de la vía antes de salir',
    description:
      'Consulta canales oficiales (#767 / INVIAS) para verificar derrumbes, obras o pasos restringidos en carretera.',
    priority: 'media',
  },
  {
    category: 'Planificación',
    icon: Info,
    title: 'Lleva siempre el kit de emergencia',
    description:
      'Dos triángulos reflectivos, botiquín, extintor vigente, linterna y herramienta básica listos en el vehículo.',
    priority: 'alta',
  },
  {
    category: 'Planificación',
    icon: Users,
    title: 'Informa tu itinerario a un familiar',
    description:
      'En viajes intermunicipales comparte tu ruta y hora estimada de llegada con alguien de confianza.',
    priority: 'media',
  },
  {
    category: 'Planificación',
    icon: Clock,
    title: 'Sal siempre con tiempo de sobra',
    description:
      'La prisa induce maniobras arriesgadas. Añade al menos 15 minutos de margen en trayectos urbanos.',
    priority: 'alta',
  },
  {
    category: 'Planificación',
    icon: CloudRain,
    title: 'Planifica considerando el clima',
    description:
      'En temporadas de lluvia (marzo–mayo y octubre–noviembre), contempla un 25% de tiempo adicional.',
    priority: 'media',
  },
  {
    category: 'Planificación',
    icon: Wrench,
    title: 'Documenta tu vehículo siempre al día',
    description:
      'Verifica fechas de vencimiento de SOAT, RTM y licencia de conducción antes de viajar.',
    priority: 'alta',
  },
  {
    category: 'Planificación',
    icon: MapPin,
    title: 'Conoce los números de emergencia vial',
    description:
      'Emergencias: 123 • Policía de Carreteras: #767 • INVIAS: 018000 910010.',
    priority: 'alta',
  },
  {
    category: 'Planificación',
    icon: Star,
    title: 'Haz una pausa activa en viajes largos',
    description:
      'Cada 2 horas detente en un punto seguro, estira las piernas e hidrátate para mantener la alerta.',
    priority: 'media',
  },
];

const CATEGORIES = [
  { id: 'General', label: 'General', icon: Info },
  { id: 'Lluvia', label: 'Lluvia', icon: CloudRain },
  { id: 'Motociclistas', label: 'Motociclistas', icon: Bike },
  { id: 'Automóvil', label: 'Automóvil', icon: Car },
  { id: 'Mantenimiento', label: 'Mantenimiento', icon: Wrench },
  { id: 'Horario', label: 'Horario', icon: Clock },
  { id: 'Planificación', label: 'Planificación', icon: Navigation },
];

const PRIORITY_STYLES = {
  alta: {
    label: 'Alta prioridad',
    badge:
      'bg-red-500/10 text-red-600 dark:text-red-400 ring-red-500/20',
  },
  media: {
    label: 'Prioridad media',
    badge:
      'bg-amber-500/10 text-amber-600 dark:text-amber-400 ring-amber-500/20',
  },
  baja: {
    label: 'Complementario',
    badge:
      'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 ring-emerald-500/20',
  },
};

export default function Tips() {
  const [selectedCategory, setSelectedCategory] = useState('General');
  const [searchQuery, setSearchQuery] = useState('');
  const [showOnlyHigh, setShowOnlyHigh] = useState(false);
  const [searchAllCategories, setSearchAllCategories] = useState(false);
  const [copied, setCopied] = useState(false);

  const countsByCategory = useMemo(() => {
    const map = {};
    CATEGORIES.forEach((c) => {
      map[c.id] = ALL_TIPS.filter((t) => t.category === c.id).length;
    });
    return map;
  }, []);

  const filteredTips = useMemo(() => {
    let base = searchAllCategories
      ? ALL_TIPS
      : ALL_TIPS.filter((t) => t.category === selectedCategory);

    if (showOnlyHigh) {
      base = base.filter((t) => t.priority === 'alta');
    }

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      base = base.filter(
        (t) =>
          t.title.toLowerCase().includes(q) ||
          t.description.toLowerCase().includes(q) ||
          t.category.toLowerCase().includes(q)
      );
    }

    return base;
  }, [selectedCategory, searchQuery, showOnlyHigh, searchAllCategories]);

  const handleSelectCategory = (catId) => {
    setSelectedCategory(catId);
    setSearchAllCategories(false);
  };

  const handleCopyLink = () => {
    if (navigator.clipboard?.writeText) {
      navigator.clipboard
        .writeText(window.location.href)
        .then(() => {
          setCopied(true);
          setTimeout(() => setCopied(false), 2500);
        })
        .catch(() => {});
    }
  };

  const highPriorityTotal = useMemo(
    () => ALL_TIPS.filter((t) => t.priority === 'alta').length,
    []
  );

  return (
    <div className="relative overflow-hidden">
      <div className="mx-auto max-w-6xl px-4 pt-10 pb-16 sm:px-6 sm:pt-14 lg:px-8">
        {/* Action Header */}
        <header className="flex flex-col justify-between gap-6 border-b border-border/60 pb-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.08em] text-primary">
              <Lightbulb className="size-3.5" aria-hidden="true" />
              <span className="tabular-nums">
                Guía Práctica • {ALL_TIPS.length} Recomendaciones
              </span>
            </div>
            <h1 className="mt-2 text-2xl font-semibold tracking-[-0.02em] text-foreground sm:text-4xl">
              Consejos de Conducción Segura
            </h1>
            <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground sm:text-base">
              Hábitos preventivos organizados por escenario climático, tipo de vehículo y mantenimiento para reducir riesgos en la vía.
            </p>
          </div>

          <button
            type="button"
            onClick={handleCopyLink}
            className="inline-flex min-h-11 w-full shrink-0 items-center justify-center gap-2 rounded-xl border border-border bg-surface/80 px-4 py-2 text-xs font-semibold text-foreground transition-colors hover:border-primary/40 hover:text-primary active:scale-[0.98] sm:w-auto"
          >
            {copied ? (
              <>
                <Check className="size-4 text-emerald-500" />
                <span>Enlace copiado</span>
              </>
            ) : (
              <>
                <Copy className="size-4 text-muted-foreground" />
                <span>Compartir guía</span>
              </>
            )}
          </button>
        </header>

        {/* Métricas rápidas */}
        <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {[
            { icon: Lightbulb, value: ALL_TIPS.length, label: 'Consejos totales' },
            { icon: AlertTriangle, value: highPriorityTotal, label: 'Alta prioridad' },
            { icon: Star, value: CATEGORIES.length, label: 'Categorías temáticas' },
            { icon: Bike, value: countsByCategory.Motociclistas, label: 'Específicos moto' },
          ].map(({ icon: StatIcon, value, label }) => (
            <div
              key={label}
              className="flex items-center gap-3 rounded-xl border border-border/70 bg-surface/80 px-4 py-3 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.04)]"
            >
              <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-primary/12 text-primary">
                <StatIcon className="size-4" aria-hidden="true" />
              </div>
              <div>
                <p className="text-lg font-semibold leading-none text-foreground tabular-nums">
                  {value}
                </p>
                <p className="mt-1 text-xs text-muted-foreground">{label}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Barra de categorías con layoutId */}
        <nav
          aria-label="Categorías de consejos"
          className="mt-8 flex gap-1.5 overflow-x-auto rounded-2xl border border-border/70 bg-surface/80 p-1.5 backdrop-blur-md"
        >
          {CATEGORIES.map((cat) => {
            const Icon = cat.icon;
            const isActive = !searchAllCategories && selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => handleSelectCategory(cat.id)}
                className={cn(
                  'relative flex min-h-10 shrink-0 items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 sm:text-sm',
                  isActive
                    ? 'text-primary-foreground font-semibold'
                    : 'text-muted-foreground hover:text-foreground'
                )}
              >
                {isActive && (
                  <motion.span
                    layoutId="tips-category-pill"
                    transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                    className="absolute inset-0 rounded-xl bg-primary shadow-xs"
                  />
                )}
                <Icon className="relative z-10 size-4" aria-hidden="true" />
                <span className="relative z-10">{cat.label}</span>
                <span
                  className={cn(
                    'relative z-10 rounded-full px-1.5 py-0.5 text-[11px] font-semibold tabular-nums',
                    isActive
                      ? 'bg-black/15 text-primary-foreground'
                      : 'bg-surface-elevated text-muted-foreground'
                  )}
                >
                  {countsByCategory[cat.id]}
                </span>
              </button>
            );
          })}
        </nav>

        {/* Buscador y filtros */}
        <div className="mt-5 flex flex-col gap-3 sm:flex-row">
          <div className="relative flex-1">
            <Search
              className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted-foreground"
              aria-hidden="true"
            />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={
                searchAllCategories
                  ? 'Buscar en todas las categorías...'
                  : `Buscar en ${selectedCategory}...`
              }
              className="h-11 w-full rounded-xl border border-border/80 bg-surface/80 pr-10 pl-10 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Limpiar búsqueda"
                className="absolute top-1/2 right-2.5 flex size-7 -translate-y-1/2 items-center justify-center rounded-lg text-muted-foreground hover:bg-surface-elevated hover:text-foreground"
              >
                <X className="size-4" />
              </button>
            )}
          </div>

          <button
            type="button"
            aria-pressed={showOnlyHigh}
            onClick={() => setShowOnlyHigh((prev) => !prev)}
            className={cn(
              'inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-xl border px-4 text-xs font-semibold transition-colors sm:text-sm',
              showOnlyHigh
                ? 'border-red-500/40 bg-red-500/12 text-red-600 dark:text-red-400'
                : 'border-border/80 bg-surface/80 text-muted-foreground hover:border-border hover:text-foreground'
            )}
          >
            <AlertTriangle className="size-4" />
            <span>Solo alta prioridad</span>
          </button>
        </div>

        {/* Estado de resultados */}
        <div className="mt-6 flex items-center justify-between text-xs text-muted-foreground">
          <p className="tabular-nums">
            Mostrando{' '}
            <strong className="font-semibold text-foreground">
              {filteredTips.length}
            </strong>{' '}
            consejo{filteredTips.length !== 1 ? 's' : ''}{' '}
            {searchAllCategories ? 'en todas las categorías' : `en ${selectedCategory}`}
          </p>

          {searchQuery.trim() && !searchAllCategories && (
            <button
              type="button"
              onClick={() => setSearchAllCategories(true)}
              className="font-medium text-primary hover:underline"
            >
              Buscar en todas las categorías
            </button>
          )}
        </div>

        {/* Grilla de consejos */}
        <AnimatePresence mode="wait">
          {filteredTips.length > 0 ? (
            <motion.div
              key={`${selectedCategory}-${showOnlyHigh}-${searchAllCategories}`}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3"
            >
              {filteredTips.map((tip) => {
                const Icon = tip.icon;
                const priorityMeta = PRIORITY_STYLES[tip.priority];

                return (
                  <article
                    key={`${tip.category}-${tip.title}`}
                    className="group flex flex-col justify-between rounded-2xl border border-border/70 bg-surface/80 p-5 backdrop-blur-md shadow-[inset_0_1px_0_0_rgba(255,255,255,0.05)] transition-colors duration-200 hover:border-primary/40 hover:bg-surface"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2.5">
                          <div className="flex size-9 shrink-0 items-center justify-center rounded-xl border border-border/80 bg-surface-elevated text-primary transition-colors group-hover:border-primary/30 group-hover:bg-primary/12">
                            <Icon className="size-4" aria-hidden="true" />
                          </div>
                          <span className="text-[11px] font-semibold uppercase tracking-[0.06em] text-muted-foreground">
                            {tip.category}
                          </span>
                        </div>

                        <span
                          className={cn(
                            'inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11px] font-medium ring-1 ring-inset',
                            priorityMeta.badge
                          )}
                        >
                          <span className="size-1.5 rounded-full bg-current" />
                          {priorityMeta.label}
                        </span>
                      </div>

                      <h2 className="mt-4 text-base font-semibold leading-snug text-foreground group-hover:text-primary transition-colors">
                        {tip.title}
                      </h2>

                      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                        {tip.description}
                      </p>
                    </div>
                  </article>
                );
              })}
            </motion.div>
          ) : (
            <div className="mt-6 flex flex-col items-center justify-center rounded-2xl border border-dashed border-border bg-surface/40 px-6 py-16 text-center">
              <div className="flex size-12 items-center justify-center rounded-2xl border border-border bg-surface-elevated text-muted-foreground">
                <Search className="size-5" />
              </div>
              <h3 className="mt-4 text-base font-semibold text-foreground">
                No se encontraron consejos
              </h3>
              <p className="mt-1 max-w-md text-xs leading-relaxed text-muted-foreground">
                No hay coincidencias con los filtros actuales. Puedes ampliar la búsqueda a todas las categorías o restablecer los filtros.
              </p>
              <div className="mt-5 flex flex-wrap justify-center gap-2.5">
                {!searchAllCategories && searchQuery.trim() && (
                  <button
                    type="button"
                    onClick={() => setSearchAllCategories(true)}
                    className="inline-flex min-h-10 items-center rounded-xl bg-primary px-4 text-xs font-semibold text-primary-foreground"
                  >
                    Buscar en todas las categorías
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery('');
                    setShowOnlyHigh(false);
                    setSearchAllCategories(false);
                  }}
                  className="inline-flex min-h-10 items-center rounded-xl border border-border bg-surface px-4 text-xs font-medium text-foreground hover:bg-surface-elevated"
                >
                  Limpiar filtros
                </button>
              </div>
            </div>
          )}
        </AnimatePresence>

        {/* Bloque de impacto preventivo */}
        <section className="mt-14 rounded-2xl border border-border/70 bg-surface/80 p-6 sm:p-8 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.05)]">
          <div className="max-w-xl">
            <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-primary">
              Cultura vial
            </p>
            <h2 className="mt-1 text-xl font-semibold tracking-tight text-foreground sm:text-2xl">
              Impacto de la conducción preventiva
            </h2>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                icon: ShieldCheck,
                title: 'Menor exposición al riesgo',
                desc: 'Anticipar maniobras y conservar distancia reduce significativamente la probabilidad de colisión.',
              },
              {
                icon: Users,
                title: 'Protección compartida',
                desc: 'Respetar prelaciones resguarda a peatones, ciclistas y ocupantes de otros vehículos.',
              },
              {
                icon: BookOpen,
                title: 'Cumplimiento normativo',
                desc: 'Conocer la Ley 769 de 2002 evita comparendos, inmovilizaciones y sanciones.',
              },
              {
                icon: Heart,
                title: 'Convivencia en la vía',
                desc: 'La cortesía y la calma disminuyen el estrés colectivo en corredores congestionados.',
              },
            ].map(({ icon: BenefitIcon, title, desc }) => (
              <div
                key={title}
                className="rounded-xl border border-border/60 bg-surface-elevated/50 p-4"
              >
                <div className="flex size-8 items-center justify-center rounded-lg bg-primary/15 text-primary">
                  <BenefitIcon className="size-4" aria-hidden="true" />
                </div>
                <h3 className="mt-3 text-sm font-semibold text-foreground">
                  {title}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                  {desc}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Cita destacada */}
        <blockquote className="mt-6 rounded-2xl border border-primary/25 bg-primary/4 p-6 sm:p-8">
          <p className="text-base font-medium leading-relaxed text-foreground sm:text-lg">
            «Un conductor que anticipa, respeta y verifica su entorno rara vez se ve involucrado en un siniestro vial.»
          </p>
          <footer className="mt-2 text-xs text-muted-foreground">
            Principio fundamental de conducción defensiva — ViaSegura
          </footer>
        </blockquote>
      </div>
    </div>
  );
}