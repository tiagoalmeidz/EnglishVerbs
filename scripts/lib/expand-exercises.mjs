const TYPE_ORDER = ['multiple_choice', 'translation', 'word_order', 'error_identification'];
const PER_TYPE = [32, 31, 31, 31];

function rotateOptions(options, correctIndex, offset) {
  const len = options.length;
  const rotated = options.map((_, i) => options[(i + offset) % len]);
  const correctValue = options[correctIndex];
  const newIndex = rotated.indexOf(correctValue);
  return { options: rotated, correctIndex: newIndex >= 0 ? newIndex : correctIndex };
}

function createVariant(seed, id, variantIndex) {
  const copy = JSON.parse(JSON.stringify(seed));
  copy.id = id;

  if (variantIndex % 3 === 1) {
    copy.difficulty = 'medium';
  } else if (variantIndex % 3 === 2) {
    copy.difficulty = 'hard';
  }

  if (copy.type === 'multiple_choice') {
    const rotated = rotateOptions(copy.options, copy.correctIndex, (variantIndex % 3) + 1);
    copy.options = rotated.options;
    copy.correctIndex = rotated.correctIndex;
  }

  if (copy.type === 'word_order' && variantIndex % 2 === 1) {
    copy.words = [...copy.words].reverse();
  }

  return copy;
}

export function expandExercises(baseExercises, moduleId) {
  const byType = {};
  TYPE_ORDER.forEach(type => {
    byType[type] = baseExercises.filter(exercise => exercise.type === type);
  });

  const result = [];

  TYPE_ORDER.forEach((type, typeIndex) => {
    const target = PER_TYPE[typeIndex];
    const seeds = byType[type];
    if (!seeds || seeds.length === 0) {
      return;
    }

    for (let i = 0; i < target; i++) {
      const num = String(i + 1).padStart(3, '0');
      const id = `${moduleId}-${type.slice(0, 2)}-${num}`;
      const seed = seeds[i % seeds.length];

      if (i < seeds.length) {
        result.push({ ...seed, id, moduleId });
      } else {
        result.push(createVariant({ ...seed, moduleId }, id, i));
      }
    }
  });

  return result;
}

export function exercisesPerTypeCounts() {
  return PER_TYPE;
}
