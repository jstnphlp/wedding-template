export default function MobileFab() {
  return (
    <div className="md:hidden fixed bottom-6 right-6 z-50">
      <a
        className="bg-primary text-on-primary w-16 h-16 rounded-full flex items-center justify-center shadow-2xl hover:scale-110 transition-transform"
        href="#rsvp"
        aria-label="Go to RSVP"
      >
        <span className="material-symbols-outlined">mail</span>
      </a>
    </div>
  );
}
