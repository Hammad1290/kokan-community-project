export default function Card({ className = "", children, ...props }) {
  return <div className={`rounded-2xl border border-slate-200 bg-white shadow-card transition hover:shadow-card-hover ${className}`} {...props}>{children}</div>;
}
