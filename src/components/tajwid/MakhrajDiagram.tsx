"use client";

export type MakhrajDiagramType =
  | "lima"
  | "1-4"
  | "5-8"
  | "9-11"
  | "12-14"
  | "15-17";

interface Marker {
  cx: number;
  cy: number;
  label: string;
  color: string;
}

const MARKERS: Record<MakhrajDiagramType, Marker[]> = {
  lima: [
    { cx: 132, cy: 112, label: "1", color: "#0f766e" }, // Al-Jauf
    { cx: 92, cy: 158, label: "2", color: "#0284c7" }, // Al-Halq
    { cx: 142, cy: 130, label: "3", color: "#059669" }, // Al-Lisan
    { cx: 196, cy: 126, label: "4", color: "#d97706" }, // Asy-Syafatan
    { cx: 152, cy: 76, label: "5", color: "#4f46e5" }, // Al-Khaisyum
  ],
  "1-4": [
    { cx: 135, cy: 112, label: "1", color: "#0f766e" }, // Al-Jauf (mad)
    { cx: 92, cy: 174, label: "2", color: "#0284c7" }, // Tenggorokan bawah
    { cx: 92, cy: 150, label: "3", color: "#0284c7" }, // Tenggorokan tengah
    { cx: 96, cy: 126, label: "4", color: "#d97706" }, // Tenggorokan atas
  ],
  "5-8": [
    { cx: 108, cy: 118, label: "5", color: "#0f766e" }, // ق
    { cx: 122, cy: 114, label: "6", color: "#0284c7" }, // ك
    { cx: 142, cy: 108, label: "7", color: "#059669" }, // ج ش ي
    { cx: 138, cy: 128, label: "8", color: "#d97706" }, // ض
  ],
  "9-11": [
    { cx: 156, cy: 106, label: "9", color: "#0f766e" }, // ل
    { cx: 168, cy: 109, label: "10", color: "#0284c7" }, // ن
    { cx: 174, cy: 117, label: "11", color: "#d97706" }, // ر
  ],
  "12-14": [
    { cx: 181, cy: 112, label: "12", color: "#0f766e" }, // ت د ط
    { cx: 186, cy: 123, label: "13", color: "#0284c7" }, // ث ذ ظ
    { cx: 184, cy: 134, label: "14", color: "#d97706" }, // ز س ص
  ],
  "15-17": [
    { cx: 193, cy: 126, label: "15", color: "#0f766e" }, // ف
    { cx: 201, cy: 126, label: "16", color: "#d97706" }, // ب م و
    { cx: 152, cy: 76, label: "17", color: "#4f46e5" }, // Al-Khaisyum (dengung)
  ],
};

