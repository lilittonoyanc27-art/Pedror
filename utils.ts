import { MathProblem, MathOperation } from './types';

export const numberToSpanish = (n: number): string => {
  const units = ['cero', 'uno', 'dos', 'tres', 'cuatro', 'cinco', 'seis', 'siete', 'ocho', 'nueve'];
  const teens = ['diez', 'once', 'doce', 'trece', 'catorce', 'quince', 'diez y seis', 'diez y siete', 'diez y ocho', 'diez y nueve'];
  const tens = ['', 'diez', 'veinte', 'treinta', 'cuarenta', 'cincuenta', 'sesenta', 'setenta', 'ochenta', 'noventa'];
  
  if (n < 10) return units[n];
  if (n >= 10 && n < 20) return teens[n - 10];
  if (n < 100) {
    if (n % 10 === 0) return tens[Math.floor(n / 10)];
    if (n < 30) return `veinti${units[n % 10]}`;
    return `${tens[Math.floor(n / 10)]} y ${units[n % 10]}`;
  }
  if (n === 100) return 'cien';
  if (n < 200) return `ciento ${numberToSpanish(n - 100)}`;
  if (n === 200) return 'doscientos';
  return n.toString();
};

export const generateProblem = (difficulty: 'easy' | 'medium' | 'hard'): MathProblem => {
  const operations: MathOperation[] = ['add', 'subtract', 'multiply', 'divide'];
  const op = operations[Math.floor(Math.random() * operations.length)];
  
  let a = 0;
  let b = 0;
  let answer = 0;
  let question = '';

  const range = difficulty === 'easy' ? 10 : difficulty === 'medium' ? 30 : 50;

  switch (op) {
    case 'add':
      a = Math.floor(Math.random() * range) + 1;
      b = Math.floor(Math.random() * range) + 1;
      answer = a + b;
      question = `${numberToSpanish(a)} más ${numberToSpanish(b)}`;
      break;
    case 'subtract':
      a = Math.floor(Math.random() * range) + 10;
      b = Math.floor(Math.random() * (a - 1)) + 1; 
      answer = a - b;
      question = `${numberToSpanish(a)} menos ${numberToSpanish(b)}`;
      break;
    case 'multiply':
      const multRange = difficulty === 'easy' ? 5 : difficulty === 'medium' ? 10 : 12;
      a = Math.floor(Math.random() * multRange) + 1;
      b = Math.floor(Math.random() * 5) + 1;
      answer = a * b;
      question = `${numberToSpanish(a)} por ${numberToSpanish(b)}`;
      break;
    case 'divide':
      const divRange = difficulty === 'easy' ? 5 : difficulty === 'medium' ? 8 : 10;
      b = Math.floor(Math.random() * divRange) + 1;
      answer = Math.floor(Math.random() * 5) + 1;
      a = b * answer;
      question = `${numberToSpanish(a)} entre ${numberToSpanish(b)}`;
      break;
  }

  // Generate 3 wrong options
  const options = new Set<number>([answer]);
  while (options.size < 4) {
    const wrong = answer + (Math.floor(Math.random() * 10) - 5);
    if (wrong !== answer && wrong >= 0) {
      options.add(wrong);
    } else {
      options.add(answer + (Math.floor(Math.random() * 20) + 1));
    }
  }

  return {
    id: Math.random().toString(36).substr(2, 9),
    question,
    answer,
    options: Array.from(options).sort(() => Math.random() - 0.5),
    operation: op
  };
};

export const cn = (...classes: (string | boolean | undefined)[]) => {
  return classes.filter(Boolean).join(' ');
};
