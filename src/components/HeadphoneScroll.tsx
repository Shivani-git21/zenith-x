"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

const TOTAL_FRAMES = 40;

// Text overlay sections with scroll positions
const textSections = [
  {
    id: "hero",
    startProgress: 0,
    endProgress: 0.2,
    title: "Sound.",
    subtitle: "Deconstructed.",
    description: "Experience audio engineering at its finest",
    align: "center" as const,
  },
  {
    id: "feature1",
    startProgress: 0.25,
    endProgress: 0.45,
    title: "40mm",
    subtitle: "Titanium Drivers",
    description: "Precision-tuned for crystal clarity and thunderous bass",
    align: "left" as const,
  },
  {
    id: "feature2",
    startProgress: 0.5,
    endProgress: 0.7,
    title: "Zero",
    subtitle: "Compromise",
    description: "Every component engineered for perfection",
    align: "right" as const,
  },
  {
    id: "cta",
    startProgress: 0.8,
    endProgress: 1,
    title: "Experience",
    subtitle: "Zenith-x",
    description: "Redefining what you hear",
    align: "center" as const,
  },
];

export default function HeadphoneScroll() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [images, setImages] = useState<HTMLImageElement[]>([]);
  const [loadedCount, setLoadedCount] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [canvasSize, setCanvasSize] = useState({ width: 0, height: 0 });
  const lastDrawnFrame = useRef<number>(-1);
  const rafId = useRef<number | null>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // Preload all images
  useEffect(() => {
    const loadImages = async () => {
      const imagePromises: Promise<HTMLImageElement>[] = [];

      for (let i = 1; i <= TOTAL_FRAMES; i++) {
        const promise = new Promise<HTMLImageElement>((resolve, reject) => {
          const img = new Image();
          const frameNumber = String(i).padStart(3, "0");
          img.src = `/frames/ezgif-frame-${frameNumber}.jpg`;
          img.onload = () => {
            setLoadedCount((prev) => prev + 1);
            resolve(img);
          };
          img.onerror = reject;
        });
        imagePromises.push(promise);
      }

      try {
        const loadedImages = await Promise.all(imagePromises);
        setImages(loadedImages);
        setIsLoading(false);
      } catch (error) {
        console.error("Error loading images:", error);
      }
    };

    loadImages();
  }, []);

  // Handle canvas sizing with ResizeObserver
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const updateCanvasSize = () => {
      const { innerWidth, innerHeight } = window;
      const dpr = window.devicePixelRatio || 1;

      canvas.width = innerWidth * dpr;
      canvas.height = innerHeight * dpr;
      canvas.style.width = `${innerWidth}px`;
      canvas.style.height = `${innerHeight}px`;

      setCanvasSize({ width: innerWidth * dpr, height: innerHeight * dpr });

      // Redraw current frame after resize
      if (images.length > 0 && lastDrawnFrame.current >= 0) {
        drawFrame(lastDrawnFrame.current);
      }
    };

    updateCanvasSize();
    window.addEventListener("resize", updateCanvasSize);

    return () => {
      window.removeEventListener("resize", updateCanvasSize);
    };
  }, [images]);

  // Draw a specific frame to the canvas
  const drawFrame = useCallback(
    (frameIndex: number) => {
      const canvas = canvasRef.current;
      const ctx = canvas?.getContext("2d");

      if (!canvas || !ctx || !images[frameIndex]) return;

      const img = images[frameIndex];
      const dpr = window.devicePixelRatio || 1;

      // Clear canvas
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Calculate scaling to fit image while maintaining aspect ratio (contain)
      const imgAspect = img.width / img.height;
      const canvasAspect = canvas.width / canvas.height;

      let drawWidth, drawHeight, drawX, drawY;

      if (imgAspect > canvasAspect) {
        // Image is wider than canvas
        drawWidth = canvas.width;
        drawHeight = canvas.width / imgAspect;
        drawX = 0;
        drawY = (canvas.height - drawHeight) / 2;
      } else {
        // Image is taller than canvas
        drawHeight = canvas.height;
        drawWidth = canvas.height * imgAspect;
        drawX = (canvas.width - drawWidth) / 2;
        drawY = 0;
      }

      ctx.drawImage(img, drawX, drawY, drawWidth, drawHeight);
      lastDrawnFrame.current = frameIndex;
    },
    [images]
  );

  // Initial draw when images are loaded
  useEffect(() => {
    if (images.length > 0 && !isLoading) {
      drawFrame(0);
    }
  }, [images, isLoading, drawFrame]);

  // Handle scroll-based frame updates with RAF
  useEffect(() => {
    if (images.length === 0 || isLoading) return;

    const unsubscribe = scrollYProgress.on("change", (progress) => {
      if (rafId.current) {
        cancelAnimationFrame(rafId.current);
      }

      rafId.current = requestAnimationFrame(() => {
        const frameIndex = Math.min(
          Math.floor(progress * TOTAL_FRAMES),
          TOTAL_FRAMES - 1
        );

        if (frameIndex !== lastDrawnFrame.current) {
          drawFrame(frameIndex);
        }
      });
    });

    return () => {
      unsubscribe();
      if (rafId.current) {
        cancelAnimationFrame(rafId.current);
      }
    };
  }, [images, isLoading, scrollYProgress, drawFrame]);

  // Calculate loading progress
  const loadingProgress = Math.round((loadedCount / TOTAL_FRAMES) * 100);

  return (
    <div ref={containerRef} className="relative h-[400vh] bg-[#050505]">
      {/* Loading Overlay */}
      {isLoading && (
        <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#050505]">
          {/* Animated Logo */}
          <div className="mb-12">
            <div className="text-4xl font-semibold tracking-tight text-white">
              Zenith<span className="text-white/40">-x</span>
            </div>
          </div>

          {/* Custom Loader */}
          <div className="relative w-20 h-20 mb-8">
            <div className="absolute inset-0 rounded-full border border-white/10" />
            <svg className="w-20 h-20 -rotate-90" viewBox="0 0 80 80">
              <circle
                cx="40"
                cy="40"
                r="36"
                fill="none"
                stroke="url(#gradient)"
                strokeWidth="2"
                strokeLinecap="round"
                strokeDasharray={`${loadingProgress * 2.26} 226`}
                className="transition-all duration-300"
              />
              <defs>
                <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#a855f7" />
                  <stop offset="100%" stopColor="#06b6d4" />
                </linearGradient>
              </defs>
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-sm font-light text-white/80">{loadingProgress}%</span>
            </div>
          </div>

          <div className="text-white/30 text-xs tracking-[0.3em] uppercase">
            Loading Experience
          </div>
        </div>
      )}

      {/* Sticky Canvas Container */}
      <div className="sticky top-0 h-screen w-full flex items-center justify-center overflow-hidden">
        <canvas
          ref={canvasRef}
          className="w-full h-full object-contain"
          style={{ backgroundColor: "#050505" }}
        />

        {/* Gradient Overlays for depth */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-[#050505] to-transparent" />
          <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#050505] to-transparent" />
        </div>

        {/* Text Overlays */}
        {!isLoading &&
          textSections.map((section) => (
            <TextOverlay
              key={section.id}
              section={section}
              scrollProgress={scrollYProgress}
            />
          ))}

        {/* Scroll Indicator */}
        {!isLoading && (
          <motion.div
            className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 1 }}
          >
            <span className="text-[10px] tracking-[0.3em] uppercase text-white/30">
              Scroll to explore
            </span>
            <motion.div
              className="w-5 h-8 rounded-full border border-white/20 flex items-start justify-center p-1.5"
              initial={{ opacity: 0.5 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, repeat: Infinity, repeatType: "reverse" }}
            >
              <motion.div
                className="w-1 h-2 rounded-full bg-white/50"
                animate={{ y: [0, 8, 0] }}
                transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
              />
            </motion.div>
          </motion.div>
        )}
      </div>
    </div>
  );
}

