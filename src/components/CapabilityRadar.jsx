const AXES = [
  { id: 'backend', label: 'Full-Stack & APIs', score: 0.92, categoryId: 'backend' },
  { id: 'ai', label: 'AI / ML & CV', score: 0.88, categoryId: 'ai' },
  { id: 'cloud', label: 'Cloud, Security & QA', score: 0.86, categoryId: 'cloud' },
  { id: 'frontend', label: 'Frontend & Mobile', score: 0.84, categoryId: 'frontend' },
  { id: 'product', label: 'Product & Leadership', score: 0.94, categoryId: 'product' },
];

const CENTER = 150;
const MAX_R = 96;
const RINGS = [0.25, 0.5, 0.75, 1];

function polarToCartesian(index, total, radius) {
  const angle = (Math.PI * 2 * index) / total - Math.PI / 2;
  return {
    x: CENTER + radius * Math.cos(angle),
    y: CENTER + radius * Math.sin(angle),
  };
}

export default function CapabilityRadar({ focusedCategory, onSelectCategory }) {
  const dataPoints = AXES.map((axis, idx) => {
    const pt = polarToCartesian(idx, AXES.length, MAX_R * axis.score);
    return `${pt.x.toFixed(1)},${pt.y.toFixed(1)}`;
  }).join(' ');

  return (
    <div className="glass-card rounded-2xl p-6 mb-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
      <div className="lg:col-span-5 flex justify-center">
        <svg
          viewBox="0 0 300 300"
          className="w-64 h-64 sm:w-72 sm:h-72 overflow-visible"
          role="img"
          aria-label="5-axis Engineering and Leadership Capability Radar"
        >
          {/* Concentric Polygon Rings */}
          {RINGS.map((ratio) => {
            const ringPts = AXES.map((_, idx) => {
              const p = polarToCartesian(idx, AXES.length, MAX_R * ratio);
              return `${p.x.toFixed(1)},${p.y.toFixed(1)}`;
            }).join(' ');
            return (
              <polygon
                key={ratio}
                points={ringPts}
                fill="none"
                stroke="rgba(148, 163, 184, 0.18)"
                strokeWidth="1"
              />
            );
          })}

          {/* Axis Spokes */}
          {AXES.map((axis, idx) => {
            const outer = polarToCartesian(idx, AXES.length, MAX_R);
            return (
              <line
                key={axis.id}
                x1={CENTER}
                y1={CENTER}
                x2={outer.x}
                y2={outer.y}
                stroke="rgba(148, 163, 184, 0.2)"
                strokeWidth="1"
              />
            );
          })}

          {/* Filled Radar Shape */}
          <polygon
            points={dataPoints}
            fill="rgba(6, 182, 212, 0.2)"
            stroke="#06B6D4"
            strokeWidth="2"
          />

          {/* Interactive Axis Nodes & Labels */}
          {AXES.map((axis, idx) => {
            const pt = polarToCartesian(idx, AXES.length, MAX_R * axis.score);
            const labelPt = polarToCartesian(idx, AXES.length, MAX_R + 28);
            const isSelected = focusedCategory === axis.categoryId;

            return (
              <g
                key={axis.id}
                className="cursor-pointer"
                onClick={() =>
                  onSelectCategory(
                    focusedCategory === axis.categoryId ? 'all' : axis.categoryId
                  )
                }
              >
                <circle
                  cx={pt.x}
                  cy={pt.y}
                  r={isSelected ? 7 : 5}
                  fill={isSelected ? '#F59E0B' : '#06B6D4'}
                  stroke="#0B0F19"
                  strokeWidth="2"
                />
                <text
                  x={labelPt.x}
                  y={labelPt.y}
                  textAnchor="middle"
                  dominantBaseline="middle"
                  className={`font-mono text-[9.5px] transition-colors ${
                    isSelected ? 'fill-amber-300 font-bold' : 'fill-slate-300'
                  }`}
                >
                  {axis.label}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      <div className="lg:col-span-7 space-y-4">
        <div>
          <span className="font-mono text-[11px] uppercase tracking-widest text-cyan-400">
            Interactive Engineering Radar
          </span>
          <h3 className="font-display text-xl sm:text-2xl font-bold text-white mt-1">
            T-Shaped Depth Across Code, AI &amp; Execution
          </h3>
          <p className="text-sm text-slate-300 mt-1.5 leading-relaxed">
            Click any axis on the radar (or domain pill below) to isolate tools across backend
            APIs, AI/computer vision, cloud security &amp; QA automation, mobile UI, or technical
            leadership.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          {AXES.map((axis) => {
            const isSelected = focusedCategory === axis.categoryId;
            return (
              <button
                key={axis.id}
                type="button"
                onClick={() =>
                  onSelectCategory(
                    focusedCategory === axis.categoryId ? 'all' : axis.categoryId
                  )
                }
                className={`flex items-center justify-between px-3.5 py-2.5 rounded-xl border text-left transition-all cursor-pointer ${
                  isSelected
                    ? 'bg-amber-500/15 border-amber-400/50 text-white'
                    : 'bg-white/[0.03] border-white/10 text-slate-300 hover:border-cyan-400/40'
                }`}
              >
                <span className="text-xs font-medium">{axis.label}</span>
                <span className="font-mono text-xs text-cyan-300">
                  {Math.round(axis.score * 100)}%
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
