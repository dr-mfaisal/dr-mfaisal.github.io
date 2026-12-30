import { useEffect, useId, useState } from "react";
import { chooseDifferent, games, lectures, practice } from "./library.js";
import { flip, inversions, lightBoard, lightsPresets, sortPresets, swapNeighbors } from "./extra-games.js";

function getFeatured(collection, name) {
  let last;
  try { last=sessionStorage.getItem("lab-featured-"+name); } catch { /* Optional storage. */ }
  return chooseDifferent(collection,last);
}
export function Collection({ name, entries, renderEntry }) {
  const id=useId();
  const [entry,setEntry]=useState(()=>getFeatured(entries,name));
  useEffect(() => {
    try { sessionStorage.setItem("lab-featured-"+name,entry.id); } catch { /* Optional storage. */ }
  },[name,entry.id]);
  return <>
    <div className="lab-controls lab-collection">
      <label htmlFor={id}>Choose {name}</label>
      <select id={id} value={entry.id} onChange={e=>setEntry(entries.find(item=>item.id===e.target.value))}>
        {entries.map(item=><option value={item.id} key={item.id}>{item.title}</option>)}
      </select>
      <button type="button" disabled={entries.length<2} onClick={()=>setEntry(current=>chooseDifferent(entries,current.id))}>Try a different {name}</button>
    </div>
    <p className="lab-selection" role="status">Showing: {entry.title} · {entry.topic}</p>
    <div key={entry.id}>
      <h3>{entry.title}</h3>
      <p>{entry.description}</p>
      {renderEntry(entry)}
    </div>
  </>;
}

function usePreset(presets) {
  const [index,setIndex]=useState(()=>Math.floor(Math.random()*presets.length));
  return [presets[index],()=>setIndex(i=>(i+1)%presets.length)];
}
function LightsPuzzle({ preset, next }) {
  const start=lightBoard(preset);
  const [board,setBoard]=useState(start);
  const [moves,setMoves]=useState(0);
  const [hint,setHint]=useState(false);
  const remaining=board.filter(Boolean).length;
  function turn(i) {
    if(!remaining)return;
    setBoard(previous=>flip(previous,i));setMoves(n=>n+1);setHint(false);
  }
  return <div className="lab-card">
    <div className="lab-board lab-lights" style={{"--lab-size":3}} role="group" aria-label="Lights Out board">
      {board.map((lit,i)=><button key={i} type="button" aria-pressed={lit} aria-disabled={!remaining}
        aria-label={`Light at row ${1+Math.floor(i/3)}, column ${1+i%3}`} data-tile={lit?"player":"open"} onClick={()=>turn(i)}>{lit?"On":"Off"}</button>)}
    </div>
    <p className="lab-status" role="status">{remaining? `${remaining} lights on · ${moves} moves` : `All lights are off! Solved in ${moves} moves.`}</p>
    <div className="lab-controls">
      <button type="button" onClick={()=>{setBoard(start);setMoves(0);setHint(false)}}>Reset lights</button>
      <button type="button" onClick={next}>New light board</button>
      <button type="button" aria-expanded={hint} onClick={()=>setHint(!hint)}>{hint?"Hide clue":"Show clue"}</button>
    </div>
    {hint && <p className="lab-explain" role="status">From the starting board, press row {1+Math.floor(preset[0]/3)}, column {1+preset[0]%3} as one move of a solution. Pressing the same switch twice cancels its effect.</p>}
  </div>;
}
export function LightsOut() {
  const [preset,next]=usePreset(lightsPresets);
  return <LightsPuzzle preset={preset} key={preset.join()} next={next} />;
}
function SortingPuzzle({ preset,next }) {
  const [items,setItems]=useState(preset);
  const [moves,setMoves]=useState(0);
  const ideal=inversions(preset), remaining=inversions(items);
  return <div className="lab-card">
    <ol className="lab-sequence" aria-label="Current number order">{items.map(v=><li key={v}>{v}</li>)}</ol>
    <div className="lab-controls" aria-label="Swap an adjacent pair" role="group">
      {items.slice(0,-1).map((v,i)=><button type="button" key={i} disabled={!remaining} onClick={()=>{
        setItems(current=>swapNeighbors(current,i));setMoves(n=>n+1);
      }}>Swap {v} and {items[i+1]}</button>)}
    </div>
    <p className="lab-status" role="status">{remaining ? `${moves} swaps · ${remaining} out-of-order pairs remain.` : `Sorted in ${moves} swaps. ${moves===ideal?"You matched the minimum.":`The minimum was ${ideal}.`}`}</p>
    <div className="lab-controls">
      <button type="button" onClick={()=>{setItems(preset);setMoves(0)}}>Reset numbers</button>
      <button type="button" onClick={next}>New number sequence</button>
    </div>
  </div>;
}
export function SortingGame() {
  const [preset,next]=usePreset(sortPresets);
  return <SortingPuzzle preset={preset} key={preset.join()} next={next} />;
}
export function MiniLecture({ entry }) {
  return <div className="lab-card">
    <h4>Worked example</h4><p>{entry.example}</p>
    <p><strong>Takeaway:</strong> {entry.takeaway}</p>
  </div>;
}
export function Question({ entry }) {
  const [answer,setAnswer]=useState(null);
  return <div className="lab-card">
    <p><strong>{entry.question}</strong></p>
    <div className="lab-controls">
      {entry.options.map((option,i)=><button type="button" key={option} aria-pressed={answer===i} onClick={()=>setAnswer(i)}>{option}</button>)}
    </div>
    <p className="lab-status" role="status">{answer!==null && (answer===entry.answer?"Correct. ":"Not quite. ")+entry.explanation}</p>
  </div>;
}
export { games, lectures, practice };

