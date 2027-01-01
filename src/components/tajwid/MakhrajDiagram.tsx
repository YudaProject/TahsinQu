"use client";

export type MakhrajDiagramType =
  | "lima"
  | "1-4"
  | "5-8"
  | "9-11"
  | "12-14"
  | "15-17";

interface Callout {
  side: "left" | "right";
  y: number;
  targetX: number;
  targetY: number;
  title: string;
  subtitle?: string;
  bg: string;
  textColor?: string;
}

interface Marker {
  cx: number;
  cy: number;
  label: string;
  color: string;
}

const MARKERS: Record<MakhrajDiagramType, Marker[]> = {
  lima: [],
  "1-4": [
    { cx: 185, cy: 112, label: "1", color: "#15803d" }, // Al-Jauf
    { cx: 215, cy: 178, label: "2", color: "#1d4ed8" }, // Bawah
    { cx: 217, cy: 152, label: "3", color: "#2563eb" }, // Tengah
    { cx: 214, cy: 126, label: "4", color: "#d97706" }, // Atas
  ],
  "5-8": [
    { cx: 204, cy: 114, label: "5", color: "#0f766e" }, // ق
    { cx: 192, cy: 109, label: "6", color: "#2563eb" }, // ك
    { cx: 174, cy: 107, label: "7", color: "#16a34a" }, // ج ش ي
    { cx: 174, cy: 128, label: "8", color: "#d97706" }, // ض
  ],
  "9-11": [
    { cx: 160, cy: 108, label: "9", color: "#0f766e" }, // ل
    { cx: 150, cy: 112, label: "10", color: "#2563eb" }, // ن
    { cx: 145, cy: 120, label: "11", color: "#d97706" }, // ر
  ],
  "12-14": [
    { cx: 138, cy: 112, label: "12", color: "#0f766e" }, // ت د ط
    { cx: 134, cy: 123, label: "13", color: "#2563eb" }, // ث ذ ظ
    { cx: 136, cy: 135, label: "14", color: "#d97706" }, // ز س ص
  ],
  "15-17": [
    { cx: 127, cy: 127, label: "15", color: "#0f766e" }, // ف
    { cx: 118, cy: 126, label: "16", color: "#d97706" }, // ب م و
    { cx: 168, cy: 70, label: "17", color: "#c2410c" }, // Al-Khaisyum
  ],
};

