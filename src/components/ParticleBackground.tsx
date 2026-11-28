"use client";

import { useEffect, useRef } from "react";

type ParticleScene = "hero" | "about" | "projects" | "skills" | "contact" | "quiet";
type SceneProfile = { density: number; opacity: number; reach: number };
type Particle = { x: number; y: number; z: number; vx: number; vy: number; phase: number };

const profiles: Record<ParticleScene, SceneProfile> = {
  hero: { density: 1, opacity: 0.76, reach: 126 },
  about: { density: 0.72, opacity: 0.48, reach: 100 },
  projects: { density: 0.62, opacity: 0.36, reach: 94 },
  skills: { density: 0.55, opacity: 0.4, reach: 90 },
  contact: { density: 0.48, opacity: 0.4, reach: 92 },
  quiet: { density: 0.38, opacity: 0.25, reach: 84 },
};

const clamp = (value: number, min: number, max: number) => Math.max(min, Math.min(max, value));

export function ParticleBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const lowPower = (navigator.hardwareConcurrency || 8) <= 2;
    const staticMode = reducedMotion || lowPower;
    let width = 0;
    let height = 0;
    let pixelRatio = 1;
    let particles: Particle[] = [];
    let scene: ParticleScene = "hero";
    let sceneDensity = profiles.hero.density;
    let sceneOpacity = profiles.hero.opacity;
    let sceneReach = profiles.hero.reach;
    let pointerX = -1000;
    let pointerY = -1000;
    let pointerActive = false;
    let frameId = 0;
    let previousFrame = 0;
    const frameInterval = window.innerWidth < 700 ? 42 : 34;

    const draw = (time: number) => {
      frameId = 0;
      if (document.visibilityState === "hidden") return;
      if (!staticMode && time - previousFrame < frameInterval) {
        frameId = window.requestAnimationFrame(draw);
        return;
      }
      const delta = previousFrame ? Math.min((time - previousFrame) / 16.67, 2) : 1;
      previousFrame = time;

      const target = profiles[scene];
      if (staticMode) {
        sceneDensity = target.density;
        sceneOpacity = target.opacity;
        sceneReach = target.reach;
      } else {
        sceneDensity += (target.density - sceneDensity) * 0.035;
        sceneOpacity += (target.opacity - sceneOpacity) * 0.035;
        sceneReach += (target.reach - sceneReach) * 0.035;
      }

      context.clearRect(0, 0, canvas.width, canvas.height);
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);

      const visibleCount = Math.max(14, Math.round(particles.length * sceneDensity));
      for (let index = 0; index < visibleCount; index += 1) {
        const particle = particles[index];
        if (!staticMode) {
          particle.vx += Math.sin(time * 0.00032 + particle.phase) * 0.0012 * delta;
          particle.vy += Math.cos(time * 0.00029 + particle.phase) * 0.0011 * delta;

          if (pointerActive) {
            const dx = particle.x - pointerX;
            const dy = particle.y - pointerY;
            const distance = Math.hypot(dx, dy);
            const influence = Math.max(0, 1 - distance / 148) * 0.024 * particle.z;
            if (distance > 1 && influence > 0) {
              particle.vx += (dx / distance) * influence * delta;
              particle.vy += (dy / distance) * influence * delta;
            }
          }

          particle.vx = clamp(particle.vx, -0.26, 0.26);
          particle.vy = clamp(particle.vy, -0.26, 0.26);
          particle.x += particle.vx * delta * (0.42 + particle.z * 0.72);
          particle.y += particle.vy * delta * (0.42 + particle.z * 0.72);
          if (particle.x < -5) particle.x = width + 5;
          if (particle.x > width + 5) particle.x = -5;
          if (particle.y < -5) particle.y = height + 5;
          if (particle.y > height + 5) particle.y = -5;
        }
      }

      const reach = sceneReach;
      const cellColumns = Math.max(1, Math.ceil(width / reach));
      const grid = new Map<number, number[]>();
      for (let index = 0; index < visibleCount; index += 1) {
        const particle = particles[index];
        const cellX = Math.floor(particle.x / reach);
        const cellY = Math.floor(particle.y / reach);
        const key = cellY * cellColumns + cellX;
        const items = grid.get(key);
        if (items) items.push(index);
        else grid.set(key, [index]);
      }

      for (let index = 0; index < visibleCount; index += 1) {
        const particle = particles[index];
        const cellX = Math.floor(particle.x / reach);
        const cellY = Math.floor(particle.y / reach);
        for (let offsetY = -1; offsetY <= 1; offsetY += 1) {
          for (let offsetX = -1; offsetX <= 1; offsetX += 1) {
            const key = (cellY + offsetY) * cellColumns + cellX + offsetX;
            const neighbors = grid.get(key);
            if (!neighbors) continue;
            for (const neighborIndex of neighbors) {
              if (neighborIndex <= index) continue;
              const neighbor = particles[neighborIndex];
              const distance = Math.hypot(particle.x - neighbor.x, particle.y - neighbor.y);
              const limit = reach * (0.62 + Math.min(particle.z, neighbor.z) * 0.38);
              if (distance >= limit) continue;
              const alpha = ((1 - distance / limit) * 0.14 * Math.min(particle.z, neighbor.z) * sceneOpacity).toFixed(3);
              context.beginPath();
              context.moveTo(particle.x, particle.y);
              context.lineTo(neighbor.x, neighbor.y);
              context.lineWidth = 0.45 + Math.min(particle.z, neighbor.z) * 0.38;
              context.strokeStyle = `rgba(197, 194, 187, ${alpha})`;
              context.stroke();
            }
          }
        }
      }

      for (let index = 0; index < visibleCount; index += 1) {
        const particle = particles[index];
        const radius = 0.42 + particle.z * 1.18;
        const brightPoint = index % 13 === 0;
        context.beginPath();
        context.arc(particle.x, particle.y, radius, 0, Math.PI * 2);
        context.fillStyle = brightPoint
          ? `rgba(245, 245, 245, ${(0.28 + particle.z * 0.55) * sceneOpacity})`
          : `rgba(197, 194, 187, ${(0.14 + particle.z * 0.38) * sceneOpacity})`;
        context.fill();
      }

      if (!staticMode) frameId = window.requestAnimationFrame(draw);
    };

    const scheduleDraw = () => {
      if (!frameId && document.visibilityState !== "hidden") {
        frameId = window.requestAnimationFrame(draw);
      }
    };

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      pixelRatio = Math.min(window.devicePixelRatio || 1, width < 700 ? 1.15 : 1.45);
      canvas.width = Math.round(width * pixelRatio);
      canvas.height = Math.round(height * pixelRatio);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      const area = width * height;
      const targetCount = width < 700
        ? clamp(Math.round(area / 7000), 32, 56)
        : clamp(Math.round(area / 5200), 100, 205);
      const count = staticMode ? Math.min(targetCount, width < 700 ? 34 : 64) : targetCount;
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        z: 0.18 + Math.random() * 0.82,
        vx: (Math.random() - 0.5) * 0.16,
        vy: (Math.random() - 0.5) * 0.16,
        phase: Math.random() * Math.PI * 2,
      }));
      previousFrame = 0;
      scheduleDraw();
    };

    const onPointerMove = (event: PointerEvent) => {
      if (staticMode || event.pointerType === "touch") return;
      pointerX = event.clientX;
      pointerY = event.clientY;
      pointerActive = true;
    };
    const onPointerLeave = () => { pointerActive = false; };
    const onVisibility = () => {
      if (document.visibilityState === "hidden" && frameId) {
        window.cancelAnimationFrame(frameId);
        frameId = 0;
      } else {
        previousFrame = 0;
        scheduleDraw();
      }
    };

    const sectionObserver = new IntersectionObserver((entries) => {
      const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio);
      const nextScene = visible[0]?.target.getAttribute("data-particle-scene") as ParticleScene | null;
      if (nextScene && nextScene in profiles) {
        scene = nextScene;
        if (staticMode) scheduleDraw();
      }
    }, { rootMargin: "-18% 0px -46% 0px", threshold: [0, 0.15, 0.35, 0.65] });

    document.querySelectorAll<HTMLElement>("[data-particle-scene]").forEach((section) => sectionObserver.observe(section));
    window.addEventListener("resize", resize, { passive: true });
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerleave", onPointerLeave);
    document.addEventListener("visibilitychange", onVisibility);
    resize();

    return () => {
      if (frameId) window.cancelAnimationFrame(frameId);
      sectionObserver.disconnect();
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerleave", onPointerLeave);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  return <canvas ref={canvasRef} className="particle-background" aria-hidden="true" />;
}
