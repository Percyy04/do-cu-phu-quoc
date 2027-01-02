import type { ReactNode } from "react";
import { ChevronRight } from "lucide-react";

export function SectionBar({
  title,
  id,
  as: Heading = "h2",
  icon,
  moreHref,
  moreLabel = "Xem tất cả",
  onMoreClick,
}: {
  title: string;
  id?: string;
  as?: "h1" | "h2";
  icon?: ReactNode;
  moreHref?: string;
  moreLabel?: string;
  onMoreClick?: () => void;
}) {
  return (
    <div className="bt-section-bar">
      <Heading id={id} className="bt-section-ribbon">
        {icon && (
          <span className="bt-section-icon" aria-hidden="true">
            {icon}
          </span>
        )}
        <span>{title}</span>
      </Heading>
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
