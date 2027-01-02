import { useEffect, useState } from "react";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  MapPin,
  MessageCircle,
} from "lucide-react";
import { zalo } from "../contact.ts";
import { slides } from "../data/storeContent.ts";
import { onRouteClick } from "../storeRoutes.ts";

export function HeroSlider({
  href,
  onNavigate,
}: {
  href: (path: string) => string;
  onNavigate: (path: string) => void;
}) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const slide = slides[index];

  function move(delta: number) {
    setIndex((current) => (current + delta + slides.length) % slides.length);
  }

  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches)
      return;
    const timer = window.setInterval(() => {
      setIndex((current) => (current + 1) % slides.length);
    }, 5000);
    return () => window.clearInterval(timer);
  }, [paused]);

  return (
    <section
      className="bt-hero-band"
      aria-label="Giới thiệu cửa hàng"
      aria-roledescription="băng chuyền"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget))
          setPaused(false);
      }}
      onKeyDown={(event) => {
        if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
          event.preventDefault();
          move(event.key === "ArrowLeft" ? -1 : 1);
        }
      }}
    >
      <div className="wrap bt-hero-frame">
        <button
          type="button"
          className="bt-hero-arrow bt-hero-prev"
          aria-label="Banner trước"
          onClick={() => move(-1)}
        >
          <ChevronLeft size={24} />
        </button>

        <div key={index} className="bt-hero-slide" aria-live="polite">
          <div className="bt-hero-copy">
            <span className="bt-hero-badge">
              <MapPin size={14} aria-hidden="true" /> ĐẶC KHU PHÚ QUỐC
            </span>
            <h2>{slide.title}</h2>
            <p>{slide.description}</p>
            <div className="bt-hero-actions">
              <a
                className="bt-btn-green"
                href={href(slide.path)}
                onClick={(event) => onRouteClick(onNavigate, slide.path, event)}
              >
                {slide.action} <ArrowRight size={17} aria-hidden="true" />
              </a>
              <a
                className="bt-btn-zalo"
                href={zalo}
                target="_blank"
                rel="noreferrer"
              >
                <MessageCircle size={17} aria-hidden="true" /> Nhắn Zalo ngay
              </a>
            </div>
          </div>
          <div className="bt-hero-media">
            <img
              src={slide.image}
              alt={slide.title}
              width={640}
              height={320}
              fetchPriority={index === 0 ? "high" : undefined}
            />
          </div>
        </div>

        <button
          type="button"
          className="bt-hero-arrow bt-hero-next"
          aria-label="Banner tiếp theo"
          onClick={() => move(1)}
        >
          <ChevronRight size={24} />
        </button>

        <div className="bt-hero-dots" aria-label="Chọn banner">
          {slides.map(({ title }, idx) => (
            <button
              key={title}
              type="button"
              aria-label={title}
              aria-pressed={idx === index}
              onClick={() => setIndex(idx)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
