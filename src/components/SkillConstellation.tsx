import { useMemo, useRef, useState } from 'react'
import { skillGroups } from '@/data/skills'

const WIDTH = 960
const HEIGHT = 500
const CENTERS = [
  { x: 200, y: 250 },
  { x: 480, y: 245 },
  { x: 760, y: 255 },
]

/* Theme-aware so the graph stays legible on the light cream background. */
const ACCENT: Record<string, string> = {
  lime: 'rgb(var(--accent))',
  coral: 'rgb(var(--coral))',
  paper: 'rgb(var(--fg))',
}

type Node = {
  id: string
  label: string
  group: number
  x: number
  y: number
  accent: string
}

const nodes: Node[] = skillGroups.flatMap((group, gi) =>
  group.items.map((item, i) => {
    const angle = (i / group.items.length) * Math.PI * 2 - Math.PI / 2 + gi * 0.55
    const radius = 104 + (i % 2) * 40
    return {
      id: `${group.label}-${item}`,
      label: item,
      group: gi,
      x: CENTERS[gi].x + Math.cos(angle) * radius * 1.16,
      y: CENTERS[gi].y + Math.sin(angle) * radius * 0.8,
      accent: ACCENT[group.accent],
    }
  }),
)

/** Ring edges inside each cluster, plus a spoke to the cluster hub. */
const edges = skillGroups.flatMap((group, gi) =>
  group.items.flatMap((_, i) => {
    const from = nodes[gi * group.items.length + i]
    const next = nodes[gi * group.items.length + ((i + 1) % group.items.length)]
    return [
      { id: `${gi}-ring-${i}`, a: from, b: next, hub: false },
      { id: `${gi}-spoke-${i}`, a: from, b: { ...CENTERS[gi], id: `hub-${gi}` } as Node, hub: true },
    ]
  }),
)

/**
 * Skill constellation: clusters of nodes wired to a hub, highlighting on hover
 * or focus. Falls back to plain chips on small screens.
 */
export function SkillConstellation() {
  const [hovered, setHovered] = useState<string | null>(null)
  const groupRef = useRef<SVGGElement>(null)
  const hoveredGroup = useMemo(
    () => (hovered ? nodes.find((node) => node.id === hovered)?.group ?? null : null),
    [hovered],
  )

  const onMove = (event: React.MouseEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect()
    const x = (event.clientX - rect.left) / rect.width - 0.5
    const y = (event.clientY - rect.top) / rect.height - 0.5
    if (groupRef.current) {
      groupRef.current.style.transform = `translate(${x * 14}px, ${y * 10}px)`
    }
  }

  return (
    <>
      <div
        className="relative hidden md:block"
        onMouseMove={onMove}
        onMouseLeave={() => {
          setHovered(null)
          if (groupRef.current) groupRef.current.style.transform = 'translate(0,0)'
        }}
      >
        <svg
          viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
          className="w-full"
          role="img"
          aria-label="Skill constellation grouped by languages, data and machine learning, and web tools"
        >
          <g ref={groupRef} style={{ transition: 'transform 500ms cubic-bezier(0.22,1,0.36,1)' }}>
            {edges.map((edge) => {
              const active =
                !hovered ||
                (hoveredGroup === edge.a.group &&
                  ('group' in edge.b ? edge.b.group === edge.a.group : true))
              return (
                <line
                  key={edge.id}
                  x1={edge.a.x}
                  y1={edge.a.y}
                  x2={edge.b.x}
                  y2={edge.b.y}
                  style={{
                    stroke: hovered && active ? 'rgb(var(--accent))' : 'rgb(var(--fg) / 0.2)',
                    strokeWidth: hovered && active ? 1.1 : 0.7,
                    opacity: edge.hub ? 0.55 : 1,
                    transition: 'stroke 300ms ease, opacity 300ms ease',
                  }}
                />
              )
            })}

            {CENTERS.map((center, gi) => (
              <g key={`hub-${gi}`}>
                <circle
                  cx={center.x}
                  cy={center.y}
                  r={hoveredGroup === gi ? 5 : 3}
                  opacity={0.9}
                  style={{
                    fill: ACCENT[skillGroups[gi].accent],
                    transition: 'r 300ms ease',
                  }}
                />
                <text
                  x={center.x}
                  y={center.y - 18}
                  textAnchor="middle"
                  className="font-mono uppercase"
                  fontSize={9}
                  letterSpacing={3}
                  style={{ fill: 'rgb(var(--fg) / 0.45)' }}
                >
                  {skillGroups[gi].label}
                </text>
              </g>
            ))}

            {nodes.map((node) => {
              const isActive = hovered === node.id
              const inActiveGroup = hoveredGroup === null || hoveredGroup === node.group
              return (
                <g
                  key={node.id}
                  tabIndex={0}
                  role="button"
                  aria-label={`${node.label}, ${skillGroups[node.group].label}`}
                  onMouseEnter={() => setHovered(node.id)}
                  onFocus={() => setHovered(node.id)}
                  onBlur={() => setHovered(null)}
                  onMouseLeave={() => setHovered(null)}
                  style={{ cursor: 'pointer', outline: 'none' }}
                >
                  <circle
                    cx={node.x}
                    cy={node.y}
                    r={isActive ? 7 : 4}
                    strokeWidth={isActive ? 2 : 1.2}
                    opacity={inActiveGroup ? 1 : 0.3}
                    style={{
                      stroke: node.accent,
                      fill: isActive ? node.accent : 'rgb(var(--bg))',
                      transition:
                        'r 250ms ease, opacity 250ms ease, fill 250ms ease, stroke 250ms ease',
                    }}
                  />
                  <circle cx={node.x} cy={node.y} r={16} fill="transparent" />
                  <text
                    x={node.x}
                    y={node.y + 20}
                    textAnchor="middle"
                    fontSize={10}
                    className="font-mono"
                    opacity={inActiveGroup ? 1 : 0.3}
                    style={{
                      fill: isActive ? node.accent : 'rgb(var(--fg) / 0.68)',
                      transition: 'fill 250ms ease, opacity 250ms ease',
                    }}
                  >
                    {node.label}
                  </text>
                </g>
              )
            })}
          </g>
        </svg>
      </div>

      <div className="grid grid-cols-2 gap-2 md:hidden">
        {skillGroups.map((group) => (
          <div key={group.label} className="rounded-xl border border-line/10 bg-surface/40 p-3">
            <p className="mb-2 font-mono text-[9px] uppercase tracking-[0.18em] text-lime">
              {group.label}
            </p>
            <ul className="space-y-1">
              {group.items.map((item) => (
                <li key={item} className="text-[11px] text-ink/70">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </>
  )
}
