/** Splits a text sprite into rows, ignoring the blank first line. */
export const parseGrid = (grid) => grid.trim().split('\n')

/** Groups a grid into one SVG path per letter, merging horizontal runs. */
export function gridPaths(grid) {
  const paths = {}
  parseGrid(grid).forEach((row, y) => {
    for (const run of row.matchAll(/([^.])\1*/g)) {
      const [pixels] = run
      paths[pixels[0]] = (paths[pixels[0]] ?? '') + `M${run.index} ${y}h${pixels.length}v1h-${pixels.length}z`
    }
  })
  return paths
}
