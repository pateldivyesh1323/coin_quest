interface ConfettiProps {
  active: boolean;
}

const COLORS = ["#ef4444", "#f97316", "#eab308", "#22c55e", "#06b6d4", "#3b82f6", "#8b5cf6", "#ec4899"];

const PARTICLES = Array.from({ length: 50 }, (_, i) => {
  const angle = i * 7.2 * (Math.PI / 180);
  const dist = 30 + (i % 5) * 15;
  return {
    id: i,
    color: COLORS[i % COLORS.length],
    delay: (i % 12) * 0.03,
    x: Math.cos(angle) * dist,
    y: Math.sin(angle) * dist,
    size: 5 + (i % 5),
  };
});

export default function Confetti({ active }: ConfettiProps) {
  if (!active) return null;

  return (
    <div className="fixed inset-0 pointer-events-none z-99 overflow-hidden" aria-hidden>
      {PARTICLES.map((p) => (
        <div
          key={p.id}
          className="absolute left-1/2 top-1/2 animate-confetti-fall"
          style={{
            width: p.size,
            height: p.size,
            backgroundColor: p.color,
            animationDelay: `${p.delay}s`,
            marginLeft: -p.size / 2,
            marginTop: -p.size / 2,
            ["--confetti-x" as string]: `${p.x * 2}vw`,
          } as React.CSSProperties}
        />
      ))}
    </div>
  );
}
