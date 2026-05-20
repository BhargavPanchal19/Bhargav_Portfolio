import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export default function CustomCursor() {
  const [isHovering, setIsHovering] = useState(false);
  const [isDark, setIsDark] = useState(() => document.documentElement.classList.contains("dark"));
  const [isTouchDevice, setIsTouchDevice] = useState(false);
  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);
  const dotX = useSpring(mouseX, { stiffness: 1200, damping: 55, mass: 0.12 });
  const dotY = useSpring(mouseY, { stiffness: 1200, damping: 55, mass: 0.12 });
  const ringX = useSpring(mouseX, { stiffness: 700, damping: 45, mass: 0.2 });
  const ringY = useSpring(mouseY, { stiffness: 700, damping: 45, mass: 0.2 });

  useEffect(() => {
    const mediaQuery = window.matchMedia("(hover: none), (pointer: coarse)");
    const updateInputMode = () => setIsTouchDevice(mediaQuery.matches);

    updateInputMode();
    mediaQuery.addEventListener("change", updateInputMode);

    if (mediaQuery.matches) {
      return () => mediaQuery.removeEventListener("change", updateInputMode);
    }

    const updatePosition = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };

    const updateHoverState = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const isClickable = target.tagName.toLowerCase() === 'a' || 
                          target.tagName.toLowerCase() === 'button' ||
                          target.closest('a') !== null ||
                          target.closest('button') !== null ||
                          window.getComputedStyle(target).cursor === 'pointer';
      setIsHovering(isClickable);
    };

    window.addEventListener("mousemove", updatePosition, { passive: true });
    window.addEventListener("mouseover", updateHoverState);

    return () => {
      window.removeEventListener("mousemove", updatePosition);
      window.removeEventListener("mouseover", updateHoverState);
      mediaQuery.removeEventListener("change", updateInputMode);
    };
  }, [mouseX, mouseY]);

  useEffect(() => {
    const root = document.documentElement;
    const updateTheme = () => setIsDark(root.classList.contains("dark"));
    const observer = new MutationObserver(updateTheme);

    observer.observe(root, { attributes: true, attributeFilter: ["class"] });
    updateTheme();

    return () => observer.disconnect();
  }, []);

  if (isTouchDevice) {
    return null;
  }

  return (
    <>
      <motion.div
        className={`fixed top-0 left-0 w-4 h-4 rounded-full pointer-events-none z-[9999] ${
          isDark ? "bg-white mix-blend-difference" : "bg-slate-900/80"
        }`}
        style={{ x: dotX, y: dotY }}
        animate={{
          marginLeft: -8,
          marginTop: -8,
          scale: isHovering ? 2.5 : 1,
        }}
        transition={{ type: "spring", stiffness: 520, damping: 30, mass: 0.25 }}
      />
      <motion.div
        className={`fixed top-0 left-0 w-10 h-10 border rounded-full pointer-events-none z-[9998] ${
          isDark ? "border-white/30" : "border-slate-900/35"
        }`}
        style={{ x: ringX, y: ringY }}
        animate={{
          marginLeft: -20,
          marginTop: -20,
          scale: isHovering ? 1.5 : 1,
        }}
        transition={{ type: "spring", stiffness: 320, damping: 28, mass: 0.35 }}
      />
    </>
  );
}
