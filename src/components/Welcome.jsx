export default function Welcome() {
  return (
    <section
      className="py-stack-lg bg-surface flex flex-col items-center px-margin-mobile text-center fade-in"
      id="welcome"
    >
      <div className="max-w-2xl grain-texture p-8 md:p-16 border border-transparent hover:border-outline-variant transition-colors duration-700">
        <h2 className="font-display-names text-headline-lg md:text-display-names text-primary italic mb-8">
          The Beginning of Our Forever
        </h2>
        <p className="font-body-lg text-body-lg text-on-surface-variant mb-10 italic">
          From shared coffee mornings to sunset walks in the hills, every moment has led us here.
          We invite you to witness the start of our greatest adventure yet, surrounded by the people
          we love most.
        </p>
        <a className="group flex flex-col items-center gap-2" href="#details">
          <span className="font-label-caps text-label-caps text-primary">See Details</span>
          <span className="material-symbols-outlined text-primary animate-bounce">expand_more</span>
        </a>
      </div>
    </section>
  );
}
