import { useState } from "react";
import { createRoot } from "react-dom/client";
import { puzzle, classifier, quantumSettings } from "./settings.js";
import { bfs, classify, hadamard, isSame, keyOf, locate, neighbors, probabilityOne, sampleOnes } from "./logic.js";

const start = locate(puzzle, "S"), goal = locate(puzzle, "G");
const best = bfs(puzzle, start, goal);
const marks = new Set(best?.slice(1).map(keyOf) ?? []);

function SearchGame() {
  const [route, setRoute] = useState([start]);
  const [showHint, setHint] = useState(false);
  const current = route.at(-1), moves = route.length - 1, solved = isSame(current, goal);
  const legal = new Set(neighbors(puzzle,current).map(keyOf));
  const visited = new Set(route.map(keyOf));
  function move(position) {
    setRoute(previous => {
      const last = previous.at(-1);
      if (isSame(last, goal) || !neighbors(puzzle,last).some(n => isSame(n,position))) return previous;
      return [...previous,position];
    });
  }
  const result = solved ? ((moves === best?.length-1) ? `Goal reached in ${moves} moves. You matched BFS!` :
    `Goal reached in ${moves} moves. BFS found a ${best?.length-1}-move route.`) :
    `Row ${current.row+1}, column ${current.col+1}. Moves: ${moves}.`;
  return <div className="lab-card">
    <p id="board-guide">Click or tab to an open neighboring square and press Enter. Use Undo if you reach a dead end. A dashed outline marks the example BFS route when enabled.</p>
    <div className="lab-board" style={{"--lab-size": puzzle[0].length}} role="group" aria-label="Search puzzle board" aria-describedby="board-guide">
      {puzzle.flatMap((line, row) => [...line].map((ch, col) => {
        const pos={row,col}, key=keyOf(pos), here=isSame(pos,current), valid=!solved && legal.has(key);
        const tile=here ? "player" : ch==="#" ? "wall" : "open";
        const label=here ? "your position" : ch==="#" ? "wall" : ch==="S" ? "start" : ch==="G" ? "goal" : visited.has(key) ? "visited" : "open";
        const mark=here ? "●" : ch==="#" ? "×" : ch==="S" || ch==="G" ? ch : visited.has(key) ? "·" : "";
        return <button key={key} type="button" aria-disabled={!valid} data-tile={tile} data-valid={valid}
          data-hint={showHint && marks.has(key) && !here} onClick={() => valid && move(pos)}
          aria-label={`Row ${row+1}, column ${col+1}: ${label}${valid ? ", available move" : ""}`}>{mark}</button>;
      }))}
    </div>
    <div className="lab-controls">
      <button type="button" onClick={() => setRoute([start])}>Reset</button>
      <button type="button" onClick={() => setRoute(previous => previous.length > 1 ? previous.slice(0,-1) : previous)} disabled={!moves}>Undo</button>
      <button type="button" aria-pressed={showHint} onClick={() => setHint(!showHint)}>{showHint ? "Hide BFS route" : "Show BFS route"}</button>
    </div>
    <p className="lab-status" role="status">{result}{showHint ? (best ? ` The highlighted BFS route takes ${best.length-1} moves.` : " BFS could not reach the goal.") : ""}</p>
  </div>;
}
function NearestNeighbor() {
  const [choice, setChoice] = useState("");
  const {query,examples} = classifier;
  const closest = classify(query,examples);
  const labels = [...new Set(examples.map(x => x.label))];
  return <div className="lab-card">
    <p><strong>What label should the point ({query.x}, {query.y}) get?</strong></p>
    <ul className="lab-samples" aria-label="Labeled examples">
      {examples.map(e => <li key={`${e.x}-${e.y}`}>{e.label}: ({e.x}, {e.y})</li>)}
    </ul>
    <div className="lab-controls">
      {labels.map(l => <button type="button" key={l} aria-pressed={choice===l} onClick={() => setChoice(l)}>Class {l}</button>)}
      <button type="button" onClick={() => setChoice("")} disabled={!choice}>Clear</button>
    </div>
    <p className="lab-status" role="status">{choice && `${choice===closest.label ? "Correct." : "Not quite."} The nearest point is (${closest.x}, ${closest.y}), at distance ${Math.sqrt(closest.squaredDistance).toFixed(2)}. Its label is ${closest.label}.`}</p>
  </div>;
}
function QuantumPractice() {
  const [gates, setGates] = useState(0);
  const [tally, setTally] = useState(null);
  const prob = probabilityOne(gates % 2 ? hadamard([1,0]) : [1,0]);
  function measure(count) {
    const ones = sampleOnes(prob,count);
    setTally({ones,zeros:count-ones,count});
  }
  return <div className="lab-card">
    <p><strong>Starting state:</strong> |0⟩ · Hadamard gates applied: {gates}</p>
    <div className="lab-tally"><span>P(0) = {Math.round((1-prob)*100)}%</span><span>P(1) = {Math.round(prob*100)}%</span></div>
    <p className="lab-explain">Each trial prepares a fresh qubit with the same gates, then measures it once. These are classical simulations, not a connection to quantum hardware.</p>
    <div className="lab-controls">
      <button type="button" onClick={() => {setGates(n=>n+1);setTally(null)}}>Apply Hadamard</button>
      <button type="button" onClick={() => measure(1)}>Measure once</button>
      <button type="button" onClick={() => measure(quantumSettings.batchSize)}>Run {quantumSettings.batchSize} trials</button>
      <button type="button" onClick={() => {setGates(0);setTally(null)}}>Reset</button>
    </div>
    <p className="lab-status" role="status">{tally ? `Latest ${tally.count === 1 ? "trial" : "batch"}: ${tally.zeros} outcome 0, ${tally.ones} outcome 1.` : `Configured probability of 1: ${Math.round(prob*100)}%.`}</p>
  </div>;
}
const apps = { "search-app": SearchGame, "classification-app": NearestNeighbor, "quantum-app": QuantumPractice };
for (const [id, Component] of Object.entries(apps)) {
  const element = document.getElementById(id);
  if (element) createRoot(element).render(<Component />);
}

