const timelineItems = [
  { icon: 'favorite', time: '4:00 PM', label: "I Do's" },
  { icon: 'local_bar', time: '5:00 PM', label: 'Cocktails' },
  { icon: 'restaurant', time: '6:30 PM', label: 'Dinner' },
  { icon: 'cake', time: '8:00 PM', label: 'Cake Cutting' },
  { icon: 'nightlife', time: '9:00 PM', label: 'Dancing' },
];

export default function Timeline() {
  return (
    <section className="py-stack-md bg-primary border-t border-primary-fixed-dim/10" id="timeline">
      <div className="max-w-container-max mx-auto px-gutter">
        <div className="flex flex-wrap justify-between gap-8 md:gap-4 items-start fade-in">
          {timelineItems.map((item) => (
            <div key={item.time} className="flex-1 min-w-[150px] text-center group">
              <span className="material-symbols-outlined text-4xl text-primary-fixed-dim mb-4 group-hover:scale-110 transition-transform inline-block">
                {item.icon}
              </span>
              <p className="font-label-caps text-label-caps text-on-primary mb-1">{item.time}</p>
              <p className="font-body-md text-surface-container-high italic">{item.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
