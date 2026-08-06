"use client";

import { useEffect, useRef, useState } from "react";

export function ExpandableRichText({ html }: { html: string }) {
  const [expanded, setExpanded] = useState(false);
  const [overflowing, setOverflowing] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (el) setOverflowing(el.scrollHeight > el.clientHeight + 1);
  }, [html]);

  return (
    <div>
      <div
        ref={ref}
        className={`prose prose-sm max-w-none text-sm leading-relaxed text-bandhal-muted ${
          expanded ? "" : "line-clamp-6"
        }`}
        dangerouslySetInnerHTML={{ __html: html }}
      />
      {overflowing ? (
        <button
          type="button"
          onClick={() => setExpanded((value) => !value)}
          className="mt-2 text-xs font-semibold text-bandhal-primary hover:text-bandhal-primary-dark"
        >
          {expanded ? "Voir moins" : "Voir plus"}
        </button>
      ) : null}
    </div>
  );
}