export function MakhrajDiagram({ type }: { type: MakhrajDiagramType }) {
  const markers = MARKERS[type];

  return (
    <div className="rounded-xl bg-slate-50 border border-slate-200 p-3 flex flex-col items-center gap-2">
      <svg
        viewBox="0 0 240 200"
        className="w-full max-w-[220px] h-auto"
        role="img"
        aria-label={`Ilustrasi posisi makhraj ${type}`}
      >
        {/* Background */}
        <rect width="240" height="200" rx="12" fill="#ffffff" />

        {/* Head silhouette (sagittal cross-section, facing right) */}
        <path
          d="M 55 190
             L 55 110
             C 55 48, 108 26, 152 38
             C 172 44, 182 62, 188 78
             L 204 100
             C 208 106, 200 112, 194 112
             L 200 119
             C 204 123, 201 127, 196 127
             C 201 131, 201 137, 194 139
             C 194 148, 189 156, 178 160
             C 162 166, 140 165, 130 164
             L 124 190 Z"
          fill="#f8fafc"
          stroke="#cbd5e1"
          strokeWidth="2"
          strokeLinejoin="round"
        />

        {/* Nasal Cavity (Al-Khaisyum) */}
        <path
          d="M 100 92
             C 110 66, 150 58, 178 78
             C 182 82, 184 92, 176 96
             C 154 90, 124 92, 100 98 Z"
          fill={
            type === "lima" || type === "15-17" ? "#e0e7ff" : "#f1f5f9"
          }
          stroke={
            type === "lima" || type === "15-17" ? "#4f46e5" : "#cbd5e1"
          }
          strokeWidth="1.5"
        />

        {/* Throat Passage (Al-Halq) */}
        <path
          d="M 82 190
             L 82 128
             C 82 110, 92 100, 110 98
             L 110 120
             C 102 128, 102 142, 102 190 Z"
          fill={
            type === "lima" || type === "1-4" ? "#e0f2fe" : "#f1f5f9"
          }
          stroke={
            type === "lima" || type === "1-4" ? "#0284c7" : "#cbd5e1"
          }
          strokeWidth="1.5"
        />

        {/* Oral Cavity / Palate (Al-Jauf) */}
        <path
          d="M 108 106
             C 126 98, 160 98, 182 106
             L 182 122
             C 162 118, 128 118, 108 124 Z"
          fill={
            type === "lima" || type === "1-4" ? "#ccfbf1" : "#f1f5f9"
          }
          stroke={
            type === "lima" || type === "1-4" ? "#0f766e" : "#cbd5e1"
          }
          strokeWidth="1.2"
        />

        {/* Hard & Soft Palate arch */}
        <path
          d="M 108 108 C 130 98, 162 98, 184 108"
          fill="none"
          stroke="#64748b"
          strokeWidth="2.2"
          strokeLinecap="round"
        />

        {/* Tongue (Al-Lisan) */}
        <path
          d="M 104 162
             C 102 140, 106 122, 124 116
             C 146 110, 168 114, 182 122
             C 180 132, 166 138, 146 142
             C 128 146, 118 154, 116 164 Z"
          fill={
            type === "lima" ||
            type === "5-8" ||
            type === "9-11" ||
            type === "12-14"
              ? "#d1fae5"
              : "#e2e8f0"
          }
          stroke={
            type === "lima" ||
            type === "5-8" ||
            type === "9-11" ||
            type === "12-14"
              ? "#059669"
              : "#94a3b8"
          }
          strokeWidth="1.8"
          strokeLinejoin="round"
        />

        {/* Upper front incisor */}
        <rect
          x="182"
          y="108"
          width="7"
          height="13"
          rx="2"
          fill="#ffffff"
          stroke="#475569"
          strokeWidth="1.4"
        />

        {/* Lower front incisor */}
        <rect
          x="180"
          y="128"
          width="7"
          height="12"
          rx="2"
          fill="#ffffff"
          stroke="#475569"
          strokeWidth="1.4"
        />

        {/* Lips highlight for 15-17 */}
        {(type === "lima" || type === "15-17") && (
          <ellipse
            cx="196"
            cy="126"
            rx="10"
            ry="13"
            fill="rgba(245, 158, 11, 0.22)"
            stroke="#d97706"
            strokeWidth="1.5"
            strokeDasharray="3 2"
          />
        )}

        {/* Numbered Markers */}
        {markers.map((m) => (
          <g key={m.label}>
            <circle
              cx={m.cx}
              cy={m.cy}
              r={m.label.length > 1 ? 9 : 8}
              fill={m.color}
              stroke="#ffffff"
              strokeWidth="1.5"
            />
            <text
              x={m.cx}
              y={m.cy + 3.2}
              textAnchor="middle"
              fontSize="8.5"
              fontWeight="700"
              fill="#ffffff"
            >
              {m.label}
            </text>
          </g>
        ))}
      </svg>
      <span className="text-[10px] font-medium text-slate-500">
        Ilustrasi penampang makhraj (nomor sesuai poin di atas)
      </span>
    </div>
  );
}
