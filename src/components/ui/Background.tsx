export function Background() {
  return (
    <div
      className="fixed inset-0 z-0 pointer-events-none overflow-hidden bg-bg"
      aria-hidden="true"
    >
      {/* Top atmospheric sapphire glow */}
      <div
        className="absolute -top-48 left-1/2 -translate-x-1/2 w-[900px] h-[520px] rounded-full opacity-40"
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(59, 130, 246, 0.14) 0%, rgba(59, 130, 246, 0.03) 45%, transparent 72%)',
        }}
      />

      {/* Secondary lower depth glow */}
      <div
        className="absolute -bottom-64 right-[-10%] w-[700px] h-[560px] rounded-full opacity-35"
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(99, 102, 241, 0.10) 0%, rgba(37, 99, 235, 0.02) 50%, transparent 75%)',
        }}
      />

      {/* Whisper-quiet architectural grid masked toward edges */}
      <div
        className="absolute inset-0 opacity-60"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(255, 255, 255, 0.024) 1px, transparent 1px), linear-gradient(to bottom, rgba(255, 255, 255, 0.024) 1px, transparent 1px)',
          backgroundSize: '64px 64px',
          maskImage: 'radial-gradient(ellipse 80% 60% at 50% 25%, black 20%, transparent 100%)',
          WebkitMaskImage:
            'radial-gradient(ellipse 80% 60% at 50% 25%, black 20%, transparent 100%)',
        }}
      />
    </div>
  );
}
