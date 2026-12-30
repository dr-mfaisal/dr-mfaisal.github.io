import { Collection, games, lectures, practice, LightsOut, SortingGame, MiniLecture, Question } from "./collection.jsx";
import { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import { quantumSettings } from "./settings.js";
import { firstChallenge, modes, nextChallenge, rememberChallenge, circuitProbability } from "./challenges.js";
import { bfs, classify, isSame, keyOf, locate, neighbors, sampleOnes } from "./logic.js";

function DynamicActivity({ type, label, Activity }) {
  const [challenge, setChallenge] = useState(() => firstChallenge(type));
  const key = modes[type].key(challenge);
  useEffect(() => rememberChallenge(type, challenge), [type, challenge]);
  return <>
    <div className="lab-controls lab-next"><button type="button" onClick={() => setChallenge(nextChallenge(type, key))}>{label}</button></div>
    <Activity key={key} challenge={challenge} />
  </>;
}

function SearchGame({ challenge: puzzle }) {
  const start = locate(puzzle, "S"), goal = locate(puzzle, "G");
  const best = bfs(puzzle, start, goal);
  const marks = new Set(best?.slice(1).map(keyOf) ?? []);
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
function NearestNeighbor({ challenge: classifier }) {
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
function QuantumPractice({ challenge }) {
  const [guess, setGuess] = useState(null);
  const [tally, setTally] = useState(null);
  const {initial,gates} = challenge;
  const probability = circuitProbability(initial,gates);
  return <div className="lab-card">
    <p><strong>Starting state:</strong> |{initial}⟩ · <strong>Apply in order:</strong> {Array.from(gates).join(" → ")}</p>
    <p>What is the chance of measuring 1?</p>
    <div className="lab-controls">
      {[0,0.5,1].map(value => <button type="button" key={value} aria-pressed={guess===value} onClick={() => setGuess(value)}>{100*value}%</button>)}
    </div>
    <p className="lab-status" role="status">{guess!==null ? (guess===probability ? "Correct. " : "Not quite. ") + "The calculated probability of 1 is " + (100*probability) + "%." : ""}</p>
    <div className="lab-controls">
      <button type="button" disabled={guess===null} onClick={() => setTally(sampleOnes(probability,1))}>Measure once</button>
      <button type="button" disabled={guess===null} onClick={() => setTally({ ones: sampleOnes(probability,quantumSettings.batchSize), size:quantumSettings.batchSize })}>Run {quantumSettings.batchSize} trials</button>
    </div>
    <p className="lab-status" role="status">{tally===null ? "Make a prediction first. Each trial prepares a fresh simulated qubit." : typeof tally==="number" ? "Measured "+tally+"." : `${tally.size-tally.ones} outcome 0, ${tally.ones} outcome 1.`}</p>
  </div>;
}
const gameActivities = {
  maze: <DynamicActivity type="maze" label="New maze" Activity={SearchGame} />,
  lights: <LightsOut />,
  sorting: <SortingGame />
};
const practiceActivities = {
  classifier: <DynamicActivity type="classifier" label="New classification question" Activity={NearestNeighbor} />,
  quantum: <DynamicActivity type="quantum" label="New quantum challenge" Activity={QuantumPractice} />
};
const roots = {
  "games-app": <Collection name="game" entries={games} renderEntry={entry=>gameActivities[entry.id]} />,
  "lectures-app": <Collection name="lesson" entries={lectures} renderEntry={entry=><MiniLecture entry={entry} />} />,
  "practice-app": <Collection name="practice activity" entries={practice} renderEntry={entry=>practiceActivities[entry.id] ?? <Question entry={entry} />} />
};
for (const [id, element] of Object.entries(roots)) {
  const mount = document.getElementById(id);
  if (mount) createRoot(mount).render(element);
}
