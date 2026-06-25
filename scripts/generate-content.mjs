import { writeFileSync, mkdirSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';
import { moduleContent } from './content/index.mjs';
import { MODULE_IDS, MODULES_META, LESSONS_PER_MODULE, EXERCISES_PER_MODULE } from './lib/constants.mjs';
import { expandExercises } from './lib/expand-exercises.mjs';
import { mergeDevExercises } from './content/dev-exercises.mjs';
import { mergeDoubleBlankExercises } from './content/double-blank-exercises.mjs';

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = join(__dirname, '..');
const assetsDir = join(root, 'src', 'assets', 'content');
const lessonsDir = join(assetsDir, 'lessons');
const exercisesDir = join(assetsDir, 'exercises');

mkdirSync(lessonsDir, { recursive: true });
mkdirSync(exercisesDir, { recursive: true });

const moduleDescriptions = {
  'to-be': 'Aprenda am, is, are e suas formas negativas e interrogativas.',
  'simple-present': 'Hábitos, rotinas e verdades universais no presente.',
  'present-progressive': 'Ações acontecendo agora com am/is/are + verb-ing.',
  'simple-past': 'Ações completas no passado com verbos regulares e irregulares.',
  'past-progressive': 'Ações em progresso em um momento específico no passado.',
  'present-perfect': 'Experiências e resultados com have/has + past participle.',
  'future-will': 'Previsões, promessas e decisões espontâneas.',
  'future-going-to': 'Planos e intenções já definidos.',
  'modal-verbs': 'Can, must, should e outros verbos modais para habilidade, obrigação e conselho.',
  'in-on-at': 'Preposições de tempo e lugar: in, on e at.'
};

const modulesManifest = {
  modules: MODULE_IDS.map((id, index) => ({
    id,
    title: MODULES_META[id].title,
    titleEn: MODULES_META[id].titleEn,
    description: moduleDescriptions[id],
    icon: MODULES_META[id].icon,
    order: index + 1,
    lessonCount: LESSONS_PER_MODULE,
    exerciseCount: EXERCISES_PER_MODULE
  }))
};

writeFileSync(join(assetsDir, 'modules.json'), JSON.stringify(modulesManifest, null, 2) + '\n');

let totalLessons = 0;
let totalExercises = 0;

MODULE_IDS.forEach(moduleId => {
  const { lessons, exercises } = moduleContent[moduleId];

  writeFileSync(
    join(lessonsDir, `${moduleId}.json`),
    JSON.stringify({ lessons }, null, 2) + '\n'
  );

  const expandedExercises = expandExercises(
    mergeDoubleBlankExercises(moduleId, mergeDevExercises(moduleId, exercises)),
    moduleId
  );

  writeFileSync(
    join(exercisesDir, `${moduleId}.json`),
    JSON.stringify({ exercises: expandedExercises }, null, 2) + '\n'
  );

  totalLessons += lessons.length;
  totalExercises += expandedExercises.length;
  console.log(`✓ ${moduleId}: ${lessons.length} lições, ${expandedExercises.length} exercícios`);
});

console.log(`\nTotal: ${totalLessons} lições, ${totalExercises} exercícios`);
console.log('Conteúdo gerado em src/assets/content/');
