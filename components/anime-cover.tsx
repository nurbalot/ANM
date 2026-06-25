"use client";

import { useState, type CSSProperties } from "react";

type AnimeCoverProps = {
  src?: string | null;
  title: string;
  variantKey?: string;
  className?: string;
};

const availableLocalCovers = new Set<string>();
const placeholderVariants = [
  {
    gradient: "bg-gradient-secondary",
    glowA: "bg-blue/25",
    glowB: "bg-pink/20",
    position: "20% 10%"
  },
  {
    gradient: "bg-gradient-cold",
    glowA: "bg-purple/25",
    glowB: "bg-blue/20",
    position: "80% 20%"
  },
  {
    gradient: "bg-gradient-primary",
    glowA: "bg-pink/25",
    glowB: "bg-purple/20",
    position: "50% 80%"
  }
];

function getVariantIndex(value: string) {
  return [...value].reduce((sum, char) => sum + char.charCodeAt(0), 0) % placeholderVariants.length;
}

export function AnimeCover({ src, title, variantKey, className = "" }: AnimeCoverProps) {
  const imageSrc = src?.trim() || undefined;
  const canUseImage = Boolean(imageSrc && (!imageSrc.startsWith("/") || availableLocalCovers.has(imageSrc)));
  const [failed, setFailed] = useState(!canUseImage);
  const safeTitle = title || "ANM";
  const variant = placeholderVariants[getVariantIndex(variantKey || safeTitle)];
  const placeholderStyle = { backgroundPosition: variant.position } satisfies CSSProperties;

  return (
    <div className={`relative overflow-hidden rounded-lg border border-border bg-surface-strong ${className}`}>
      {!failed ? (
        <img
          src={imageSrc}
          alt={`Обложка аниме ${safeTitle}`}
          className="h-full w-full object-cover"
          loading="lazy"
          decoding="async"
          onError={() => setFailed(true)}
        />
      ) : (
        <div className="relative flex h-full min-h-48 items-end overflow-hidden bg-bg-elevated p-4 text-text">
          <div className={`absolute inset-0 ${variant.gradient} opacity-45`} style={placeholderStyle} />
          <div className={`absolute -right-10 -top-10 h-32 w-32 rounded-full ${variant.glowA} blur-3xl`} />
          <div className={`absolute -bottom-10 left-8 h-36 w-36 rounded-full ${variant.glowB} blur-3xl`} />
          <div className="relative flex h-full w-full flex-col justify-between">
            <span className="w-fit rounded-pill border border-pink/35 bg-bg/45 px-2.5 py-1 text-xs font-black uppercase text-pink shadow-glow-pink">
              ANM
            </span>
            <p className="max-w-[16rem] text-xl font-extrabold leading-tight drop-shadow-[0_0_18px_rgba(7,11,22,0.75)]">
              {safeTitle}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
