export function mc(id, moduleId, prompt, options, correctIndex, explanation, difficulty = 'easy', lessonId = null) {
  return {
    id,
    moduleId,
    lessonId,
    type: 'multiple_choice',
    difficulty,
    prompt,
    options,
    correctIndex,
    explanation,
    xpReward: 10
  };
}

export function tr(id, moduleId, direction, sourceText, acceptedAnswers, explanation, difficulty = 'easy', lessonId = null) {
  return {
    id,
    moduleId,
    lessonId,
    type: 'translation',
    difficulty,
    prompt: direction === 'pt_to_en' ? 'Traduza para o inglês:' : 'Traduza para o português:',
    direction,
    sourceText,
    acceptedAnswers,
    explanation,
    xpReward: 10
  };
}

export function wo(id, moduleId, prompt, words, correctOrder, explanation, difficulty = 'medium', lessonId = null) {
  return {
    id,
    moduleId,
    lessonId,
    type: 'word_order',
    difficulty,
    prompt,
    words,
    correctOrder,
    explanation,
    xpReward: 10
  };
}

export function err(id, moduleId, incorrectSentence, correctSentence, explanation, difficulty = 'medium', lessonId = null) {
  return {
    id,
    moduleId,
    lessonId,
    type: 'error_identification',
    difficulty,
    prompt: 'Identifique e corrija o erro na frase:',
    incorrectSentence,
    correctSentence,
    explanation,
    xpReward: 10
  };
}

export function lesson(moduleId, order, title, explanation, structure, examples, commonMistakes) {
  const suffix = String(order).padStart(2, '0');
  return {
    id: `${moduleId}-${suffix}`,
    moduleId,
    title,
    order,
    explanation,
    structure,
    examples,
    commonMistakes
  };
}