const CALLOUTS: Record<MakhrajDiagramType, Callout[]> = {
  lima: [
    {
      side: "right",
      y: 64,
      targetX: 168,
      targetY: 70,
      title: "الخيشوم",
      subtitle: "rongga hidung",
      bg: "#d96b59",
    },
    {
      side: "right",
      y: 126,
      targetX: 184,
      targetY: 108,
      title: "الجوف",
      subtitle: "rongga mulut",
      bg: "#16a34a",
    },
    {
      side: "right",
      y: 176,
      targetX: 215,
      targetY: 166,
      title: "الحلق",
      subtitle: "tenggorokan",
      bg: "#2563eb",
    },
    {
      side: "left",
      y: 106,
      targetX: 120,
      targetY: 123,
      title: "الشفتان",
      subtitle: "dua bibir",
      bg: "#f59e0b",
      textColor: "#451a03",
    },
    {
      side: "left",
      y: 172,
      targetX: 168,
      targetY: 140,
      title: "اللسان",
      subtitle: "lidah",
      bg: "#dc5a46",
    },
  ],
  "1-4": [
    {
      side: "left",
      y: 104,
      targetX: 185,
      targetY: 112,
      title: "1. الجَوْف",
      subtitle: "Mad: ا و ي",
      bg: "#15803d",
    },
    {
      side: "right",
      y: 106,
      targetX: 214,
      targetY: 126,
      title: "4. غ ، خ",
      subtitle: "tenggorokan atas",
      bg: "#d97706",
    },
    {
      side: "right",
      y: 146,
      targetX: 217,
      targetY: 152,
      title: "3. ع ، ح",
      subtitle: "tenggorokan tengah",
      bg: "#2563eb",
    },
    {
      side: "right",
      y: 186,
      targetX: 215,
      targetY: 178,
      title: "2. ء ، هـ",
      subtitle: "tenggorokan bawah",
      bg: "#1d4ed8",
    },
  ],
  "5-8": [
    {
      side: "right",
      y: 78,
      targetX: 204,
      targetY: 114,
      title: "5. ق",
      subtitle: "pangkal lidah",
      bg: "#0f766e",
    },
    {
      side: "right",
      y: 122,
      targetX: 192,
      targetY: 109,
      title: "6. ك",
      subtitle: "depan huruf ق",
      bg: "#2563eb",
    },
    {
      side: "right",
      y: 166,
      targetX: 174,
      targetY: 107,
      title: "7. ج ش ي",
      subtitle: "tengah lidah",
      bg: "#16a34a",
    },
    {
      side: "left",
      y: 138,
      targetX: 174,
      targetY: 128,
      title: "8. ض",
      subtitle: "tepi lidah + geraham",
      bg: "#d97706",
    },
  ],
  "9-11": [
    {
      side: "left",
      y: 78,
      targetX: 160,
      targetY: 108,
      title: "9. ل",
      subtitle: "ujung tepi lidah",
      bg: "#0f766e",
    },
    {
      side: "left",
      y: 124,
      targetX: 150,
      targetY: 112,
      title: "10. ن",
      subtitle: "depan huruf ل",
      bg: "#2563eb",
    },
    {
      side: "left",
      y: 170,
      targetX: 145,
      targetY: 120,
      title: "11. ر",
      subtitle: "depan huruf ن",
      bg: "#d97706",
    },
  ],
  "12-14": [
    {
      side: "left",
      y: 76,
      targetX: 138,
      targetY: 112,
      title: "12. ت د ط",
      subtitle: "pangkal gigi atas",
      bg: "#0f766e",
    },
    {
      side: "left",
      y: 124,
      targetX: 134,
      targetY: 123,
      title: "13. ث ذ ظ",
      subtitle: "ujung gigi atas",
      bg: "#2563eb",
    },
    {
      side: "left",
      y: 172,
      targetX: 136,
      targetY: 135,
      title: "14. ز س ص",
      subtitle: "gigi seri bawah",
      bg: "#d97706",
    },
  ],
  "15-17": [
    {
      side: "left",
      y: 102,
      targetX: 127,
      targetY: 127,
      title: "15. ف",
      subtitle: "bibir bawah + gigi",
      bg: "#0f766e",
    },
    {
      side: "left",
      y: 158,
      targetX: 118,
      targetY: 126,
      title: "16. ب م و",
      subtitle: "dua bibir",
      bg: "#d97706",
    },
    {
      side: "right",
      y: 70,
      targetX: 168,
      targetY: 70,
      title: "17. Dengung",
      subtitle: "rongga hidung",
      bg: "#c2410c",
    },
  ],
};

