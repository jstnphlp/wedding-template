const accommodations = [
  {
    name: 'Sonoma Creek Inn',
    description:
      'A charming, rustic boutique hotel just five minutes from the venue with garden views.',
  },
  {
    name: 'The Heritage Estate',
    description:
      'Modern luxury meets historic charm. Located in the heart of the valley\'s wine country.',
  },
  {
    name: 'Vineyard Lodge',
    description:
      'Cozy cottages nestled among the vines, perfect for those wanting a peaceful retreat.',
  },
];

export default function Accommodations() {
  return (
    <section className="py-stack-lg bg-surface grain-texture">
      <div className="max-w-container-max mx-auto px-gutter">
        <div className="text-center mb-stack-md fade-in">
          <h2 className="font-display-names text-headline-lg text-primary italic">
            Where to Stay
          </h2>
          <div className="w-16 h-px bg-outline-variant mx-auto mt-4" />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 fade-in">
          {accommodations.map((hotel) => (
            <div
              key={hotel.name}
              className="p-8 border border-outline-variant/30 hover:border-primary transition-colors group"
            >
              <h3 className="font-display-names text-2xl text-primary mb-4 italic">
                {hotel.name}
              </h3>
              <p className="font-body-md text-on-surface-variant mb-8 italic">
                {hotel.description}
              </p>
              <button className="w-full border border-primary px-6 py-2 font-label-caps text-label-caps text-primary hover:bg-primary/5 transition-colors">
                Book Your Stay
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
