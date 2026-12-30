// Add, remove or reorder entries in these collections, then rebuild.
export const games = [
  { id:"maze", title:"Maze route finder", topic:"Graph search", description:"Reach the goal in as few moves as you can, then compare your route with breadth-first search." },
  { id:"lights", title:"Lights Out", topic:"Patterns and parity", description:"Turn every light off. Pressing a square flips it and its up/down/left/right neighbors. There is no timer." },
  { id:"sorting", title:"Sorting challenge", topic:"Algorithms", description:"Sort the numbers from smallest to largest using adjacent swaps. Look for a pair that is out of order." }
];
export const lectures = [
  { id:"graph", title:"When the fewest steps are not the cheapest", topic:"Graph search", description:"Breadth-first search finds a route using the fewest edges. That is also the cheapest route if every edge has the same cost.", example:"A direct bus costs 12. A two-leg trip costs 4 + 5. Breadth-first search favors the one-edge trip, but it costs more. With nonnegative costs, Dijkstra’s algorithm can find the minimum-cost route.", takeaway:"Decide whether your goal is fewest steps or minimum total cost before choosing a search algorithm." },
  { id:"validation", title:"Why the future must stay hidden", topic:"Machine learning", description:"A forecasting model should learn only from information that would be available when it makes a prediction. Using future examples during training can make evaluation look artificially good.", example:"To predict sales for a Monday, Sunday’s sales may be used as a feature. Tuesday’s sales cannot. Split examples by time, then fit preprocessing on the training period only.", takeaway:"Match the evaluation setup to how and when the model will actually be used." },
  { id:"quantum-phase", title:"Same odds now, different odds after a gate", topic:"Quantum computing", description:"Two single-qubit states can have the same probabilities when measured in one basis, even when their amplitude signs differ. A subsequent gate can make that difference observable.", example:"( |0⟩ + |1⟩ ) / √2 and ( |0⟩ − |1⟩ ) / √2 both give equal odds of 0 and 1 in the computational basis. After an H gate, the first always gives 0 and the second always gives 1.", takeaway:"Measurement probabilities are not a complete description of a quantum state." },
  { id:"tables", title:"A row is not the same as a group", topic:"Databases", description:"SQL can group records, then compute one summary per group. The input rows are individual observations; the output rows represent groups.", example:"If registrations are (AI, 81), (AI, 93) and (Databases, 75), grouping by course and averaging scores produces AI: 87 and Databases: 75.", takeaway:"First identify what each result row represents, then select the aggregation." }
];
export const practice = [
  { id:"classifier", title:"Classify a point", topic:"Machine learning", description:"Choose the class of a new point using the label of the closest example." },
  { id:"quantum", title:"Predict a measurement", topic:"Quantum computing", description:"H is the Hadamard gate; it creates equal measurement odds when applied to either basis state. Two consecutive H gates cancel. X swaps |0⟩ and |1⟩. Apply the gates in order from the stated starting state, predict, then simulate." },
  { id:"database", title:"Group rows with SQL", topic:"Databases", description:"A table has rows (AI, 80), (AI, 90), (Web, 75). It is grouped by course and summarized using COUNT(*).", question:"What does the result contain?", options:["AI: 2; Web: 1","AI: 85; Web: 75","AI: 170; Web: 75","One row with a total of 3"], answer:0, explanation:"COUNT(*) counts rows in each course group, regardless of the score values." },
  { id:"complexity", title:"Recognize quadratic growth", topic:"Algorithms", description:"For each of n items, a program compares it once with each of the n items, including itself.", question:"How many comparisons does the program make?", options:["n","n²","2n","n + 1"], answer:1, explanation:"Each of n outer iterations performs n comparisons, for n × n overall." },
  { id:"features", title:"Spot a misleading feature", topic:"Machine learning", description:"You want to predict whether a library book will be returned late, at the time it is checked out.", question:"Which feature would reveal information not available at prediction time?", options:["Loan duration","Day of checkout","Number of previous loans","Actual return date"], answer:3, explanation:"The actual return date is only known later; using it would leak information about the outcome." }
];

export function chooseDifferent(collection, previous, random = Math.random) {
  const choices = collection.filter(entry => entry.id !== previous);
  return choices[Math.floor(random()*choices.length)] ?? collection[0];
}

