import { motion, useMotionValue, useTransform, useAnimationFrame } from "framer-motion";
import { useRef } from "react";
import HolographicEarth from "./ParticleSphere";
import { useIsMobile } from "@/hooks/use-mobile";

const skills = [
  { name: "Python", category: "Language" },
  { name: "C/C++", category: "Language" },
  { name: "Java", category: "Language" },
  { name: "React", category: "Frontend" },
  { name: "Node.js", category: "Backend" },
  { name: "React Native", category: "Mobile" },
  { name: "Flutter", category: "Mobile" },
  { name: "Dart", category: "Language" },
  { name: "PHP", category: "Backend" },
  { name: "Next.js", category: "Frontend" },
  { name: "Git", category: "Tools" },
  { name: "Firebase", category: "Cloud" },

];

const ORBIT_DURATION = 16;

type OrbitSkill = {
  name: string;
  angleDeg: number;
  radius: number;
};

function pointerAngleFromCenter(
  clientX: number,
  clientY: number,
  rect: DOMRect,
): number {
  const cx = rect.left + rect.width / 2;
  const cy = rect.top + rect.height / 2;
  return Math.atan2(clientY - cy, clientX - cx) * (180 / Math.PI);
}

function SkillOrbitLabel({
  skill,
  index,
  radius,
  rotation,
}: {
  skill: OrbitSkill;
  index: number;
  radius: number;
  rotation: ReturnType<typeof useMotionValue<number>>;
}) {
  const upright = useTransform(rotation, (r) => -(skill.angleDeg + r));

  return (
    <div
      className="absolute left-1/2 top-1/2 h-0 w-0 origin-center"
      style={{ rotate: `${skill.angleDeg}deg` }}
      data-testid={`skill-card-${index}`}
    >
      <motion.div
        className="absolute left-0 top-0 -translate-x-1/2 -translate-y-1/2"
        style={{ x: radius, rotate: upright }}
      >
        <motion.span
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.4, delay: index * 0.04 }}
          whileHover={{ scale: 1.08 }}
          className="inline-block whitespace-nowrap font-mono text-[11px] tracking-wide text-foreground/90 sm:text-xs md:text-sm"
        >
          {skill.name}
        </motion.span>
      </motion.div>
    </div>
  );
}

function DraggableSkillOrbit({
  orbitSkills,
  radius,
  duration,
}: {
  orbitSkills: OrbitSkill[];
  radius: number;
  duration: number;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const rotation = useMotionValue(0);
  const angle = useRef(0);
  const angularVelocity = useRef(360 / duration);
  const isDragging = useRef(false);
  const dragStart = useRef({ pointerAngle: 0, rotation: 0 });
  const dragSample = useRef({
    lastTime: 0,
    lastAngle: 0,
    velocity: 360 / duration,
  });

  const baseSpeed = 360 / duration;
  const maxReleaseSpeed = 900;

  useAnimationFrame((_, delta) => {
    if (isDragging.current) return;

    const dtSec = Math.min(delta / 1000, 0.05);
    const sign = Math.sign(angularVelocity.current) || 1;
    const target = sign * baseSpeed;
    const diff = target - angularVelocity.current;
    const decay =
      Math.abs(angularVelocity.current) > baseSpeed * 1.05 ? 4.5 : 2.2;

    angularVelocity.current += diff * (1 - Math.exp(-decay * dtSec));
    angle.current += angularVelocity.current * dtSec;
    rotation.set(angle.current);
  });

  const trackDragVelocity = () => {
    const now = performance.now();
    const current = angle.current;

    if (dragSample.current.lastTime > 0) {
      const dt = (now - dragSample.current.lastTime) / 1000;
      if (dt > 0 && dt < 0.12) {
        const instant =
          (current - dragSample.current.lastAngle) / dt;
        dragSample.current.velocity =
          dragSample.current.velocity * 0.35 + instant * 0.65;
      }
    }

    dragSample.current.lastTime = now;
    dragSample.current.lastAngle = current;
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;

    isDragging.current = true;
    dragStart.current = {
      pointerAngle: pointerAngleFromCenter(e.clientX, e.clientY, rect),
      rotation: angle.current,
    };
    dragSample.current = {
      lastTime: 0,
      lastAngle: angle.current,
      velocity: angularVelocity.current,
    };
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging.current) return;
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;

    const pointerAngle = pointerAngleFromCenter(e.clientX, e.clientY, rect);
    const delta = pointerAngle - dragStart.current.pointerAngle;
    angle.current = dragStart.current.rotation + delta;
    rotation.set(angle.current);
    trackDragVelocity();
  };

  const handlePointerEnd = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging.current) return;
    isDragging.current = false;

    const releaseVelocity = dragSample.current.velocity;
    if (Math.abs(releaseVelocity) > 8) {
      const capped = Math.max(
        -maxReleaseSpeed,
        Math.min(maxReleaseSpeed, releaseVelocity),
      );
      angularVelocity.current = capped;
    } else {
      const sign =
        Math.sign(releaseVelocity) ||
        Math.sign(angle.current - dragStart.current.rotation) ||
        1;
      angularVelocity.current = sign * baseSpeed;
    }

    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
  };

  return (
    <motion.div
      ref={containerRef}
      className="absolute inset-0 z-10 touch-none cursor-grab active:cursor-grabbing"
      style={{ rotate: rotation }}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerEnd}
      onPointerCancel={handlePointerEnd}
      aria-label="Drag to rotate skills orbit"
    >
      {orbitSkills.map((skill, index) => (
        <SkillOrbitLabel
          key={skill.name}
          skill={skill}
          index={index}
          radius={radius}
          rotation={rotation}
        />
      ))}
    </motion.div>
  );
}

export default function Skills() {
  const isMobile = useIsMobile();
  const radius = isMobile ? 128 : 240;

  const orbitSkills: OrbitSkill[] = skills.map((skill, index) => ({
    name: skill.name,
    angleDeg: (index / skills.length) * 360,
    radius,
  }));

  return (
    <section id="skills" className="py-32 border-t border-border">
      <div className="container mx-auto max-w-6xl px-6 md:px-12">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-sm font-medium uppercase tracking-[0.2em] text-muted-foreground md:mb-24"
        >
          Technical Arsenal
        </motion.h2>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="relative mx-auto flex min-h-[min(76vw,560px)] w-full max-w-[820px] items-center justify-center overflow-visible px-3 sm:px-0 md:min-h-[min(88vw,720px)]"
        >
          <div className="pointer-events-none absolute inset-0 z-0 flex items-center justify-center">
            <div className="h-[min(56vw,320px)] w-[min(56vw,320px)] shrink-0 md:h-[min(72vw,480px)] md:w-[min(72vw,480px)]">
              <HolographicEarth
                showLabel={false}
                orbitDurationSec={ORBIT_DURATION}
                lockToOrbitSpeed
              />
            </div>
          </div>

          <DraggableSkillOrbit
            orbitSkills={orbitSkills}
            radius={radius}
            duration={ORBIT_DURATION}
          />
        </motion.div>
      </div>
    </section>
  );
}
