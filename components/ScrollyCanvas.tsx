'use client';

import React, { useEffect, useRef, useState } from 'react';
import { useScroll, useMotionValueEvent } from 'framer-motion';

const FRAME_COUNT = 42;
const BASE_PATH = '/sequence/frame_';
const SUFFIX = '_delay-0.071s.webp';

const ScrollyCanvas: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [images, setImages] = useState<HTMLImageElement[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Motion scroll progress
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  // Preload images
  useEffect(() => {
    const preloadImages = async () => {
      const loadedImages: HTMLImageElement[] = [];
      const promises = [];

      for (let i = 0; i < FRAME_COUNT; i++) {
        const img = new Image();
        const index = i.toString().padStart(2, '0');
        img.src = `${BASE_PATH}${index}${SUFFIX}`;
        
        const promise = new Promise((resolve) => {
          img.onload = resolve;
        });
        
        promises.push(promise);
        loadedImages[i] = img;
      }

      await Promise.all(promises);
      setImages(loadedImages);
      setIsLoading(false);
      
      // Initial render
      renderFrame(0, loadedImages);
    };

    preloadImages();
  }, []);

  const renderFrame = (index: number, loadedImages?: HTMLImageElement[]) => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext('2d');
    const imgs = loadedImages || images;

    if (canvas && context && imgs[index]) {
      const img = imgs[index];
      
      // Handle "object-fit: cover" logic for canvas
      const canvasWidth = canvas.width;
      const canvasHeight = canvas.height;
      const imgWidth = img.width;
      const imgHeight = img.height;

      const ratio = Math.max(canvasWidth / imgWidth, canvasHeight / imgHeight);
      const newWidth = imgWidth * ratio;
      const newHeight = imgHeight * ratio;
      const offsetLeft = (canvasWidth - newWidth) / 2;
      const offsetTop = (canvasHeight - newHeight) / 2;

      context.clearRect(0, 0, canvasWidth, canvasHeight);
      context.drawImage(img, offsetLeft, offsetTop, newWidth, newHeight);
    }
  };

  // Sync scroll with frame index
  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    const frameIndex = Math.min(
      FRAME_COUNT - 1,
      Math.floor(latest * FRAME_COUNT)
    );
    renderFrame(frameIndex);
  });

  // Handle Resize
  useEffect(() => {
    const handleResize = () => {
      if (canvasRef.current) {
        canvasRef.current.width = window.innerWidth;
        canvasRef.current.height = window.innerHeight;
        // Re-render current frame on resize
        const currentProgress = scrollYProgress.get();
        const frameIndex = Math.min(
          FRAME_COUNT - 1,
          Math.floor(currentProgress * FRAME_COUNT)
        );
        renderFrame(frameIndex);
      }
    };

    window.addEventListener('resize', handleResize);
    handleResize(); // Initial set

    return () => window.removeEventListener('resize', handleResize);
  }, [images, scrollYProgress]);

  return (
    <div ref={containerRef} className="relative h-[500vh] w-full bg-[#462C7D]">
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        {isLoading && (
          <div className="absolute inset-0 flex items-center justify-center z-50 bg-[#462C7D]">
            <div className="text-white text-xl font-light tracking-widest animate-pulse">
              LOADING EXPERIENCE...
            </div>
          </div>
        )}
        <canvas
          ref={canvasRef}
          className="block h-full w-full pointer-events-none"
        />
      </div>
    </div>
  );
};

export default ScrollyCanvas;
