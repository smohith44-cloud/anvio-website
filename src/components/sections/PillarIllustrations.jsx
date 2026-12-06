import { motion } from 'framer-motion';
import { useMotionControl } from '../../hooks/useMotionControl';

export function SoftwareIllustration() {
  const { paused: reduced } = useMotionControl();
  const lines = [
    { y: 88, w: 120, delay: 0 },
    { y: 112, w: 156, delay: 0.35 },
    { y: 136, w: 98, delay: 0.7 },
    { y: 160, w: 142, delay: 1.05 },
    { y: 184, w: 84, delay: 1.4 },
  ];

  return (
    <svg viewBox="0 0 420 260" className="h-auto w-full" fill="none" aria-hidden="true">
      {/* Browser / Code Window */}
      <rect x="26" y="26" width="248" height="206" rx="10" fill="#0A1020" stroke="#38BDF8" strokeOpacity="0.35" strokeWidth="1.2" />
      <line x1="26" y1="56" x2="274" y2="56" stroke="#38BDF8" strokeOpacity="0.2" strokeWidth="1" />
      <circle cx="44" cy="41" r="3" fill="#38BDF8" fillOpacity="0.45" />
      <circle cx="56" cy="41" r="3" fill="#38BDF8" fillOpacity="0.3" />
      <circle cx="68" cy="41" r="3" fill="#38BDF8" fillOpacity="0.2" />

      {/* Typing Code Lines */}
      {lines.map((line, i) => (
        <motion.rect
          key={line.y}
          x="46"
          y={line.y}
          width={line.w}
          height="6"
          rx="3"
          fill="#38BDF8"
          fillOpacity={i === 1 || i === 3 ? '0.45' : '0.28'}
          initial={reduced ? { scaleX: 1, opacity: 1 } : { scaleX: 0, opacity: 0.3 }}
          animate={reduced ? { scaleX: 1 } : { scaleX: [0, 1, 1, 0], opacity: [0.3, 1, 1, 0.3] }}
          transition={
            reduced
              ? undefined
              : {
                  duration: 5.2,
                  delay: line.delay,
                  repeat: Infinity,
                  times: [0, 0.25, 0.85, 1],
                }
          }
          style={{ transformOrigin: `46px ${line.y}px` }}
        />
      ))}

      {/* Blinking Caret */}
      <motion.rect
        x="138"
        y="181"
        width="2"
        height="12"
        fill="#38BDF8"
        animate={reduced ? { opacity: 1 } : { opacity: [1, 0, 1] }}
        transition={reduced ? undefined : { duration: 1.1, repeat: Infinity }}
      />

      {/* Sliding UI Card */}
      <motion.g
        animate={reduced ? { x: 0, opacity: 1 } : { x: [14, 0, 0, 14], opacity: [0.4, 1, 1, 0.4] }}
        transition={reduced ? undefined : { duration: 5.2, repeat: Infinity, times: [0, 0.25, 0.85, 1] }}
      >
        <rect x="242" y="76" width="152" height="126" rx="10" fill="#111B2E" stroke="#38BDF8" strokeOpacity="0.5" strokeWidth="1.2" />
        <rect x="260" y="96" width="56" height="8" rx="4" fill="#38BDF8" fillOpacity="0.6" />
        <rect x="260" y="116" width="116" height="36" rx="6" fill="#0A1020" stroke="#38BDF8" strokeOpacity="0.25" />
        <rect x="260" y="166" width="76" height="16" rx="4" fill="#38BDF8" fillOpacity="0.25" />
      </motion.g>
    </svg>
  );
}

