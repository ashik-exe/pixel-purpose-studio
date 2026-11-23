import { useState } from "react";
import type { Tech } from "@/lib/site-data";

/** Brand icon from Simple Icons CDN, with the name as label; hides the image if it fails. */
export function TechIcon({ tech }: { tech: Tech }) {
  const [ok, setOk] = useState(true);
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-border bg-surface-2 px-3 py-1.5 text-xs text-muted-foreground">
      {ok && (
        <img
          src={`https://cdn.simpleicons.org/${tech.slug}/c8ccc0`}
          alt=""
          width={14}
          height={14}
          loading="lazy"
          className="h-3.5 w-3.5"
          onError={() => setOk(false)}
        />
      )}
      {tech.name}
    </span>
  );
}
