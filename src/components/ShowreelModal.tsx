import React, { useEffect, useRef, useState } from 'react';
import { Maximize2, Minimize2, X } from 'lucide-react';

interface ShowreelModalProps {
  open: boolean;
  onClose: () => void;
}

export const ShowreelModal: React.FC<ShowreelModalProps> = ({ open, onClose }) => {
  const [fullscreen, setFullscreen] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (!open) {
      setFullscreen(false);
      return;
    }

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  useEffect(() => {
    if (open && videoRef.current) {
      videoRef.current.currentTime = 0;
      videoRef.current.play().catch(() => {
        // Browser may require user gesture if unmuted; controls are visible as fallback
      });
    }
  }, [open]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4 sm:p-8"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className={`relative overflow-hidden transition-all duration-500 shadow-2xl animate-modal-zoom ${
          fullscreen
            ? 'w-full h-full rounded-none'
            : 'w-full max-w-[1040px] aspect-[16/9] rounded-[36px] sm:rounded-[48px]'
        } bg-black text-white flex items-center justify-center`}
      >
        {/* Close button */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close showreel"
          className="absolute top-5 right-5 sm:top-6 sm:right-6 z-20 w-10 h-10 rounded-full bg-white text-[#081c54] hover:bg-[#f2652f] hover:text-white flex items-center justify-center transition-colors cursor-pointer shadow-lg"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Fullscreen toggle */}
        <button
          type="button"
          onClick={() => setFullscreen((f) => !f)}
          aria-label="Toggle fullscreen"
          className="absolute top-5 right-18 sm:top-6 sm:right-20 z-20 w-10 h-10 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center backdrop-blur-sm transition-colors cursor-pointer"
        >
          {fullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
        </button>

        <video
          ref={videoRef}
          src={`${import.meta.env.BASE_URL}Logistics_Studio_Showreel_SFX.mp4`}
          controls
          autoPlay
          playsInline
          className="w-full h-full object-contain bg-black"
        />
      </div>
    </div>
  );
};
