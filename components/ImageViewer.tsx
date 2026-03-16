"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import type { Work } from "@/lib/types";
import { useLenis } from "./SmoothScroll";

interface ImageViewerProps {
  works: Work[];
  initialWorkId: string;
  onClose: () => void;
}

export function ImageViewer({
  works,
  initialWorkId,
  onClose,
}: ImageViewerProps) {
  const lenis = useLenis();
  const [currentIndex, setCurrentIndex] = useState(() =>
    works.findIndex((w) => w.id === initialWorkId),
  );
  const [hiresLoaded, setHiresLoaded] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isClosing, setIsClosing] = useState(false);

  // Mouse parallax state
  const stageRef = useRef<HTMLDivElement>(null);
  const [parallax, setParallax] = useState({ x: 0, y: 0 });

  const current = works[currentIndex];

  // Lock scroll on open
  useEffect(() => {
    lenis?.stop();
    document.body.style.overflow = "hidden";
    return () => {
      lenis?.start();
      document.body.style.overflow = "";
    };
  }, [lenis]);

  // Progressive loading: swap to hi-res
  useEffect(() => {
    setHiresLoaded(false);
    if (current?.srcHires && current.srcHires !== current.src) {
      const img = new window.Image();
      img.onload = () => setHiresLoaded(true);
      img.src = current.srcHires;
    }
  }, [current]);

  // Keyboard navigation
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") handleClose();
      if (e.key === "ArrowLeft") navigate(-1);
      if (e.key === "ArrowRight") navigate(1);
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  });

  const navigate = useCallback(
    (dir: number) => {
      setCurrentIndex((prev) => (prev + dir + works.length) % works.length);
    },
    [works.length],
  );

  // Close with animation
  const handleClose = useCallback(() => {
    setIsClosing(true);
    setTimeout(() => onClose(), 400);
  }, [onClose]);

  // Mouse parallax in viewer
  const handleMouseMove = useCallback((e: React.MouseEvent) => {
    if (!stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 6;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * 6;
    setParallax({ x, y });
  }, []);

  // Touch swipe
  const [touchStart, setTouchStart] = useState<number | null>(null);

  if (!current) return null;

  return (
    <motion.div
      className={`viewer open${isClosing ? " closing" : ""}`}
      style={{
        backdropFilter: "blur(24px)",
        clipPath: isClosing
          ? "circle(0% at 50% 100%)"
          : "circle(150% at 50% 100%)",
      }}
      initial={{ clipPath: "circle(0% at 50% 100%)", opacity: 0 }}
      animate={{ clipPath: "circle(150% at 50% 100%)", opacity: 1 }}
      exit={{ clipPath: "circle(0% at 50% 100%)", opacity: 0 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      onClick={(e) => {
        if (e.target === e.currentTarget) handleClose();
      }}
    >
      {/* Close */}
      <button className="v-ui v-x" onClick={handleClose}>
        Close
      </button>

      {/* Prev */}
      <button
        className="v-ui v-arr v-prv"
        onClick={(e) => {
          e.stopPropagation();
          navigate(-1);
        }}
      >
        &larr;
      </button>

      {/* Next */}
      <button
        className="v-ui v-arr v-nxt"
        onClick={(e) => {
          e.stopPropagation();
          navigate(1);
        }}
      >
        &rarr;
      </button>

      {/* Stage */}
      <div
        ref={stageRef}
        className={`v-stage ${isFullscreen ? "fullscreen" : ""}`}
        onDoubleClick={() => setIsFullscreen((f) => !f)}
        onMouseMove={handleMouseMove}
        onMouseLeave={() => setParallax({ x: 0, y: 0 })}
        onTouchStart={(e) => setTouchStart(e.touches[0].clientX)}
        onTouchEnd={(e) => {
          if (touchStart === null) return;
          const dx = e.changedTouches[0].clientX - touchStart;
          if (Math.abs(dx) > 50) navigate(dx > 0 ? -1 : 1);
          setTouchStart(null);
        }}
      >
        <AnimatePresence mode="wait">
          <motion.img
            key={current.id}
            layoutId={`gallery-item-${current.id}`}
            src={hiresLoaded ? current.srcHires : current.src}
            alt={current.title}
            className="v-img"
            draggable={false}
            style={{
              maxWidth: isFullscreen ? "100%" : "85%",
              maxHeight: isFullscreen ? "100dvh" : "85dvh",
              x: parallax.x,
              y: parallax.y,
            }}
            initial={{ scale: 0.85, opacity: 0, rotateY: -5 }}
            animate={{ scale: 1, opacity: 1, rotateY: 0 }}
            exit={{ scale: 0.85, opacity: 0, rotateY: 5 }}
            transition={{
              type: "spring",
              stiffness: 200,
              damping: 25,
            }}
          />
        </AnimatePresence>
      </div>

      {/* Info bar */}
      <motion.div
        className="v-ui v-bot"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 0.6, y: 0 }}
        transition={{ delay: 0.3, duration: 0.4 }}
      >
        <div className="vt">{current.title}</div>
        <div className="vc">
          {String(currentIndex + 1).padStart(2, "0")} /{" "}
          {String(works.length).padStart(2, "0")}
        </div>
      </motion.div>
    </motion.div>
  );
}
