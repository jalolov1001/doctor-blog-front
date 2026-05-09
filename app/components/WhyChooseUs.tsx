const specialities = [
  {
    title: "Ear Drum Repair",
    description:
      "At vero eos et accusamus et iusto odio ducimus qui deleniti atque corrupti quos dolores et quas excepturi.",
    icon: (
      <svg width="52" height="52" viewBox="0 0 52 52" fill="none" stroke="#3BBFB3" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="22" cy="20" r="12"/>
        <circle cx="22" cy="20" r="6"/>
        <path d="M30 28l10 10"/>
        <path d="M22 14v2M22 24v2M16 20h2M26 20h2"/>
      </svg>
    ),
  },
  {
    title: "Sinus Problems",
    description:
      "At vero eos et accusamus et iusto odio ducimus qui deleniti atque corrupti quos dolores et quas excepturi.",
    icon: (
      <svg width="52" height="52" viewBox="0 0 52 52" fill="none" stroke="#3BBFB3" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="26" cy="16" r="8"/>
        <path d="M18 24c0 8 4 14 8 14s8-6 8-14"/>
        <path d="M22 20c0 3 1.5 5 4 5s4-2 4-5"/>
        <path d="M20 16h2M30 16h2"/>
        <path d="M23 13c1-2 5-2 6 0"/>
      </svg>
    ),
  },
  {
    title: "Throat Cancer",
    description:
      "At vero eos et accusamus et iusto odio ducimus qui deleniti atque corrupti quos dolores et quas excepturi.",
    icon: (
      <svg width="52" height="52" viewBox="0 0 52 52" fill="none" stroke="#3BBFB3" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="26" cy="14" r="8"/>
        <path d="M18 22c-4 2-6 6-6 10h28c0-4-2-8-6-10"/>
        <path d="M22 30v8M30 30v8"/>
        <path d="M19 38h14"/>
        <circle cx="26" cy="26" r="3"/>
      </svg>
    ),
  },
  {
    title: "Nasal Polyp",
    description:
      "At vero eos et accusamus et iusto odio ducimus qui deleniti atque corrupti quos dolores et quas excepturi.",
    icon: (
      <svg width="52" height="52" viewBox="0 0 52 52" fill="none" stroke="#3BBFB3" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="26" cy="14" r="8"/>
        <path d="M20 20c-2 3-2 8 0 10M32 20c2 3 2 8 0 10"/>
        <path d="M22 28c0 4 8 4 8 0"/>
        <path d="M23 14c0-2 6-2 6 0"/>
        <path d="M18 32l-4 6h24l-4-6"/>
      </svg>
    ),
  },
];

export default function WhyChooseUs() {
  return (
    <section className="bg-white py-10 sm:py-16 lg:py-20 px-4">
      {/* Section header */}
      <div className="text-center mb-8 sm:mb-12 lg:mb-14">
        <p className="text-teal text-xs sm:text-sm font-bold tracking-widest uppercase mb-2 sm:mb-3 relative inline-block">
          OUR SPECIALITY
          <span className="absolute -bottom-1 left-0 right-0 h-px bg-teal opacity-40" />
        </p>
        <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-navy mt-2">Why Choose Us</h2>
      </div>

      {/* Cards grid */}
      <div className="max-w-[1240px] mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 lg:gap-10">
        {specialities.map((item) => (
          <div key={item.title} className="flex flex-col gap-3 sm:gap-4">
            <div className="mb-1">{item.icon}</div>
            <h3 className="text-base sm:text-lg font-bold text-navy">{item.title}</h3>
            <p className="text-gray-500 text-xs sm:text-sm leading-relaxed">{item.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
