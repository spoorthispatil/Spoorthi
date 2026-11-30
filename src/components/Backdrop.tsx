/** Ambient background: aurora orbs, a faint grid and a vignette. */
export function Backdrop() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="absolute inset-0 bg-base transition-colors duration-500" />

      <div
        className="absolute -left-[18%] top-[-12%] h-[62vw] w-[62vw] rounded-full blur-[110px] animate-aurora"
        style={{
          background:
            'radial-gradient(circle at 50% 50%, rgba(198,255,61,0.16), rgba(198,255,61,0) 66%)',
        }}
      />
      <div
        className="absolute -right-[14%] top-[26%] h-[52vw] w-[52vw] rounded-full blur-[120px] animate-aurora"
        style={{
          animationDelay: '-8s',
          background:
            'radial-gradient(circle at 50% 50%, rgba(255,107,74,0.16), rgba(255,107,74,0) 68%)',
        }}
      />
      <div
        className="absolute bottom-[-18%] left-[24%] h-[46vw] w-[46vw] rounded-full blur-[130px] animate-aurora"
        style={{
          animationDelay: '-15s',
          background:
            'radial-gradient(circle at 50% 50%, rgba(120,120,255,0.12), rgba(120,120,255,0) 70%)',
        }}
      />

      <div
        className="absolute inset-0 opacity-[0.16]"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgb(var(--line) / 0.09) 1px, transparent 1px), linear-gradient(to bottom, rgb(var(--line) / 0.09) 1px, transparent 1px)',
          backgroundSize: '88px 88px',
          maskImage: 'radial-gradient(ellipse 90% 60% at 50% 20%, #000 20%, transparent 78%)',
          WebkitMaskImage:
            'radial-gradient(ellipse 90% 60% at 50% 20%, #000 20%, transparent 78%)',
        }}
      />

      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse at 50% 0%, transparent 40%, rgb(var(--bg) / 0.85) 100%)',
        }}
      />
    </div>
  )
}
