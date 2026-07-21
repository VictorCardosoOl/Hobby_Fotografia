import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';

interface ImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  src: string;
  alt: string;
  aspectRatio?: number; // e.g., 4/3, 16/9
  className?: string;
  imageClassName?: string;
  onClick?: () => void;
  layoutId?: string;
  priority?: boolean;
}

export function Image({ 
  src, 
  alt, 
  aspectRatio, 
  className = '', 
  imageClassName = '', 
  onClick,
  layoutId,
  priority = false,
  ...props 
}: ImageProps) {
  const [isLoaded, setIsLoaded] = useState(priority || !!layoutId);
  const [isInView, setIsInView] = useState(priority || !!layoutId);
  const imgRef = useRef<HTMLImageElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (priority || layoutId) {
      setIsInView(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true);
          observer.disconnect();
        }
      },
      {
        rootMargin: '200px',
      }
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => {
      observer.disconnect();
    };
  }, [priority, layoutId]);

  return (
    <div 
      ref={containerRef}
      className={`relative overflow-hidden bg-neutral-200/50 ${className}`}
      style={aspectRatio ? { paddingBottom: `${(1 / aspectRatio) * 100}%` } : undefined}
      onClick={onClick}
    >
      <AnimatePresence>
        {!isLoaded && !layoutId && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="absolute inset-0 z-0 bg-gradient-to-r from-neutral-200/50 via-neutral-100/50 to-neutral-200/50 skeleton-shimmer"
            style={{
              backgroundSize: '200% 100%',
              animation: 'shimmer 1.5s infinite linear',
            }}
          />
        )}
      </AnimatePresence>

      {isInView && (
        <motion.img
          layoutId={layoutId}
          ref={imgRef}
          src={src}
          alt={alt}
          onLoad={() => setIsLoaded(true)}
          className={`
            w-full h-full object-cover transition-opacity duration-700
            ${isLoaded || layoutId ? 'opacity-100' : 'opacity-0'}
            ${aspectRatio ? 'absolute inset-0' : ''}
            ${imageClassName}
          `}
          {...props}
        />
      )}
    </div>
  );
}
