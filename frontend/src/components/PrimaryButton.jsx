export default function PrimaryButton({ children, className = "", ...props }) {
  return (
    <button
      {...props}
      className={`inline-flex items-center justify-center rounded-2xl bg-gradient-to-r from-glow via-cyanflare to-mint px-5 py-3 font-semibold text-slate-950 shadow-lg shadow-cyanflare/20 transition hover:scale-[1.01] hover:shadow-cyanflare/35 disabled:cursor-not-allowed disabled:opacity-60 ${className}`}
    >
      {children}
    </button>
  );
}
