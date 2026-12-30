// Pure functions used by the three interactive examples.
export const isSame = (a, b) => a != null && b != null && a.row === b.row && a.col === b.col;
export const keyOf = ({row, col}) => `${row},${col}`;
export function locate(map, marker) {
  const row = map.findIndex(line => line.includes(marker));
  if (row === -1) throw Error(`The map has no ${marker} marker.`);
  return { row, col: map[row].indexOf(marker) };
}
export function neighbors(map, position) {
  const { row, col } = position;
  return [[row-1,col],[row,col+1],[row+1,col],[row,col-1]]
    .filter(([r,c]) => r >= 0 && r < map.length && c >= 0 && c < map[r].length && map[r][c] !== "#")
    .map(([row,col]) => ({row,col}));
}
export function bfs(map, start, goal) {
  const paths = [[start]], visited = new Set([keyOf(start)]);
  for (let i = 0; i < paths.length; i++) {
    const current = paths[i].at(-1);
    if (isSame(current, goal)) return paths[i];
    for (const next of neighbors(map, current)) {
      const key = keyOf(next);
      if (!visited.has(key)) {
        visited.add(key);
        paths.push([...paths[i], next]);
      }
    }
  }
  return null;
}
export function classify(query, examples) {
  const ranked = examples.map(e => ({ ...e, squaredDistance: (e.x-query.x)**2+(e.y-query.y)**2 }))
    .sort((a,b) => a.squaredDistance-b.squaredDistance);
  return ranked[0] ?? null;
}
export const hadamard = ([a,b]) => [(a+b)*Math.SQRT1_2,(a-b)*Math.SQRT1_2];
export const probabilityOne = ([,b]) => Math.max(0, Math.min(1,b*b));
export function sampleOnes(p, count, random = Math.random) {
  let ones = 0;
  for (let i = 0; i < count; i++) if (random() < p) ones += 1;
  return ones;
}

