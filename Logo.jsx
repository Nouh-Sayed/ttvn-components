import React from "react";

const Logo = () => {
  return (
    <div className="flex items-center justify-center">
      <svg
        viewBox="0 0 320 320"
        className="w-48 h-48"
        xmlns="http://www.w3.org/2000/svg"
      >
        <rect width="320" height="320" fill="white" />

        {/* Frame */}
        <rect
          x="20"
          y="20"
          width="280"
          height="280"
          rx="28"
          fill="none"
          stroke="#111"
          strokeWidth="4"
        />

        {/* Curved text path */}
        <defs>
          <path
            id="tatvanTextCurve"
            d="M70,58 Q160,18 250,58"
          />
        </defs>

        {/* Curved text */}
        <text
          fill="#111"
          fontSize="16"
          fontWeight="700"
          letterSpacing="1.5"
        >
          <textPath href="#tatvanTextCurve" startOffset="50%" textAnchor="middle">
            TATVAN BELEDİYESİ
          </textPath>
        </text>

        {/* Sun */}
        <circle cx="160" cy="100" r="56" fill="#FFD54A" className="tatvan-sun" />

        {/* Birds */}
        <g className="tatvan-bird-1" fill="none" stroke="#111" strokeWidth="3.5" strokeLinecap="round">
          <path d="M92 96 Q100 88 108 96 Q116 88 124 96" />
        </g>

        <g className="tatvan-bird-2" fill="none" stroke="#111" strokeWidth="3.5" strokeLinecap="round">
          <path d="M144 74 Q152 66 160 74 Q168 66 176 74" />
        </g>

        <g className="tatvan-bird-3" fill="none" stroke="#111" strokeWidth="3.5" strokeLinecap="round">
          <path d="M194 94 Q202 86 210 94 Q218 86 226 94" />
        </g>

        {/* Mountains */}
        <path d="M88 178 L136 110 L182 178 Z" fill="#111827" />
        <path d="M140 178 L194 100 L246 178 Z" fill="#1F2937" />
        <path d="M126 178 L156 140 L182 178 Z" fill="#4B5563" />

        {/* Green land */}
        <path
          d="M68 174 Q90 158 112 174 Q134 190 156 174 Q178 158 200 174 Q222 190 250 174 L250 208 L68 208 Z"
          fill="#16A34A"
        />

        {/* Boat */}
        <g className="tatvan-boat">
          <path
            d="M102 208 H228 L214 228 H116 Z"
            fill="#2B2B2B"
            stroke="#111"
            strokeWidth="2"
          />
          <rect
            x="116"
            y="194"
            width="84"
            height="14"
            rx="2"
            fill="#3B3B3B"
            stroke="#111"
            strokeWidth="2"
          />
          <rect
            x="132"
            y="180"
            width="40"
            height="14"
            rx="2"
            fill="#D9D9D9"
            stroke="#111"
            strokeWidth="2"
          />
          <rect
            x="180"
            y="170"
            width="10"
            height="24"
            rx="1.5"
            fill="#2A2A2A"
            stroke="#111"
            strokeWidth="2"
          />

          {/* upper windows */}
          <circle cx="140" cy="187" r="2.2" fill="#7DD3FC" />
          <circle cx="151" cy="187" r="2.2" fill="#7DD3FC" />
          <circle cx="162" cy="187" r="2.2" fill="#7DD3FC" />

          {/* lower windows */}
          <circle cx="126" cy="201" r="2.1" fill="#7DD3FC" />
          <circle cx="137" cy="201" r="2.1" fill="#7DD3FC" />
          <circle cx="148" cy="201" r="2.1" fill="#7DD3FC" />
          <circle cx="159" cy="201" r="2.1" fill="#7DD3FC" />
          <circle cx="170" cy="201" r="2.1" fill="#7DD3FC" />
          <circle cx="181" cy="201" r="2.1" fill="#7DD3FC" />
        </g>

        {/* Water */}
        <g className="tatvan-water" fill="none" strokeLinecap="round">
          <path
            d="M78 246 Q90 236 102 246 T126 246 T150 246 T174 246 T198 246 T222 246 T246 246"
            stroke="#38BDF8"
            strokeWidth="8"
          />
          <path
            d="M68 264 Q80 254 92 264 T116 264 T140 264 T164 264 T188 264 T212 264 T236 264 T260 264"
            stroke="#0EA5E9"
            strokeWidth="8"
          />
        </g>

        {/* Bottom year */}
        <text
          x="160"
          y="290"
          textAnchor="middle"
          fontSize="14"
          fontWeight="700"
          fill="#111"
          letterSpacing="1"
        >
          • 1936 •
        </text>
      </svg>
    </div>
  );
};

export default Logo;