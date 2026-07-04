import { ImageOff } from "lucide-react";
import type { TwitterPreview } from "@/domain/metadata";

/** mimics an x (twitter) card — large-image and summary variants. */
export function TwitterCard({ preview }: { preview: TwitterPreview }) {
  if (preview.card === "summary") {
    return (
      <div className="flex max-w-[500px] overflow-hidden rounded-2xl border border-[#cfd9de] bg-white font-sans">
        <div className="relative aspect-square w-[130px] shrink-0 bg-[#e1e8ed]">
          {preview.image ? (
            // biome-ignore lint/performance/noImgElement: arbitrary remote image
            <img
              src={preview.image}
              alt=""
              className="size-full object-cover"
              loading="lazy"
            />
          ) : (
            <div className="grid size-full place-items-center text-[#8899a6]">
              <ImageOff className="size-5" />
            </div>
          )}
        </div>
        <div className="flex flex-col justify-center px-3 py-2">
          <div className="text-sm text-[#536471]">{preview.domain}</div>
          <div className="mt-0.5 line-clamp-2 font-semibold text-[#0f1419] leading-snug">
            {preview.title}
          </div>
          <div className="mt-0.5 line-clamp-2 text-sm text-[#536471]">
            {preview.description}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-[500px] overflow-hidden rounded-2xl border border-[#cfd9de] bg-white font-sans">
      <div className="relative aspect-[1.91/1] bg-[#e1e8ed]">
        {preview.image ? (
          // biome-ignore lint/performance/noImgElement: arbitrary remote image
          <img
            src={preview.image}
            alt=""
            className="size-full object-cover"
            loading="lazy"
          />
        ) : (
          <div className="flex size-full flex-col items-center justify-center gap-2 text-[#8899a6]">
            <ImageOff className="size-6" />
            <span className="text-xs">no twitter:image</span>
          </div>
        )}
        <span className="absolute bottom-3 left-3 rounded bg-black/70 px-1.5 py-0.5 text-xs text-white">
          {preview.title}
        </span>
      </div>
    </div>
  );
}
