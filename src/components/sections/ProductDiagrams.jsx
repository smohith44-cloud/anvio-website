import { motion } from 'framer-motion';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';

const APTI_NODES = [
  { label: 'Aptitude Practice', x: 115, y: 55 },
  { label: 'Resume Analysis', x: 115, y: 155 },
  { label: 'Mock Interviews', x: 115, y: 255 },
  { label: 'Personalized Learning', x: 645, y: 55 },
  { label: 'Performance Tracking', x: 645, y: 155 },
  { label: 'Career Guidance', x: 645, y: 255 },
];

export function AptiNexusEcosystemDiagram() {
  const prefersReducedMotion = usePrefersReducedMotion();

  return (
    <div className="rounded-2xl border border-[var(--border-dark)] bg-[var(--surface-dark)] p-4 sm:p-8">
      <div className="mb-4 flex items-center justify-between">
        <span className="font-mono text-xs uppercase tracking-[0.16em] text-[var(--accent-dark)]">
          One Unified Ecosystem
        </span>
        <span className="font-mono text-xs text-[var(--text-dark-muted)]">
          AptiNexus Architecture
        </span>
      </div>

      <svg
        viewBox="0 0 760 310"
        className="h-auto w-full"
        fill="none"
        role="img"
        aria-label="AptiNexus ecosystem diagram showing six placement preparation capabilities converging into one central AptiNexus node"
      >
        {/* Converging paths */}
        {APTI_NODES.map((node, idx) => {
          const isLeft = node.x < 380;
          const startX = isLeft ? 210 : 550;
          const endX = isLeft ? 318 : 442;
          const d = `M ${startX} ${node.y} C ${(startX + endX) / 2} ${node.y}, ${(startX + endX) / 2} 155, ${endX} 155`;

          return (
            <motion.path
              key={node.label}
              d={d}
              stroke="#38BDF8"
              strokeOpacity="0.55"
              strokeWidth="1.5"
              initial={prefersReducedMotion ? { pathLength: 1 } : { pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{
                duration: prefersReducedMotion ? 0 : 0.75,
                delay: prefersReducedMotion ? 0 : idx * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
            />
          );
        })}

        {/* Outer capability nodes */}
        {APTI_NODES.map((node) => {
          const boxX = node.x < 380 ? 20 : 550;
          return (
            <g key={node.label}>
              <rect
                x={boxX}
                y={node.y - 22}
                width="190"
                height="44"
                rx="10"
                fill="#090A0D"
                stroke="#1F2430"
                strokeWidth="1.5"
              />
              <text
                x={boxX + 95}
                y={node.y + 4}
                textAnchor="middle"
                fill="#F8FAFC"
                fontSize="12"
                fontFamily="DM Sans, sans-serif"
                fontWeight="500"
              >
                {node.label}
              </text>
            </g>
          );
        })}

        {/* Central AptiNexus Node */}
        <rect
          x="318"
          y="113"
          width="124"
          height="84"
          rx="16"
          fill="#090A0D"
          stroke="#38BDF8"
          strokeWidth="2"
        />
        <text
          x="380"
          y="151"
          textAnchor="middle"
          fill="#38BDF8"
          fontSize="11"
          fontFamily="JetBrains Mono, monospace"
        >
          ECOSYSTEM
        </text>
        <text
          x="380"
          y="172"
          textAnchor="middle"
          fill="#F8FAFC"
          fontSize="15"
          fontFamily="Sora, sans-serif"
          fontWeight="700"
        >
          AptiNexus
        </text>
      </svg>
    </div>
  );
}

const GRID_STAGES = [
  { title: 'Sensors', sub: 'Tilt · Vibration · V / I', x: 20 },
  { title: 'ESP32', sub: 'Edge Controller', x: 162 },
  { title: 'Wi-Fi / LoRa', sub: 'Field Telemetry', x: 304 },
  { title: 'MQTT', sub: 'Message Broker', x: 446 },
  { title: 'FastAPI + ML', sub: 'Fault Analysis', x: 588 },
  { title: 'Dashboard', sub: 'Monitoring + Alerts', x: 730 },
];

const HEALTH_STATES = [
  {
    label: 'Optimal Condition',
    note: 'Structural and electrical telemetry within expected operating profile.',
    dotClass: 'bg-emerald-400',
    borderClass: 'border-emerald-500/30',
  },
  {
    label: 'Attention Recommended',
    note: 'Subtle anomaly detected; scheduled preventive review advised.',
    dotClass: 'bg-amber-400',
    borderClass: 'border-amber-500/30',
  },
  {
    label: 'Inspection Required',
    note: 'Potential structural tilt or electrical fault flagged for instant alert.',
    dotClass: 'bg-rose-400',
    borderClass: 'border-rose-500/30',
  },
];

export function GridSentrixArchitectureDiagram() {
  const prefersReducedMotion = usePrefersReducedMotion();

  return (
    <div className="space-y-8">
      <div className="rounded-2xl border border-[var(--border-dark)] bg-[var(--surface-dark)] p-4 sm:p-8">
        <div className="mb-4 flex items-center justify-between">
          <span className="font-mono text-xs uppercase tracking-[0.16em] text-[var(--accent-dark)]">
            End-to-End Telemetry Pipeline
          </span>
          <span className="font-mono text-xs text-[var(--text-dark-muted)]">
            GridSentrix Architecture
          </span>
        </div>

        <div className="overflow-x-auto">
          <svg
            viewBox="0 0 870 140"
            className="h-auto min-w-[680px] w-full"
            fill="none"
            role="img"
            aria-label="GridSentrix architecture flow from Sensors to ESP32, Wi-Fi or LoRa, MQTT, FastAPI and ML backend, and Dashboard with Alerts"
          >
            {GRID_STAGES.slice(0, -1).map((stage, idx) => {
              const x1 = stage.x + 120;
              const x2 = GRID_STAGES[idx + 1].x;
              return (
                <motion.path
                  key={stage.title}
                  d={`M ${x1} 70 L ${x2} 70`}
                  stroke="#38BDF8"
                  strokeWidth="1.5"
                  strokeDasharray="4 3"
                  initial={prefersReducedMotion ? { pathLength: 1 } : { pathLength: 0 }}
                  whileInView={{ pathLength: 1 }}
                  viewport={{ once: true, amount: 0.1 }}
                  transition={{
                    duration: prefersReducedMotion ? 0 : 0.45,
                    delay: prefersReducedMotion ? 0 : idx * 0.12,
                  }}
                />
              );
            })}

            {GRID_STAGES.map((stage) => (
              <g key={stage.title}>
                <rect
                  x={stage.x}
                  y="32"
                  width="120"
                  height="76"
                  rx="12"
                  fill="#090A0D"
                  stroke="#1F2430"
                  strokeWidth="1.5"
                />
                <text
                  x={stage.x + 60}
                  y="64"
                  textAnchor="middle"
                  fill="#F8FAFC"
                  fontSize="12"
                  fontFamily="Sora, sans-serif"
                  fontWeight="600"
                >
                  {stage.title}
                </text>
                <text
                  x={stage.x + 60}
                  y="84"
                  textAnchor="middle"
                  fill="#9CA3AF"
                  fontSize="9.5"
                  fontFamily="JetBrains Mono, monospace"
                >
                  {stage.sub}
                </text>
              </g>
            ))}
          </svg>
        </div>
      </div>

      {/* Qualitative Smart Pole Health Index (labels only, NO numbers or percentages) */}
      <div className="rounded-2xl border border-[var(--border-dark)] bg-[var(--surface-dark)] p-6 sm:p-8">
        <div className="mb-5 space-y-1">
          <span className="font-mono text-xs uppercase tracking-[0.16em] text-[var(--accent-dark)]">
            Qualitative Classification
          </span>
          <h3 className="font-display text-xl font-semibold text-[var(--text-dark-primary)]">
            Smart Pole Health Index
          </h3>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {HEALTH_STATES.map((state) => (
            <div
              key={state.label}
              className={`rounded-xl border ${state.borderClass} bg-[var(--bg-dark)] p-4`}
            >
              <div className="flex items-center gap-2.5">
                <span className={`h-2.5 w-2.5 rounded-full ${state.dotClass}`} />
                <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--text-dark-primary)]">
                  {state.label}
                </span>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-[var(--text-dark-muted)]">
                {state.note}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
