const coupleImage =
  'https://lh3.googleusercontent.com/aida-public/AB6AXuCWFDvsRF8B6hw2WffCsNZkEv6IGaET9YRgtrF1SLuN4xJyNTM7VMiwQYpGG5Ph7hOJwkfHGeuJy0AKM8gCQFOXRx-SN9wEJkon_3tfsh36oxfsidxkr-iVw7q2ZxkTRvvTVjiuSNAstxfrA21PPJ4Crz4FQvV7JJ6mHxjY2V_Kx4LXfy8QiJEj2GOaDzyKCqGaM31nROi74QLXz2UV4V48ZsJkdLi2NjiNVSCB3wZrRmNceTX5KWpmRK_DK5d5Gl06P8zB1JqLp_A';

export default function EventDetails() {
  return (
    <section className="py-stack-lg bg-primary text-on-primary overflow-hidden" id="details">
      <div className="max-w-container-max mx-auto px-gutter grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        {/* Photo */}
        <div className="fade-in">
          <div className="arched-frame overflow-hidden border-2 border-primary-fixed-dim/30">
            <img
              className="w-full h-[600px] object-cover hover:scale-105 transition-transform duration-1000"
              src={coupleImage}
              alt="A stylish couple walking through a sun-drenched vineyard"
            />
          </div>
        </div>

        {/* Details */}
        <div className="space-y-12 fade-in">
          {/* Ceremony */}
          <div className="border-l border-primary-fixed-dim/30 pl-8 space-y-4">
            <h3 className="font-display-names text-headline-lg italic text-on-primary">
              The Ceremony
            </h3>
            <p className="font-label-caps text-label-caps tracking-widest text-primary-fixed-dim uppercase">
              Four O'Clock in the Afternoon
            </p>
            <p className="font-body-lg text-body-lg text-surface-container-high italic">
              Oak Hill Pavilion
              <br />
              123 Vineyard Way, Sonoma, CA
            </p>
            <button className="mt-4 border border-on-primary px-6 py-2 font-label-caps text-label-caps text-on-primary hover:bg-on-primary/10 transition-colors">
              View on Map
            </button>
          </div>

          {/* Reception */}
          <div className="border-l border-primary-fixed-dim/30 pl-8 space-y-4">
            <h3 className="font-display-names text-headline-lg italic text-on-primary">
              The Reception
            </h3>
            <p className="font-label-caps text-label-caps tracking-widest text-primary-fixed-dim uppercase">
              Six O'Clock in the Evening
            </p>
            <p className="font-body-lg text-body-lg text-surface-container-high italic">
              The Glass Conservatory
              <br />
              Follow the path through the Garden
            </p>
            <button className="mt-4 border border-on-primary px-6 py-2 font-label-caps text-label-caps text-on-primary hover:bg-on-primary/10 transition-colors">
              View on Map
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
