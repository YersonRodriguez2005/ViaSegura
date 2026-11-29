import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Shield,
  Car,
  BookOpen,
  CheckCircle2,
  XCircle,
  RotateCcw,
  Trophy,
  AlertTriangle,
  Bike,
  ArrowLeft,
  ArrowRight,
  ClipboardCheck,
} from 'lucide-react';
import { cn } from '../utils/cn';
import {
  generalQuestions,
  motoQuestions,
  carroQuestions,
} from '../data/questions';

const MODES = [
  {
    id: 'general',
    label: 'Normativa General',
    sublabel: 'Todos los actores viales',
    icon: BookOpen,
    badgeClass: 'bg-primary/10 text-primary ring-primary/25',
    description:
      'Señales de tránsito, prelación en intersecciones, límites de velocidad y reglas esenciales del Código Nacional de Tránsito.',
    questions: generalQuestions,
  },
  {
    id: 'moto',
    label: 'Motocicleta',
    sublabel: 'Categorías A1 / A2',
    icon: Bike,
    badgeClass:
      'bg-amber-500/10 text-amber-600 dark:text-amber-400 ring-amber-500/25',
    description:
      'Equipamiento certificado, frenado progresivo, conducción defensiva, mantenimiento preventivo y requisitos A1/A2.',
    questions: motoQuestions,
  },
  {
    id: 'carro',
    label: 'Automóvil',
    sublabel: 'Categoría B',
    icon: Car,
    badgeClass:
      'bg-sky-500/10 text-sky-600 dark:text-sky-400 ring-sky-500/25',
    description:
      'Seguridad pasiva, posición al volante, revisión técnico-mecánica (RTM), maniobras en carretera y documentación.',
    questions: carroQuestions,
  },
];

function shuffleQuestions(list, limit = 10) {
  const copy = [...list];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy.slice(0, limit);
}

