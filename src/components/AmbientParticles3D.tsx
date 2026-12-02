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
 * Subtle 3D perspective golden ambient particle field.
 * Uses hardware-friendly 2D canvas projection of 3D coordinates with mouse parallax
 * and respects prefers-reduced-motion.
 */
export function AmbientParticles3D({ className = '' }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let animationFrameId = 0;
    let width = 0;
    let height = 0;
    const pointer = { x: 0, y: 0, targetX: 0, targetY: 0 };

    const depth = 900;
    const particleCount = 64;
    const particles: Particle3D[] = [];

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      width = rect.width || window.innerWidth;
      height = rect.height || window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const seedParticles = () => {
      particles.length = 0;
      for (let i = 0; i < particleCount; i++) {
        particles.push({
          x: (Math.random() - 0.5) * width * 1.4,
          y: (Math.random() - 0.5) * height * 1.4,
          z: Math.random() * depth + 120,
          vx: (Math.random() - 0.5) * 0.18,
          vy: -0.08 - Math.random() * 0.22,
          vz: (Math.random() - 0.5) * 0.25,
          size: 1.1 + Math.random() * 2.1,
          alpha: 0.18 + Math.random() * 0.45,
          phase: Math.random() * Math.PI * 2,
        });
      }
    };

    const handlePointerMove = (e: MouseEvent) => {
      if (prefersReducedMotion) return;
      const nx = (e.clientX / window.innerWidth - 0.5) * 2;
      const ny = (e.clientY / window.innerHeight - 0.5) * 2;
      pointer.targetX = nx * 42;
      pointer.targetY = ny * 28;
    };

    resize();
    seedParticles();

    window.addEventListener('resize', resize, { passive: true });
    window.addEventListener('mousemove', handlePointerMove, { passive: true });

    let time = 0;
    const renderFrame = () => {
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
          p.x += p.vx + Math.sin(time + p.phase) * 0.06;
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

        if (screenX < -20 || screenX > width + 20 || screenY < -20 || screenY > height + 20) {
          continue;
        }

        const radius = p.size * scale * 1.45;
        const shimmer = 0.78 + Math.sin(time * 1.5 + p.phase) * 0.22;
        const opacity = p.alpha * scale * shimmer * 1.35;

        const gradient = ctx.createRadialGradient(screenX, screenY, 0, screenX, screenY, radius * 3.2);
        gradient.addColorStop(0, `rgba(230, 201, 143, ${Math.min(0.85, opacity)})`);
        gradient.addColorStop(0.45, `rgba(212, 175, 106, ${Math.min(0.35, opacity * 0.45)})`);
        gradient.addColorStop(1, 'rgba(212, 175, 106, 0)');

        ctx.beginPath();
        ctx.fillStyle = gradient;
        ctx.arc(screenX, screenY, radius * 3.2, 0, Math.PI * 2);
        ctx.fill();
      }

      if (!prefersReducedMotion) {
        animationFrameId = window.requestAnimationFrame(renderFrame);
      }
    };

    renderFrame();

    return () => {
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
