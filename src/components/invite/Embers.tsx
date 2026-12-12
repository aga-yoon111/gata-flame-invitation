import { useEffect, useRef } from "react";

type Spark = { x: number; y: number; r: number; vy: number; sway: number; phase: number; life: number; hue: number };

/** Faíscas de fogo subindo, atrás de todo o convite. */
export function Embers() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let w = 0;
    let h = 0;
    const resize = () => {
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener("resize", resize);

    const spawn = (anywhere: boolean): Spark => ({
      x: Math.random() * w,
      y: anywhere ? Math.random() * h : h + 10,
      r: 0.6 + Math.random() * 1.9,
      vy: 0.25 + Math.random() * 0.9,
      sway: 0.2 + Math.random() * 0.6,
      phase: Math.random() * Math.PI * 2,
      life: 0.5 + Math.random() * 0.5,
      hue: 18 + Math.random() * 28,
    });
    const sparks = Array.from({ length: 55 }, () => spawn(true));

    let frame = 0;
    let t = 0;
    const draw = () => {
      t += 0.016;
      ctx.clearRect(0, 0, w, h);
      ctx.globalCompositeOperation = "lighter";
      sparks.forEach((s, i) => {
        if (!still) {
          s.y -= s.vy;
          s.x += Math.sin(t * 1.3 + s.phase) * s.sway;
        }
        if (s.y < -12) sparks[i] = spawn(false);
        const fade = Math.min(1, s.y / (h * 0.35)) * s.life;
        const flicker = 0.75 + 0.25 * Math.sin(t * 6 + s.phase);
        const glow = ctx.createRadialGradient(s.x, s.y, 0, s.x, s.y, s.r * 5);
        glow.addColorStop(0, `hsla(${s.hue + 14}, 100%, 72%, ${fade * flicker})`);
        glow.addColorStop(0.3, `hsla(${s.hue}, 100%, 52%, ${fade * 0.5 * flicker})`);
        glow.addColorStop(1, "hsla(10, 100%, 40%, 0)");
        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r * 5, 0, Math.PI * 2);
        ctx.fill();
      });
      if (!still) frame = requestAnimationFrame(draw);
    };
    draw();

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return <canvas ref={ref} aria-hidden className="pointer-events-none fixed inset-0 z-0 size-full" />;
}
