import { mc, tr, wo, err } from '../lib/exercise-builders.mjs';

/** Exercícios extras com contexto de desenvolvimento de software. */
export const devExercisesByModule = {
  'to-be': [
    mc('to-be-ex-22', 'to-be', 'The production server ___ online right now.', ['is', 'are', 'am', 'be'], 0, 'Server (singular) → is.', 'easy', 'to-be-07'),
    mc('to-be-ex-23', 'to-be', 'The database migrations ___ ready for deploy.', ['are', 'is', 'am', 'be'], 0, 'Migrations (plural) → are.', 'medium', 'to-be-05'),
    mc('to-be-ex-24', 'to-be', '___ you the tech lead on this project?', ['Are', 'Is', 'Am', 'Be'], 0, 'You → Are.', 'easy', 'to-be-04'),
    tr('to-be-ex-25', 'to-be', 'pt_to_en', 'Nós estamos em uma reunião de sprint planning.', ['We are in a sprint planning meeting.', 'We are at a sprint planning meeting.'], 'We are in/at a meeting.', 'medium', 'to-be-07'),
    tr('to-be-ex-26', 'to-be', 'en_to_pt', 'The staging environment is stable.', ['O ambiente de staging está estável.'], 'Environment is stable.', 'easy', 'to-be-05'),
    wo('to-be-ex-27', 'to-be', 'Ordene:', ['is', 'The', 'CI', 'pipeline', 'green', '.'], ['The', 'CI', 'pipeline', 'is', 'green', '.'], 'The CI pipeline is green.', 'medium', 'to-be-05'),
    wo('to-be-ex-28', 'to-be', 'Ordene:', ['Are', 'the', 'unit', 'tests', 'passing', '?'], ['Are', 'the', 'unit', 'tests', 'passing', '?'], 'Are the unit tests passing?', 'medium', 'to-be-04'),
    err('to-be-ex-29', 'to-be', 'The API endpoints is broken.', 'The API endpoints are broken.', 'Endpoints (plural) → are.', 'easy', 'to-be-02'),
    err('to-be-ex-30', 'to-be', 'I is a full-stack developer.', 'I am a full-stack developer.', 'I → am.', 'easy', 'to-be-02'),
    mc('to-be-ex-31', 'to-be', 'The pull request comments _______ (be) helpful and clear.', ['are', 'is', 'am', 'be'], 0, 'Comments (plural) → are.', 'medium', 'to-be-05')
  ],

  'simple-present': [
    mc('simple-present-ex-22', 'simple-present', 'The team ___ a daily standup at 9 AM.', ['holds', 'hold', 'holding', 'held'], 0, 'Team (singular) → holds a standup.', 'medium', 'simple-present-06'),
    mc('simple-present-ex-23', 'simple-present', 'She ___ pull requests before merging to main.', ['reviews', 'review', 'reviewing', 'reviewed'], 0, 'She reviews PRs (rotina).', 'medium', 'simple-present-03'),
    mc('simple-present-ex-24', 'simple-present', '___ the API return JSON by default?', ['Does', 'Do', 'Is', 'Are'], 0, 'The API (3ª pessoa) → Does.', 'medium', 'simple-present-05'),
    tr('simple-present-ex-25', 'simple-present', 'pt_to_en', 'Eu escrevo código em TypeScript todos os dias.', ['I write code in TypeScript every day.', 'I code in TypeScript every day.'], 'Rotina de dev → Simple Present.', 'medium', 'simple-present-06'),
    tr('simple-present-ex-26', 'simple-present', 'en_to_pt', 'He deploys to production on Fridays.', ['Ele faz deploy em produção às sextas.', 'Ele implanta em produção às sextas.'], 'Hábito/recorrente.', 'medium', 'simple-present-06'),
    wo('simple-present-ex-27', 'simple-present', 'Ordene:', ['The', 'backend', 'team', 'uses', 'PostgreSQL', '.'], ['The', 'backend', 'team', 'uses', 'PostgreSQL', '.'], 'Uses na 3ª pessoa (team).', 'medium', 'simple-present-03'),
    wo('simple-present-ex-28', 'simple-present', 'Ordene:', ['Do', 'you', 'run', 'the', 'tests', 'locally', '?'], ['Do', 'you', 'run', 'the', 'tests', 'locally', '?'], 'Do you run the tests...?', 'easy', 'simple-present-05'),
    err('simple-present-ex-29', 'simple-present', 'The developer push code without tests.', 'The developer pushes code without tests.', 'Developer → pushes.', 'easy', 'simple-present-03'),
    err('simple-present-ex-30', 'simple-present', 'Does she writes unit tests?', 'Does she write unit tests?', 'Does + base verb.', 'medium', 'simple-present-05'),
    mc('simple-present-ex-31', 'simple-present', 'Every sprint, Tiago _______ (refactor) legacy modules to improve maintainability.', ['refactors', 'refactor', 'is refactoring', 'refactored'], 0, 'Rotina de sprint → refactors.', 'medium', 'simple-present-06')
  ],

  'present-progressive': [
    mc('present-progressive-ex-22', 'present-progressive', 'The team ___ fixing a critical bug right now.', ['is', 'are', 'am', 'be'], 0, 'Team → is fixing (agora).', 'easy', 'present-progressive-05'),
    mc('present-progressive-ex-23', 'present-progressive', 'We ___ deploying the new release at the moment.', ['are', 'is', 'am', 'be'], 0, 'We are deploying.', 'easy', 'present-progressive-02'),
    mc('present-progressive-ex-24', 'present-progressive', '___ she reviewing your pull request now?', ['Is', 'Are', 'Do', 'Does'], 0, 'She → Is reviewing?', 'easy', 'present-progressive-04'),
    tr('present-progressive-ex-25', 'present-progressive', 'pt_to_en', 'Estou debugando um erro de produção agora.', ['I am debugging a production error now.', 'I\'m debugging a production error now.'], 'Ação em progresso agora.', 'medium', 'present-progressive-05'),
    tr('present-progressive-ex-26', 'present-progressive', 'en_to_pt', 'They are pair programming.', ['Eles estão fazendo pair programming.', 'Eles estão programando em par.'], 'Present Continuous.', 'easy', 'present-progressive-02'),
    wo('present-progressive-ex-27', 'present-progressive', 'Ordene:', ['is', 'The', 'CI', 'server', 'running', 'the', 'pipeline', '.'], ['The', 'CI', 'server', 'is', 'running', 'the', 'pipeline', '.'], 'Is running the pipeline.', 'medium', 'present-progressive-07'),
    wo('present-progressive-ex-28', 'present-progressive', 'Ordene:', ['Are', 'you', 'writing', 'unit', 'tests', '?'], ['Are', 'you', 'writing', 'unit', 'tests', '?'], 'Are you writing...?', 'easy', 'present-progressive-04'),
    err('present-progressive-ex-29', 'present-progressive', 'He is deploy the app.', 'He is deploying the app.', 'Deploy → deploying.', 'easy', 'present-progressive-07'),
    err('present-progressive-ex-30', 'present-progressive', 'The developers is coding.', 'The developers are coding.', 'Developers → are.', 'easy', 'present-progressive-02'),
    mc('present-progressive-ex-31', 'present-progressive', 'Right now, the QA team _______ (test) the login flow on staging.', ['is testing', 'tests', 'tested', 'has tested'], 0, 'Ação agora → is testing.', 'medium', 'present-progressive-05')
  ],

  'simple-past': [
    mc('simple-past-ex-22', 'simple-past', 'We ___ the hotfix to production yesterday.', ['deployed', 'deploy', 'deploys', 'deploying'], 0, 'Yesterday → Past Simple.', 'easy', 'simple-past-07'),
    mc('simple-past-ex-23', 'simple-past', 'She ___ a merge conflict last night.', ['resolved', 'resolve', 'resolves', 'resolving'], 0, 'Resolved (regular -ed).', 'medium', 'simple-past-02'),
    mc('simple-past-ex-24', 'simple-past', '___ you commit the changes before the demo?', ['Did', 'Do', 'Does', 'Were'], 0, 'Did you commit...?', 'easy', 'simple-past-05'),
    tr('simple-past-ex-25', 'simple-past', 'pt_to_en', 'Eu corrigi o bug ontem à noite.', ['I fixed the bug last night.', 'I fixed the bug yesterday evening.'], 'Fixed → Past Simple.', 'medium', 'simple-past-02'),
    tr('simple-past-ex-26', 'simple-past', 'en_to_pt', 'They merged the feature branch.', ['Eles fizeram merge da branch de feature.', 'Eles integraram a branch de feature.'], 'Merged no passado.', 'medium', 'simple-past-03'),
    wo('simple-past-ex-27', 'simple-past', 'Ordene:', ['The', 'team', 'shipped', 'the', 'release', 'last', 'Friday', '.'], ['The', 'team', 'shipped', 'the', 'release', 'last', 'Friday', '.'], 'Shipped last Friday.', 'medium', 'simple-past-07'),
    wo('simple-past-ex-28', 'simple-past', 'Ordene:', ['Did', 'you', 'push', 'to', 'main', '?'], ['Did', 'you', 'push', 'to', 'main', '?'], 'Did you push...?', 'easy', 'simple-past-05'),
    err('simple-past-ex-29', 'simple-past', 'She deployd the API.', 'She deployed the API.', 'Deploy → deployed (double y).', 'easy', 'simple-past-06'),
    err('simple-past-ex-30', 'simple-past', 'Did he merged the PR?', 'Did he merge the PR?', 'Did + base verb.', 'medium', 'simple-past-05'),
    mc('simple-past-ex-31', 'simple-past', 'Last year, she _______ (work) as a frontend developer at a fintech startup.', ['worked', 'works', 'has worked', 'was working'], 0, 'Período concluído no passado → worked.', 'medium', 'simple-past-02')
  ],

  'past-progressive': [
    mc('past-progressive-ex-22', 'past-progressive', 'I ___ refactoring the auth module when the client called.', ['was', 'were', 'am', 'did'], 0, 'I was refactoring when...', 'medium', 'past-progressive-05'),
    mc('past-progressive-ex-23', 'past-progressive', 'They ___ not running integration tests at 6 PM.', ['were', 'was', 'are', 'did'], 0, 'They were not running.', 'medium', 'past-progressive-03'),
    mc('past-progressive-ex-24', 'past-progressive', '___ the build failing while you were away?', ['Was', 'Were', 'Did', 'Are'], 0, 'Build (singular) → Was.', 'medium', 'past-progressive-04'),
    tr('past-progressive-ex-25', 'past-progressive', 'pt_to_en', 'Eu estava revisando código quando o pipeline quebrou.', ['I was reviewing code when the pipeline broke.'], 'Was reviewing when...', 'hard', 'past-progressive-05'),
    tr('past-progressive-ex-26', 'past-progressive', 'en_to_pt', 'She was debugging the API.', ['Ela estava debugando a API.', 'Ela estava depurando a API.'], 'Past Continuous.', 'easy', 'past-progressive-02'),
    wo('past-progressive-ex-27', 'past-progressive', 'Ordene:', ['was', 'He', 'writing', 'unit', 'tests', 'at', 'midnight', '.'], ['He', 'was', 'writing', 'unit', 'tests', 'at', 'midnight', '.'], 'He was writing...', 'medium', 'past-progressive-02'),
    wo('past-progressive-ex-28', 'past-progressive', 'Ordene:', ['Were', 'they', 'deploying', 'to', 'staging', '?'], ['Were', 'they', 'deploying', 'to', 'staging', '?'], 'Were they deploying...?', 'medium', 'past-progressive-04'),
    err('past-progressive-ex-29', 'past-progressive', 'She were coding when I arrived.', 'She was coding when I arrived.', 'She → was.', 'easy', 'past-progressive-02'),
    err('past-progressive-ex-30', 'past-progressive', 'He was merge the branch.', 'He was merging the branch.', 'Merge → merging.', 'medium', 'past-progressive-05'),
    mc('past-progressive-ex-31', 'past-progressive', 'During the outage, we _______ (monitor) server logs to find the root cause.', ['were monitoring', 'monitored', 'are monitoring', 'monitor'], 0, 'Ação em progresso no passado → were monitoring.', 'hard', 'past-progressive-05')
  ],

  'present-perfect': [
    mc('present-perfect-ex-22', 'present-perfect', 'She ___ already merged the hotfix.', ['has', 'have', 'is', 'did'], 0, 'She has merged.', 'easy', 'present-perfect-02'),
    mc('present-perfect-ex-23', 'present-perfect', 'We ___ not finished the sprint backlog yet.', ['have', 'has', 'are', 'did'], 0, 'We have not finished yet.', 'medium', 'present-perfect-06'),
    mc('present-perfect-ex-24', 'present-perfect', '___ you ever deployed with zero downtime?', ['Have', 'Has', 'Did', 'Are'], 0, 'Have you ever deployed...?', 'medium', 'present-perfect-05'),
    tr('present-perfect-ex-25', 'present-perfect', 'pt_to_en', 'Eu nunca trabalhei com Kubernetes.', ['I have never worked with Kubernetes.', 'I\'ve never worked with Kubernetes.'], 'Experiência de vida.', 'medium', 'present-perfect-05'),
    tr('present-perfect-ex-26', 'present-perfect', 'en_to_pt', 'They have released three major versions.', ['Eles lançaram três versões principais.', 'Eles já lançaram três versões principais.'], 'Present Perfect.', 'medium', 'present-perfect-03'),
    wo('present-perfect-ex-27', 'present-perfect', 'Ordene:', ['has', 'The', 'team', 'completed', 'the', 'migration', '.'], ['The', 'team', 'has', 'completed', 'the', 'migration', '.'], 'Has completed.', 'medium', 'present-perfect-02'),
    wo('present-perfect-ex-28', 'present-perfect', 'Ordene:', ['Have', 'you', 'ever', 'used', 'Docker', '?'], ['Have', 'you', 'ever', 'used', 'Docker', '?'], 'Have you ever used...?', 'medium', 'present-perfect-05'),
    err('present-perfect-ex-29', 'present-perfect', 'He have pushed the commit.', 'He has pushed the commit.', 'He → has.', 'easy', 'present-perfect-02'),
    err('present-perfect-ex-30', 'present-perfect', 'I have wrote the documentation.', 'I have written the documentation.', 'Write → written (irregular).', 'hard', 'present-perfect-08'),
    mc('present-perfect-ex-31', 'present-perfect', 'This year, our team _______ (ship) four major features to production.', ['has shipped', 'shipped', 'ships', 'is shipping'], 0, 'Resultado/experiência recente → has shipped.', 'medium', 'present-perfect-03')
  ],

  'future-will': [
    mc('future-will-ex-22', 'future-will', 'I ___ help you debug this issue.', ['will', 'am', 'going', 'would'], 0, 'Promessa espontânea → will.', 'easy', 'future-will-06'),
    mc('future-will-ex-23', 'future-will', 'The release ___ probably roll out tonight.', ['will', 'is', 'does', 'going'], 0, 'Previsão → will roll out.', 'medium', 'future-will-05'),
    mc('future-will-ex-24', 'future-will', '___ the CI pipeline pass on the next run?', ['Will', 'Is', 'Does', 'Are'], 0, 'Will the CI pipeline pass...?', 'medium', 'future-will-05'),
    tr('future-will-ex-25', 'future-will', 'pt_to_en', 'Vou revisar seu pull request agora.', ['I will review your pull request now.', 'I\'ll review your pull request now.'], 'Decisão instantânea → will.', 'medium', 'future-will-07'),
    tr('future-will-ex-26', 'future-will', 'en_to_pt', 'The build will fail without tests.', ['O build vai falhar sem testes.', 'A build falhará sem testes.'], 'Previsão.', 'medium', 'future-will-05'),
    wo('future-will-ex-27', 'future-will', 'Ordene:', ['will', 'She', 'fix', 'the', 'regression', 'today', '.'], ['She', 'will', 'fix', 'the', 'regression', 'today', '.'], 'She will fix...', 'easy', 'future-will-02'),
    wo('future-will-ex-28', 'future-will', 'Ordene:', ['Will', 'you', 'join', 'the', 'code', 'review', '?'], ['Will', 'you', 'join', 'the', 'code', 'review', '?'], 'Will you join...?', 'easy', 'future-will-04'),
    err('future-will-ex-29', 'future-will', 'The team will deploys tonight.', 'The team will deploy tonight.', 'Will + base verb.', 'easy', 'future-will-02'),
    err('future-will-ex-30', 'future-will', 'Will she merges the branch?', 'Will she merge the branch?', 'Will + merge (sem -s).', 'medium', 'future-will-04'),
    mc('future-will-ex-31', 'future-will', 'If the tests fail again, we _______ (rollback) the deployment immediately.', ['will rollback', 'rollback', 'are rolling back', 'rolled back'], 0, 'Decisão condicional futura → will rollback.', 'hard', 'future-will-07')
  ],

  'future-going-to': [
    mc('future-going-to-ex-22', 'future-going-to', 'We ___ going to refactor the payment module next sprint.', ['are', 'is', 'am', 'will'], 0, 'Plano → are going to.', 'medium', 'future-going-to-05'),
    mc('future-going-to-ex-23', 'future-going-to', 'She ___ going to present the architecture review tomorrow.', ['is', 'am', 'are', 'will'], 0, 'She is going to present.', 'medium', 'future-going-to-02'),
    mc('future-going-to-ex-24', 'future-going-to', '___ you going to upgrade the Node.js version?', ['Are', 'Will', 'Do', 'Is'], 0, 'Are you going to upgrade...?', 'medium', 'future-going-to-04'),
    tr('future-going-to-ex-25', 'future-going-to', 'pt_to_en', 'Vou implementar cache na API esta semana.', ['I am going to implement cache in the API this week.', 'I\'m going to implement caching in the API this week.'], 'Plano definido.', 'medium', 'future-going-to-05'),
    tr('future-going-to-ex-26', 'future-going-to', 'en_to_pt', 'They are going to migrate to the cloud.', ['Eles vão migrar para a nuvem.', 'Eles irão migrar para a nuvem.'], 'Plano/intenção.', 'medium', 'future-going-to-02'),
    wo('future-going-to-ex-27', 'future-going-to', 'Ordene:', ['is', 'The', 'team', 'going', 'to', 'release', 'v2', '.'], ['The', 'team', 'is', 'going', 'to', 'release', 'v2', '.'], 'Is going to release.', 'medium', 'future-going-to-02'),
    wo('future-going-to-ex-28', 'future-going-to', 'Ordene:', ['Are', 'you', 'going', 'to', 'write', 'tests', '?'], ['Are', 'you', 'going', 'to', 'write', 'tests', '?'], 'Are you going to write...?', 'easy', 'future-going-to-04'),
    err('future-going-to-ex-29', 'future-going-to', 'I going to deploy tonight.', 'I am going to deploy tonight.', 'Falta am/is/are.', 'easy', 'future-going-to-02'),
    err('future-going-to-ex-30', 'future-going-to', 'She are going to fix the bug.', 'She is going to fix the bug.', 'She → is.', 'easy', 'future-going-to-02'),
    mc('future-going-to-ex-31', 'future-going-to', 'Next quarter, we _______ (build) a new admin dashboard with Angular.', ['are going to build', 'build', 'built', 'will built'], 0, 'Plano de produto → are going to build.', 'medium', 'future-going-to-05')
  ],

  'modal-verbs': [
    mc('modal-verbs-ex-22', 'modal-verbs', 'Developers ___ push directly to the main branch.', ['must not', 'must not to', 'musts not', 'do must not'], 0, 'Must not = proibição.', 'medium', 'modal-verbs-07'),
    mc('modal-verbs-ex-23', 'modal-verbs', '___ I merge this hotfix without a code review?', ['May', 'Do', 'Am', 'Have'], 0, 'May I...? = permissão formal.', 'medium', 'modal-verbs-05'),
    mc('modal-verbs-ex-24', 'modal-verbs', 'We ___ have missed an edge case in the auth flow.', ['might', 'must to', 'can', 'shoulds'], 0, 'Might have = possibilidade no passado.', 'hard', 'modal-verbs-09'),
    tr('modal-verbs-ex-25', 'modal-verbs', 'pt_to_en', 'Você consegue rodar os testes localmente?', ['Can you run the tests locally?', 'Could you run the tests locally?'], 'Can/Could you...?', 'easy', 'modal-verbs-02'),
    tr('modal-verbs-ex-26', 'modal-verbs', 'en_to_pt', 'You should add logging before deploying.', ['Você deveria adicionar logging antes do deploy.', 'Você deveria adicionar logs antes de fazer deploy.'], 'Should = conselho.', 'medium', 'modal-verbs-04'),
    wo('modal-verbs-ex-27', 'modal-verbs', 'Ordene:', ['must', 'Developers', 'not', 'commit', 'secrets', '.'], ['Developers', 'must', 'not', 'commit', 'secrets', '.'], 'Developers must not commit secrets.', 'medium', 'modal-verbs-07'),
    wo('modal-verbs-ex-28', 'modal-verbs', 'Ordene:', ['Should', 'we', 'rollback', 'the', 'release', '?'], ['Should', 'we', 'rollback', 'the', 'release', '?'], 'Should we rollback...?', 'easy', 'modal-verbs-08'),
    err('modal-verbs-ex-29', 'modal-verbs', 'Does she must approve the PR?', 'Must she approve the PR?', 'Pergunta: Must + subject.', 'medium', 'modal-verbs-08'),
    err('modal-verbs-ex-30', 'modal-verbs', 'He can to access the staging server.', 'He can access the staging server.', 'Can + base verb (sem to).', 'easy', 'modal-verbs-02'),
    mc('modal-verbs-ex-31', 'modal-verbs', 'All pull requests _______ (pass) the CI pipeline before merge.', ['must pass', 'must to pass', 'must passes', 'must passing'], 0, 'Must + base verb (pass).', 'medium', 'modal-verbs-03')
  ],

  'in-on-at': [
    mc('in-on-at-ex-36', 'in-on-at', 'The API keys are stored _____ the .env file.', ['in', 'on', 'at', 'to'], 0, 'Dentro de arquivo → in.', 'medium', 'in-on-at-05'),
    mc('in-on-at-ex-37', 'in-on-at', 'We deploy new builds _____ Friday afternoons.', ['on', 'in', 'at', 'to'], 0, 'Dias da semana → on.', 'medium', 'in-on-at-06'),
    mc('in-on-at-ex-38', 'in-on-at', 'The standup starts _____ 9:30 AM.', ['at', 'in', 'on', 'to'], 0, 'Horário exato → at.', 'easy', 'in-on-at-02'),
    tr('in-on-at-ex-39', 'in-on-at', 'pt_to_en', 'O bug está em produção.', ['The bug is in production.'], 'In production (expressão fixa).', 'medium', 'in-on-at-04'),
    tr('in-on-at-ex-40', 'in-on-at', 'en_to_pt', 'She works on the frontend team.', ['Ela trabalha no time de frontend.', 'Ela trabalha na equipe de frontend.'], 'On the team.', 'medium', 'in-on-at-07'),
    wo('in-on-at-ex-41', 'in-on-at', 'Ordene:', ['The', 'docs', 'are', 'on', 'GitHub', '.'], ['The', 'docs', 'are', 'on', 'GitHub', '.'], 'On GitHub (plataforma).', 'easy', 'in-on-at-08'),
    wo('in-on-at-ex-42', 'in-on-at', 'Ordene:', ['We', 'met', 'at', 'the', 'office', 'yesterday', '.'], ['We', 'met', 'at', 'the', 'office', 'yesterday', '.'], 'At the office.', 'easy', 'in-on-at-02'),
    err('in-on-at-ex-43', 'in-on-at', 'The sprint ends in Friday.', 'The sprint ends on Friday.', 'Dias → on.', 'easy', 'in-on-at-06'),
    err('in-on-at-ex-44', 'in-on-at', 'He works in the DevOps team.', 'He works on the DevOps team.', 'Team → on the team.', 'medium', 'in-on-at-07'),
    mc('in-on-at-ex-45', 'in-on-at', 'Our microservices run _____ Docker containers in the cloud.', ['in', 'on', 'at', 'to'], 0, 'Dentro de containers → in.', 'medium', 'in-on-at-05')
  ]
};

export function mergeDevExercises(moduleId, baseExercises) {
  const dev = devExercisesByModule[moduleId] || [];
  return [...baseExercises, ...dev];
}
