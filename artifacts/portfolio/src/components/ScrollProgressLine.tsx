import { motion, useScroll, useSpring, useTransform } from "framer-motion";

export default function ScrollProgressLine() {
  const { scrollYProgress } = useScroll();

  const lineProgress = useTransform(
    scrollYProgress,
    [0, 0.15, 0.4, 1],
    [0, 0.2, 0.35, 1],
  );

  const scaleY = useSpring(lineProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <div className="fixed right-8 top-1/4 bottom-1/4 w-[1px] bg-foreground/10 z-50 hidden md:block" aria-hidden="true">
      <motion.div
        className="absolute top-0 left-0 h-full w-full bg-foreground origin-top"
        style={{ scaleY }}
      />

      {/* Optional: Add indicators for sections if needed, but keeping it clean for now */}
      <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-foreground/20" />
      <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-foreground/20" />
    </div>
  );
}
