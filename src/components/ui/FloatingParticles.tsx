export default function FloatingParticles({
  count = 25,
  color = "golden",
}: {
  count?: number;
  color?: string;
}) {
  // Vary the flour without randomizing the first render during hydration.
  const particles = Array.from({ length: count }, (_, i) => ({
    id: i,
    x: (i * 37 + 7) % 100,
    size: 1.5 + ((i * 7) % 12) / 4,
    duration: 15 + ((i * 11) % 20),
    delay: (i * 4) % 15,
  }));

  const colorMap: Record<string, string> = {
    golden: "bg-golden",
    cream: "bg-cream",
    brown: "bg-brown-light",
    white: "bg-white",
  };

  return (
    <div aria-hidden="true" className="absolute inset-0 overflow-hidden pointer-events-none motion-reduce:hidden">
      {particles.map((p) => (
        <div
          key={p.id}
          className={`absolute rounded-full ${colorMap[color] || "bg-golden"}`}
          style={{
            left: `${p.x}%`,
            bottom: "-20px",
            width: `${p.size}px`,
            height: `${p.size}px`,
            opacity: 0,
            animation: `float ${p.duration}s ${p.delay}s infinite linear`,
          }}
        />
      ))}
    </div>
  );
}
