type TagProps = {
  children: React.ReactNode;
  tone?: "default" | "coral" | "teal" | "plum" | "lemon";
};

const toneClass = {
  default: "border-ink/20 bg-white/60 text-ink",
  coral: "border-coral bg-coral text-cream",
  teal: "border-teal bg-teal text-cream",
  plum: "border-plum bg-plum text-cream",
  lemon: "border-ink bg-lemon text-ink"
};

export function Tag({ children, tone = "default" }: TagProps) {
  return (
    <span className={`inline-flex rounded-full border px-3 py-1 text-xs font-black uppercase tracking-normal ${toneClass[tone]}`}>
      {children}
    </span>
  );
}
