// No network or AI service: each challenge is selected in the browser.
import { bfs, locate, classify } from "./logic.js";
import { puzzle, classifier } from "./settings.js";

export const quantumChallenges = Object.freeze([
  { initial: 0, gates: "H", answer: 0.5 },
  { initial: 1, gates: "H", answer: 0.5 },
  { initial: 0, gates: "HH", answer: 0 },
  { initial: 1, gates: "HH", answer: 1 },
  { initial: 0, gates: "X", answer: 1 },
  { initial: 1, gates: "X", answer: 0 },
  { initial: 0, gates: "XH", answer: 0.5 },
  { initial: 0, gates: "HXH", answer: 0 },
  { initial: 1, gates: "HHX", answer: 0 },
  { initial: 0, gates: "HXXH", answer: 0 }
]);

function makeMaze(random) {
  const n=5;
  const board=Array.from({length:n},()=>Array.from({length:n},()=>random()<0.29?"#":"."));
  const [row,col]=[[4,4],[4,3],[3,4],[3,3]][Math.floor(random()*4)];
  board[0][0]="S";board[row][col]="G";
  const map=board.map(r=>r.join(""));
  const path=bfs(map,locate(map,"S"),locate(map,"G"));
  return path && path.length>=8 && map.join("").split("#").length>=6 ? map : null;
}
function makeClassifier(random) {
  const N=8, points=new Set();
  function point() {
    const available=Array.from({length:N*N},(_,i)=>i).filter(i=>!points.has(i));
    const i=available[Math.floor(random()*available.length)];points.add(i);
    return {x:i%N,y:Math.floor(i/N)};
  }
  const query=point();
  const examples=["A","A","B","B"].map(label=>({...point(),label}));
  const best=classify(query,examples);
  const tied=examples.filter(e=>(e.x-query.x)**2+(e.y-query.y)**2===best.squaredDistance).length!==1;
  return tied ? null : {query,examples};
}

const mazeKey = m => m.join("/");
const classifierKey = c => JSON.stringify(c);
const quantumKey = q => q.initial+":"+q.gates;
function distinct(make, key, previous, fallback, random) {
  for(let i=0;i<150;i++) {
    const x=make(random); if(x && key(x)!==previous)return x;
  }
  return fallback.find(x=>key(x)!==previous);
}

export const modes = {
  maze: { key: mazeKey, create: (prev,rng)=>distinct(makeMaze,mazeKey,prev,[puzzle,puzzle.map(r=>[...r].reverse().join(""))],rng) },
  classifier: { key: classifierKey, create: (prev,rng)=>distinct(makeClassifier,classifierKey,prev,[classifier,{...classifier,query:{x:0,y:2}}],rng) },
  quantum: { key: quantumKey, create: (prev,rng)=>{
    const options=quantumChallenges.filter(q=>quantumKey(q)!==prev);
    return options[Math.floor(rng()*options.length)];
  } }
};
export function nextChallenge(type, previous, random=Math.random) {
  return modes[type].create(previous,random);
}
export function firstChallenge(type) {
  let prev;
  try { prev=sessionStorage.getItem("lab-last-"+type); } catch { /* Private browsing fallback. */ }
  return nextChallenge(type,prev);
}
export function rememberChallenge(type,value) {
  try { sessionStorage.setItem("lab-last-"+type,modes[type].key(value)); } catch { /* Optional storage. */ }
}
export function circuitProbability(initial,gates) {
  let [a,b]=initial===0?[1,0]:[0,1];
  for (const gate of gates) {
    if(gate==="H") [a,b]=[(a+b)*Math.SQRT1_2,(a-b)*Math.SQRT1_2];
    if(gate==="X") [a,b]=[b,a];
  }
  return Math.round(b*b*100)/100;
}
