/** Avalia uma tentativa no estilo Wordle, respeitando a quantidade de cada letra. */
export function evaluateWordGuess(target, guess) {
  const answer = [...target];
  const attempt = [...guess];
  if (answer.length !== attempt.length) {
    throw new Error('A tentativa precisa ter o mesmo número de letras da palavra.');
  }

  const result = Array(attempt.length).fill('absent');
  const remaining = new Map();

  // Primeira passagem: posições exatas consomem suas ocorrências.
  for (let i = 0; i < attempt.length; i += 1) {
    if (attempt[i] === answer[i]) {
      result[i] = 'correct';
    } else {
      remaining.set(answer[i], (remaining.get(answer[i]) || 0) + 1);
    }
  }

  // Segunda passagem: amarelo somente enquanto houver ocorrência disponível.
  for (let i = 0; i < attempt.length; i += 1) {
    if (result[i] === 'correct') continue;
    const count = remaining.get(attempt[i]) || 0;
    if (count > 0) {
      result[i] = 'present';
      remaining.set(attempt[i], count - 1);
    }
  }

  return result;
}
