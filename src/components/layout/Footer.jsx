import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  Github,
  Linkedin,
  ArrowUp,
  Home,
  BookOpen,
  Lightbulb,
  ClipboardCheck,
  BarChart3,
  ShieldCheck,
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '../../utils/cn';
import ViaSeguraIcon from '../ui/ViaSeguraIcon';

const footerLinks = [
  { name: 'Inicio', path: '/', icon: Home },
  { name: 'Teoría', path: '/teoria', icon: BookOpen },
  { name: 'Tips', path: '/tips', icon: Lightbulb },
  { name: 'Evaluaciones', path: '/evaluaciones', icon: ClipboardCheck },
  { name: 'Estadísticas', path: '/estadisticas', icon: BarChart3 },
];

export default function Footer() {
  const location = useLocation();
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 360);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <footer className="mt-12 border-t border-border/60 bg-surface/60 backdrop-blur-md">
        <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 lg:px-8">
          {/* Fila superior compacta: Marca + Navegación con iconos */}
          <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-3">
              <Link
                to="/"
                className="group inline-flex w-fit items-center gap-2 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50"
              >
                <div className="flex size-7 items-center justify-center rounded-lg border border-amber-500/35 bg-white text-amber-600 shadow-xs transition-colors group-hover:border-primary group-hover:bg-primary group-hover:text-primary-foreground dark:border-primary/40 dark:bg-[#09090b] dark:text-primary">
                  <ViaSeguraIcon className="size-4.5" />
                </div>
                <span className="text-sm font-semibold tracking-tight text-foreground">
                  ViaSegura
                </span>
              </Link>

              <span className="hidden text-border sm:inline" aria-hidden="true">
                |
              </span>

              <p className="inline-flex items-center gap-1.5 text-xs text-muted-foreground">
                <ShieldCheck className="size-3.5 shrink-0 text-primary" aria-hidden="true" />
                <span>
                  Conduce con <strong className="font-medium text-foreground">responsabilidad</strong>. Siempre te esperan en casa.
                </span>
              </p>
            </div>

            <nav
              aria-label="Navegación secundaria"
              className="flex flex-wrap items-center gap-1.5"
            >
              {footerLinks.map(({ name, path, icon: Icon }) => {
                const isActive = location.pathname === path;
                return (
                  <Link
                    key={path}
                    to={path}
                    className={cn(
                      'inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-medium transition-colors',
                      isActive
                        ? 'bg-primary/12 text-primary ring-1 ring-inset ring-primary/25'
                        : 'text-muted-foreground hover:bg-surface-elevated/80 hover:text-foreground'
                    )}
                  >
                    <Icon className="size-3.5 shrink-0" aria-hidden="true" />
                    <span>{name}</span>
                  </Link>
                );
              })}
            </nav>
          </div>

          {/* Fila inferior: Copyright + Créditos */}
          <div className="mt-4 flex flex-col items-center justify-between gap-3 border-t border-border/50 pt-4 text-xs text-muted-foreground sm:flex-row">
            <div className="flex flex-wrap items-center justify-center gap-2 tabular-nums sm:justify-start">
              <span>© {new Date().getFullYear()} ViaSegura.</span>
              <span aria-hidden="true" className="text-border">•</span>
              <span>Ley 769 de 2002 · Colombia</span>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-muted-foreground">Por</span>
              <a
                href="https://www.linkedin.com/in/yerson-rodriguez/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-border/60 bg-surface-elevated/50 px-2.5 py-1 font-medium text-foreground transition-colors hover:border-primary/40 hover:text-primary"
              >
                <Linkedin className="size-3.5 text-primary" aria-hidden="true" />
                <span>Yerson Rodríguez</span>
              </a>
              <a
                href="https://github.com/YersonRodriguez2005"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Perfil de GitHub de Yerson Rodríguez"
                className="inline-flex items-center gap-1.5 rounded-lg border border-border/60 bg-surface-elevated/50 px-2.5 py-1 font-medium text-foreground transition-colors hover:border-primary/40 hover:text-primary"
              >
                <Github className="size-3.5" aria-hidden="true" />
                <span>GitHub</span>
              </a>
            </div>
          </div>
        </div>
      </footer>

      {/* Botón flotante volver arriba */}
      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            type="button"
            initial={{ opacity: 0, scale: 0.9, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 8 }}
            transition={{ duration: 0.18 }}
            onClick={scrollToTop}
            aria-label="Volver arriba"
            title="Volver arriba"
            className="fixed right-5 bottom-5 z-40 inline-flex min-h-11 min-w-11 items-center justify-center rounded-full border border-primary/40 bg-surface/95 text-primary shadow-lg backdrop-blur-md transition-colors hover:bg-primary hover:text-primary-foreground active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50"
          >
            <ArrowUp className="size-4" />
          </motion.button>
        )}
      </AnimatePresence>
    </>
  );
}