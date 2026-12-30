import test from "node:test";
import assert from "node:assert/strict";
import { nextChallenge, modes, quantumChallenges, circuitProbability } from "./challenges.js";
import { bfs, locate, classify } from "./logic.js";

test("200 consecutive challenge rounds have valid answers and no immediate repeat",()=>{
  let seed=7;
  const rng=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/2**32);
  const previous={};
  for(let i=0;i<200;i++){
    for(const [type,mode] of Object.entries(modes)){
      const q=nextChallenge(type,previous[type],rng);
      const key=mode.key(q);assert.notEqual(key,previous[type]);previous[type]=key;
      if(type==="maze") assert.ok(bfs(q,locate(q,"S"),locate(q,"G")));
      if(type==="classifier"){
        const best=classify(q.query,q.examples);
        assert.equal(q.examples.filter(e=>(e.x-q.query.x)**2+(e.y-q.query.y)**2===best.squaredDistance).length,1);
      }
    }
  }
});

test("all circuits match the independently specified probability",()=>{
  for(const q of quantumChallenges)assert.equal(circuitProbability(q.initial,q.gates),q.answer);
});
