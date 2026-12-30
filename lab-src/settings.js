// Edit the map and lesson examples here; run npm run build when finished.
// Use one S (start), one G (goal), # (walls), and . (walkable cells).
export const puzzle = [
  "S.#..",
  "..#.#",
  "#...#",
  "..#..",
  "....G"
];
export const classifier = {
  query: { x: 3, y: 2 },
  examples: [
    { x: 0, y: 1, label: "A" },
    { x: 1, y: 0, label: "A" },
    { x: 4, y: 2, label: "B" },
    { x: 5, y: 4, label: "B" }
  ]
};
export const quantumSettings = { batchSize: 100 };

