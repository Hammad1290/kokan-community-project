export default function SectionHeading({ eyebrow, title, description, centered = false }) {
  return (
    <div className={centered ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}>
      {eyebrow && <p className="mb-3 text-xs font-bold uppercase tracking-[.18em] text-brand-royal">{eyebrow}</p>}
      <h2 className="font-heading text-3xl font-extrabold tracking-tight text-brand-dark sm:text-4xl">{title}</h2>
      {description && <p className="mt-4 text-sm leading-7 text-slate-600 sm:text-base">{description}</p>}
    </div>
  );
}
