import { useCountdown } from '../hooks';

export default function Footer() {
  const { days, hours, minutes, isPast } = useCountdown('Oct 12, 2024 16:00:00');

  return (
    <footer className="w-full py-stack-md px-margin-mobile flex flex-col items-center gap-10 bg-surface-container-low dark:bg-surface-container-highest border-t border-outline-variant">
      {/* Countdown */}
      {isPast ? (
        <p className="font-display-names text-2xl text-primary">Today is the Day!</p>
      ) : (
        <div className="flex gap-8 md:gap-16" id="countdown">
          <div className="text-center">
            <p className="font-display-names text-headline-lg text-primary">
              {String(days).padStart(2, '0')}
            </p>
            <p className="font-label-caps text-[10px] text-secondary uppercase">Days</p>
          </div>
          <div className="text-center">
            <p className="font-display-names text-headline-lg text-primary">
              {String(hours).padStart(2, '0')}
            </p>
            <p className="font-label-caps text-[10px] text-secondary uppercase">Hrs</p>
          </div>
          <div className="text-center">
            <p className="font-display-names text-headline-lg text-primary">
              {String(minutes).padStart(2, '0')}
            </p>
            <p className="font-label-caps text-[10px] text-secondary uppercase">Min</p>
          </div>
        </div>
      )}

      {/* Utility Links */}
      <div className="flex gap-12 items-center text-primary">
        <a className="hover:text-primary-container transition-colors" href="#">
          <span className="material-symbols-outlined">library_music</span>
        </a>
        <a className="hover:text-primary-container transition-colors" href="#">
          <span className="material-symbols-outlined">map</span>
        </a>
        <a className="hover:text-primary-container transition-colors" href="#">
          <span className="material-symbols-outlined">calendar_today</span>
        </a>
      </div>

      {/* Names */}
      <div className="text-center space-y-2">
        <h4 className="font-display-names text-display-names text-primary">
          Evelyn &amp; Julian
        </h4>
        <p className="font-label-caps text-label-caps text-secondary">10 . 12 . 2024</p>
      </div>

      <p className="font-body-md text-body-md text-secondary mt-8">
        With Love, Evelyn &amp; Julian 2024
      </p>
    </footer>
  );
}
