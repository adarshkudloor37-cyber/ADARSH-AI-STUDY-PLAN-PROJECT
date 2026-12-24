import React, { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

export const CustomCursor: React.FC = () => {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [pressed, setPressed] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  // Smooth trailing springs (compositor transform only)
  const ringX = useSpring(mouseX, { stiffness: 260, damping: 28, mass: 0.5 });
  const ringY = useSpring(mouseY, { stiffness: 260, damping: 28, mass: 0.5 });
  const trailX = useSpring(mouseX, { stiffness: 120, damping: 26, mass: 0.9 });
  const trailY = useSpring(mouseY, { stiffness: 120, damping: 26, mass: 0.9 });

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!finePointer || reducedMotion) {
      return;
    }
    setEnabled(true);

    const interactiveSelector = 'a, button, input, textarea, select, [role="button"], [data-cursor="magnetic"]';

    const handleMove = (event: MouseEvent) => {
      mouseX.set(event.clientX);
      mouseY.set(event.clientY);
      setVisible(true);

      const target = event.target as HTMLElement | null;
      const hit = target?.closest(interactiveSelector) as HTMLElement | null;
      setHovered(Boolean(hit));
    };

    const handleDown = () => setPressed(true);
    const handleUp = () => setPressed(false);
    const handleLeave = () => setVisible(false);

    window.addEventListener('mousemove', handleMove, { passive: true });
    window.addEventListener('mousedown', handleDown, { passive: true });
    window.addEventListener('mouseup', handleUp, { passive: true });
    document.addEventListener('mouseleave', handleLeave);

    return () => {
      window.removeEventListener('mousemove', handleMove);
      window.removeEventListener('mousedown', handleDown);
      window.removeEventListener('mouseup', handleUp);
      document.removeEventListener('mouseleave', handleLeave);
    };
  }, [mouseX, mouseY]);

  if (!enabled) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[9999] overflow-hidden"
    >
      {/* Subtle outer cyan trailing aura */}
      <motion.div
        style={{ x: trailX, y: trailY }}
        animate={{
          opacity: visible ? (hovered ? 0.35 : 0.18) : 0,
          scale: hovered ? 1.5 : 1,
        }}
        transition={{ duration: 0.2 }}
        className="fixed left-0 top-0 h-14 w-14 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-br from-blue-500/35 to-cyan-400/35 blur-md"
      />

      {/* Smooth circular follower ring */}
      <motion.div
        style={{ x: ringX, y: ringY }}
        animate={{
          opacity: visible ? 1 : 0,
          scale: pressed ? 0.85 : hovered ? 1.6 : 1,
          borderColor: hovered ? 'rgba(37, 99, 235, 0.55)' : 'rgba(37, 99, 235, 0.32)',
          backgroundColor: hovered ? 'rgba(37, 99, 235, 0.06)' : 'rgba(37, 99, 235, 0)',
        }}
        transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
        className="fixed left-0 top-0 h-9 w-9 -translate-x-1/2 -translate-y-1/2 rounded-full border-[1.5px]"
      />

      {/* Crisp center cursor dot */}
      <motion.div
        style={{ x: mouseX, y: mouseY }}
        animate={{
          opacity: visible ? 1 : 0,
          scale: pressed ? 0.7 : hovered ? 0.6 : 1,
        }}
        transition={{ duration: 0.12 }}
        className="fixed left-0 top-0 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-600 shadow-[0_0_8px_rgba(37,99,235,0.45)]"
      />
    </div>
  );
};
