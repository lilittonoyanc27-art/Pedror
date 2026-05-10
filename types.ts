/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type AppScreen = 'menu' | 'game' | 'rules' | 'result';

export type MathOperation = 'add' | 'subtract' | 'multiply' | 'divide';

export interface MathProblem {
  id: string;
  question: string;
  answer: number;
  options: number[];
  operation: MathOperation;
}

export interface GameState {
  score: number;
  streak: number;
  timeLeft: number;
  problemsSolved: number;
  difficulty: 'easy' | 'medium' | 'hard';
}
