import { useState, useEffect } from 'react';

export default function SplashScreen({ onComplete }) {
  const [phase, setPhase] = useState('enter'); // 'enter' | 'idle' | 'opening' | 'done'

  useEffect(() => {
    const timer = setTimeout(() => setPhase('idle'), 2800);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (phase === 'opening') {
      const timer = setTimeout(() => {
        setPhase('done');
        onComplete();
      }, 1600);
      return () => clearTimeout(timer);
    }
  }, [phase, onComplete]);

  const handleOpen = () => {
    if (phase === 'idle') setPhase('opening');
  };

  const isVisible = phase !== 'done';

  return (
    <div
      className={`fixed inset-0 z-[100] flex items-center justify-center
        ${phase === 'opening' ? 'splash-bg-fade' : ''}
        ${!isVisible ? 'pointer-events-none' : ''}`}
      style={{ perspective: '1200px' }}
    >
      {/* Background */}
      <div className="absolute inset-0 bg-primary" />

      {/* Decorative corner flourishes */}
      <div className="absolute top-8 left-8 w-16 h-16 md:w-20 md:h-20 border-t border-l border-primary-fixed-dim/25 splash-corner" />
      <div className="absolute top-8 right-8 w-16 h-16 md:w-20 md:h-20 border-t border-r border-primary-fixed-dim/25 splash-corner" />
      <div className="absolute bottom-8 left-8 w-16 h-16 md:w-20 md:h-20 border-b border-l border-primary-fixed-dim/25 splash-corner" />
      <div className="absolute bottom-8 right-8 w-16 h-16 md:w-20 md:h-20 border-b border-r border-primary-fixed-dim/25 splash-corner" />

      {/* Envelope wrapper */}
      <div
        className={`relative cursor-pointer select-none
          ${phase === 'opening' ? 'splash-card-exit' : ''}`}
        onClick={handleOpen}
        style={{ perspective: '800px' }}
      >
        {/* Envelope body */}
        <div
          className={`relative w-[320px] md:w-[400px] overflow-visible
            ${phase === 'enter' ? 'splash-card-enter' : ''}
            ${phase === 'opening' ? '' : ''}`}
          style={{ aspectRatio: '5 / 3.2' }}
        >
          {/* Card face */}
          <div
            className="absolute inset-0 bg-surface-container-lowest"
            style={{
              boxShadow: '0 25px 80px rgba(0,0,0,0.45), 0 0 1px rgba(255,178,188,0.15)',
            }}
          >
            {/* Inner border decoration */}
            <div className="absolute inset-3 border border-outline-variant/15" />

            {/* Content */}
            <div className="relative z-10 flex flex-col items-center justify-center h-full px-8 text-center">
              <p className="font-label-caps text-[11px] text-secondary tracking-[0.25em] uppercase mb-4 splash-text-1">
                You are invited to
              </p>
              <p className="font-label-caps text-[10px] text-secondary/70 tracking-[0.2em] uppercase mb-5 splash-text-2">
                the wedding celebration of
              </p>
              <h1 className="font-display-names text-[34px] md:text-[42px] text-primary italic leading-none mb-6 splash-text-3">
                Evelyn &amp; Julian
              </h1>
              <div className="w-12 h-px bg-outline-variant/40 mb-5 splash-text-4" />
              <p className="font-label-caps text-[9px] md:text-[10px] text-on-surface-variant/80 tracking-[0.2em] uppercase splash-text-4">
                October Twelfth · Two Thousand Twenty-Four
              </p>
            </div>
          </div>

          {/* Envelope flap — sits behind the card, folds down from behind */}
          <div
            className={`absolute left-0 right-0 overflow-visible
              ${phase === 'opening' ? 'splash-flap-open' : ''}`}
            style={{
              top: 0,
              zIndex: -1,
              transformOrigin: 'top center',
              transform: 'rotateX(0deg)',
            }}
          >
            <div
              className="w-full bg-surface-dim/90"
              style={{
                aspectRatio: '5 / 1.8',
                clipPath: 'polygon(0 0, 100% 0, 50% 100%)',
              }}
            />
          </div>
        </div>

        {/* Wax seal — centered on top edge of card */}
        <div
          className={`absolute left-1/2 z-20 splash-seal
            ${phase === 'opening' ? 'splash-seal-break' : ''}
            ${phase === 'idle' ? 'splash-seal-glow' : ''}`}
          style={{
            top: '-18px',
            transform: 'translateX(-50%)',
          }}
        >
          <div className="w-[44px] h-[44px] rounded-full wax-seal flex items-center justify-center">
            <span className="text-white font-display-names text-base">EJ</span>
          </div>
        </div>

        {/* Tap prompt */}
        <div
          className={`absolute -bottom-14 left-1/2 -translate-x-1/2 whitespace-nowrap transition-all duration-700
            ${phase === 'idle' ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'}`}
        >
          <p className="font-label-caps text-[10px] text-primary-fixed-dim/70 tracking-[0.25em] uppercase splash-prompt-pulse">
            Tap to open
          </p>
        </div>
      </div>
    </div>
  );
}
