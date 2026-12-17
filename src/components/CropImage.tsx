import Image from "next/image";
import { crops, type CropId } from "@/data/studio-content";
import { cn } from "@/lib/motion";

interface CropImageProps {
  crop: CropId;
  sizes: string;
  className?: string;
  priority?: boolean;
}

/** Renders a framed crop of the project image. */
export function CropImage({ crop, sizes, className, priority }: CropImageProps) {
  const c = crops[crop];
  const origin = `${c.x}% ${c.y}%`;
  return (
    <div className={cn("relative overflow-hidden bg-plaster", className)}>
      <Image
        src={c.src}
        alt={c.caption}
        fill
        sizes={c.zoom > 1 ? "100vw" : sizes}
        quality={90}
        preload={priority}
        className="object-cover"
        style={{ objectPosition: origin, transform: `scale(${c.zoom})`, transformOrigin: origin }}
      />
    </div>
  );
}
