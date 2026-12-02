import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight, MapPin } from 'lucide-react';
import { GALLERY_PHOTOS } from '../data/portfolioData';

export default function PhotoLightbox({ activeIndex, onChangeIndex, onClose }) {
  const isOpen = activeIndex !== null && activeIndex >= 0 && activeIndex < GALLERY_PHOTOS.length;
  const photo = isOpen ? GALLERY_PHOTOS[activeIndex] : null;

  useEffect(() => {
    if (!isOpen) return;

    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
      else if (e.key === 'ArrowRight') {
        onChangeIndex((activeIndex + 1) % GALLERY_PHOTOS.length);
      } else if (e.key === 'ArrowLeft') {
        onChangeIndex((activeIndex - 1 + GALLERY_PHOTOS.length) % GALLERY_PHOTOS.length);
      }
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, activeIndex, onChangeIndex, onClose]);

  return (
    <AnimatePresence>
      {isOpen && photo && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={photo.title}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="no-print fixed inset-0 z-50 flex flex-col justify-between bg-black/90 backdrop-blur-md p-4 sm:p-6"
        >
          {/* Top Bar */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="max-w-5xl w-full mx-auto flex items-center justify-between gap-4"
          >
            <div className="flex items-center gap-3 min-w-0">
              <span className="font-mono text-xs px-2.5 py-1 rounded-full bg-cyan-500/20 border border-cyan-400/35 text-cyan-300 shrink-0">
                {String(activeIndex + 1).padStart(2, '0')} / {GALLERY_PHOTOS.length}
              </span>
              <span className="font-mono text-xs text-amber-300 truncate">
                {photo.category}
              </span>
            </div>
            <button
              type="button"
              aria-label="Close photo lightbox"
              onClick={onClose}
              className="p-2 rounded-lg bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Main Image Stage */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-5xl w-full mx-auto flex-1 flex items-center justify-center my-3 min-h-0"
          >
            <button
              type="button"
              aria-label="Previous photo"
              onClick={() =>
                onChangeIndex((activeIndex - 1 + GALLERY_PHOTOS.length) % GALLERY_PHOTOS.length)
              }
              className="absolute left-1 sm:left-3 z-10 p-2.5 rounded-full bg-slate-900/80 hover:bg-cyan-500 hover:text-slate-950 text-white border border-white/15 transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <motion.img
              key={photo.id}
              src={photo.src}
              alt={photo.title}
              initial={{ opacity: 0.4, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.2 }}
              className="max-h-[64vh] max-w-full rounded-2xl object-contain border border-white/15 shadow-2xl bg-slate-950"
            />

            <button
              type="button"
              aria-label="Next photo"
              onClick={() => onChangeIndex((activeIndex + 1) % GALLERY_PHOTOS.length)}
              className="absolute right-1 sm:right-3 z-10 p-2.5 rounded-full bg-slate-900/80 hover:bg-cyan-500 hover:text-slate-950 text-white border border-white/15 transition-colors cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

          {/* Caption + Thumbnail Strip */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="max-w-5xl w-full mx-auto space-y-3"
          >
            <div className="rounded-xl bg-slate-900/90 border border-white/10 px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <h3 className="font-display text-base sm:text-lg font-bold text-white">
                  {photo.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-300 mt-0.5">{photo.caption}</p>
              </div>
              <span className="inline-flex items-center gap-1.5 font-mono text-xs text-cyan-300 shrink-0">
                <MapPin className="w-3.5 h-3.5" />
                {photo.venue}
              </span>
            </div>

            <div className="flex gap-2 overflow-x-auto pb-1">
              {GALLERY_PHOTOS.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onChangeIndex(idx)}
                  className={`shrink-0 w-14 h-10 rounded-lg overflow-hidden border-2 transition-all cursor-pointer ${
                    idx === activeIndex
                      ? 'border-cyan-400 scale-105'
                      : 'border-white/15 opacity-55 hover:opacity-100'
                  }`}
                >
                  <img
                    src={item.src}
                    alt={item.title}
                    className={`w-full h-full object-cover ${item.objectPosition || 'object-center'}`}
                  />
                </button>
              ))}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