export default function Evaluaciones() {
  const [selectedMode, setSelectedMode] = useState(null);
  const [questions, setQuestions] = useState([]);
  const [userAnswers, setUserAnswers] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [score, setScore] = useState(0);
  const [reviewFilter, setReviewFilter] = useState('all');

  const startEvaluation = (mode) => {
    setQuestions(shuffleQuestions(mode.questions, 10));
    setUserAnswers({});
    setSubmitted(false);
    setScore(0);
    setReviewFilter('all');
    setSelectedMode(mode);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectOption = (questionIndex, optionIndex) => {
    if (submitted) return;
    setUserAnswers((prev) => ({ ...prev, [questionIndex]: optionIndex }));
  };

  const handleSubmit = () => {
    if (Object.keys(userAnswers).length < questions.length) return;
    let points = 0;
    questions.forEach((q, idx) => {
      if (userAnswers[idx] === q.correctAnswer) points += 1;
    });
    setScore(points);
    setSubmitted(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBackToModes = () => {
    setSelectedMode(null);
    setSubmitted(false);
    setUserAnswers({});
    setScore(0);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToQuestion = (index) => {
    const el = document.getElementById(`question-card-${index}`);
    if (el) {
      const y = el.getBoundingClientRect().top + window.scrollY - 148;
      window.scrollTo({ top: Math.max(0, y), behavior: 'smooth' });
    }
  };

  const answeredCount = Object.keys(userAnswers).length;
  const progressPct =
    questions.length > 0 ? (answeredCount / questions.length) * 100 : 0;

  const resultFeedback = useMemo(() => {
    if (score === 10) {
      return {
        status: 'Puntaje perfecto',
        badge: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 ring-emerald-500/25',
        stroke: '#10b981',
        message:
          'Dominas completamente este módulo. Mantén ese mismo criterio preventivo cada vez que salgas a la vía.',
      };
    }
    if (score >= 8) {
      return {
        status: 'Aprobado con solvencia',
        badge: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 ring-emerald-500/25',
        stroke: '#10b981',
        message:
          'Excelente desempeño. Tienes bases sólidas sobre la normativa y la seguridad vial en Colombia.',
      };
    }
    if (score >= 6) {
      return {
        status: 'En progreso',
        badge: 'bg-primary/15 text-primary ring-primary/30',
        stroke: '#facc15',
        message:
          'Buen resultado, aunque aún hay detalles normativos por afinar. Revisa las preguntas falladas abajo.',
      };
    }
    return {
      status: 'Requiere repaso',
      badge: 'bg-red-500/10 text-red-600 dark:text-red-400 ring-red-500/25',
      stroke: '#ef4444',
      message:
        'Te recomendamos repasar los módulos teóricos correspondientes antes de realizar un nuevo intento.',
    };
  }, [score]);

  const reviewedQuestions = useMemo(() => {
    return questions
      .map((q, index) => ({
        ...q,
        index,
        userAnswer: userAnswers[index],
        isCorrect: userAnswers[index] === q.correctAnswer,
      }))
      .filter((item) => (reviewFilter === 'wrong' ? !item.isCorrect : true));
  }, [questions, userAnswers, reviewFilter]);

  // ═════════════════════════════════════════════════════════════════
  // VISTA 1 — SELECCIÓN DE MÓDULO
  // ═════════════════════════════════════════════════════════════════
  if (!selectedMode) {
    return (
      <div className="relative overflow-hidden">

        <div className="mx-auto max-w-6xl px-4 pt-10 pb-16 sm:px-6 sm:pt-14 lg:px-8">
          <header className="max-w-2xl border-b border-border/60 pb-8">
            <div className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.08em] text-primary">
              <ClipboardCheck className="size-3.5" aria-hidden="true" />
              <span>Simulador Teórico • Colombia</span>
            </div>
            <h1 className="mt-2 text-2xl font-semibold tracking-[-0.02em] text-foreground sm:text-4xl">
              Evaluaciones de Seguridad Vial
            </h1>
            <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground sm:text-base">
              Elige una categoría para iniciar un cuestionario de{' '}
              <span className="font-medium text-foreground tabular-nums">
                10 preguntas aleatorias
              </span>{' '}
              con calificación inmediata y revisión detallada.
            </p>
          </header>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3"
          >
            {MODES.map((m) => {
              const Icon = m.icon;
              return (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => startEvaluation(m)}
                  className="group flex h-full flex-col justify-between rounded-2xl border border-border/70 bg-surface/80 p-6 text-left backdrop-blur-md shadow-[inset_0_1px_0_0_rgba(255,255,255,0.05)] transition-all duration-200 hover:border-primary/45 hover:bg-surface active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex size-11 items-center justify-center rounded-xl border border-border/80 bg-surface-elevated text-primary transition-colors group-hover:border-primary/35 group-hover:bg-primary/15">
                        <Icon className="size-5" aria-hidden="true" />
                      </div>
                      <span
                        className={cn(
                          'inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium ring-1 ring-inset tabular-nums',
                          m.badgeClass
                        )}
                      >
                        <span className="size-1.5 rounded-full bg-current" />
                        {m.questions.length} en banco
                      </span>
                    </div>

                    <h2 className="mt-5 text-lg font-semibold tracking-tight text-foreground group-hover:text-primary transition-colors">
                      {m.label}
                    </h2>
                    <p className="mt-0.5 text-xs font-medium text-primary/90">
                      {m.sublabel}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                      {m.description}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-border/50 pt-4 text-xs font-semibold text-foreground group-hover:text-primary">
                    <span>Iniciar simulacro (10 preguntas)</span>
                    <ArrowRight className="size-4 transition-transform duration-150 group-hover:translate-x-0.5" />
                  </div>
                </button>
              );
            })}
          </motion.div>

          <div className="mt-8 flex flex-col justify-between gap-4 rounded-2xl border border-border/70 bg-surface/60 p-5 sm:flex-row sm:items-center">
            <div className="flex items-start gap-3">
              <Shield className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden="true" />
              <div>
                <p className="text-sm font-medium text-foreground">
                  ¿Primera vez presentando el simulacro?
                </p>
                <p className="mt-0.5 text-xs text-muted-foreground">
                  Consulta primero los módulos de formación para repasar señales reglamentarias, distancias y documentación vigente.
                </p>
              </div>
            </div>
            <Link
              to="/teoria"
              className="inline-flex min-h-10 shrink-0 items-center justify-center gap-1.5 rounded-xl border border-border bg-surface-elevated px-4 py-2 text-xs font-semibold text-foreground transition-colors hover:border-primary/40 hover:text-primary"
            >
              <span>Repasar teoría</span>
              <ArrowRight className="size-3.5" />
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const ModeIcon = selectedMode.icon;

  // ═════════════════════════════════════════════════════════════════
  // VISTA 2 — RESULTADOS Y REVISIÓN
  // ═════════════════════════════════════════════════════════════════
  if (submitted) {
    const pct = Math.round((score / questions.length) * 100);
    const circumference = 2 * Math.PI * 46;
    const strokeOffset = circumference - (pct / 100) * circumference;
    const wrongCount = questions.length - score;

    return (
      <div className="mx-auto max-w-3xl px-4 pt-8 pb-16 sm:px-6 sm:pt-12">
        <div className="mb-6 flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={handleBackToModes}
            className="inline-flex min-h-10 items-center gap-1.5 rounded-xl border border-border/70 bg-surface/80 px-3.5 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft className="size-3.5" />
            <span>Cambiar módulo</span>
          </button>

          <span className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
            <ModeIcon className="size-3.5 text-primary" />
            <span>
              {selectedMode.label} • {selectedMode.sublabel}
            </span>
          </span>
        </div>

        {/* Tarjeta resumen de calificación */}
        <motion.section
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          className="rounded-3xl border border-border/80 bg-surface/90 p-6 sm:p-8 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.06)]"
        >
          <div className="flex flex-col items-center gap-6 sm:flex-row sm:items-center sm:justify-between">
            <div className="space-y-3 text-center sm:text-left">
              <span
                className={cn(
                  'inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium ring-1 ring-inset',
                  resultFeedback.badge
                )}
              >
                <span className="size-1.5 rounded-full bg-current" />
                {resultFeedback.status}
              </span>

              <h1 className="text-2xl font-semibold tracking-[-0.02em] text-foreground sm:text-3xl">
                Evaluación Finalizada
              </h1>

              <p className="max-w-md text-sm leading-relaxed text-muted-foreground">
                {resultFeedback.message}
              </p>

              <div className="flex flex-wrap justify-center gap-4 pt-1 text-xs tabular-nums sm:justify-start">
                <span className="inline-flex items-center gap-1.5 font-medium text-emerald-500">
                  <CheckCircle2 className="size-4" />
                  {score} correctas
                </span>
                <span className="inline-flex items-center gap-1.5 font-medium text-red-400">
                  <XCircle className="size-4" />
                  {wrongCount} incorrectas
                </span>
              </div>
            </div>

            {/* Indicador circular de puntuación */}
            <div className="relative flex size-32 shrink-0 items-center justify-center">
              <svg className="size-32 -rotate-90" viewBox="0 0 108 108">
                <circle
                  cx="54"
                  cy="54"
                  r="46"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="8"
                  className="text-surface-elevated"
                />
                <motion.circle
                  cx="54"
                  cy="54"
                  r="46"
                  fill="none"
                  stroke={resultFeedback.stroke}
                  strokeWidth="8"
                  strokeLinecap="round"
                  strokeDasharray={circumference}
                  initial={{ strokeDashoffset: circumference }}
                  animate={{ strokeDashoffset: strokeOffset }}
                  transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
                />
              </svg>
              <div className="absolute text-center tabular-nums">
                <span className="block text-3xl font-semibold tracking-tight text-foreground">
                  {score}
                  <span className="text-base font-normal text-muted-foreground">
                    /10
                  </span>
                </span>
                <span className="text-xs font-medium text-muted-foreground">
                  {pct}%
                </span>
              </div>
            </div>
          </div>

          <div className="mt-7 flex flex-col gap-3 border-t border-border/60 pt-6 sm:flex-row">
            <button
              type="button"
              onClick={() => startEvaluation(selectedMode)}
              className="inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-xl bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition-all hover:brightness-110 active:scale-[0.98]"
            >
              <RotateCcw className="size-4" />
              <span>Intentar de nuevo</span>
            </button>

            <button
              type="button"
              onClick={handleBackToModes}
              className="inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-xl border border-border bg-surface-elevated px-5 py-2.5 text-sm font-medium text-foreground transition-colors hover:border-primary/40"
            >
              <span>Elegir otro módulo</span>
            </button>
          </div>
        </motion.section>

        {/* Revisión detallada de respuestas */}
        <section className="mt-10 space-y-5">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
            <div className="flex items-center gap-2">
              <Trophy className="size-4 text-primary" />
              <h2 className="text-lg font-semibold tracking-tight text-foreground">
                Revisión de respuestas
              </h2>
            </div>

            {wrongCount > 0 && (
              <div className="inline-flex rounded-xl border border-border/70 bg-surface/80 p-1 text-xs">
                <button
                  type="button"
                  onClick={() => setReviewFilter('all')}
                  className={cn(
                    'rounded-lg px-3 py-1.5 font-medium transition-colors tabular-nums',
                    reviewFilter === 'all'
                      ? 'bg-primary text-primary-foreground font-semibold'
                      : 'text-muted-foreground hover:text-foreground'
                  )}
                >
                  Todas ({questions.length})
                </button>
                <button
                  type="button"
                  onClick={() => setReviewFilter('wrong')}
                  className={cn(
                    'rounded-lg px-3 py-1.5 font-medium transition-colors tabular-nums',
                    reviewFilter === 'wrong'
                      ? 'bg-primary text-primary-foreground font-semibold'
                      : 'text-muted-foreground hover:text-foreground'
                  )}
                >
                  Por reforzar ({wrongCount})
                </button>
              </div>
            )}
          </div>

          <div className="space-y-4">
            {reviewedQuestions.map((item) => (
              <article
                key={item.index}
                className={cn(
                  'rounded-2xl border p-5 transition-colors',
                  item.isCorrect
                    ? 'border-emerald-500/25 bg-emerald-500/4'
                    : 'border-red-500/25 bg-red-500/4'
                )}
              >
                <div className="flex items-start gap-3">
                  {item.isCorrect ? (
                    <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-emerald-500" />
                  ) : (
                    <XCircle className="mt-0.5 size-5 shrink-0 text-red-400" />
                  )}
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-semibold leading-snug text-foreground">
                      <span className="mr-1.5 text-muted-foreground tabular-nums">
                        {item.index + 1}.
                      </span>
                      {item.question}
                    </p>

                    <div className="mt-3.5 space-y-2">
                      {item.options.map((opt, optIdx) => {
                        const isRightOption = optIdx === item.correctAnswer;
                        const isUserWrongChoice =
                          optIdx === item.userAnswer && !item.isCorrect;

                        return (
                          <div
                            key={optIdx}
                            className={cn(
                              'flex items-center justify-between gap-3 rounded-xl border px-3.5 py-2.5 text-xs sm:text-sm',
                              isRightOption
                                ? 'border-emerald-500/35 bg-emerald-500/12 font-medium text-emerald-700 dark:text-emerald-300'
                                : isUserWrongChoice
                                  ? 'border-red-500/35 bg-red-500/12 text-red-700 dark:text-red-300'
                                  : 'border-border/50 bg-surface/60 text-muted-foreground'
                            )}
                          >
                            <span>{opt}</span>
                            {isRightOption && (
                              <span className="shrink-0 text-[11px] font-semibold uppercase tracking-wider">
                                Correcta
                              </span>
                            )}
                            {isUserWrongChoice && (
                              <span className="shrink-0 text-[11px] font-semibold uppercase tracking-wider">
                                Tu respuesta
                              </span>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>
      </div>
    );
  }

  // ═════════════════════════════════════════════════════════════════
  // VISTA 3 — EVALUACIÓN EN CURSO
  // ═════════════════════════════════════════════════════════════════
  return (
    <div className="mx-auto max-w-3xl px-4 pt-6 pb-16 sm:px-6 sm:pt-10">
      {/* Barra de progreso y navegación rápida sticky */}
      <div className="sticky top-20 z-30 mb-8 rounded-2xl border border-border/80 bg-surface/90 p-4 backdrop-blur-xl shadow-lg">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={handleBackToModes}
              className="inline-flex min-h-9 items-center gap-1 rounded-lg px-2.5 text-xs font-medium text-muted-foreground transition-colors hover:bg-surface-elevated hover:text-foreground"
            >
              <ArrowLeft className="size-3.5" />
              <span>Salir</span>
            </button>
            <span className="text-border">|</span>
            <div className="flex items-center gap-1.5 text-xs font-semibold text-foreground">
              <ModeIcon className="size-4 text-primary" />
              <span>{selectedMode.label}</span>
            </div>
          </div>

          <span className="text-xs font-medium text-muted-foreground tabular-nums">
            <strong className="font-semibold text-foreground">
              {answeredCount}
            </strong>{' '}
            de {questions.length} respondidas
          </span>
        </div>

        {/* Barra lineal */}
        <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-surface-elevated">
          <div
            className="h-full rounded-full bg-primary transition-all duration-300"
            style={{ width: `${progressPct}%` }}
          />
        </div>

        {/* Navegador de preguntas */}
        <div
          aria-label="Navegación rápida de preguntas"
          className="mt-3 flex items-center justify-between gap-1 overflow-x-auto pt-0.5"
        >
          {questions.map((_, idx) => {
            const isAnswered = userAnswers[idx] !== undefined;
            return (
              <button
                key={idx}
                type="button"
                onClick={() => scrollToQuestion(idx)}
                aria-label={`Ir a la pregunta ${idx + 1}${isAnswered ? ' (respondida)' : ' (pendiente)'}`}
                className={cn(
                  'flex size-7 shrink-0 items-center justify-center rounded-lg text-xs font-semibold tabular-nums transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50',
                  isAnswered
                    ? 'bg-primary text-primary-foreground'
                    : 'border border-border/70 bg-surface-elevated/70 text-muted-foreground hover:border-primary/40 hover:text-foreground'
                )}
              >
                {idx + 1}
              </button>
            );
          })}
        </div>
      </div>

      {/* Encabezado del cuestionario */}
      <header className="mb-8">
        <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-primary">
          Simulacro activo • {selectedMode.sublabel}
        </p>
        <h1 className="mt-1 text-2xl font-semibold tracking-[-0.02em] text-foreground sm:text-3xl">
          Evaluación: {selectedMode.label}
        </h1>
      </header>

      {/* Listado de preguntas */}
      <div className="space-y-5">
        {questions.map((q, i) => {
          const isAnswered = userAnswers[i] !== undefined;
          return (
            <fieldset
              id={`question-card-${i}`}
              key={i}
              className={cn(
                'rounded-2xl border bg-surface/80 p-5 sm:p-6 backdrop-blur-md transition-colors duration-200 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.04)]',
                isAnswered ? 'border-primary/35' : 'border-border/70'
              )}
            >
              <legend className="sr-only">Pregunta {i + 1}</legend>
              <div className="flex items-start gap-3.5">
                <span
                  className={cn(
                    'flex size-7 shrink-0 items-center justify-center rounded-lg text-xs font-semibold tabular-nums transition-colors',
                    isAnswered
                      ? 'bg-primary text-primary-foreground'
                      : 'border border-border bg-surface-elevated text-muted-foreground'
                  )}
                >
                  {i + 1}
                </span>
                <p className="pt-0.5 text-sm font-semibold leading-snug text-foreground sm:text-base">
                  {q.question}
                </p>
              </div>

              <div className="mt-4 space-y-2.5 sm:pl-10">
                {q.options.map((opt, j) => {
                  const isSelected = userAnswers[i] === j;
                  return (
                    <label
                      key={j}
                      className={cn(
                        'flex min-h-11 cursor-pointer items-center gap-3 rounded-xl border px-4 py-2.5 text-sm transition-all duration-150',
                        isSelected
                          ? 'border-primary/50 bg-primary/12 text-foreground font-medium'
                          : 'border-border/60 bg-surface-elevated/50 text-muted-foreground hover:border-border hover:bg-surface-elevated hover:text-foreground'
                      )}
                    >
                      <input
                        type="radio"
                        name={`question-${i}`}
                        value={j}
                        checked={isSelected}
                        onChange={() => handleSelectOption(i, j)}
                        className="sr-only"
                      />
                      <span
                        className={cn(
                          'flex size-4 shrink-0 items-center justify-center rounded-full border transition-colors',
                          isSelected
                            ? 'border-primary bg-primary'
                            : 'border-muted-foreground/50'
                        )}
                      >
                        {isSelected && (
                          <span className="size-1.5 rounded-full bg-primary-foreground" />
                        )}
                      </span>
                      <span className="leading-snug">{opt}</span>
                    </label>
                  );
                })}
              </div>
            </fieldset>
          );
        })}
      </div>

      {/* Pie de envío */}
      <div className="mt-8 rounded-2xl border border-border/70 bg-surface/80 p-5">
        <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
          {answeredCount < questions.length ? (
            <div className="flex items-center gap-2.5 text-xs text-muted-foreground">
              <AlertTriangle className="size-4 shrink-0 text-primary" />
              <span className="tabular-nums">
                Responde las{' '}
                <strong className="font-semibold text-foreground">
                  {questions.length - answeredCount}
                </strong>{' '}
                pregunta(s) pendientes para calificar el simulacro.
              </span>
            </div>
          ) : (
            <div className="flex items-center gap-2 text-xs font-medium text-emerald-500">
              <CheckCircle2 className="size-4 shrink-0" />
              <span>Todas las preguntas respondidas. Listo para enviar.</span>
            </div>
          )}

          <button
            type="button"
            onClick={handleSubmit}
            disabled={answeredCount < questions.length}
            className="inline-flex min-h-11 w-full sm:w-auto items-center justify-center gap-2 rounded-xl bg-primary px-6 py-2.5 text-sm font-semibold text-primary-foreground transition-all duration-150 hover:brightness-110 active:scale-[0.98] disabled:pointer-events-none disabled:opacity-40"
          >
            <CheckCircle2 className="size-4" />
            <span>Finalizar y calificar</span>
          </button>
        </div>
      </div>
    </div>
  );
}