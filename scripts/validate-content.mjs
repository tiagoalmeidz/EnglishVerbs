import { readFileSync, existsSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';
import {
  MODULE_IDS,
  EXERCISE_TYPES,
  DIFFICULTIES,
  LESSONS_PER_MODULE,
  EXERCISES_PER_MODULE,
  EXERCISES_PER_TYPE
} from './lib/constants.mjs';

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = join(__dirname, '..');
const assetsDir = join(root, 'src', 'assets', 'content');

const errors = [];
const exerciseIds = new Set();
const lessonIds = new Set();

function fail(message) {
  errors.push(message);
}

function readJson(path) {
  if (!existsSync(path)) {
    fail(`Arquivo não encontrado: ${path}`);
    return null;
  }
  try {
    return JSON.parse(readFileSync(path, 'utf8'));
  } catch (e) {
    fail(`JSON inválido em ${path}: ${e.message}`);
    return null;
  }
}

function validateLesson(lesson, moduleId) {
  const required = ['id', 'moduleId', 'title', 'order', 'explanation', 'structure', 'examples', 'commonMistakes'];
  required.forEach(field => {
    if (lesson[field] === undefined || lesson[field] === null || lesson[field] === '') {
      fail(`Lição ${lesson.id || '?'}: campo obrigatório ausente "${field}"`);
    }
  });

  if (lesson.moduleId !== moduleId) {
    fail(`Lição ${lesson.id}: moduleId "${lesson.moduleId}" não corresponde a "${moduleId}"`);
  }

  if (lessonIds.has(lesson.id)) {
    fail(`ID de lição duplicado: ${lesson.id}`);
  }
  lessonIds.add(lesson.id);

  if (!Array.isArray(lesson.examples) || lesson.examples.length === 0) {
    fail(`Lição ${lesson.id}: examples deve ter ao menos 1 item`);
  }

  if (!Array.isArray(lesson.commonMistakes) || lesson.commonMistakes.length === 0) {
    fail(`Lição ${lesson.id}: commonMistakes deve ter ao menos 1 item`);
  }
}

function validateExercise(exercise, moduleId) {
  const base = ['id', 'moduleId', 'type', 'difficulty', 'prompt', 'explanation', 'xpReward'];
  base.forEach(field => {
    if (exercise[field] === undefined || exercise[field] === null || exercise[field] === '') {
      fail(`Exercício ${exercise.id || '?'}: campo obrigatório ausente "${field}"`);
    }
  });

  if (exercise.moduleId !== moduleId) {
    fail(`Exercício ${exercise.id}: moduleId incorreto`);
  }

  if (!EXERCISE_TYPES.includes(exercise.type)) {
    fail(`Exercício ${exercise.id}: type inválido "${exercise.type}"`);
  }

  if (!DIFFICULTIES.includes(exercise.difficulty)) {
    fail(`Exercício ${exercise.id}: difficulty inválida "${exercise.difficulty}"`);
  }

  if (exerciseIds.has(exercise.id)) {
    fail(`ID de exercício duplicado: ${exercise.id}`);
  }
  exerciseIds.add(exercise.id);

  switch (exercise.type) {
    case 'multiple_choice':
      if (!Array.isArray(exercise.options) || exercise.options.length < 2 || exercise.options.length > 4) {
        fail(`Exercício ${exercise.id}: options deve ter 2-4 itens`);
      }
      if (typeof exercise.correctIndex !== 'number' || exercise.correctIndex < 0 || exercise.correctIndex >= exercise.options.length) {
        fail(`Exercício ${exercise.id}: correctIndex inválido`);
      }
      break;
    case 'translation':
      if (!['pt_to_en', 'en_to_pt'].includes(exercise.direction)) {
        fail(`Exercício ${exercise.id}: direction inválida`);
      }
      if (!exercise.sourceText) {
        fail(`Exercício ${exercise.id}: sourceText obrigatório`);
      }
      if (!Array.isArray(exercise.acceptedAnswers) || exercise.acceptedAnswers.length === 0) {
        fail(`Exercício ${exercise.id}: acceptedAnswers obrigatório`);
      }
      break;
    case 'word_order':
      if (!Array.isArray(exercise.words) || exercise.words.length < 2) {
        fail(`Exercício ${exercise.id}: words inválido`);
      }
      if (!Array.isArray(exercise.correctOrder) || exercise.correctOrder.length < 2) {
        fail(`Exercício ${exercise.id}: correctOrder inválido`);
      }
      break;
    case 'error_identification':
      if (!exercise.incorrectSentence || !exercise.correctSentence) {
        fail(`Exercício ${exercise.id}: incorrectSentence e correctSentence obrigatórios`);
      }
      break;
  }
}

// Validate modules.json
const modulesData = readJson(join(assetsDir, 'modules.json'));
if (modulesData) {
  if (!Array.isArray(modulesData.modules) || modulesData.modules.length !== MODULE_IDS.length) {
    fail(`modules.json deve conter ${MODULE_IDS.length} módulos`);
  }

  modulesData.modules.forEach((mod, index) => {
    if (!MODULE_IDS.includes(mod.id)) {
      fail(`Módulo desconhecido: ${mod.id}`);
    }
    if (mod.order !== index + 1) {
      fail(`Módulo ${mod.id}: order esperado ${index + 1}, encontrado ${mod.order}`);
    }
    if (mod.lessonCount !== LESSONS_PER_MODULE) {
      fail(`Módulo ${mod.id}: lessonCount esperado ${LESSONS_PER_MODULE}`);
    }
    if (mod.exerciseCount !== EXERCISES_PER_MODULE) {
      fail(`Módulo ${mod.id}: exerciseCount esperado ${EXERCISES_PER_MODULE}`);
    }
  });
}

// Validate lessons and exercises per module
MODULE_IDS.forEach(moduleId => {
  const lessonsPath = join(assetsDir, 'lessons', `${moduleId}.json`);
  const exercisesPath = join(assetsDir, 'exercises', `${moduleId}.json`);

  const lessonsData = readJson(lessonsPath);
  if (lessonsData) {
    if (!Array.isArray(lessonsData.lessons) || lessonsData.lessons.length !== LESSONS_PER_MODULE) {
      fail(`${moduleId}: esperado ${LESSONS_PER_MODULE} lições, encontrado ${lessonsData.lessons?.length ?? 0}`);
    } else {
      const orders = new Set();
      lessonsData.lessons.forEach(lesson => {
        validateLesson(lesson, moduleId);
        orders.add(lesson.order);
      });
      for (let i = 1; i <= LESSONS_PER_MODULE; i++) {
        if (!orders.has(i)) {
          fail(`${moduleId}: order ${i} ausente nas lições`);
        }
      }
    }
  }

  const exercisesData = readJson(exercisesPath);
  if (exercisesData) {
    if (!Array.isArray(exercisesData.exercises) || exercisesData.exercises.length !== EXERCISES_PER_MODULE) {
      fail(`${moduleId}: esperado ${EXERCISES_PER_MODULE} exercícios, encontrado ${exercisesData.exercises?.length ?? 0}`);
    } else {
      const typeCounts = {};
      EXERCISE_TYPES.forEach(t => { typeCounts[t] = 0; });
      exercisesData.exercises.forEach(exercise => {
        validateExercise(exercise, moduleId);
        typeCounts[exercise.type] = (typeCounts[exercise.type] || 0) + 1;
      });
      EXERCISE_TYPES.forEach((type, index) => {
        const expected = EXERCISES_PER_TYPE[index];
        if (typeCounts[type] !== expected) {
          fail(`${moduleId}: esperado ${expected} exercícios do tipo "${type}", encontrado ${typeCounts[type]}`);
        }
      });
    }
  }
});

if (errors.length > 0) {
  console.error(`\n✗ Validação falhou com ${errors.length} erro(s):\n`);
  errors.forEach(e => console.error(`  - ${e}`));
  process.exit(1);
}

console.log('✓ Validação concluída com sucesso');
console.log(`  - ${MODULE_IDS.length} módulos`);
console.log(`  - ${lessonIds.size} lições`);
console.log(`  - ${exerciseIds.size} exercícios`);
