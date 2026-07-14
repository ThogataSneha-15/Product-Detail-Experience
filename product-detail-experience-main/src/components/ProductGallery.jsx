import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function ProductGallery({ images, title }) {
  const [activeImage, setActiveImage] = useState('');
  const [hovered, setHovered] = useState(false);

  // Synchronize activeImage with images prop changes
  useEffect(() => {
    if (images && images.length > 0) {
      setActiveImage(images[0]);
    }
  }, [images]);

  if (!images || images.length === 0) {
    return (
      <div className="aspect-square w-full bg-neutral-100 rounded-3xl flex items-center justify-center text-neutral-400">
        No Image Available
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {/* Large Showcase Image Container */}
      <div className="relative aspect-square w-full bg-white border border-neutral-100/80 rounded-3xl shadow-sm overflow-hidden flex items-center justify-center p-6 sm:p-10 select-none">
        
        {/* Animated Main Image */}
        <AnimatePresence mode="wait">
          <motion.img
            key={activeImage}
            src={activeImage}
            alt={`${title} main view`}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
            style={{ transformOrigin: 'center center' }}
            className={`max-h-full max-w-full object-contain transition-transform duration-500 ease-out pointer-events-auto cursor-zoom-in ${
              hovered ? 'scale-120 sm:scale-130' : 'scale-100'
            }`}
          />
        </AnimatePresence>

        {/* Hover zoom guide badge */}
        <div className="absolute bottom-4 right-4 bg-neutral-900/60 backdrop-blur-sm text-white text-xxs px-2.5 py-1 rounded-full font-medium pointer-events-none opacity-0 sm:opacity-100 transition-opacity">
          Hover image to zoom
        </div>
      </div>

      {/* Thumbnails strip */}
      {images.length > 1 && (
        <div className="flex gap-3 overflow-x-auto py-1 scrollbar-thin scrollbar-thumb-neutral-200">
          {images.map((img, index) => {
            const isActive = img === activeImage;
            return (
              <button
                key={index}
                onClick={() => setActiveImage(img)}
                aria-label={`Switch main display to product image ${index + 1}`}
                className={`w-20 h-20 rounded-2xl bg-white border-2 flex items-center justify-center p-2 flex-shrink-0 cursor-pointer overflow-hidden transition-all focus:outline-none focus:ring-2 focus:ring-indigo-400 ${
                  isActive 
                    ? 'border-indigo-600 shadow-md shadow-indigo-50/50 scale-102' 
                    : 'border-neutral-100 hover:border-neutral-350 hover:scale-102'
                }`}
              >
                <img
                  src={img}
                  alt={`${title} thumbnail ${index + 1}`}
                  className="max-h-full max-w-full object-contain pointer-events-none"
                />
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
