import { useSearchParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Bike, Car, BookOpen } from 'lucide-react';
import TeoriaMoto from './teoria/TeoriaMoto';
import TeoriaCarro from './teoria/TeoriaCarro';
import { cn } from '../utils/cn';

const vehicleTabs = [
  { id: 'moto', label: 'Motocicleta', icon: Bike },
  { id: 'carro', label: 'Automóvil', icon: Car },
];

export default function Teoria() {
  const [searchParams, setSearchParams] = useSearchParams();
  const activeView = searchParams.get('vehiculo') === 'carro' ? 'carro' : 'moto';

  const handleSelectView = (view) => {
    setSearchParams({ vehiculo: view }, { replace: true });
  };

  return (
    <div className="relative overflow-hidden">

      <div className="mx-auto max-w-6xl px-4 pt-10 pb-16 sm:px-6 sm:pt-14 lg:px-8">
        {/* Action Header */}
        <header className="flex flex-col justify-between gap-6 border-b border-border/60 pb-8 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.08em] text-primary">
              <BookOpen className="size-3.5" aria-hidden="true" />
              <span>Módulo de Formación • Ley 769 de 2002</span>
            </div>
            <h1 className="mt-2 text-2xl font-semibold tracking-[-0.02em] text-foreground sm:text-4xl">
              Fundamentos de Educación Vial
            </h1>
            <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground sm:text-base">
              Selecciona tu categoría de vehículo para consultar la normativa colombiana, señalización, conducción preventiva y requisitos legales.
            </p>
          </div>

          {/* Selector segmentado de vehículo */}
          <div
            role="tablist"
            aria-label="Seleccionar tipo de vehículo"
            className="inline-flex w-full rounded-2xl border border-border/70 bg-surface/80 p-1.5 backdrop-blur-md shadow-[inset_0_1px_0_0_rgba(255,255,255,0.05)] md:w-auto"
          >
            {vehicleTabs.map(({ id, label, icon: Icon }) => {
              const isSelected = activeView === id;
              return (
                <button
                  key={id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => handleSelectView(id)}
                  className={cn(
                    'relative flex min-h-11 flex-1 items-center justify-center gap-2 rounded-xl px-5 text-sm font-semibold transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 md:flex-initial',
                    isSelected
                      ? 'text-primary-foreground'
                      : 'text-muted-foreground hover:text-foreground'
                  )}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="teoria-vehicle-tab"
                      transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                      className="absolute inset-0 rounded-xl bg-primary shadow-xs"
                    />
                  )}
                  <Icon className="relative z-10 size-4" aria-hidden="true" />
                  <span className="relative z-10">{label}</span>
                </button>
              );
            })}
          </div>
        </header>

        {/* Contenido dinámico */}
        <div className="mt-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeView}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            >
              {activeView === 'moto' ? <TeoriaMoto /> : <TeoriaCarro />}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}