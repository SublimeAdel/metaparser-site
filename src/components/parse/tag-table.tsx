import type { Metatag } from "@/domain/metadata";

export function TagTable({ tags }: { tags: Metatag[] }) {
  if (tags.length === 0) {
    return (
      <p className="rounded-2xl border border-hairline bg-paper-2 p-6 text-sm text-muted-foreground">
        No meta tags were found on this page.
      </p>
    );
  }

  return (
    <div className="overflow-hidden rounded-2xl border border-hairline">
      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-hairline bg-paper-2 text-xs uppercase tracking-wide text-muted-foreground">
              <th className="px-4 py-3 font-medium">Tag</th>
              <th className="px-4 py-3 font-medium">Value</th>
            </tr>
          </thead>
          <tbody>
            {tags.map((tag, i) => (
              <tr
                key={`${tag.tag}-${i}`}
                className="border-b border-hairline last:border-0 align-top"
              >
                <td className="whitespace-nowrap px-4 py-3 font-mono text-xs text-brand-strong">
                  {tag.tag}
                </td>
                <td className="px-4 py-3 text-ink wrap-anywhere">
                  {tag.value || (
                    <span className="text-muted-foreground italic">empty</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
