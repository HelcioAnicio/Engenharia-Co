import { UnsplashImage } from "@/components/ui/UnsplashImage";
import type { Segment } from "@/data/segments";

export function SegmentCard({ segment }: { segment: Segment }) {
  return (
    <div className="group relative flex h-72 flex-col justify-end overflow-hidden rounded border border-border">
      <UnsplashImage
        photo={segment.image}
        alt={segment.name}
        fill
        sourceWidth={800}
        sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
        className="object-cover transition-transform duration-500 group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-primary-dark via-primary-dark/60 to-transparent" />
      <div className="relative p-6">
        <h3 className="mb-2 font-heading text-xl font-bold text-white">{segment.name}</h3>
        <p className="text-sm leading-relaxed text-white/80">{segment.description}</p>
      </div>
    </div>
  );
}
