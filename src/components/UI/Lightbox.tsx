import React, { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { ChevronLeft, ChevronRight, X, ZoomIn, ZoomOut } from 'lucide-react';

interface LightboxProps {
    images: string[];
    index: number;
    title: string;
    onChange: (index: number) => void;
    onClose: () => void;
}

const buttonClass = 'p-3 bg-black/70 border border-cyan-500/40 text-cyan-400 hover:bg-cyan-500 hover:text-black transition-all rounded-full';

/** Full-screen image viewer. Rendered on <body> because the project cards clip their contents. */
const Lightbox: React.FC<LightboxProps> = ({ images, index, title, onChange, onClose }) => {
    const [zoomed, setZoomed] = useState(false);
    const dialogRef = useRef<HTMLDivElement>(null);
    const scrollRef = useRef<HTMLDivElement>(null);
    const touchStart = useRef<{ x: number; y: number } | null>(null);
    const count = images.length;

    const go = useCallback((step: number) => {
        if (count < 2) return;
        setZoomed(false);
        onChange((index + step + count) % count);
    }, [count, index, onChange]);

    // Keep the page behind still, and give focus back to the thumbnail on close.
    useEffect(() => {
        const opener = document.activeElement as HTMLElement | null;
        const overflow = document.body.style.overflow;
        document.body.style.overflow = 'hidden';
        dialogRef.current?.focus();
        return () => {
            document.body.style.overflow = overflow;
            opener?.focus({ preventScroll: true });
        };
    }, []);

    useEffect(() => {
        const onKey = (e: KeyboardEvent) => {
            if (e.key === 'Escape') onClose();
            else if (e.key === 'ArrowRight') go(1);
            else if (e.key === 'ArrowLeft') go(-1);
            else if (e.key === 'Tab') {
                const buttons = Array.from(dialogRef.current?.querySelectorAll('button') ?? []);
                if (!buttons.length) return;
                const at = buttons.indexOf(document.activeElement as HTMLButtonElement);
                const next = e.shiftKey ? (at <= 0 ? buttons.length - 1 : at - 1) : (at + 1) % buttons.length;
                e.preventDefault();
                buttons[next].focus();
            }
        };
        window.addEventListener('keydown', onKey);
        return () => window.removeEventListener('keydown', onKey);
    }, [go, onClose]);

    // Load the neighbouring images so next and previous feel instant.
    useEffect(() => {
        [1, count - 1].forEach((step) => {
            new Image().src = images[(index + step) % count];
        });
    }, [images, index, count]);

    // Start a zoomed image in the middle.
    useEffect(() => {
        const el = scrollRef.current;
        if (!el || !zoomed) return;
        el.scrollLeft = (el.scrollWidth - el.clientWidth) / 2;
        el.scrollTop = (el.scrollHeight - el.clientHeight) / 2;
    }, [zoomed]);

    const onTouchEnd = (e: React.TouchEvent) => {
        const start = touchStart.current;
        touchStart.current = null;
        if (!start || zoomed) return;
        const dx = e.changedTouches[0].clientX - start.x;
        const dy = e.changedTouches[0].clientY - start.y;
        if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) go(dx < 0 ? 1 : -1);
    };

    return createPortal(
        <div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-label={`${title} images`}
            tabIndex={-1}
            className="fixed inset-0 z-[200] bg-black/95 flex flex-col outline-none font-['Orbitron',sans-serif]"
        >
            <div className="flex items-center justify-between gap-4 p-3 md:px-6">
                <div className="min-w-0">
                    <p className="text-white text-xs md:text-sm font-bold uppercase truncate">{title}</p>
                    <p className="text-cyan-500 text-[10px] tracking-widest" aria-live="polite">{index + 1} / {count}</p>
                </div>
                <div className="flex gap-2 shrink-0">
                    <button onClick={() => setZoomed((z) => !z)} aria-label={zoomed ? 'Zoom out' : 'Zoom in'} className={buttonClass}>
                        {zoomed ? <ZoomOut size={18} /> : <ZoomIn size={18} />}
                    </button>
                    <button onClick={onClose} aria-label="Close" className={buttonClass}>
                        <X size={18} />
                    </button>
                </div>
            </div>

            <div
                ref={scrollRef}
                onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
                onTouchStart={(e) => {
                    touchStart.current = e.touches.length === 1
                        ? { x: e.touches[0].clientX, y: e.touches[0].clientY }
                        : null;
                }}
                onTouchEnd={onTouchEnd}
                className={`flex-1 min-h-0 ${zoomed ? 'overflow-auto' : 'overflow-hidden flex items-center justify-center md:px-20'}`}
            >
                <img
                    key={index}
                    src={images[index]}
                    alt={`${title}, ${index + 1} of ${count}`}
                    onClick={() => setZoomed((z) => !z)}
                    className={zoomed
                        ? 'block max-w-none w-[1400px] md:w-[150vw] cursor-zoom-out'
                        : 'max-w-full max-h-full object-contain cursor-zoom-in'}
                />
            </div>

            {count > 1 && (
                <div className="flex justify-center gap-6 p-3 md:p-0">
                    <button onClick={() => go(-1)} aria-label="Previous image" className={`${buttonClass} md:absolute md:left-4 md:top-1/2 md:-translate-y-1/2`}>
                        <ChevronLeft size={22} />
                    </button>
                    <button onClick={() => go(1)} aria-label="Next image" className={`${buttonClass} md:absolute md:right-4 md:top-1/2 md:-translate-y-1/2`}>
                        <ChevronRight size={22} />
                    </button>
                </div>
            )}
            <div className="hidden md:block h-6 shrink-0" />
        </div>,
        document.body
    );
};

export default Lightbox;
