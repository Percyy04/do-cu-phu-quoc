type BrandLogo = {
  name: string;
  render: () => React.ReactNode;
};

const brandLogos: readonly BrandLogo[] = [
  {
    name: "Toshiba",
    render: () => (
      <svg viewBox="0 0 170 42" className="bt-brand-svg" aria-label="Toshiba">
        <text
          x="85"
          y="30"
          textAnchor="middle"
          fill="#e60012"
          fontFamily="Arial Black, Impact, sans-serif"
          fontWeight="900"
          fontSize="27"
          letterSpacing="1.5"
        >
          TOSHIBA
        </text>
      </svg>
    ),
  },
  {
    name: "Electrolux",
    render: () => (
      <svg viewBox="0 0 190 42" className="bt-brand-svg" aria-label="Electrolux">
        <rect x="4" y="6" width="30" height="30" fill="#1a2b56" rx="1" />
        <path d="M19 10a11 11 0 1 0 0 22v-7a4 4 0 0 1 0-8v-7Z" fill="#ffffff" />
        <circle cx="23" cy="21" r="4" fill="#ffffff" />
        <text
          x="42"
          y="29"
          fill="#1a2b56"
          fontFamily="Mulish, Arial, sans-serif"
          fontWeight="800"
          fontSize="23"
          letterSpacing="-0.5"
        >
          Electrolux
        </text>
      </svg>
    ),
  },
  {
    name: "Midea",
    render: () => (
      <svg viewBox="0 0 155 42" className="bt-brand-svg" aria-label="Midea">
        <path
          d="M14 29c-4-9 2-20 13-22 9-2 18 3 21 11-5-6-13-9-20-7-8 2-12 10-10 18 2 6 8 10 15 9-8 3-16 0-19-9Z"
          fill="#00a0e9"
        />
        <text
          x="40"
          y="30"
          fill="#00a0e9"
          fontFamily="Mulish, Arial, sans-serif"
          fontWeight="800"
          fontSize="25"
          fontStyle="italic"
        >
          Midea
        </text>
      </svg>
    ),
  },
  {
    name: "Panasonic",
    render: () => (
      <svg viewBox="0 0 185 42" className="bt-brand-svg" aria-label="Panasonic">
        <text
          x="92"
          y="30"
          textAnchor="middle"
          fill="#0052a5"
          fontFamily="Arial Black, Mulish, sans-serif"
          fontWeight="900"
          fontSize="26"
          letterSpacing="-0.6"
        >
          Panasonic
        </text>
      </svg>
    ),
  },
  {
    name: "Sanyo",
    render: () => (
      <svg viewBox="0 0 145 42" className="bt-brand-svg" aria-label="Sanyo">
        <text
          x="72"
          y="30"
          textAnchor="middle"
          fill="#e60039"
          fontFamily="Arial Black, sans-serif"
          fontWeight="900"
          fontSize="27"
          fontStyle="italic"
          letterSpacing="1"
        >
          SANYO
        </text>
      </svg>
    ),
  },
  {
    name: "Daikin",
    render: () => (
      <svg viewBox="0 0 155 42" className="bt-brand-svg" aria-label="Daikin">
        <polygon points="8,10 28,10 18,32" fill="#0097e0" />
        <polygon points="18,32 28,10 34,32" fill="#5ec2f0" />
        <text
          x="40"
          y="30"
          fill="#007bc2"
          fontFamily="Arial Black, sans-serif"
          fontWeight="900"
          fontSize="25"
          letterSpacing="0.8"
        >
          DAIKIN
        </text>
      </svg>
    ),
  },
  {
    name: "LG",
    render: () => (
      <svg viewBox="0 0 110 42" className="bt-brand-svg" aria-label="LG">
        <circle cx="24" cy="21" r="15" fill="#a50034" />
        <path
          d="M24 11a10 10 0 1 0 10 10h-6v2h4a8 8 0 1 1-8-10v9h4v-2h-2v-9Z"
          fill="#ffffff"
        />
        <circle cx="19.5" cy="17" r="1.5" fill="#ffffff" />
        <text
          x="46"
          y="30"
          fill="#555555"
          fontFamily="Arial Black, sans-serif"
          fontWeight="900"
          fontSize="27"
        >
          LG
        </text>
      </svg>
    ),
  },
  {
    name: "Samsung",
    render: () => (
      <svg viewBox="0 0 165 42" className="bt-brand-svg" aria-label="Samsung">
        <ellipse
          cx="82"
          cy="21"
          rx="76"
          ry="16"
          fill="#1428a0"
          transform="rotate(-4 82 21)"
        />
        <text
          x="82"
          y="27"
          textAnchor="middle"
          fill="#ffffff"
          fontFamily="Arial Black, sans-serif"
          fontWeight="900"
          fontSize="18"
          letterSpacing="1.8"
        >
          SAMSUNG
        </text>
      </svg>
    ),
  },
  {
    name: "Aqua",
    render: () => (
      <svg viewBox="0 0 135 42" className="bt-brand-svg" aria-label="Aqua">
        <text
          x="67"
          y="30"
          textAnchor="middle"
          fill="#0071ce"
          fontFamily="Mulish, Arial Black, sans-serif"
          fontWeight="900"
          fontSize="28"
          letterSpacing="1.2"
        >
          AQUA
        </text>
      </svg>
    ),
  },
  {
    name: "Sharp",
    render: () => (
      <svg viewBox="0 0 145 42" className="bt-brand-svg" aria-label="Sharp">
        <text
          x="72"
          y="30"
          textAnchor="middle"
          fill="#e60012"
          fontFamily="Arial Black, sans-serif"
          fontWeight="900"
          fontSize="27"
          letterSpacing="1.4"
        >
          SHARP
        </text>
      </svg>
    ),
  },
];

export function BrandMarquee() {
  return (
    <section className="bt-section bt-brands-band" aria-label="Thương hiệu thường có">
      <div className="bt-brands-viewport">
        <div className="bt-brands-track">
          {brandLogos.map((logo) => (
            <div key={logo.name} className="bt-brand-logo">
              {logo.render()}
            </div>
          ))}
          {brandLogos.map((logo) => (
            <div key={`${logo.name}-dup`} className="bt-brand-logo" aria-hidden="true">
              {logo.render()}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
