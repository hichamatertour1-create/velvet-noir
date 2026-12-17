"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring, MotionValue } from "framer-motion";
import { gsap } from "gsap";

interface TrailPoint {
  x: number;
  y: number;
  timestamp: number;
}

export function Cursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const trailRef = useRef<HTMLDivElement[]>([]);
  const [hover, setHover] = useState(false);
  const [visible, setVisible] = useState(false);
  const [clicking, setClicking] = useState(false);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const dotX = useSpring(mouseX, { stiffness: 300, damping: 30, mass: 0.5 });
  const dotY = useSpring(mouseY, { stiffness: 300, damping: 30, mass: 0.5 });
  const ringX = useSpring(mouseX, { stiffness: 180, damping: 22, mass: 0.8 });
  const ringY = useSpring(mouseY, { stiffness: 180, damping: 22, mass: 0.8 });

  const trailPoints = useRef<TrailPoint[]>([]);
  const trailX = useRef<MotionValue<number>[]>([]);
  const trailY = useRef<MotionValue<number>[]>([]);
  const TRAIL_LENGTH = 10;

  for (let i = 0; i < TRAIL_LENGTH; i++) {
    trailX.current[i] = useMotionValue(0);
    trailY.current[i] = useMotionValue(0);
  }

  useEffect(() => {
    if (window.matchMedia("(hover: none)").matches) return;

    const target = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    let frame = 0;

    const onMove = (event: PointerEvent) => {
      target.x = event.clientX;
      target.y = event.clientY;
      setVisible(true);
      mouseX.set(event.clientX);
      mouseY.set(event.clientY);
    };

    const interactive =
      "a, button, [data-magnetic], summary, input, textarea, select, .btn, .card, .product-card, .size-btn, .color-swatch, .nav-link";

    const onOver = (event: PointerEvent) => {
      const el = event.target as HTMLElement | null;
      setHover(Boolean(el?.closest?.(interactive)));
    };

    const onMouseDown = () => setClicking(true);
    const onMouseUp = () => setClicking(false);

    const updateTrail = () => {
      const now = performance.now();
      trailPoints.current.push({ x: target.x, y: target.y, timestamp: now });

      trailPoints.current = trailPoints.current.filter(
        (p) => now - p.timestamp < 150
      );

      trailPoints.current.forEach((point, index) => {
        if (trailX.current[index] && trailY.current[index]) {
          trailX.current[index].set(point.x);
          trailY.current[index].set(point.y);
        }
      });

      frame = requestAnimationFrame(updateTrail);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerover", onOver, { passive: true });
    window.addEventListener("mousedown", onMouseDown);
    window.addEventListener("mouseup", onMouseUp);
    frame = requestAnimationFrame(updateTrail);

    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerover", onOver);
      window.removeEventListener("mousedown", onMouseDown);
      window.removeEventListener("mouseup", onMouseUp);
      cancelAnimationFrame(frame);
    };
  }, [mouseX, mouseY]);

  useEffect(() => {
    const magneticElements = document.querySelectorAll<HTMLElement>("[data-magnetic]");
    const strength = 0.25;

    const handleMove = (e: PointerEvent) => {
      magneticElements.forEach((el) => {
        const rect = el.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        const deltaX = e.clientX - centerX;
        const deltaY = e.clientY - centerY;
        const distance = Math.sqrt(deltaX * deltaX + deltaY * deltaY);
        const maxDistance = Math.max(rect.width, rect.height) * 1.8;

        if (distance < maxDistance) {
          const force = (1 - distance / maxDistance) * strength;
          gsap.to(el, {
            x: deltaX * force,
            y: deltaY * force,
            duration: 0.4,
            ease: "expo.out",
          });
        } else {
          gsap.to(el, { x: 0, y: 0, duration: 0.6, ease: "elastic.out(1, 0.5)" });
        }
      });
    };

    window.addEventListener("pointermove", handleMove);
    return () => {
      window.removeEventListener("pointermove", handleMove);
      magneticElements.forEach((el) => gsap.killTweensOf(el));
    };
  }, []);

  useEffect(() => {
    const onClick = (e: PointerEvent) => {
      const ripple = document.createElement("div");
      ripple.style.cssText = `
        position: fixed;
        left: ${e.clientX}px;
        top: ${e.clientY}px;
        width: 0;
        height: 0;
        border-radius: 50%;
        background: radial-gradient(circle, var(--color-velvet) 0%, transparent 70%);
        pointer-events: none;
        z-index: 9999;
        mix-blend-mode: screen;
        transform: translate(-50%, -50%);
      `;
      document.body.appendChild(ripple);

      gsap.to(ripple, {
        width: 150,
        height: 150,
        opacity: 0,
        duration: 0.6,
        ease: "expo.out",
        onComplete: () => ripple.remove(),
      });
    };

    window.addEventListener("click", onClick);
    return () => window.removeEventListener("click", onClick);
  }, []);

  if (typeof window !== "undefined" && window.matchMedia("(hover: none)").matches) {
    return null;
  }

  return (
    <>
      {trailX.current.map((_, index) => (
        <motion.div
          key={`trail-${index}`}
          ref={(el) => { trailRef.current[index] = el!; }}
          style={{
            position: "fixed",
            pointerEvents: "none",
            zIndex: 290,
            width: 5 - index * 0.4,
            height: 5 - index * 0.4,
            borderRadius: "50%",
            background: `rgba(201, 123, 141, ${0.5 - index * 0.04})`,
            mixBlendMode: "screen",
            transformOrigin: "center",
            willChange: "transform",
            x: trailX.current[index],
            y: trailY.current[index],
          }}
          transition={{ type: "spring", stiffness: 200 - index * 15, damping: 20 }}
        />
      ))}

      <motion.div
        ref={dotRef}
        className="cursor-dot"
        style={{
          opacity: visible ? 1 : 0,
          transform: clicking ? "translate3d(-50%, -50%, 0) scale(1.5)" : "translate3d(-50%, -50%, 0)",
          x: dotX,
          y: dotY,
        }}
        transition={{ type: "spring", stiffness: 300, damping: 30 }}
      />

      <motion.div
        ref={ringRef}
        className="cursor-ring"
        data-hover={hover}
        data-clicking={clicking}
        style={{
          opacity: visible ? 1 : 0,
          transform: "translate3d(-50%, -50%, 0)",
          x: ringX,
          y: ringY,
        }}
        animate={{
          scale: hover ? 1.8 : clicking ? 0.7 : 1,
          borderColor: hover ? "var(--color-velvet)" : "rgba(232, 213, 183, 0.4)",
        }}
        transition={{ type: "spring", stiffness: 300, damping: 25 }}
      />

      <style jsx>{`
        .cursor-dot {
          position: fixed;
          top: 0;
          left: 0;
          pointer-events: none;
          z-index: 300;
          mix-blend-mode: difference;
          will-change: transform;
          border-radius: 50%;
          background: var(--color-pearl);
          width: 6px;
          height: 6px;
          transition: transform 0.1s ease-out;
        }
        .cursor-ring {
          position: fixed;
          top: 0;
          left: 0;
          pointer-events: none;
          z-index: 299;
          mix-blend-mode: difference;
          will-change: transform, border-color;
          border-radius: 50%;
          border: 1px solid rgba(232, 213, 183, 0.4);
          width: 44px;
          height: 44px;
          transition: width 0.3s var(--ease-out), height 0.3s var(--ease-out), border-color 0.3s var(--ease-out);
        }
        .cursor-ring[data-hover="true"] {
          width: 72px;
          height: 72px;
          border-color: var(--color-velvet);
        }
        .cursor-ring[data-clicking="true"] {
          border-color: var(--color-champagne);
        }
        @media (hover: none), (max-width: 900px) {
          .cursor-dot, .cursor-ring { display: none; }
        }
      `}</style>
    </>
  );
}