"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

const INTERACTIVE = "a, button, input, textarea, [role='button']";

export default function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [isHovering, setIsHovering] = useState(false);

  // Motion values update the DOM directly, so mouse moves don't re-render
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const dotX = useSpring(x, { stiffness: 500, damping: 28 });
  const dotY = useSpring(y, { stiffness: 500, damping: 28 });
  const ringX = useSpring(x, { stiffness: 150, damping: 15 });
  const ringY = useSpring(y, { stiffness: 150, damping: 15 });

  useEffect(() => {
    // Only for mouse users who haven't asked for reduced motion
    const media = window.matchMedia(
      "(pointer: fine) and (prefers-reduced-motion: no-preference)"
    );
    const update = () => setEnabled(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (!enabled) return;

    const handleMouseMove = (e: MouseEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
    };

    // One delegated listener also covers elements added after mount
    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as Element | null;
      setIsHovering(Boolean(target?.closest?.(INTERACTIVE)));
    };

    window.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseover", handleMouseOver);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseover", handleMouseOver);
    };
  }, [enabled, x, y]);

  if (!enabled) return null;

  return (
    <>
      {/* Main cursor dot */}
      <motion.div
        className="fixed top-0 left-0 -ml-2 -mt-2 w-4 h-4 bg-my-primary rounded-full pointer-events-none z-[9999] mix-blend-difference"
        style={{ x: dotX, y: dotY }}
        animate={{ scale: isHovering ? 1.5 : 1 }}
      />

      {/* Cursor ring/trail */}
      <motion.div
        className="fixed top-0 left-0 -ml-4 -mt-4 w-8 h-8 border-2 border-my-primary/30 rounded-full pointer-events-none z-[9998]"
        style={{ x: ringX, y: ringY }}
        animate={{ scale: isHovering ? 1.8 : 1 }}
      />
    </>
  );
}
