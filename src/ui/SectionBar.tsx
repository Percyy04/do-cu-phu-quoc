import type { ReactNode } from "react";
import { ChevronRight } from "lucide-react";

export function SectionBar({
  title,
  id,
  icon,
  moreHref,
  moreLabel = "Xem tất cả",
  onMoreClick,
}: {
  title: string;
  id?: string;
  icon?: ReactNode;
  moreHref?: string;
  moreLabel?: string;
  onMoreClick?: () => void;
}) {
  return (
    <div className="bt-section-bar">
      <h2 id={id} className="bt-section-ribbon">
        {icon && (
          <span className="bt-section-icon" aria-hidden="true">
            {icon}
          </span>
        )}
        <span>{title}</span>
      </h2>
      {moreHref && (
        <a
          className="bt-section-more"
          href={moreHref}
          onClick={(event) => {
            if (
              !onMoreClick ||
              event.metaKey ||
              event.ctrlKey ||
              event.shiftKey
            ) {
              return;
            }
            event.preventDefault();
            onMoreClick();
          }}
        >
          {moreLabel} <ChevronRight size={16} aria-hidden="true" />
        </a>
      )}
    </div>
  );
}
