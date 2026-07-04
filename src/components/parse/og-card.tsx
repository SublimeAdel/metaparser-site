import { ImageOff } from "lucide-react";
import type { OgPreview } from "@/domain/metadata";

/** mimics a facebook / linkedin / slack link unfurl. */
export function OgCard({ preview }: { preview: OgPreview }) {
  return (
    <div className="max-w-[500px] overflow-hidden rounded-2xl border border-hairline bg-white font-sans">
      <div className="relative aspect-[1.91/1] bg-[#e4e6eb]">
        {preview.image ? (
          // biome-ignore lint/performance/noImgElement: arbitrary remote og image, next/image not worth the config
          <img
            src={preview.image}
            alt=""
            className="size-full object-cover"
            loading="lazy"
          />
        ) : (
          <div className="flex size-full flex-col items-center justify-center gap-2 text-[#8a8d91]">
            <ImageOff className="size-6" />
            <span className="text-xs">no og:image</span>
          </div>
        )}
      </div>
      <div className="border-t border-hairline bg-[#f2f3f5] px-4 py-3">
        <div className="text-xs uppercase tracking-wide text-[#606770]">
          {preview.domain}
        </div>
        <div className="mt-1 line-clamp-2 font-semibold text-[#1c1e21] leading-snug">
          {preview.title}
        </div>
        <div className="mt-0.5 line-clamp-1 text-sm text-[#606770]">
          {preview.description}
        </div>
      </div>
    </div>
  );
}
