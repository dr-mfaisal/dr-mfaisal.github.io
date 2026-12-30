import test from "node:test";
import assert from "node:assert/strict";
import { puzzle, classifier } from "./settings.js";
import { bfs, classify, hadamard, locate, neighbors, probabilityOne, sampleOnes } from "./logic.js";
test("BFS finds an 8-move route on the default board", () => {
  const path=bfs(puzzle,locate(puzzle,"S"),locate(puzzle,"G"));
  assert.equal(path.length-1,8);
  for(let i=1;i<path.length;i++) assert.deepEqual(neighbors(puzzle,path[i-1]).find(n=>n.row===path[i].row && n.col===path[i].col),path[i]);
});
test("BFS detects unreachable goal", () => {
  const map=["S#G"];
  assert.equal(bfs(map,locate(map,"S"),locate(map,"G")),null);
});
test("default nearest point has label B and distance 1", () => {
  const winner=classify(classifier.query,classifier.examples);
  assert.equal(winner.label,"B");
  assert.equal(winner.squaredDistance,1);
});
test("Hadamard yields a fair measurement; two gates return to 0", () => {
  assert.ok(Math.abs(probabilityOne(hadamard([1,0]))-0.5)<1e-12);
  assert.equal(probabilityOne(hadamard(hadamard([1,0]))),0);
  assert.equal(sampleOnes(0,10,()=>0),0);
  assert.equal(sampleOnes(0.5,10,()=>0.25),10);
});

