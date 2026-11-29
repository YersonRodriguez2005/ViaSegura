import { lazy, Suspense, useEffect } from 'react';
import { Routes, Route, useLocation, Navigate } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import Header from './components/layout/Header';
import Footer from './components/layout/Footer';
import AmbientBackground from './components/layout/AmbientBackground';
import Home from './pages/Home';

const Teoria = lazy(() => import('./pages/Teoria'));
const Tips = lazy(() => import('./pages/Tips'));
const Evaluaciones = lazy(() => import('./pages/Evaluaciones'));
const Estadisticas = lazy(() => import('./pages/Estadisticas'));

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname]);

  return null;
}

function PageFallback() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 space-y-6">
      <div className="h-8 w-48 rounded-lg bg-surface-elevated animate-pulse" />
      <div className="h-4 w-96 max-w-full rounded-md bg-surface-elevated animate-pulse" />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4">
        <div className="h-52 rounded-2xl border border-border/60 bg-surface/60 animate-pulse" />
        <div className="h-52 rounded-2xl border border-border/60 bg-surface/60 animate-pulse" />
      </div>
    </div>
  );
}

const App = () => {
  return (
    <MotionConfig reducedMotion="user">
      <div className="relative flex min-h-dvh flex-col text-foreground selection:bg-primary/20 selection:text-primary">
        <AmbientBackground />
        <ScrollToTop />
        <Header />

        <main className="flex-1">
          <Suspense fallback={<PageFallback />}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/teoria" element={<Teoria />} />
              <Route path="/tips" element={<Tips />} />
              <Route path="/evaluaciones" element={<Evaluaciones />} />
              <Route path="/estadisticas" element={<Estadisticas />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </Suspense>
        </main>

        <Footer />
      </div>
    </MotionConfig>
  );
};

export default App;