export function MakhrajDiagram({ type }: { type: MakhrajDiagramType }) {
  const markers = MARKERS[type];
  const callouts = CALLOUTS[type];

  const isAll = type === "lima";
  const noseActive = isAll || type === "15-17";
  const throatActive = isAll || type === "1-4";
  const cavityActive = isAll || type === "1-4" || type === "5-8";
  const tongueActive =
    isAll || type === "5-8" || type === "9-11" || type === "12-14";
  const lipsActive = isAll || type === "15-17";

  return (
    <div className="rounded-xl bg-white border border-slate-200 p-2.5 flex flex-col items-center gap-1.5 shadow-inner">
      <svg
        viewBox="0 0 380 220"
        className="w-full h-auto"
        role="img"
        aria-label={`Ilustrasi posisi makhraj ${type}`}
      >
        <defs>
          {/* Skin gradient */}
          <linearGradient id={`skin-${type}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#fee7c8" />
            <stop offset="65%" stopColor="#f5cfa0" />
            <stop offset="100%" stopColor="#e6b681" />
          </linearGradient>

          {/* Nasal cavity gradient */}
          <linearGradient id={`nasal-${type}`} x1="0" y1="0" x2="0" y2="1">
            <stop
              offset="0%"
              stopColor={noseActive ? "#e88a78" : "#e2e8f0"}
            />
            <stop
              offset="100%"
              stopColor={noseActive ? "#b84a39" : "#cbd5e1"}
            />
          </linearGradient>

          {/* Oral cavity gradient (Al-Jauf) */}
          <linearGradient id={`jauf-${type}`} x1="0" y1="0" x2="1" y2="0">
            <stop
              offset="0%"
              stopColor={cavityActive ? "#15803d" : "#cbd5e1"}
            />
            <stop
              offset="100%"
              stopColor={cavityActive ? "#22c55e" : "#e2e8f0"}
            />
          </linearGradient>

          {/* Throat gradient (Al-Halq) */}
          <linearGradient id={`halq-${type}`} x1="0" y1="0" x2="0" y2="1">
            <stop
              offset="0%"
              stopColor={throatActive ? "#60a5fa" : "#cbd5e1"}
            />
            <stop
              offset="100%"
              stopColor={throatActive ? "#1d4ed8" : "#94a3b8"}
            />
          </linearGradient>

          {/* Tongue muscle gradient (Al-Lisan) */}
          <linearGradient id={`tongue-${type}`} x1="0" y1="0" x2="0" y2="1">
            <stop
              offset="0%"
              stopColor={tongueActive ? "#f08a73" : "#cbd5e1"}
            />
            <stop
              offset="100%"
              stopColor={tongueActive ? "#c94c38" : "#94a3b8"}
            />
          </linearGradient>

          {/* Jaw/bone soft cream */}
          <linearGradient id={`bone-${type}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#fef9e7" />
            <stop offset="100%" stopColor="#f3e5bd" />
          </linearGradient>

          {/* Arrowhead marker */}
          <marker
            id={`arrow-${type}`}
            viewBox="0 0 10 10"
            refX="7"
            refY="5"
            markerWidth="5.5"
            markerHeight="5.5"
            orient="auto-start-reverse"
          >
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#1e293b" />
          </marker>
        </defs>

        {/* Soft framed diagram box in the center */}
        <rect
          x="104"
          y="10"
          width="172"
          height="200"
          rx="16"
          fill="#ffffff"
          stroke="#78350f"
          strokeWidth="2.5"
        />

        {/* Head silhouette facing LEFT (matching textbook reference) */}
        <path
          d="M 250 208
             L 250 112
             C 250 48, 206 20, 160 28
             C 142 32, 134 50, 128 70
             L 111 96
             C 106 103, 114 110, 123 110
             L 117 118
             C 113 122, 116 126, 122 126
             C 116 130, 117 137, 124 140
             C 122 152, 128 164, 142 169
             C 162 176, 180 175, 190 175
             L 196 208 Z"
          fill={`url(#skin-${type})`}
          stroke="#78350f"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />

        {/* Nasal cavity (Al-Khaisyum) */}
        <path
          d="M 129 90
             C 138 56, 184 44, 214 68
             C 220 74, 224 88, 216 96
             C 192 88, 158 88, 129 98 Z"
          fill={`url(#nasal-${type})`}
          stroke="#7c2d12"
          strokeWidth="1.2"
        />
        {/* Subtle inner nasal ridge */}
        <path
          d="M 148 80 C 166 66, 190 66, 206 78"
          fill="none"
          stroke={noseActive ? "rgba(255,255,255,0.45)" : "rgba(100,116,139,0.25)"}
          strokeWidth="2.2"
          strokeLinecap="round"
        />

        {/* Hard palate bone structure */}
        <path
          d="M 134 102 C 156 92, 188 92, 208 100 L 208 107 C 186 101, 158 101, 136 112 Z"
          fill={`url(#bone-${type})`}
          stroke="#92400e"
          strokeWidth="1"
        />

        {/* Soft palate & uvula curving back */}
        <path
          d="M 206 100 C 218 104, 222 114, 218 124 C 214 128, 210 124, 210 118 C 210 112, 206 108, 202 106 Z"
          fill="#fda4af"
          stroke="#9f1239"
          strokeWidth="1"
        />

        {/* Throat Passage (Al-Halq) */}
        <path
          d="M 204 208
             L 204 134
             C 204 118, 212 104, 226 100
             L 234 108
             C 234 126, 232 158, 232 208 Z"
          fill={`url(#halq-${type})`}
          stroke="#1e3a8a"
          strokeWidth="1.2"
        />
        {/* Subtle throat highlight */}
        <path
          d="M 218 128 L 218 196"
          fill="none"
          stroke={throatActive ? "rgba(255,255,255,0.35)" : "transparent"}
          strokeWidth="3"
          strokeLinecap="round"
        />

        {/* Oral Cavity (Al-Jauf) */}
        <path
          d="M 136 112
             C 158 101, 186 101, 208 107
             L 208 126
             C 188 118, 160 118, 138 126 Z"
          fill={`url(#jauf-${type})`}
          opacity="0.92"
        />

        {/* Chin bone (Mandible) */}
        <path
          d="M 129 144 C 132 156, 140 162, 152 162 L 154 148 C 144 148, 136 144, 134 138 Z"
          fill={`url(#bone-${type})`}
          stroke="#92400e"
          strokeWidth="0.9"
        />

        {/* Epiglottis */}
        <path
          d="M 196 164 C 204 150, 210 148, 212 154 C 210 162, 204 170, 196 172 Z"
          fill="#fef3c7"
          stroke="#92400e"
          strokeWidth="1"
        />

        {/* Tongue (Al-Lisan) */}
        <path
          d="M 136 130
             C 144 120, 166 114, 188 116
             C 202 118, 208 128, 206 144
             C 204 158, 194 166, 174 166
             C 154 166, 144 154, 142 142 Z"
          fill={`url(#tongue-${type})`}
          stroke="#7f1d1d"
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
        {/* Tongue muscle fiber lines (adds textbook depth!) */}
        <g
          stroke={tongueActive ? "rgba(127,29,29,0.32)" : "rgba(71,85,105,0.2)"}
          strokeWidth="0.9"
          fill="none"
          strokeLinecap="round"
        >
          <path d="M 148 134 C 164 128, 182 128, 196 134" />
          <path d="M 150 142 C 166 136, 184 136, 198 144" />
          <path d="M 154 150 C 168 145, 184 146, 194 154" />
          <path d="M 162 158 C 172 154, 182 155, 188 160" />
        </g>

        {/* Upper front incisor tooth */}
        <path
          d="M 131 112 L 138 112 L 136 125 C 134 126, 132 126, 131 124 Z"
          fill="#ffffff"
          stroke="#334155"
          strokeWidth="1.2"
        />

        {/* Lower front incisor tooth */}
        <path
          d="M 132 132 L 139 131 L 139 142 C 136 143, 134 142, 133 141 Z"
          fill="#ffffff"
          stroke="#334155"
          strokeWidth="1.2"
        />

        {/* Subtle lip highlight for Asy-Syafatan */}
        {lipsActive && (
          <ellipse
            cx="121"
            cy="126"
            rx="10"
            ry="13"
            fill="rgba(245, 158, 11, 0.25)"
            stroke="#d97706"
            strokeWidth="1.6"
            strokeDasharray="3 2"
          />
        )}

        {/* Numbered Markers (for 1–17 diagrams) */}
        {markers.map((m) => (
          <g key={m.label}>
            <circle
              cx={m.cx}
              cy={m.cy}
              r={m.label.length > 1 ? 8.5 : 7.5}
              fill={m.color}
              stroke="#ffffff"
              strokeWidth="1.6"
            />
            <text
              x={m.cx}
              y={m.cy + 3}
              textAnchor="middle"
              fontSize="8"
              fontWeight="700"
              fill="#ffffff"
            >
              {m.label}
            </text>
          </g>
        ))}

        {/* Leader Arrows & Colored Callout Pills */}
        {callouts.map((c, i) => {
          const isLeft = c.side === "left";
          const pillX = isLeft ? 4 : 284;
          const pillW = 92;
          const pillH = c.subtitle ? 32 : 24;
          const pillY = c.y - pillH / 2;
          const lineStartX = isLeft ? pillX + pillW : pillX;
          const elbowX = isLeft ? 102 : 278;
          const textColor = c.textColor ?? "#ffffff";

          return (
            <g key={i}>
              <polyline
                points={`${lineStartX},${c.y} ${elbowX},${c.y} ${c.targetX},${c.targetY}`}
                fill="none"
                stroke="#1e293b"
                strokeWidth="1.4"
                markerEnd={`url(#arrow-${type})`}
              />
              <rect
                x={pillX}
                y={pillY}
                width={pillW}
                height={pillH}
                rx="10"
                fill={c.bg}
              />
              <text
                x={pillX + pillW / 2}
                y={c.subtitle ? c.y - 2 : c.y + 4}
                textAnchor="middle"
                fontSize={isAll ? "12" : "11"}
                fontWeight="700"
                fill={textColor}
                style={{
                  fontFamily:
                    '"Traditional Arabic", "Amiri", system-ui, sans-serif',
                }}
              >
                {c.title}
              </text>
              {c.subtitle && (
                <text
                  x={pillX + pillW / 2}
                  y={c.y + 10}
                  textAnchor="middle"
                  fontSize="8.2"
                  fontWeight="600"
                  fill={textColor}
                  opacity="0.95"
                >
                  {c.subtitle}
                </text>
              )}
            </g>
          );
        })}
      </svg>
    </div>
  );
}
