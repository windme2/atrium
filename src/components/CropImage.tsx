import Image from "next/image";
import { FadeInImage } from "./FadeInImage";
import { crops, type CropId } from "@/data/studio-content";
import { cn } from "@/lib/utils";
import { Parallax } from "./Parallax";

interface CropImageProps {
  crop: CropId;
  sizes: string;
  className?: string;
  priority?: boolean;
  /** Drift the image against the scroll inside its frame. */
  parallax?: boolean;
  /** Fade in once loaded. Leave off for priority images and shared-element transitions. */
  fade?: boolean;
  /** Overrides the English caption used as alt text (pass the localized caption). */
  alt?: string;
}

/** Renders a framed crop of the project image. */
export function CropImage({ crop, sizes, className, priority, parallax, fade, alt }: CropImageProps) {
  const c = crops[crop];
  const origin = `${c.x}% ${c.y}%`;
  const Img = fade ? FadeInImage : Image;
  const image = (
    <Img
      src={c.src}
      alt={alt ?? c.caption}
      fill
      sizes={c.zoom > 1 ? "100vw" : sizes}
      quality={90}
      preload={priority}
      className="object-cover"
      style={{ objectPosition: origin, transform: `scale(${c.zoom})`, transformOrigin: origin }}
    />
  );
  return <div className={cn("relative overflow-hidden bg-plaster", className)}>{parallax ? <Parallax>{image}</Parallax> : image}</div>;
}
