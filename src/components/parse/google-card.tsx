import { Globe } from "lucide-react";
import type { GooglePreview } from "@/domain/metadata";

/** mimics a google desktop search result. */
export function GoogleCard({ preview }: { preview: GooglePreview }) {
  return (
    <div className="rounded-2xl border border-hairline bg-white p-6 font-sans">
      <div className="max-w-[600px]">
        <div className="flex items-center gap-3">
          <span className="grid size-7 place-items-center overflow-hidden rounded-full border border-[#dadce0] bg-white">
            {preview.favicon ? (
              // biome-ignore lint/performance/noImgElement: arbitrary remote favicon, next/image not worth the config
              <img
                src={preview.favicon}
                alt=""
                className="size-4"
                loading="lazy"
              />
            ) : (
              <Globe className="size-4 text-[#5f6368]" />
            )}
          </span>
          <div className="leading-tight">
            <div className="text-sm text-[#202124]">
              {preview.siteName ?? preview.displayUrl.split(" › ")[0]}
            </div>
            <div className="text-xs text-[#4d5156]">{preview.displayUrl}</div>
          </div>
        </div>
        <h3 className="mt-1.5 line-clamp-1 text-xl leading-tight text-[#1a0dab] hover:underline">
          {preview.title}
        </h3>
        <p className="mt-1 line-clamp-2 text-sm leading-relaxed text-[#4d5156]">
          {preview.description}
        </p>
      </div>
    </div>
  );
}
