import { useMemo } from 'react'
import { gridPaths, parseGrid } from '../art/grid.js'
import { palette } from '../art/palette.js'

/** Decorative pixel sprite as SVG, so it stays sharp at any size and in print. */
export default function Sprite({ grid, scale = 3, className }) {
  const paths = useMemo(() => Object.entries(gridPaths(grid)), [grid])
  const rows = parseGrid(grid)
  const [w, h] = [rows[0].length, rows.length]
  return (
    <svg className={className} width={w * scale} height={h * scale} viewBox={`0 0 ${w} ${h}`} shapeRendering="crispEdges" aria-hidden="true">
      {paths.map(([letter, d]) => <path key={letter} d={d} fill={palette[letter]} />)}
    </svg>
  )
}
