"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

type AsciiPortraitProps = {
  alt: string;
  sizes: string;
  priority?: boolean;
};

const ramp = "  .,:;-=+*#%@01";

function drawCover(context: CanvasRenderingContext2D, image: HTMLImageElement, width: number, height: number) {
  const sourceWidth = image.naturalWidth;
  const sourceHeight = image.naturalHeight;
  const sourceRatio = sourceWidth / sourceHeight;
  const targetRatio = width / height;
  let sx = 0;
  let sy = 0;
  let sw = sourceWidth;
  let sh = sourceHeight;

  if (sourceRatio > targetRatio) {
    sw = sourceHeight * targetRatio;
    sx = (sourceWidth - sw) / 2;
  } else {
    sh = sourceWidth / targetRatio;
    sy = (sourceHeight - sh) * 0.38;
  }

  context.drawImage(image, sx, sy, sw, sh, 0, 0, width, height);
}

export function AsciiPortrait({ alt, sizes, priority = false }: AsciiPortraitProps) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const wrapper = wrapperRef.current;
    const image = imageRef.current;
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!wrapper || !image || !canvas || !context) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    gsap.registerPlugin(ScrollTrigger);

    const sourceCanvas = document.createElement("canvas");
    const sourceContext = sourceCanvas.getContext("2d", { willReadFrequently: true });
    const asciiCanvas = document.createElement("canvas");
    const asciiContext = asciiCanvas.getContext("2d");
    const pointerCanvas = document.createElement("canvas");
    const pointerContext = pointerCanvas.getContext("2d");
    if (!sourceContext || !asciiContext || !pointerContext) return;

    let width = 0;
    let height = 0;
    let pixelRatio = 1;
    let progress = 0;
    let pointerTargetX = -1000;
    let pointerTargetY = -1000;
    let pointerX = -1000;
    let pointerY = -1000;
    let pointerTargetAlpha = 0;
    let pointerAlpha = 0;
    let frameId = 0;
    let initialized = false;

    const schedule = () => {
      if (!frameId) frameId = window.requestAnimationFrame(render);
    };

    const render = () => {
      frameId = 0;
      if (!initialized) return;

      pointerX += (pointerTargetX - pointerX) * 0.19;
      pointerY += (pointerTargetY - pointerY) * 0.19;
      pointerAlpha += (pointerTargetAlpha - pointerAlpha) * 0.16;
      const pointerMoving = Math.abs(pointerTargetX - pointerX) > 0.6
        || Math.abs(pointerTargetY - pointerY) > 0.6
        || Math.abs(pointerTargetAlpha - pointerAlpha) > 0.01;

      context.setTransform(1, 0, 0, 1, 0, 0);
      context.clearRect(0, 0, canvas.width, canvas.height);
      context.fillStyle = "#080808";
      context.fillRect(0, 0, canvas.width, canvas.height);

      context.globalAlpha = 1 - progress * 0.96;
      context.drawImage(sourceCanvas, 0, 0);
      context.globalAlpha = 1;

      if (pointerAlpha > 0.01 && pointerX > -900) {
        const x = pointerX * pixelRatio;
        const y = pointerY * pixelRatio;
        const radius = Math.min(width, height) * 0.32 * pixelRatio;
        const shade = context.createRadialGradient(x, y, radius * 0.1, x, y, radius);
        shade.addColorStop(0, `rgba(8, 8, 8, ${0.34 * pointerAlpha})`);
        shade.addColorStop(0.72, `rgba(8, 8, 8, ${0.16 * pointerAlpha})`);
        shade.addColorStop(1, "rgba(8, 8, 8, 0)");
        context.fillStyle = shade;
        context.fillRect(0, 0, canvas.width, canvas.height);
      }

      if (progress > 0.001) {
        context.globalAlpha = Math.min(0.96, progress * 0.96);
        context.drawImage(asciiCanvas, 0, 0);
        context.globalAlpha = 1;
      }

      if (pointerAlpha > 0.01 && pointerX > -900) {
        pointerContext.clearRect(0, 0, pointerCanvas.width, pointerCanvas.height);
        pointerContext.globalCompositeOperation = "source-over";
        pointerContext.drawImage(asciiCanvas, 0, 0);
        pointerContext.globalCompositeOperation = "destination-in";
        const x = pointerX * pixelRatio;
        const y = pointerY * pixelRatio;
        const radius = Math.min(width, height) * 0.32 * pixelRatio;
        const mask = pointerContext.createRadialGradient(x, y, radius * 0.08, x, y, radius);
        mask.addColorStop(0, "rgba(255, 255, 255, 0.98)");
        mask.addColorStop(0.7, "rgba(255, 255, 255, 0.62)");
        mask.addColorStop(1, "rgba(255, 255, 255, 0)");
        pointerContext.fillStyle = mask;
        pointerContext.fillRect(0, 0, pointerCanvas.width, pointerCanvas.height);
        pointerContext.globalCompositeOperation = "source-over";

        context.globalAlpha = pointerAlpha * (1 - progress * 0.42);
        context.drawImage(pointerCanvas, 0, 0);
        context.globalAlpha = 1;
      }

      if (pointerMoving) schedule();
    };

    const prepare = () => {
      const bounds = wrapper.getBoundingClientRect();
      if (!bounds.width || !bounds.height || !image.naturalWidth) return;
      width = bounds.width;
      height = bounds.height;
      pixelRatio = Math.min(window.devicePixelRatio || 1, width < 480 ? 1.2 : 1.5);
      const pixelWidth = Math.max(1, Math.round(width * pixelRatio));
      const pixelHeight = Math.max(1, Math.round(height * pixelRatio));

      canvas.width = pixelWidth;
      canvas.height = pixelHeight;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      sourceCanvas.width = pixelWidth;
      sourceCanvas.height = pixelHeight;
      asciiCanvas.width = pixelWidth;
      asciiCanvas.height = pixelHeight;
      pointerCanvas.width = pixelWidth;
      pointerCanvas.height = pixelHeight;

      sourceContext.clearRect(0, 0, pixelWidth, pixelHeight);
      drawCover(sourceContext, image, pixelWidth, pixelHeight);
      const pixels = sourceContext.getImageData(0, 0, pixelWidth, pixelHeight);
      for (let index = 0; index < pixels.data.length; index += 4) {
        const rawLuminance = pixels.data[index] * 0.2126 + pixels.data[index + 1] * 0.7152 + pixels.data[index + 2] * 0.0722;
        const pixelIndex = index / 4;
        const grain = ((pixelIndex * 16807 % 2147483647) / 2147483647 - 0.5) * 6;
        const luminance = Math.round(clamp((rawLuminance - 128) * 1.07 + 128 + grain, 0, 255) * 0.94);
        pixels.data[index] = luminance;
        pixels.data[index + 1] = luminance;
        pixels.data[index + 2] = luminance;
      }
      sourceContext.putImageData(pixels, 0, 0);

      const cellWidth = (width < 480 ? 7.8 : 9.8) * pixelRatio;
      const cellHeight = (width < 480 ? 10.6 : 13.2) * pixelRatio;
      const monoFont = getComputedStyle(wrapper).getPropertyValue("--font-mono").trim() || "monospace";
      asciiContext.clearRect(0, 0, pixelWidth, pixelHeight);
      asciiContext.font = `${cellHeight * 0.94}px ${monoFont}, monospace`;
      asciiContext.textBaseline = "top";
      for (let y = 0; y < pixelHeight; y += cellHeight) {
        for (let x = 0; x < pixelWidth; x += cellWidth) {
          const sampleX = Math.min(pixelWidth - 1, Math.round(x + cellWidth * 0.5));
          const sampleY = Math.min(pixelHeight - 1, Math.round(y + cellHeight * 0.5));
          const brightness = pixels.data[(sampleY * pixelWidth + sampleX) * 4];
          const character = ramp[Math.round((brightness / 255) * (ramp.length - 1))];
          if (character === " ") continue;
          asciiContext.fillStyle = brightness > 190 ? "rgba(245, 245, 245, 0.88)" : "rgba(197, 194, 187, 0.78)";
          asciiContext.fillText(character, x, y);
        }
      }

      initialized = true;
      setReady(true);
      schedule();
    };

    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;
      const bounds = wrapper.getBoundingClientRect();
      pointerTargetX = clamp(event.clientX - bounds.left, 0, bounds.width);
      pointerTargetY = clamp(event.clientY - bounds.top, 0, bounds.height);
      pointerTargetAlpha = 1;
      schedule();
    };
    const onPointerLeave = () => {
      pointerTargetAlpha = 0;
      schedule();
    };
    const onFocus = () => {
      pointerTargetX = width / 2;
      pointerTargetY = height / 2;
      pointerTargetAlpha = 1;
      schedule();
    };
    const onBlur = (event: FocusEvent) => {
      if (event.relatedTarget && wrapper.contains(event.relatedTarget as Node)) return;
      pointerTargetAlpha = 0;
      schedule();
    };
    gsap.registerPlugin(ScrollTrigger);
    const trigger = ScrollTrigger.create({
      trigger: wrapper.closest(".hero") ?? wrapper,
      start: "top top",
      end: "bottom top",
      onUpdate: (self) => {
        progress = self.progress;
        schedule();
      },
      onRefresh: (self) => {
        progress = self.progress;
        schedule();
      },
    });

    const resizeObserver = new ResizeObserver(prepare);
    resizeObserver.observe(wrapper);
    image.addEventListener("load", prepare);
    wrapper.addEventListener("pointermove", onPointerMove, { passive: true });
    wrapper.addEventListener("pointerleave", onPointerLeave);
    wrapper.addEventListener("focus", onFocus);
    wrapper.addEventListener("blur", onBlur, true);
    if (image.complete) prepare();
    void document.fonts?.ready.then(prepare);

    return () => {
      if (frameId) window.cancelAnimationFrame(frameId);
      trigger.kill();
      resizeObserver.disconnect();
      image.removeEventListener("load", prepare);
      wrapper.removeEventListener("pointermove", onPointerMove);
      wrapper.removeEventListener("pointerleave", onPointerLeave);
      wrapper.removeEventListener("focus", onFocus);
      wrapper.removeEventListener("blur", onBlur, true);
      sourceCanvas.width = 0;
      sourceCanvas.height = 0;
      asciiCanvas.width = 0;
      asciiCanvas.height = 0;
      pointerCanvas.width = 0;
      pointerCanvas.height = 0;
    };
  }, []);

  return (
    <div
      ref={wrapperRef}
      className={`ascii-portrait${ready ? " is-ready" : ""}`}
      role="group"
      tabIndex={0}
      aria-label="Interactive portrait. Focus or point to reveal the ASCII treatment; scroll through the hero to transform the image."
    >
      <Image
        ref={imageRef}
        className="hero-portrait"
        src="/images/bibek-kumar-sah.webp"
        alt={alt}
        fill
        priority={priority}
        sizes={sizes}
      />
      <canvas ref={canvasRef} className="ascii-portrait-canvas" aria-hidden="true" />
    </div>
  );
}

function clamp(value: number, min: number, max: number) {
  return Math.max(min, Math.min(max, value));
}
