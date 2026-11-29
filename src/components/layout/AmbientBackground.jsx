export default function AmbientBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden select-none"
    >
      {/* Resplandor radial superior sin filter:blur */}
      <div className="absolute inset-x-0 top-0 h-130 bg-[radial-gradient(ellipse_75%_55%_at_50%_-10%,color-mix(in_srgb,var(--color-primary)_14%,transparent),transparent_75%)]" />

      {/* Retícula arquitectónica con desvanecimiento en bordes */}
      <div className="absolute inset-0 bg-grid-pattern opacity-70 mask-[radial-gradient(ellipse_85%_75%_at_50%_35%,#000_45%,transparent_100%)]" />

      {/* Trazos de flujo vial (desactivados si el usuario prefiere reducir movimiento) */}
      <div className="absolute inset-0 motion-reduce:hidden">
        {/* Haz horizontal superior */}
        <span
          className="animate-beam-x absolute top-[18%] left-0 h-px w-44 bg-linear-to-r from-transparent via-primary/70 to-transparent"
          style={{ animationDuration: '11s', animationDelay: '0s' }}
        />

        {/* Haz horizontal medio-bajo */}
        <span
          className="animate-beam-x absolute top-[68%] left-0 h-px w-56 bg-linear-to-r from-transparent via-primary/45 to-transparent"
          style={{ animationDuration: '15s', animationDelay: '4.5s' }}
        />

        {/* Haz vertical izquierdo */}
        <span
          className="animate-beam-y absolute top-0 left-[22%] h-40 w-px bg-linear-to-b from-transparent via-primary/50 to-transparent"
          style={{ animationDuration: '13s', animationDelay: '2s' }}
        />

        {/* Haz vertical derecho */}
        <span
          className="animate-beam-y absolute top-0 right-[24%] h-48 w-px bg-linear-to-b from-transparent via-primary/60 to-transparent"
          style={{ animationDuration: '16s', animationDelay: '7s' }}
        />
      </div>
    </div>
  );
}