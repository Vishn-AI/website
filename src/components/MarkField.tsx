import { useEffect, useRef } from 'react';
import { prefersReducedMotion } from '../router';

interface Particle { x: number; y: number; vx: number; vy: number; tx: number; ty: number; accent: boolean; seed: number; }

/**
 * The official mark, sampled into particles that assemble from a scattered field.
 * Pointer movement disturbs them; scrolling past the hero disperses them again.
 */
export function MarkField() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const reduced = prefersReducedMotion();
    let particles: Particle[] = [];
    let samples: { u: number; v: number }[] = [];
    let w = 0, h = 0, dpr = 1, raf = 0, start = performance.now(), visible = true;
    const pointer = { x: -9999, y: -9999 };
    const styles = getComputedStyle(document.documentElement);
    const paper = styles.getPropertyValue('--paper').trim() || '#f2eee6';
    const accent = styles.getPropertyValue('--accent').trim() || '#c2653a';

    function layout() {
      const rect = canvas!.getBoundingClientRect();
      w = rect.width; h = rect.height;
      dpr = Math.min(2, window.devicePixelRatio || 1);
      canvas!.width = Math.round(w * dpr); canvas!.height = Math.round(h * dpr);
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (!samples.length) return;
      const wide = w > 860;
      const size = wide ? Math.min(h * 0.74, w * 0.44) : Math.min(w * 0.82, h * 0.46);
      const cx = wide ? w * 0.72 : w / 2;
      const cy = wide ? h * 0.52 : h * 0.3;
      const prev = particles;
      particles = samples.map((s, i) => {
        const old = prev[i];
        return {
          x: old?.x ?? Math.random() * w,
          y: old?.y ?? Math.random() * h,
          vx: 0, vy: 0,
          tx: cx + (s.u - 0.5) * size,
          ty: cy + (s.v - 0.5) * size,
          accent: Math.random() < 0.08,
          seed: Math.random() * Math.PI * 2,
        };
      });
      if (reduced) particles.forEach(p => { p.x = p.tx; p.y = p.ty; });
    }

    function sample(img: HTMLImageElement) {
      const n = 220;
      const off = document.createElement('canvas');
      off.width = n; off.height = n;
      const o = off.getContext('2d', { willReadFrequently: true })!;
      o.drawImage(img, 0, 0, n, n);
      const data = o.getImageData(0, 0, n, n).data;
      const pts: { u: number; v: number }[] = [];
      const step = window.innerWidth < 700 ? 3 : 2;
      for (let y = 0; y < n; y += step) for (let x = 0; x < n; x += step) {
        const i = (y * n + x) * 4;
        const lum = (data[i] + data[i + 1] + data[i + 2]) / 3;
        if (data[i + 3] > 140 && lum < 110) pts.push({ u: x / n + (Math.random() - 0.5) * 0.004, v: y / n + (Math.random() - 0.5) * 0.004 });
      }
      samples = pts;
      layout();
    }

    function scrollFactor() {
      const rect = canvas!.getBoundingClientRect();
      return Math.min(1, Math.max(0, -rect.top / Math.max(1, rect.height * 0.7)));
    }

    function frame(now: number) {
      raf = 0;
      if (!visible) return;
      const t = (now - start) / 1000;
      const assemble = reduced ? 1 : Math.min(1, Math.max(0, (t - 0.25) / 2.2));
      const ease = 1 - Math.pow(1 - assemble, 3);
      const disperse = scrollFactor();
      const pull = 0.018 + ease * 0.05;
      ctx!.clearRect(0, 0, w, h);
      for (const p of particles) {
        const drift = Math.sin(t * 0.6 + p.seed) * 0.35;
        const tx = p.tx + Math.cos(p.seed) * disperse * w * 0.6;
        const ty = p.ty + (Math.sin(p.seed) * 0.6 + 0.4) * disperse * h * 0.8;
        p.vx += (tx - p.x) * pull * ease + drift * (1 - ease) * 0.05;
        p.vy += (ty - p.y) * pull * ease + 0.04 * (1 - ease);
        const dx = p.x - pointer.x, dy = p.y - pointer.y;
        const d2 = dx * dx + dy * dy;
        if (d2 < 11000) {
          const f = (1 - d2 / 11000) * 2.4;
          const d = Math.sqrt(d2) || 1;
          p.vx += (dx / d) * f; p.vy += (dy / d) * f;
        }
        p.vx *= 0.86; p.vy *= 0.86;
        p.x += p.vx; p.y += p.vy;
        if (ease < 1) { if (p.y > h) p.y -= h; if (p.x > w) p.x -= w; if (p.x < 0) p.x += w; }
        ctx!.fillStyle = p.accent ? accent : paper;
        ctx!.globalAlpha = p.accent ? 0.95 : 0.55 + 0.4 * ease;
        ctx!.fillRect(p.x, p.y, 1.7, 1.7);
      }
      ctx!.globalAlpha = 1;
      if (!reduced) raf = requestAnimationFrame(frame);
    }

    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => { sample(img); start = performance.now(); if (!raf) raf = requestAnimationFrame(frame); };
    img.src = '/vishn-logo.png';

    const ro = new ResizeObserver(() => { layout(); if (reduced) requestAnimationFrame(frame); });
    ro.observe(canvas);
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible && !raf && samples.length) raf = requestAnimationFrame(frame);
    });
    io.observe(canvas);
    const onMove = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      pointer.x = e.clientX - r.left; pointer.y = e.clientY - r.top;
    };
    const onLeave = () => { pointer.x = -9999; pointer.y = -9999; };
    const host = canvas.parentElement!;
    if (!reduced) { host.addEventListener('pointermove', onMove); host.addEventListener('pointerleave', onLeave); }

    return () => {
      if (raf) cancelAnimationFrame(raf);
      ro.disconnect(); io.disconnect();
      host.removeEventListener('pointermove', onMove);
      host.removeEventListener('pointerleave', onLeave);
    };
  }, []);

  return <canvas ref={canvasRef} className="mark-field" aria-hidden="true" />;
}