export function HardwareIllustration() {
  const { paused: reduced } = useMotionControl();
  const traces = [
    { d: 'M 156 105 H 92 L 66 78', dotX: [156, 92, 66], dotY: [105, 105, 78], delay: 0 },
    { d: 'M 156 155 H 88 L 62 184', dotX: [156, 88, 62], dotY: [155, 155, 184], delay: 1.2 },
    { d: 'M 264 105 H 328 L 356 76', dotX: [264, 328, 356], dotY: [105, 105, 76], delay: 0.6 },
    { d: 'M 264 155 H 332 L 358 184', dotX: [264, 332, 358], dotY: [155, 155, 184], delay: 1.8 },
  ];

  return (
    <svg viewBox="0 0 420 260" className="h-auto w-full" fill="none" aria-hidden="true">
      {/* PCB Outline */}
      <rect x="34" y="34" width="352" height="192" rx="12" fill="#0A1020" stroke="#38BDF8" strokeOpacity="0.25" strokeWidth="1" />
      {/* Central Chip */}
      <rect x="156" y="76" width="108" height="108" rx="10" fill="#111B2E" stroke="#38BDF8" strokeOpacity="0.55" strokeWidth="1.4" />
      <rect x="180" y="100" width="60" height="60" rx="6" stroke="#38BDF8" strokeOpacity="0.3" strokeWidth="1" />

      {/* Pins */}
      {[92, 118, 142, 168].map((py) => (
        <g key={py} stroke="#38BDF8" strokeOpacity="0.45" strokeWidth="1.5">
          <line x1="146" y1={py} x2="156" y2={py} />
          <line x1="264" y1={py} x2="274" y2={py} />
        </g>
      ))}

      {/* Right-angle traces + pads + travelling signal dots */}
      {traces.map((t, i) => (
        <g key={i}>
          <path d={t.d} stroke="#38BDF8" strokeOpacity="0.32" strokeWidth="1.2" />
          <circle cx={t.dotX[2]} cy={t.dotY[2]} r="4" fill="#0A1020" stroke="#38BDF8" strokeOpacity="0.55" strokeWidth="1.2" />
          {!reduced && (
            <motion.circle
              r="3"
              fill="#38BDF8"
              animate={{ cx: t.dotX, cy: t.dotY, opacity: [0, 1, 1, 0] }}
              transition={{ duration: 3.4, delay: t.delay, repeat: Infinity, ease: 'linear' }}
            />
          )}
        </g>
      ))}
    </svg>
  );
}

export function AiIllustration() {
  const { paused: reduced } = useMotionControl();
  const nodes = [
    { x: 74, y: 74 }, { x: 74, y: 130 }, { x: 74, y: 186 },
    { x: 162, y: 58 }, { x: 162, y: 112 }, { x: 162, y: 166 }, { x: 162, y: 210 },
    { x: 258, y: 74 }, { x: 258, y: 130 }, { x: 258, y: 186 },
    { x: 344, y: 102 }, { x: 344, y: 158 },
  ];
  const links = [
    [0, 3], [0, 4], [1, 4], [1, 5], [2, 5], [2, 6],
    [3, 7], [4, 7], [4, 8], [5, 8], [5, 9], [6, 9],
    [7, 10], [8, 10], [8, 11], [9, 11],
  ];
  const pulseLinks = [links[1], links[8], links[13]];

  return (
    <svg viewBox="0 0 420 260" className="h-auto w-full" fill="none" aria-hidden="true">
      {links.map(([a, b], i) => (
        <line
          key={i}
          x1={nodes[a].x}
          y1={nodes[a].y}
          x2={nodes[b].x}
          y2={nodes[b].y}
          stroke="#38BDF8"
          strokeOpacity="0.22"
          strokeWidth="1"
        />
      ))}

      {!reduced &&
        pulseLinks.map(([a, b], idx) => (
          <motion.circle
            key={idx}
            r="3"
            fill="#38BDF8"
            animate={{
              cx: [nodes[a].x, nodes[b].x],
              cy: [nodes[a].y, nodes[b].y],
              opacity: [0, 1, 0],
            }}
            transition={{ duration: 2.8, delay: idx * 0.9, repeat: Infinity, ease: 'easeInOut' }}
          />
        ))}

      {nodes.map((n, i) => (
        <circle
          key={i}
          cx={n.x}
          cy={n.y}
          r={i >= 7 && i <= 9 ? 6 : 4.5}
          fill="#0A1020"
          stroke="#38BDF8"
          strokeOpacity={i >= 7 && i <= 9 ? '0.75' : '0.45'}
          strokeWidth="1.4"
        />
      ))}
    </svg>
  );
}

export function MentorshipIllustration() {
  const { paused: reduced } = useMotionControl();

  return (
    <svg viewBox="0 0 260 110" className="h-auto w-full max-w-[240px]" fill="none" aria-hidden="true">
      {/* Rising step line */}
      <motion.path
        d="M 32 82 H 84 V 58 H 140 V 36 H 220"
        stroke="#F5A524"
        strokeOpacity="0.55"
        strokeWidth="1.5"
        initial={reduced ? { pathLength: 1 } : { pathLength: 0.25 }}
        animate={reduced ? { pathLength: 1 } : { pathLength: [0.25, 1, 1] }}
        transition={reduced ? undefined : { duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
      />
      <circle cx="32" cy="82" r="6" fill="#0A1020" stroke="#F5A524" strokeWidth="1.6" />
      <circle cx="220" cy="36" r="7" fill="#0A1020" stroke="#F5A524" strokeWidth="1.6" />
      {!reduced && (
        <motion.circle
          r="3"
          fill="#F5A524"
          animate={{ cx: [32, 84, 84, 140, 140, 220], cy: [82, 82, 58, 58, 36, 36], opacity: [0, 1, 1, 1, 1, 0] }}
          transition={{ duration: 4.5, repeat: Infinity, ease: 'linear' }}
        />
      )}
    </svg>
  );
}
