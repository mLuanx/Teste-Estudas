import assert from 'node:assert/strict';
import { evaluateWordGuess } from '../src/wordLogic.mjs';

// A resposta tem um A e a tentativa tem quatro: apenas o A exato fica colorido.
assert.deepEqual(evaluateWordGuess('ABCD', 'AAAA'), [
  'correct', 'absent', 'absent', 'absent',
]);

// Se a ocorrência única não estiver na posição tentada, só uma fica amarela.
assert.deepEqual(evaluateWordGuess('ABCD', 'DAAA'), [
  'present', 'present', 'absent', 'absent',
]);

// Letras exatas são contabilizadas primeiro; excedentes ficam ausentes/cinzas.
assert.deepEqual(evaluateWordGuess('BANANA', 'AAAAAA'), [
  'absent', 'correct', 'absent', 'correct', 'absent', 'correct',
]);

// Duas ocorrências de B na resposta permitem no máximo dois feedbacks para B.
assert.deepEqual(evaluateWordGuess('ABBEY', 'BBBBA'), [
  'absent', 'correct', 'correct', 'absent', 'present',
]);

assert.throws(() => evaluateWordGuess('CATS', 'AAA'), /mesmo número de letras/);
console.log('Palavra-chave: testes de letras repetidas passaram.');
