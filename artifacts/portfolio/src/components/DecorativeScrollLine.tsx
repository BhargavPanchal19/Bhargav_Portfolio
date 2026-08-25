import { motion, useScroll, useSpring, useTransform } from "framer-motion";

export default function DecorativeScrollLine() {
  const { scrollYProgress } = useScroll();

  // Scroll shuru hote hi line ~35% draw ho, phir page ke saath poori complete ho
  const drawProgress = useTransform(
    scrollYProgress,
    [0, 0.15, 0.4, 1],
    [0, 0.2, 0.35, 1],
  );

  const pathLength = useSpring(drawProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  const accentOpacity = useTransform(drawProgress, [0, 0.15], [0, 1]);

  // Calculate a very long path that spans the background
  // This uses a relative coordinate system that we'll stretch
  return (
    <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden" aria-hidden="true">
      <svg
        width="100%"
        height="100%"
        viewBox="0 0 100 1000"
        preserveAspectRatio="none"
        className="w-full h-full opacity-[0.12] dark:opacity-[0.2]"
      >
        {/* Main decorative line */}
        <motion.path
          pathLength={1}
          d="M 50,0 
             C 80,150 20,250 50,400 
             S 20,650 50,800 
             S 80,950 50,1000"
          fill="none"
          stroke="currentColor"
          strokeWidth="0.5"
          className="text-foreground"
          style={{ pathLength }}
        />

        {/* Parallel accent line */}
        <motion.path
          pathLength={1}
          d="M 48,0 
             C 78,150 18,250 48,400 
             S 18,650 48,800 
             S 78,950 48,1000"
          fill="none"
          stroke="currentColor"
          strokeWidth="0.1"
          className="text-muted-foreground"
          style={{ pathLength, opacity: accentOpacity }}
        />

        {/* Subtle glow effect */}
        <motion.path
          pathLength={1}
          d="M 50,0 
             C 80,150 20,250 50,400 
             S 20,650 50,800 
             S 80,950 50,1000"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          className="text-primary/10"
          style={{ pathLength, filter: "blur(4px)" }}
        />
      </svg>
    </div>
  );
}

