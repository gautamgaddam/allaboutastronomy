import { useEffect, useRef } from "react";

// One static star field per viewport. The WebGL model can stay idle until input.
export default function Sky() {
  const ref = useRef();
  useEffect(() => {
    const canvas = ref.current;
    function paint() {
      const w = canvas.clientWidth,
        h = canvas.clientHeight;
      if (!w || !h) return;
      const d = Math.min(devicePixelRatio, 2, Math.sqrt(3600000 / (w * h)));
      canvas.width = w * d;
      canvas.height = h * d;
      const ctx = canvas.getContext("2d");
      ctx.scale(d, d);
      let seed = 7324;
      const rand = () =>
        (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296;
      const spread = () => rand() + rand() + rand() - 1.5;
      ctx.globalCompositeOperation = "lighter";
      function halo(x, y, r, color, strength) {
        const g = ctx.createRadialGradient(x, y, 0, x, y, r);
        g.addColorStop(0, color);
        g.addColorStop(1, "transparent");
        ctx.globalAlpha = strength;
        ctx.fillStyle = g;
        ctx.fillRect(x - r, y - r, r * 2, r * 2);
      }
      const clouds = Array.from({ length: 38 }, () => {
        const x = rand() * w;
        return [
          x,
          h * (0.95 - x / w + 0.22 * spread()),
          rand() > 0.72 ? "#ba6441" : "#235896",
        ];
      });
      for (const [x, y, color] of clouds) {
        for (let i = 0; i < 24; i++)
          halo(
            x + spread() * 130,
            y + spread() * 95,
            rand() * 125 + 22,
            color,
            0.024,
          );
      }
      for (let i = 0; i < Math.min(9000, (w * h) / 210); i++) {
        const [cx, cy] = clouds[i % clouds.length];
        const x = i % 2 ? rand() * w : cx + spread() * 170,
          y = i % 2 ? rand() * h : cy + spread() * 130;
        const r = 0.18 + rand() ** 6 * 1.03;
        const color = ["#ffe3bc", "#a0cdff", "#dcefff"][i % 3];
        if (r > 1.07) halo(x, y, 5 + r * rand() * 9, color, 0.27);
        ctx.fillStyle = color;
        ctx.globalAlpha = rand() * 0.68 + 0.17;
        ctx.beginPath();
        ctx.arc(x, y, r, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    const observer = new ResizeObserver(paint);
    observer.observe(canvas);
    return () => observer.disconnect();
  }, []);
  return <canvas aria-hidden="true" className="an-stars" ref={ref} />;
}
