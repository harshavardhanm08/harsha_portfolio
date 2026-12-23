import { useEffect, useRef } from 'react';

interface NeuralFallbackCanvasProps {
  onSceneReady?: () => void;
}

/**
 * Pure 2D-canvas 3D-projected Neural Network fallback.
 * Used ONLY when WebGL is genuinely unavailable or context creation fails.
 */
export function NeuralFallbackCanvas({ onSceneReady }: NeuralFallbackCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) {
      onSceneReady?.();
      return;
    }

    let rafId = 0;
    let signaledReady = false;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);
    const mouse = { x: 0, y: 0 };

    const onResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    const onMouseMove = (e: MouseEvent) => {
      mouse.x = (e.clientX / width) * 2 - 1;
      mouse.y = (e.clientY / height) * 2 - 1;
    };

    window.addEventListener('resize', onResize, { passive: true });
    window.addEventListener('mousemove', onMouseMove, { passive: true });

    const count = 110;
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));
    const nodes = Array.from({ length: count }, (_, i) => {
      const y = 1 - (i / (count - 1)) * 2;
      const r = Math.sqrt(Math.max(0, 1 - y * y));
      const theta = goldenAngle * i;
      return {
        x: Math.cos(theta) * r,
        y,
        z: Math.sin(theta) * r,
        isCyan: i % 2 === 0,
      };
    });

    const start = performance.now();
    const render = (now: number) => {
      const t = (now - start) * 0.00045;
      ctx.clearRect(0, 0, width, height);

      const cx = width >= 1024 ? width * 0.68 : width * 0.5;
      const cy = height * 0.5;
      const scale = Math.min(width, height) * 0.28;

      const cosY = Math.cos(t + mouse.x * 0.35);
      const sinY = Math.sin(t + mouse.x * 0.35);
      const cosX = Math.cos(0.25 + mouse.y * 0.25);
      const sinX = Math.sin(0.25 + mouse.y * 0.25);

      const projected = nodes.map((n) => {
        const x1 = n.x * cosY - n.z * sinY;
        const z1 = n.x * sinY + n.z * cosY;
        const y2 = n.y * cosX - z1 * sinX;
        const z2 = n.y * sinX + z1 * cosX;
        const perspective = 2.6 / (2.6 - z2);
        return {
          px: cx + x1 * scale * perspective,
          py: cy + y2 * scale * perspective,
          z: z2,
          isCyan: n.isCyan,
        };
      });

      for (let i = 0; i < count; i++) {
        for (let j = i + 1; j < count; j++) {
          const dx = projected[i].px - projected[j].px;
          const dy = projected[i].py - projected[j].py;
          const distSq = dx * dx + dy * dy;
          if (distSq < 5800) {
            ctx.strokeStyle = projected[i].isCyan
              ? 'rgba(34, 211, 238, 0.18)'
              : 'rgba(139, 92, 246, 0.18)';
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(projected[i].px, projected[i].py);
            ctx.lineTo(projected[j].px, projected[j].py);
            ctx.stroke();
          }
        }
      }

      for (const p of projected) {
        const r = Math.max(1.5, (p.z + 1.5) * 1.6);
        ctx.fillStyle = p.isCyan ? 'rgba(34, 211, 238, 0.85)' : 'rgba(167, 139, 250, 0.85)';
        ctx.beginPath();
        ctx.arc(p.px, p.py, r, 0, Math.PI * 2);
        ctx.fill();
      }

      if (!signaledReady) {
        signaledReady = true;
        onSceneReady?.();
      }

      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('mousemove', onMouseMove);
    };
  }, [onSceneReady]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="neural-canvas-stage"
    />
  );
}
