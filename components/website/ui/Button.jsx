export default function Button({ as: Component = "button", variant = "primary", className = "", children, ...props }) {
  const variants = {
    primary: "inline-flex items-center justify-center rounded-xl bg-brand-blue px-5 py-3 text-sm font-semibold text-white transition hover:bg-brand-navy",
    secondary: "inline-flex items-center justify-center rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-brand-dark transition hover:border-brand-blue hover:text-brand-blue",
    ghost: "inline-flex items-center justify-center rounded-xl px-4 py-2 text-sm font-semibold text-brand-blue transition hover:bg-blue-50"
  };
  return <Component className={`${variants[variant]} ${className}`} {...props}>{children}</Component>;
}
