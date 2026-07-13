const heroImage =
  'https://lh3.googleusercontent.com/aida-public/AB6AXuAVpCfhi-iS5KmBRYgcz-tWT6zwyjoP-8R11lEvF_zyHztpWEnyNe2E7mUYXVwMaA4xvowpO0p0EZvU-oON3JjgFqiqstMyK6jG7BB_bKJhfvCoQxctCPzlBoMVJluJHhTdL-e8AyyW8TdTNG0XijA89jtcluWXuFC1EUE3bsPJrjkc01DEcHqv58OrwptO7xA6I51bh9xpVdRJurZO6FRV2-Z6gc4YLG-c3lSb444KWK9WbiQPBVDBjvf42x_Q2PCmUaaPkKRtGT4';

export default function Hero() {
  return (
    <header className="relative h-screen w-full flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url('${heroImage}')` }}
        role="img"
        aria-label="A warm-toned, cinematic portrait of a romantic couple standing in a golden-hour field"
      >
        <div className="absolute inset-0 bg-primary/10" />
      </div>

      {/* Content Card */}
      <div className="relative z-10 text-center px-margin-mobile max-w-2xl animate-fade-in">
        <div className="bg-surface-container-lowest/95 backdrop-blur-sm p-12 md:p-16 border border-outline-variant/50 relative grain-texture">
          {/* Wax Seal */}
          <div className="absolute -top-8 left-1/2 -translate-x-1/2 w-16 h-16 rounded-full wax-seal flex items-center justify-center">
            <span className="text-white font-display-names text-2xl">EJ</span>
          </div>

          <h1 className="font-display-names text-[64px] md:text-[80px] text-primary mb-6 leading-none italic">
            Evelyn &amp; Julian
          </h1>
          <p className="font-label-caps text-label-caps text-on-surface-variant uppercase tracking-[0.3em] mb-10">
            October 12th, 2024 • Sonoma Valley, CA
          </p>
          <a
            className="inline-block px-10 py-4 bg-primary text-on-primary font-label-caps text-label-caps rounded-full hover:bg-primary/90 transition-all transform hover:scale-105"
            href="#welcome"
          >
            Open the Invitation
          </a>
        </div>
      </div>
    </header>
  );
}
