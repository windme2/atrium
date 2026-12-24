"use client";

import Image, { type ImageProps } from "next/image";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

/**
 * next/image that fades in once it has loaded instead of popping in. Not for images that must be
 * visible on the first frame (hero, priority and shared-element images): until it hydrates it is
 * transparent. Without JavaScript the `fade-img` rule in globals.css shows it straight away.
 */
export function FadeInImage({ className, onLoad, alt, ...props }: ImageProps) {
  const ref = useRef<HTMLImageElement>(null);
  const [loaded, setLoaded] = useState(false);

  // An image that finished loading before hydration never fires onLoad again.
  useEffect(() => {
    const img = ref.current;
    if (img?.complete && img.naturalWidth > 0) setLoaded(true);
  }, []);

  return (
    <Image
      {...props}
      alt={alt}
      ref={ref}
      onLoad={event => {
        setLoaded(true);
        onLoad?.(event);
      }}
      className={cn(className, "fade-img transition-opacity duration-700 ease-out", loaded ? "opacity-100" : "opacity-0")}
    />
  );
}
