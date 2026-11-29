export type WordCellState = 'correct' | 'present' | 'absent';
export function evaluateWordGuess(target: string, guess: string): WordCellState[];
