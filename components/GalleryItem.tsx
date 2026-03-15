"use client";

import { useRef } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";
import type { Work } from "@/lib/types";
import type { ScatterPosition } from "@/lib/scatter";

interface GalleryItemProps {
  work: Work;
  position: ScatterPosition;
  index: number;
  onOpen: (workId: string) => void;
}

export function GalleryItem({
  work,
  position,
  index,
  onOpen,
}: GalleryItemProps) {
  const itemRef = useRef<HTMLDivElement>(null);

  // Magnetic hover: track mouse offset from item center
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // Spring physics for smooth return
  const springX = useSpring(mouseX, { stiffness: 150, damping: 15 });
  const springY = useSpring(mouseY, { stiffness: 150, damping: 15 });

  // Subtle rotation based on mouse position
  const rotateX = useTransform(springY, [-50, 50], [3, -3]);
  const rotateY = useTransform(springX, [-50, 50], [-3, 3]);

  function handleMouseMove(e: React.MouseEvent) {
    if (!itemRef.current) return;
    const rect = itemRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    mouseX.set((e.clientX - centerX) * 0.15);
    mouseY.set((e.clientY - centerY) * 0.15);
  }

  function handleMouseLeave() {
    mouseX.set(0);
    mouseY.set(0);
  }

  return (
    <motion.div
      ref={itemRef}
      className="g-item will-change-transform"
      style={{
        position: "absolute",
        left: `${position.left}%`,
        top: `${position.top}px`,
        width: `${position.width}%`,
        x: springX,
        y: springY,
        rotateX,
        rotateY,
        perspective: 800,
      }}
      drag
      dragConstraints={{ left: 0, right: 0, top: 0, bottom: 0 }}
      dragElastic={0.15}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={() => onOpen(work.id)}
      layoutId={`gallery-item-${work.id}`}
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-8%" }}
      transition={{
        duration: 0.8,
        delay: (index % 5) * 0.08,
        ease: [0.16, 1, 0.3, 1],
      }}
    >
      <div className="g-item-img">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={work.src}
          alt={work.title}
          loading="lazy"
          draggable={false}
        />
      </div>
      <div className="g-item-info">
        <div className="g-item-title">{work.title}</div>
        <div className="g-item-desc">
          {[work.medium, work.year].filter(Boolean).join(", ")}
        </div>
      </div>
    </motion.div>
  );
}
