import { motion, useReducedMotion } from 'motion/react';

interface NodePoint {
  id: string;
  cx: number;
  cy: number;
  r: number;
  warm?: boolean;
  delay: number;
}

const NODES: NodePoint[] = [
  { id: 'n1', cx: 52, cy: 64, r: 4, delay: 0 },
  { id: 'n2', cx: 168, cy: 36, r: 3.5, delay: 0.4 },
  { id: 'n3', cx: 310, cy: 58, r: 4.5, warm: true, delay: 0.8 },
  { id: 'n4', cx: 364, cy: 164, r: 4, delay: 0.2 },
  { id: 'n5', cx: 342, cy: 312, r: 3.5, delay: 0.6 },
  { id: 'n6', cx: 248, cy: 376, r: 4, warm: true, delay: 1.0 },
  { id: 'n7', cx: 88, cy: 356, r: 3.5, delay: 0.5 },
  { id: 'n8', cx: 32, cy: 224, r: 4, delay: 0.9 },
];

const EDGES: Array<[number, number]> = [
  [0, 1],
  [1, 2],
  [2, 3],
  [3, 4],
  [4, 5],
  [5, 6],
  [6, 7],
  [7, 0],
  [0, 2],
  [1, 3],
  [5, 7],
];

export function SensorNetwork() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 400 420"
      className="pointer-events-none absolute -inset-6 h-[calc(100%+3rem)] w-[calc(100%+3rem)] text-accent opacity-65"
      fill="none"
    >
      {EDGES.map(([a, b], index) => {
        const start = NODES[a];
        const end = NODES[b];
        return (
          <line
            key={`${start.id}-${end.id}`}
            x1={start.cx}
            y1={start.cy}
            x2={end.cx}
            y2={end.cy}
            stroke="currentColor"
            strokeOpacity={index % 2 === 0 ? 0.22 : 0.12}
            strokeWidth="1"
            strokeDasharray={index % 3 === 0 ? '4 4' : undefined}
          />
        );
      })}

      {NODES.map((node) => {
        const fill = node.warm ? 'var(--accent-warm)' : 'var(--accent)';
        return (
          <g key={node.id}>
            {!prefersReducedMotion && (
              <motion.circle
                cx={node.cx}
                cy={node.cy}
                r={node.r * 2.4}
                stroke={fill}
                strokeWidth="1"
                initial={{ opacity: 0.15, scale: 0.8 }}
                animate={{ opacity: [0.15, 0.45, 0.15], scale: [0.85, 1.35, 0.85] }}
                transition={{
                  duration: 3.6,
                  repeat: Infinity,
                  ease: 'easeInOut',
                  delay: node.delay,
                }}
                style={{ transformOrigin: `${node.cx}px ${node.cy}px` }}
              />
            )}
            <circle cx={node.cx} cy={node.cy} r={node.r} fill={fill} fillOpacity={0.9} />
          </g>
        );
      })}
    </svg>
  );
}
