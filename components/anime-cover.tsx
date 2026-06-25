"use client";

import { useState } from "react";

type AnimeCoverProps = {
  src: string;
  title: string;
  className?: string;
};

export function AnimeCover({ src, title, className = "" }: AnimeCoverProps) {
  const [failed, setFailed] = useState(!src);

  return (
    <div className={`relative overflow-hidden border-2 border-ink bg-teal ${className}`}>
      {!failed ? (
        <img
          src={src}
          alt={title}
          className="h-full w-full object-cover"
          onError={() => setFailed(true)}
        />
      ) : (
        <div className="flex h-full min-h-48 items-end bg-[linear-gradient(135deg,#207E7B,#F15D4F_55%,#F4C95D)] p-4 text-cream">
          <p className="text-xl font-black leading-tight">{title}</p>
        </div>
      )}
    </div>
  );
}
