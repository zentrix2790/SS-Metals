"use client";

import Image from "next/image";
import { useState } from "react";

export default function SmartImage({
  src,
  alt,
  className = "",
  sizes = "(min-width: 1280px) 320px, (min-width: 768px) 40vw, 100vw",
  priority = false,
}: {
  src?: string | null;
  alt: string;
  className?: string;
  priority?: boolean;
  sizes?: string;
}) {
  const [failed, setFailed] = useState<string | null>(null);
  if (!src || failed === src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex items-center justify-center bg-gradient-to-br from-steel-100 via-steel-200 to-steel-300 ${className}`}
      >
        <svg
          viewBox="0 0 64 64"
          className="h-1/3 max-h-16 w-1/3 max-w-16 text-steel-500"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinejoin="round"
        >
          <path d="M14 14h36l-4 36a4 4 0 0 1-4 4H22a4 4 0 0 1-4-4L14 14Z" />
          <path d="M14 22h36" />
        </svg>
      </div>
    );
  }
  return (
    <Image
      width={1000}
      height={1000}
      sizes={sizes}
      preload={priority}
      unoptimized={!src.startsWith("/")}
      src={src}
      alt={alt}
      onError={() => setFailed(src)}
      className={`object-cover ${className}`}
    />
  );
}
