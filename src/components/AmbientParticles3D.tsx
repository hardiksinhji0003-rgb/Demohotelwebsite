import { useEffect, useRef } from 'react';

interface Particle3D {
  x: number;
  y: number;
  z: number;
  vx: number;
  vy: number;
  vz: number;
  size: number;
  alpha: number;
  phase: number;
}

/**
 * High-performance 3D perspective golden ambient particle field.
 * Uses a single pre-rendered sprite texture and pauses offscreen via IntersectionObserver
 * to keep scrolling locked at 60/120 FPS on both mobile and desktop.
 */
export function AmbientParticles3D({ className = '' }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let animationFrameId = 0;
    let isVisible = true;
    let width = 0;
    let height = 0;
    const pointer = { x: 0, y: 0, targetX: 0, targetY: 0 };

    // Pre-render one soft golden bokeh sprite to avoid per-frame gradient allocations
    const spriteSize = 48;
    const spriteCanvas = document.createElement('canvas');
    spriteCanvas.width = spriteSize;
    spriteCanvas.height = spriteSize;
    const sCtx = spriteCanvas.getContext('2d');
    if (sCtx) {
      const half = spriteSize / 2;
      const grad = sCtx.createRadialGradient(half, half, 0, half, half, half);
      grad.addColorStop(0, 'rgba(230, 201, 143, 0.95)');
      grad.addColorStop(0.42, 'rgba(212, 175, 106, 0.38)');
      grad.addColorStop(1, 'rgba(212, 175, 106, 0)');
      sCtx.fillStyle = grad;
      sCtx.fillRect(0, 0, spriteSize, spriteSize);
    }

    const depth = 900;
    const particleCount = window.innerWidth < 640 ? 26 : 42;
    const particles: Particle3D[] = [];

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const rect = canvas.getBoundingClientRect();
      width = rect.width || window.innerWidth;
      height = rect.height || window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const seedParticles = () => {
      particles.length = 0;
      for (let i = 0; i < particleCount; i++) {
        particles.push({
          x: (Math.random() - 0.5) * width * 1.4,
          y: (Math.random() - 0.5) * height * 1.4,
          z: Math.random() * depth + 120,
          vx: (Math.random() - 0.5) * 0.16,
          vy: -0.08 - Math.random() * 0.2,
          vz: (Math.random() - 0.5) * 0.22,
          size: 1.2 + Math.random() * 2.1,
          alpha: 0.22 + Math.random() * 0.48,
          phase: Math.random() * Math.PI * 2,
        });
      }
    };

    const handlePointerMove = (e: MouseEvent) => {
      if (prefersReducedMotion || !isVisible) return;
      const nx = (e.clientX / window.innerWidth - 0.5) * 2;
      const ny = (e.clientY / window.innerHeight - 0.5) * 2;
      pointer.targetX = nx * 36;
      pointer.targetY = ny * 24;
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        const nextVisible = Boolean(entry?.isIntersecting);
        if (nextVisible && !isVisible && !prefersReducedMotion) {
          isVisible = true;
          animationFrameId = window.requestAnimationFrame(renderFrame);
        } else {
          isVisible = nextVisible;
        }
      },
      { threshold: 0.01 }
    );
    observer.observe(canvas);

    resize();
    seedParticles();

    window.addEventListener('resize', resize, { passive: true });
    window.addEventListener('mousemove', handlePointerMove, { passive: true });

    let time = 0;
    const renderFrame = () => {
      if (!isVisible) return;
      time += 0.012;
      ctx.clearRect(0, 0, width, height);

      pointer.x += (pointer.targetX - pointer.x) * 0.04;
      pointer.y += (pointer.targetY - pointer.y) * 0.04;

      const cx = width / 2;
      const cy = height / 2;
      const focalLength = 520;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        if (!prefersReducedMotion) {
          p.x += p.vx + Math.sin(time + p.phase) * 0.05;
          p.y += p.vy;
          p.z += p.vz;

          if (p.y < -height * 0.75) p.y = height * 0.75;
          if (p.x < -width * 0.75) p.x = width * 0.75;
          if (p.x > width * 0.75) p.x = -width * 0.75;
          if (p.z < 120) p.z = depth;
          if (p.z > depth + 120) p.z = 120;
        }

        const scale = focalLength / (focalLength + p.z);
        const screenX = cx + (p.x - pointer.x * (1 - p.z / depth)) * scale;
        const screenY = cy + (p.y - pointer.y * (1 - p.z / depth)) * scale;

        if (screenX < -24 || screenX > width + 24 || screenY < -24 || screenY > height + 24) {
          continue;
        }

        const drawSize = p.size * scale * 9.5;
        const shimmer = 0.78 + Math.sin(time * 1.5 + p.phase) * 0.22;
        ctx.globalAlpha = Math.min(0.9, p.alpha * scale * shimmer * 1.4);
        ctx.drawImage(
          spriteCanvas,
          screenX - drawSize / 2,
          screenY - drawSize / 2,
          drawSize,
          drawSize
        );
      }
      ctx.globalAlpha = 1;

      if (!prefersReducedMotion && isVisible) {
        animationFrameId = window.requestAnimationFrame(renderFrame);
      }
    };

    renderFrame();

    return () => {
      observer.disconnect();
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', handlePointerMove);
      if (animationFrameId) window.cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
    />
  );
}
