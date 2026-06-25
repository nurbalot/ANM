type TagProps = {
  children: React.ReactNode;
  tone?: "default" | "coral" | "teal" | "plum" | "lemon";
};

const toneClass = {
  default: "border-border bg-surface text-text-muted",
  coral: "border-pink/35 bg-pink/10 text-pink",
  teal: "border-blue/35 bg-blue/10 text-blue",
  plum: "border-purple/35 bg-purple/10 text-purple",
  lemon: "border-warning/35 bg-warning/10 text-warning"
};

export function Tag({ children, tone = "default" }: TagProps) {
  return (
    <span className={`inline-flex rounded-pill border px-3 py-1 text-xs font-black uppercase tracking-normal ${toneClass[tone]}`}>
      {children}
    </span>
  );
}