// Text Overlay Component with scroll-synced animations
interface TextSection {
  id: string;
  startProgress: number;
  endProgress: number;
  title: string;
  subtitle: string;
  description: string;
  align: "left" | "center" | "right";
}

function TextOverlay({
  section,
  scrollProgress,
}: {
  section: TextSection;
  scrollProgress: ReturnType<typeof useScroll>["scrollYProgress"];
}) {
  const { startProgress, endProgress, title, subtitle, description, align } = section;

  // Calculate fade in/out based on section position
  const fadeInEnd = startProgress + (endProgress - startProgress) * 0.25;
  const fadeOutStart = startProgress + (endProgress - startProgress) * 0.75;

  const opacity = useTransform(
    scrollProgress,
    [startProgress, fadeInEnd, fadeOutStart, endProgress],
    [0, 1, 1, 0]
  );

  const y = useTransform(
    scrollProgress,
    [startProgress, fadeInEnd, fadeOutStart, endProgress],
    [80, 0, 0, -80]
  );

  const scale = useTransform(
    scrollProgress,
    [startProgress, fadeInEnd, fadeOutStart, endProgress],
    [0.95, 1, 1, 0.95]
  );

  const blur = useTransform(
    scrollProgress,
    [startProgress, fadeInEnd, fadeOutStart, endProgress],
    [10, 0, 0, 10]
  );

  const alignmentClasses = {
    left: "left-8 md:left-16 lg:left-24 text-left items-start",
    center: "left-1/2 -translate-x-1/2 text-center items-center",
    right: "right-8 md:right-16 lg:right-24 text-right items-end",
  };

  return (
    <motion.div
      className={`absolute top-1/2 -translate-y-1/2 flex flex-col gap-2 max-w-2xl z-10 ${alignmentClasses[align]}`}
      style={{
        opacity,
        y,
        scale,
        filter: useTransform(blur, (v) => `blur(${v}px)`)
      }}
    >
      {/* Title with gradient */}
      <h2 className="text-5xl md:text-7xl lg:text-8xl font-extralight tracking-tight leading-[0.9]">
        <span className="text-white/90">{title}</span>
      </h2>

      {/* Subtitle */}
      <h3 className="text-4xl md:text-6xl lg:text-7xl font-extralight tracking-tight text-white/70 leading-[0.9] mb-4">
        {subtitle}
      </h3>

      {/* Description */}
      <p className="text-base md:text-lg text-white/40 tracking-wide max-w-md font-light">
        {description}
      </p>

      {/* Decorative line */}
      <motion.div
        className={`h-px bg-gradient-to-r from-white/20 to-transparent mt-6 ${align === 'right' ? 'bg-gradient-to-l' : ''}`}
        style={{
          width: useTransform(
            scrollProgress,
            [startProgress, fadeInEnd, fadeOutStart, endProgress],
            ["0%", "100%", "100%", "0%"]
          )
        }}
      />
    </motion.div>
  );
}
