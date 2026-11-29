import { useState, useEffect } from 'react';
import {
  Menu,
  X,
  Sun,
  Moon,
  Home,
  BookOpen,
  Lightbulb,
  ClipboardCheck,
  BarChart3,
  ArrowUpRight,
} from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import { cn } from '../../utils/cn';
import ViaSeguraIcon from '../ui/ViaSeguraIcon';

const navLinks = [
  { name: 'Inicio', path: '/', icon: Home },
  { name: 'Teoría', path: '/teoria', icon: BookOpen },
  { name: 'Tips', path: '/tips', icon: Lightbulb },
  { name: 'Evaluaciones', path: '/evaluaciones', icon: ClipboardCheck },
  { name: 'Estadísticas', path: '/estadisticas', icon: BarChart3 },
];

export default function Header() {
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [isDark, setIsDark] = useState(() => {
    const saved = localStorage.getItem('viasegura-theme');
    return saved ? saved === 'dark' : true;
  });

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 300,
    damping: 35,
    restDelta: 0.001,
  });

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
      localStorage.setItem('viasegura-theme', 'dark');
    } else {
      root.classList.remove('dark');
      localStorage.setItem('viasegura-theme', 'light');
    }
  }, [isDark]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  return (
    <header
      className={cn(
        'sticky top-0 z-50 w-full border-b transition-all duration-200 backdrop-blur-xl',
        scrolled
          ? 'border-border/80 bg-background/90 shadow-lg shadow-black/5 dark:shadow-black/35'
          : 'border-border/50 bg-background/70'
      )}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* Marca con isotipo adaptativo */}
        <Link
          to="/"
          className="group flex shrink-0 items-center gap-2.5 rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50"
        >
          <div className="relative flex size-9 items-center justify-center rounded-xl border border-amber-500/35 bg-white text-amber-600 shadow-xs transition-all duration-200 group-hover:scale-105 group-hover:border-primary group-hover:bg-primary group-hover:text-primary-foreground dark:border-primary/40 dark:bg-[#09090b] dark:text-primary dark:shadow-[inset_0_1px_0_0_rgba(255,255,255,0.08)]">
            <ViaSeguraIcon className="size-6 transition-transform duration-200 group-hover:scale-105" />
          </div>
          <div className="flex flex-col">
            <div className="flex items-center gap-1.5">
              <span className="text-base font-semibold tracking-tight text-foreground">
                ViaSegura
              </span>
              <span className="size-1.5 rounded-full bg-primary" aria-hidden="true" />
            </div>
            <span className="text-[11px] font-medium tracking-wide text-muted-foreground">
              Educación Vial
            </span>
          </div>
        </Link>

        {/* Navegación Desktop con iconos */}
        <nav
          aria-label="Navegación principal"
          className="hidden lg:flex items-center gap-1 rounded-full border border-border/70 bg-surface/80 p-1 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.05)]"
        >
          {navLinks.map(({ name, path, icon: Icon }) => {
            const isActive = location.pathname === path;
            return (
              <Link
                key={path}
                to={path}
                className={cn(
                  'relative flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50',
                  isActive
                    ? 'text-primary-foreground font-semibold'
                    : 'text-muted-foreground hover:text-foreground'
                )}
              >
                {isActive && (
                  <motion.span
                    layoutId="header-active-pill"
                    transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-primary shadow-xs"
                  />
                )}
                <Icon className="relative z-10 size-3.5 shrink-0" aria-hidden="true" />
                <span className="relative z-10">{name}</span>
              </Link>
            );
          })}
        </nav>

        {/* Controles */}
        <div className="flex items-center gap-2">
          {location.pathname !== '/evaluaciones' && (
            <Link
              to="/evaluaciones"
              className="hidden sm:inline-flex h-9 items-center gap-1.5 rounded-xl border border-primary/35 bg-primary/10 px-3 text-xs font-semibold text-primary transition-all duration-150 hover:bg-primary hover:text-primary-foreground active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50"
            >
              <span>Simulacro</span>
              <ArrowUpRight className="size-3.5" aria-hidden="true" />
            </Link>
          )}

          <button
            type="button"
            onClick={() => setIsDark((prev) => !prev)}
            aria-label={isDark ? 'Cambiar a tema claro' : 'Cambiar a tema oscuro'}
            title={isDark ? 'Tema claro' : 'Tema oscuro'}
            className="inline-flex min-h-11 min-w-11 lg:min-h-9 lg:min-w-9 items-center justify-center rounded-xl border border-border/70 bg-surface/80 text-muted-foreground transition-colors hover:border-primary/40 hover:text-foreground active:scale-[0.96] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={isDark ? 'sun' : 'moon'}
                initial={{ opacity: 0, rotate: -30, scale: 0.8 }}
                animate={{ opacity: 1, rotate: 0, scale: 1 }}
                exit={{ opacity: 0, rotate: 30, scale: 0.8 }}
                transition={{ duration: 0.15 }}
                className="flex items-center justify-center"
              >
                {isDark ? <Sun className="size-4" /> : <Moon className="size-4" />}
              </motion.span>
            </AnimatePresence>
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={menuOpen}
            className="inline-flex min-h-11 min-w-11 lg:hidden items-center justify-center rounded-xl border border-border/70 bg-surface/80 text-foreground transition-colors hover:bg-surface-elevated active:scale-[0.96] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50"
          >
            {menuOpen ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      {/* Barra de progreso de lectura */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX }}
        className="pointer-events-none absolute inset-x-0 bottom-0 h-0.5 origin-left bg-primary/85"
      />

      {/* Menú Móvil / Tablet */}
      <AnimatePresence>
        {menuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18 }}
              onClick={() => setMenuOpen(false)}
              className="fixed inset-0 top-16 z-40 bg-black/60 backdrop-blur-xs lg:hidden"
            />
            <motion.nav
              aria-label="Navegación móvil"
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-50 border-b border-border bg-surface/95 px-4 py-4 shadow-2xl backdrop-blur-xl lg:hidden"
            >
              <ul className="flex flex-col gap-1.5">
                {navLinks.map(({ name, path, icon: Icon }) => {
                  const isActive = location.pathname === path;
                  return (
                    <li key={path}>
                      <Link
                        to={path}
                        className={cn(
                          'flex min-h-11 items-center justify-between rounded-xl px-3.5 text-sm font-medium transition-colors',
                          isActive
                            ? 'bg-primary text-primary-foreground font-semibold shadow-xs'
                            : 'text-muted-foreground hover:bg-surface-elevated hover:text-foreground'
                        )}
                      >
                        <span className="flex items-center gap-3">
                          <Icon className="size-4 shrink-0" aria-hidden="true" />
                          <span>{name}</span>
                        </span>
                        {isActive && (
                          <span className="size-1.5 rounded-full bg-current" />
                        )}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </motion.nav>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}