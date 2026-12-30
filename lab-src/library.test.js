import test from "node:test";
import assert from "node:assert/strict";
import {chooseDifferent,games,lectures,practice} from "./library.js";
import {flip,inversions,lightBoard,lightsPresets,sortPresets,swapNeighbors} from "./extra-games.js";
test("all shelves rotate to a genuinely different entry",()=>{
  for(const shelf of [games,lectures,practice]){
    assert.equal(new Set(shelf.map(x=>x.id)).size,shelf.length);
    for(const entry of shelf) assert.notEqual(chooseDifferent(shelf,entry.id,()=>0).id,entry.id);
  }
});
test("lights switch is reversible and changes only self and orthogonal neighbors",()=>{
  const off=Array(9).fill(false), flipped=flip(off,0);
  assert.deepEqual(flipped,[true,true,false,true,false,false,false,false,false]);
  assert.deepEqual(flip(flipped,0),off);
  for(const preset of lightsPresets){
    const initial=lightBoard(preset);
    assert.ok(initial.some(Boolean));
    assert.ok(preset.reduce((board,i)=>flip(board,i),initial).every(x=>!x));
  }
});
test("sorting requires positive swaps; adjacent inversions establish a minimum",()=>{
  for(const preset of sortPresets){
    const min=inversions(preset); assert.ok(min>0);
    let array=preset, moves=0;
    while(inversions(array)){
      const i=array.findIndex((x,i)=>x>array[i+1]);
      array=swapNeighbors(array,i);moves++;
    }
    assert.equal(moves,min);
  }
});
test("standalone practice questions have valid single answer indices",()=>{
  for(const item of practice.filter(x=>x.options)){
    assert.ok(Number.isInteger(item.answer) && item.answer>=0 && item.answer<item.options.length);
    assert.equal(new Set(item.options).size,item.options.length);
  }
});

