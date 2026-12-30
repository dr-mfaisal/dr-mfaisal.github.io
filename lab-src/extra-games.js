// Solvable presets: each Lights Out board is created by flipping legal moves.
export const lightsPresets = [[0,4,8], [1,3,5,7], [0,2,6]];
export const sortPresets = [[3,1,5,2,4], [4,1,3,5,2], [5,2,4,1,3]];
export function flip(board,index,size=3) {
  const row=Math.floor(index/size),col=index%size;
  return board.map((on,i)=> Math.abs(Math.floor(i/size)-row)+Math.abs(i%size-col)<=1 ? !on : on);
}
export function lightBoard(preset,size=3) {
  return preset.reduce((board,index)=>flip(board,index,size),Array(size*size).fill(false));
}
export function swapNeighbors(array,i) {
  return array.map((x,j)=>j===i ? array[i+1] : j===i+1 ? array[i] : x);
}
export function inversions(values) {
  return values.reduce((count,x,i)=>count+values.slice(i+1).filter(y=>y<x).length,0);
}

