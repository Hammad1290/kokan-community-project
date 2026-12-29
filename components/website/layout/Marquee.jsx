const MARQUEE_ITEMS = [
  "Created by Kokan Help Foundation (KHF)",
  "Welcoming Kokan Community Landhi • Open to Other Communities",
  "Family Support Discount Card • One Card for the Whole Family",
  "Signed University Partner: Al-Kawthar University",
  "Coming Soon: Schools, Laboratories & Medical Stores",
];

export default function Marquee() {
  return (
    <section
      className={"bg-brand-blue text-white py-3 mt-10 overflow-hidden"}
      aria-label={"Kokan Community Pakistan highlights"}
    >
      <div className={"community-marquee"}>
        <div className={"community-marquee-track"}>
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, index) => (
            <span key={`${item}-${index}`}>✦ {item}</span>
          ))}
        </div>
      </div>
    </section>
  );
}
