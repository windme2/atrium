import { crops, type Material } from "@/data/studio-content";

// The swatch is a magnified part of the same scene shown beside the description.
export function Sample({ material, className }: { material: Material; className: string }) {
  return (
    <span
      aria-hidden
      className={className}
      style={{
        backgroundImage: `url("${crops[material.scene].src}")`,
        backgroundPosition: material.samplePosition,
        backgroundSize: material.sampleSize,
        backgroundColor: material.hex,
      }}
    />
  );
}
