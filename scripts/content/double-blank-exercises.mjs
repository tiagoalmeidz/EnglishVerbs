import { mc } from '../lib/exercise-builders.mjs';

function dbl(id, moduleId, label, sentence, options, correctIndex, explanation, difficulty, lessonId) {
  return mc(id, moduleId, `(${label}) ${sentence}`, options, correctIndex, explanation, difficulty, lessonId);
}

/** Exercícios com duas lacunas (afirmativo, interrogativo e negativo). Opções no formato "A / B". */
export const doubleBlankExercisesByModule = {
  'to-be': [
    dbl(
      'to-be-ex-32',
      'to-be',
      'To Be / Interrogative',
      '_______ the legacy API endpoints _______ (be) protected by OAuth 2.0?',
      ['Are / protected', 'Is / protected', 'Are / protecting', 'Do / protect'],
      0,
      'Endpoints (plural) → Are + past participle (passive).',
      'medium',
      'to-be-04'
    ),
    dbl(
      'to-be-ex-33',
      'to-be',
      'To Be / Interrogative',
      '_______ the staging servers _______ (be) offline during the database migration?',
      ['Are / still', 'Is / still', 'Were / still', 'Are / being'],
      0,
      'Servers (plural) → Are + still (complemento após be).',
      'medium',
      'to-be-07'
    ),
    dbl(
      'to-be-ex-35',
      'to-be',
      'To Be / Interrogative',
      '_______ the CI pipeline results _______ (be) visible on the dashboard?',
      ['Are / currently', 'Is / currently', 'Are / current', 'Do / currently'],
      0,
      'Results (plural) → Are currently visible.',
      'medium',
      'to-be-05'
    ),
    dbl(
      'to-be-ex-36',
      'to-be',
      'To Be / Interrogative',
      '_______ your Docker containers _______ (be) running the latest image?',
      ['Are / still', 'Is / still', 'Were / still', 'Do / still'],
      0,
      'Containers (plural) → Are still running.',
      'easy',
      'to-be-04'
    ),
    dbl(
      'to-be-ex-37',
      'to-be',
      'To Be / Interrogative',
      '_______ the production logs _______ (be) stored in Elasticsearch?',
      ['Are / being', 'Is / being', 'Are / been', 'Do / being'],
      0,
      'Logs (plural) → Are being stored (passive).',
      'hard',
      'to-be-04'
    ),
    dbl(
      'to-be-ex-34',
      'to-be',
      'To Be / Interrogative',
      '_______ your unit tests _______ (be) passing on the main branch?',
      ['Are / still', 'Is / still', 'Do / still', 'Are / pass'],
      0,
      'Tests (plural) → Are + still (complemento após be).',
      'easy',
      'to-be-04'
    ),
    dbl(
      'to-be-ex-38',
      'to-be',
      'To Be / Affirmative',
      'The staging servers _______ _______ (be) offline during the database migration.',
      ['are / still', 'is / still', 'were / still', 'are / being'],
      0,
      'Servers (plural) → are still offline.',
      'medium',
      'to-be-07'
    ),
    dbl(
      'to-be-ex-39',
      'to-be',
      'To Be / Affirmative',
      'The production API endpoints _______ _______ (be) protected by OAuth 2.0.',
      ['are / currently', 'is / currently', 'are / being', 'do / not'],
      0,
      'Endpoints (plural) → are currently protected.',
      'medium',
      'to-be-05'
    ),
    dbl(
      'to-be-ex-40',
      'to-be',
      'To Be / Affirmative',
      'The CI pipeline results _______ _______ (be) visible on the dashboard now.',
      ['are / now', 'is / now', 'are / not', 'were / now'],
      0,
      'Results (plural) → are now visible.',
      'easy',
      'to-be-02'
    ),
    dbl(
      'to-be-ex-41',
      'to-be',
      'To Be / Negative',
      'The unit tests _______ _______ (be) passing on the main branch.',
      ['are / not', 'is / not', 'are / no', 'do / not'],
      0,
      'Tests (plural) → are not passing.',
      'medium',
      'to-be-03'
    ),
    dbl(
      'to-be-ex-42',
      'to-be',
      'To Be / Negative',
      '_______ the Docker containers _______ (be) connected to the production network?',
      ['Are / not', 'Is / not', 'Are / no', 'Do / not'],
      0,
      'Containers (plural) → Are not connected.',
      'medium',
      'to-be-04'
    ),
    dbl(
      'to-be-ex-43',
      'to-be',
      'To Be / Negative',
      'The legacy endpoints _______ _______ (be) exposed without authentication.',
      ['are / not', 'is / not', 'are / no', 'were / not'],
      0,
      'Endpoints (plural) → are not exposed.',
      'medium',
      'to-be-03'
    )
  ],

  'simple-present': [
    dbl(
      'simple-present-ex-32',
      'simple-present',
      'Simple Present / Interrogative',
      '_______ the backend team _______ (use) PostgreSQL in production?',
      ['Does / use', 'Do / use', 'Do / uses', 'Is / use'],
      0,
      'Team (singular) → Does + base verb.',
      'medium',
      'simple-present-05'
    ),
    dbl(
      'simple-present-ex-33',
      'simple-present',
      'Simple Present / Interrogative',
      '_______ the DevOps team _______ (maintain) the Kubernetes cluster?',
      ['Does / maintain', 'Do / maintain', 'Is / maintaining', 'Does / maintains'],
      0,
      'Team (singular) → Does + base verb.',
      'medium',
      'simple-present-03'
    ),
    dbl(
      'simple-present-ex-35',
      'simple-present',
      'Simple Present / Interrogative',
      '_______ automated tests _______ (run) on every commit?',
      ['Do / run', 'Does / run', 'Are / run', 'Do / runs'],
      0,
      'Tests (plural) → Do + base verb.',
      'medium',
      'simple-present-05'
    ),
    dbl(
      'simple-present-ex-36',
      'simple-present',
      'Simple Present / Interrogative',
      '_______ the API gateway _______ (route) traffic to microservices?',
      ['Does / route', 'Do / route', 'Is / routing', 'Does / routes'],
      0,
      'Gateway (singular) → Does + base verb.',
      'medium',
      'simple-present-03'
    ),
    dbl(
      'simple-present-ex-37',
      'simple-present',
      'Simple Present / Interrogative',
      '_______ your CI scripts _______ (execute) unit tests before merge?',
      ['Do / execute', 'Does / execute', 'Are / execute', 'Do / executes'],
      0,
      'Scripts (plural) → Do + execute.',
      'easy',
      'simple-present-05'
    ),
    dbl(
      'simple-present-ex-34',
      'simple-present',
      'Simple Present / Interrogative',
      '_______ you _______ (write) unit tests before opening a pull request?',
      ['Do / write', 'Does / write', 'Are / write', 'Do / writes'],
      0,
      'You → Do + base verb.',
      'easy',
      'simple-present-05'
    ),
    dbl(
      'simple-present-ex-38',
      'simple-present',
      'Simple Present / Affirmative',
      'The API gateway _______ _______ (route) traffic to microservices.',
      ['always / routes', 'always / route', 'usually / route', 'does / routes'],
      0,
      'Gateway (3ª pessoa) → always routes.',
      'medium',
      'simple-present-03'
    ),
    dbl(
      'simple-present-ex-39',
      'simple-present',
      'Simple Present / Affirmative',
      'Automated tests _______ _______ (run) on every commit.',
      ['automatically / run', 'automatic / run', 'automatically / runs', 'are / run'],
      0,
      'Tests (plural) → automatically run.',
      'medium',
      'simple-present-06'
    ),
    dbl(
      'simple-present-ex-40',
      'simple-present',
      'Simple Present / Affirmative',
      'The DevOps team _______ _______ (maintain) the Kubernetes cluster.',
      ['regularly / maintains', 'regular / maintain', 'regularly / maintain', 'does / maintains'],
      0,
      'Team (singular) → regularly maintains.',
      'medium',
      'simple-present-03'
    ),
    dbl(
      'simple-present-ex-41',
      'simple-present',
      'Simple Present / Negative',
      'The API gateway _______ _______ (accept) unauthenticated requests.',
      ['does / not accept', 'do / not accept', 'is / not accepting', 'does / not'],
      0,
      'Gateway (3ª pessoa) → does not accept.',
      'medium',
      'simple-present-03'
    ),
    dbl(
      'simple-present-ex-42',
      'simple-present',
      'Simple Present / Negative',
      '_______ the backend team _______ (deploy) without running tests?',
      ['Does / not deploy', 'Do / not deploy', 'Is / not deploying', 'Does / not'],
      0,
      'Team (singular) → Does not deploy.',
      'medium',
      'simple-present-05'
    ),
    dbl(
      'simple-present-ex-43',
      'simple-present',
      'Simple Present / Negative',
      'Automated tests _______ _______ (run) if the pipeline is broken.',
      ['do / not run', 'does / not run', 'are / not running', 'do / not'],
      0,
      'Tests (plural) → do not run.',
      'medium',
      'simple-present-06'
    )
  ],

  'present-progressive': [
    dbl(
      'present-progressive-ex-32',
      'present-progressive',
      'Present Continuous / Interrogative',
      '_______ the QA team _______ (test) the checkout flow right now?',
      ['Are / testing', 'Is / testing', 'Are / test', 'Do / testing'],
      0,
      'Team (plural/collective) → Are + -ing.',
      'medium',
      'present-progressive-04'
    ),
    dbl(
      'present-progressive-ex-33',
      'present-progressive',
      'Present Continuous / Interrogative',
      '_______ they _______ (wait) for the CI pipeline to finish?',
      ['Are / waiting', 'Is / waiting', 'Do / wait', 'Are / wait'],
      0,
      'They → Are + -ing.',
      'easy',
      'present-progressive-04'
    ),
    dbl(
      'present-progressive-ex-34',
      'present-progressive',
      'Present Continuous / Interrogative',
      '_______ she _______ (review) your pull request this afternoon?',
      ['Is / reviewing', 'Are / reviewing', 'Does / review', 'Is / review'],
      0,
      'She → Is + -ing.',
      'easy',
      'present-progressive-04'
    ),
    dbl(
      'present-progressive-ex-35',
      'present-progressive',
      'Present Continuous / Interrogative',
      '_______ the backend engineers _______ (pair) on the authentication refactor?',
      ['Are / pairing', 'Is / pairing', 'Do / pair', 'Are / pair'],
      0,
      'Engineers (plural) → Are + -ing.',
      'medium',
      'present-progressive-04'
    ),
    dbl(
      'present-progressive-ex-36',
      'present-progressive',
      'Present Continuous / Interrogative',
      '_______ he _______ (configure) the new staging environment right now?',
      ['Is / configuring', 'Are / configuring', 'Does / configure', 'Is / configure'],
      0,
      'He → Is + -ing.',
      'easy',
      'present-progressive-04'
    ),
    dbl(
      'present-progressive-ex-37',
      'present-progressive',
      'Present Continuous / Interrogative',
      '_______ we _______ (monitor) error rates during the release?',
      ['Are / monitoring', 'Is / monitoring', 'Do / monitor', 'Are / monitor'],
      0,
      'We → Are + -ing.',
      'medium',
      'present-progressive-04'
    ),
    dbl(
      'present-progressive-ex-38',
      'present-progressive',
      'Present Continuous / Affirmative',
      'The QA team _______ _______ (test) the checkout flow right now.',
      ['is / testing', 'are / testing', 'is / test', 'does / testing'],
      0,
      'Team → is testing (ação agora).',
      'medium',
      'present-progressive-05'
    ),
    dbl(
      'present-progressive-ex-39',
      'present-progressive',
      'Present Continuous / Affirmative',
      'The backend engineers _______ _______ (pair) on the authentication refactor.',
      ['are / pairing', 'is / pairing', 'are / pair', 'do / pairing'],
      0,
      'Engineers (plural) → are pairing.',
      'medium',
      'present-progressive-02'
    ),
    dbl(
      'present-progressive-ex-40',
      'present-progressive',
      'Present Continuous / Affirmative',
      'She _______ _______ (review) your pull request this afternoon.',
      ['is / reviewing', 'are / reviewing', 'is / review', 'does / reviewing'],
      0,
      'She → is reviewing.',
      'easy',
      'present-progressive-02'
    ),
    dbl(
      'present-progressive-ex-41',
      'present-progressive',
      'Present Continuous / Negative',
      'The QA team _______ _______ (test) on production right now.',
      ['is / not testing', 'are / not testing', 'is / not test', 'does / not testing'],
      0,
      'Team → is not testing on production.',
      'medium',
      'present-progressive-03'
    ),
    dbl(
      'present-progressive-ex-42',
      'present-progressive',
      'Present Continuous / Negative',
      '_______ they _______ (deploy) during peak hours?',
      ['Are / not deploying', 'Is / not deploying', 'Do / not deploy', 'Are / not deploy'],
      0,
      'They → Are not deploying.',
      'medium',
      'present-progressive-03'
    ),
    dbl(
      'present-progressive-ex-43',
      'present-progressive',
      'Present Continuous / Negative',
      'We _______ _______ (push) directly to main at the moment.',
      ['are / not pushing', 'is / not pushing', 'are / not push', 'do / not pushing'],
      0,
      'We → are not pushing.',
      'medium',
      'present-progressive-03'
    )
  ],

  'simple-past': [
    dbl(
      'simple-past-ex-32',
      'simple-past',
      'Past Simple / Interrogative',
      '_______ the team _______ (deploy) the hotfix to production last night?',
      ['Did / deploy', 'Do / deploy', 'Did / deployed', 'Was / deploy'],
      0,
      'Pergunta no passado → Did + base verb.',
      'medium',
      'simple-past-05'
    ),
    dbl(
      'simple-past-ex-33',
      'simple-past',
      'Past Simple / Interrogative',
      '_______ the team _______ (rollback) the deployment after the incident?',
      ['Did / rollback', 'Do / rollback', 'Was / rollback', 'Did / rolled'],
      0,
      'Pergunta no passado → Did + base verb.',
      'medium',
      'simple-past-02'
    ),
    dbl(
      'simple-past-ex-35',
      'simple-past',
      'Past Simple / Interrogative',
      '_______ she _______ (approve) your pull request yesterday?',
      ['Did / approve', 'Does / approve', 'Was / approve', 'Did / approved'],
      0,
      'Did + approve (base form).',
      'easy',
      'simple-past-05'
    ),
    dbl(
      'simple-past-ex-36',
      'simple-past',
      'Past Simple / Interrogative',
      '_______ they _______ (fix) the memory leak before the demo?',
      ['Did / fix', 'Do / fix', 'Were / fix', 'Did / fixed'],
      0,
      'Did + fix (não fixed).',
      'medium',
      'simple-past-05'
    ),
    dbl(
      'simple-past-ex-37',
      'simple-past',
      'Past Simple / Interrogative',
      '_______ the build _______ (pass) on the first try last night?',
      ['Did / pass', 'Does / pass', 'Was / pass', 'Did / passed'],
      0,
      'Build (singular) → Did pass.',
      'medium',
      'simple-past-05'
    ),
    dbl(
      'simple-past-ex-34',
      'simple-past',
      'Past Simple / Interrogative',
      '_______ you _______ (run) the integration tests locally yesterday?',
      ['Did / run', 'Do / run', 'Were / run', 'Did / ran'],
      0,
      'Did + base verb (run, não ran).',
      'easy',
      'simple-past-05'
    ),
    dbl(
      'simple-past-ex-38',
      'simple-past',
      'Past Simple / Affirmative',
      'The team _______ _______ (deploy) the hotfix to production last night.',
      ['successfully / deployed', 'successful / deploy', 'successfully / deploy', 'did / deployed'],
      0,
      'Advérbio + deployed (Past Simple).',
      'medium',
      'simple-past-07'
    ),
    dbl(
      'simple-past-ex-39',
      'simple-past',
      'Past Simple / Affirmative',
      'After the outage, the team _______ _______ (add) structured logging to the API.',
      ['immediately / added', 'immediate / add', 'immediately / add', 'did / added'],
      0,
      'Advérbio + added.',
      'medium',
      'simple-past-02'
    ),
    dbl(
      'simple-past-ex-40',
      'simple-past',
      'Past Simple / Affirmative',
      'She _______ _______ (approve) your pull request yesterday.',
      ['finally / approved', 'final / approve', 'finally / approve', 'did / approved'],
      0,
      'Advérbio + approved.',
      'easy',
      'simple-past-03'
    ),
    dbl(
      'simple-past-ex-41',
      'simple-past',
      'Past Simple / Negative',
      'The team _______ _______ (deploy) the broken build last night.',
      ['did / not deploy', 'does / not deploy', 'was / not deploy', 'did / not deployed'],
      0,
      'Negativa no passado → did not deploy.',
      'medium',
      'simple-past-03'
    ),
    dbl(
      'simple-past-ex-42',
      'simple-past',
      'Past Simple / Negative',
      '_______ she _______ (merge) the branch without approval yesterday?',
      ['Did / not merge', 'Does / not merge', 'Was / not merge', 'Did / not merged'],
      0,
      'Did not merge (base form após not).',
      'medium',
      'simple-past-05'
    ),
    dbl(
      'simple-past-ex-43',
      'simple-past',
      'Past Simple / Negative',
      'They _______ _______ (run) integration tests before the release.',
      ['did / not run', 'do / not run', 'were / not run', 'did / not ran'],
      0,
      'Did not run (run, não ran).',
      'medium',
      'simple-past-05'
    )
  ],

  'past-progressive': [
    dbl(
      'past-progressive-ex-32',
      'past-progressive',
      'Past Continuous / Interrogative',
      '_______ the developers _______ (discuss) the new UI design when the manager walked in?',
      ['Were / discussing', 'Was / discussing', 'Were / discuss', 'Did / discuss'],
      0,
      'Developers (plural) → Were + -ing.',
      'medium',
      'past-progressive-04'
    ),
    dbl(
      'past-progressive-ex-33',
      'past-progressive',
      'Past Continuous / Interrogative',
      '_______ the SRE team _______ (investigate) the latency spike when the alert fired?',
      ['Was / investigating', 'Were / investigating', 'Was / investigate', 'Did / investigate'],
      0,
      'Team (singular) → Was + -ing.',
      'medium',
      'past-progressive-05'
    ),
    dbl(
      'past-progressive-ex-35',
      'past-progressive',
      'Past Continuous / Interrogative',
      '_______ the frontend developers _______ (refactor) the dashboard when the meeting ended?',
      ['Were / refactoring', 'Was / refactoring', 'Were / refactor', 'Did / refactor'],
      0,
      'Developers (plural) → Were + -ing.',
      'medium',
      'past-progressive-04'
    ),
    dbl(
      'past-progressive-ex-36',
      'past-progressive',
      'Past Continuous / Interrogative',
      '_______ he _______ (deploy) to staging when the pipeline failed?',
      ['Was / deploying', 'Were / deploying', 'Was / deploy', 'Did / deploy'],
      0,
      'He → Was + -ing.',
      'medium',
      'past-progressive-04'
    ),
    dbl(
      'past-progressive-ex-37',
      'past-progressive',
      'Past Continuous / Interrogative',
      '_______ you _______ (review) the architecture proposal during the call?',
      ['Were / reviewing', 'Was / reviewing', 'Did / review', 'Are / reviewing'],
      0,
      'You → Were + -ing.',
      'medium',
      'past-progressive-04'
    ),
    dbl(
      'past-progressive-ex-34',
      'past-progressive',
      'Past Continuous / Interrogative',
      '_______ you _______ (debug) the memory leak when the standup started?',
      ['Were / debugging', 'Was / debugging', 'Did / debug', 'Are / debugging'],
      0,
      'You → Were + -ing.',
      'medium',
      'past-progressive-04'
    ),
    dbl(
      'past-progressive-ex-38',
      'past-progressive',
      'Past Continuous / Affirmative',
      'The developers _______ _______ (discuss) the new UI design when the manager walked in.',
      ['were / discussing', 'was / discussing', 'were / discuss', 'did / discussing'],
      0,
      'Developers (plural) → were discussing.',
      'medium',
      'past-progressive-04'
    ),
    dbl(
      'past-progressive-ex-39',
      'past-progressive',
      'Past Continuous / Affirmative',
      'The SRE team _______ _______ (investigate) the latency spike when the alert fired.',
      ['was / investigating', 'were / investigating', 'was / investigate', 'did / investigating'],
      0,
      'Team (singular) → was investigating.',
      'medium',
      'past-progressive-05'
    ),
    dbl(
      'past-progressive-ex-40',
      'past-progressive',
      'Past Continuous / Affirmative',
      'The frontend developers _______ _______ (refactor) the dashboard when the meeting ended.',
      ['were / refactoring', 'was / refactoring', 'were / refactor', 'did / refactoring'],
      0,
      'Developers (plural) → were refactoring.',
      'medium',
      'past-progressive-02'
    ),
    dbl(
      'past-progressive-ex-41',
      'past-progressive',
      'Past Continuous / Negative',
      'The developers _______ _______ (discuss) the security issue when the call ended.',
      ['were / not discussing', 'was / not discussing', 'were / not discuss', 'did / not discussing'],
      0,
      'Developers → were not discussing.',
      'medium',
      'past-progressive-03'
    ),
    dbl(
      'past-progressive-ex-42',
      'past-progressive',
      'Past Continuous / Negative',
      '_______ the SRE team _______ (monitor) the logs when the outage started?',
      ['Was / not monitoring', 'Were / not monitoring', 'Was / not monitor', 'Did / not monitoring'],
      0,
      'Team (singular) → Was not monitoring.',
      'medium',
      'past-progressive-03'
    ),
    dbl(
      'past-progressive-ex-43',
      'past-progressive',
      'Past Continuous / Negative',
      'He _______ _______ (debug) the memory leak when the standup started.',
      ['was / not debugging', 'were / not debugging', 'was / not debug', 'did / not debugging'],
      0,
      'He → was not debugging.',
      'medium',
      'past-progressive-03'
    )
  ],

  'present-perfect': [
    dbl(
      'present-perfect-ex-32',
      'present-perfect',
      'Present Perfect / Interrogative',
      '_______ the team _______ (ship) a production release this month yet?',
      ['Have / shipped', 'Has / shipped', 'Have / ship', 'Did / ship'],
      0,
      'Team (plural) → Have + past participle.',
      'medium',
      'present-perfect-05'
    ),
    dbl(
      'present-perfect-ex-33',
      'present-perfect',
      'Present Perfect / Interrogative',
      '_______ your team _______ (finish) the security audit yet?',
      ['Has / finished', 'Have / finished', 'Has / finish', 'Did / finish'],
      0,
      'Team (singular) → Has + past participle.',
      'medium',
      'present-perfect-03'
    ),
    dbl(
      'present-perfect-ex-35',
      'present-perfect',
      'Present Perfect / Interrogative',
      '_______ they _______ (integrate) OAuth 2.0 into the API yet?',
      ['Have / integrated', 'Has / integrated', 'Have / integrate', 'Did / integrate'],
      0,
      'They → Have + past participle.',
      'medium',
      'present-perfect-05'
    ),
    dbl(
      'present-perfect-ex-36',
      'present-perfect',
      'Present Perfect / Interrogative',
      '_______ he _______ (work) with event-driven architecture before?',
      ['Has / worked', 'Have / worked', 'Has / work', 'Did / worked'],
      0,
      'He → Has + worked.',
      'medium',
      'present-perfect-05'
    ),
    dbl(
      'present-perfect-ex-37',
      'present-perfect',
      'Present Perfect / Interrogative',
      '_______ the platform _______ (reduce) downtime since the last upgrade?',
      ['Has / reduced', 'Have / reduced', 'Has / reduce', 'Did / reduce'],
      0,
      'Platform (singular) → Has + reduced.',
      'hard',
      'present-perfect-03'
    ),
    dbl(
      'present-perfect-ex-34',
      'present-perfect',
      'Present Perfect / Interrogative',
      '_______ she _______ (work) with Kubernetes before joining this company?',
      ['Has / worked', 'Have / worked', 'Has / work', 'Did / worked'],
      0,
      'She → Has + past participle.',
      'medium',
      'present-perfect-05'
    ),
    dbl(
      'present-perfect-ex-38',
      'present-perfect',
      'Present Perfect / Affirmative',
      'Since the migration, the team _______ _______ (deploy) to production five times.',
      ['has / already', 'have / already', 'has / deployed', 'did / deploy'],
      0,
      'Team (singular) → has already deployed.',
      'medium',
      'present-perfect-03'
    ),
    dbl(
      'present-perfect-ex-39',
      'present-perfect',
      'Present Perfect / Affirmative',
      'Our squad _______ _______ (fix) twelve critical bugs since the last sprint.',
      ['has / already', 'have / already', 'has / fixed', 'did / fix'],
      0,
      'Squad (singular) → has already fixed.',
      'medium',
      'present-perfect-03'
    ),
    dbl(
      'present-perfect-ex-40',
      'present-perfect',
      'Present Perfect / Affirmative',
      'They _______ _______ (integrate) OAuth 2.0 into the API recently.',
      ['have / already', 'has / already', 'have / integrate', 'did / integrate'],
      0,
      'They → have already integrated.',
      'medium',
      'present-perfect-02'
    ),
    dbl(
      'present-perfect-ex-41',
      'present-perfect',
      'Present Perfect / Negative',
      'The team _______ _______ (finish) the security audit yet.',
      ['has / not finished', 'have / not finished', 'has / not finish', 'did / not finish'],
      0,
      'Team (singular) → has not finished yet.',
      'medium',
      'present-perfect-06'
    ),
    dbl(
      'present-perfect-ex-42',
      'present-perfect',
      'Present Perfect / Negative',
      '_______ they _______ (integrate) OAuth 2.0 into the API yet?',
      ['Have / not integrated', 'Has / not integrated', 'Have / not integrate', 'Did / not integrate'],
      0,
      'They → Have not integrated yet.',
      'medium',
      'present-perfect-06'
    ),
    dbl(
      'present-perfect-ex-43',
      'present-perfect',
      'Present Perfect / Negative',
      'She _______ _______ (work) with this framework before.',
      ['has / not worked', 'have / not worked', 'has / not work', 'did / not worked'],
      0,
      'She → has not worked before.',
      'medium',
      'present-perfect-06'
    )
  ],

  'future-will': [
    dbl(
      'future-will-ex-32',
      'future-will',
      'Future (Will) / Interrogative',
      '_______ the platform _______ (support) multi-factor authentication next quarter?',
      ['Will / support', 'Will / supports', 'Is / support', 'Will / supporting'],
      0,
      'Will + base verb.',
      'medium',
      'future-will-05'
    ),
    dbl(
      'future-will-ex-33',
      'future-will',
      'Future (Will) / Interrogative',
      '_______ the DevOps team _______ (notify) everyone before the maintenance window?',
      ['Will / notify', 'Will / notifies', 'Are / notify', 'Will / notified'],
      0,
      'Will + base verb (notify).',
      'medium',
      'future-will-02'
    ),
    dbl(
      'future-will-ex-35',
      'future-will',
      'Future (Will) / Interrogative',
      '_______ the API _______ (handle) more concurrent users after the upgrade?',
      ['Will / handle', 'Will / handles', 'Is / handle', 'Will / handling'],
      0,
      'Will + handle.',
      'medium',
      'future-will-05'
    ),
    dbl(
      'future-will-ex-36',
      'future-will',
      'Future (Will) / Interrogative',
      '_______ she _______ (fix) the regression before the release?',
      ['Will / fix', 'Will / fixes', 'Is / fix', 'Will / fixed'],
      0,
      'Will + fix.',
      'easy',
      'future-will-04'
    ),
    dbl(
      'future-will-ex-37',
      'future-will',
      'Future (Will) / Interrogative',
      '_______ we _______ (migrate) to the cloud provider next month?',
      ['Will / migrate', 'Will / migrates', 'Are / migrate', 'Will / migrated'],
      0,
      'Will + migrate.',
      'medium',
      'future-will-05'
    ),
    dbl(
      'future-will-ex-34',
      'future-will',
      'Future (Will) / Interrogative',
      '_______ you _______ (join) the architecture review call tomorrow?',
      ['Will / join', 'Will / joins', 'Are / join', 'Do / join'],
      0,
      'Will you join...?',
      'easy',
      'future-will-04'
    ),
    dbl(
      'future-will-ex-38',
      'future-will',
      'Future (Will) / Affirmative',
      'The platform _______ _______ (notify) all users before the scheduled maintenance.',
      ['will / notify', 'will / notifies', 'is / notifying', 'will / notified'],
      0,
      'Will + notify (base form).',
      'medium',
      'future-will-02'
    ),
    dbl(
      'future-will-ex-39',
      'future-will',
      'Future (Will) / Affirmative',
      'The release manager _______ _______ (send) a status update before the deployment window.',
      ['will / send', 'will / sends', 'is / send', 'will / sent'],
      0,
      'Will + send.',
      'medium',
      'future-will-02'
    ),
    dbl(
      'future-will-ex-40',
      'future-will',
      'Future (Will) / Affirmative',
      'She _______ _______ (fix) the regression before the release.',
      ['will / fix', 'will / fixes', 'is / fix', 'will / fixed'],
      0,
      'Will + fix (base form).',
      'easy',
      'future-will-02'
    ),
    dbl(
      'future-will-ex-41',
      'future-will',
      'Future (Will) / Negative',
      'The platform _______ _______ (notify) users without prior approval.',
      ['will / not notify', 'will / not notifies', 'is / not notify', 'will / not notified'],
      0,
      'Will not + base verb.',
      'medium',
      'future-will-03'
    ),
    dbl(
      'future-will-ex-42',
      'future-will',
      'Future (Will) / Negative',
      '_______ the API _______ (handle) that traffic after the upgrade?',
      ['Will / not handle', 'Will / not handles', 'Is / not handle', 'Will / not handling'],
      0,
      'Will not handle.',
      'medium',
      'future-will-05'
    ),
    dbl(
      'future-will-ex-43',
      'future-will',
      'Future (Will) / Negative',
      'We _______ _______ (rollback) unless the tests pass.',
      ['will / not rollback', 'will / not rollbacks', 'are / not rollback', 'will / not rolled back'],
      0,
      'Will not rollback.',
      'medium',
      'future-will-03'
    )
  ],

  'future-going-to': [
    dbl(
      'future-going-to-ex-32',
      'future-going-to',
      'Future (Going To) / Interrogative',
      '_______ the engineers _______ (implement) rate limiting next sprint?',
      ['Are / going to implement', 'Is / going to implement', 'Will / implement', 'Are / implementing'],
      0,
      'Engineers (plural) → Are going to + base verb.',
      'medium',
      'future-going-to-04'
    ),
    dbl(
      'future-going-to-ex-33',
      'future-going-to',
      'Future (Going To) / Interrogative',
      '_______ they _______ (upgrade) the logging stack this month?',
      ['Are / going to upgrade', 'Is / going to upgrade', 'Will / upgrade', 'Are / upgrading'],
      0,
      'They → Are going to + base verb.',
      'medium',
      'future-going-to-05'
    ),
    dbl(
      'future-going-to-ex-35',
      'future-going-to',
      'Future (Going To) / Interrogative',
      '_______ the backend team _______ (split) the monolith next sprint?',
      ['Is / going to split', 'Are / going to split', 'Will / split', 'Is / splitting'],
      0,
      'Team (singular) → Is going to split.',
      'medium',
      'future-going-to-05'
    ),
    dbl(
      'future-going-to-ex-36',
      'future-going-to',
      'Future (Going To) / Interrogative',
      '_______ we _______ (add) rate limiting to the public API?',
      ['Are / going to add', 'Is / going to add', 'Will / add', 'Are / adding'],
      0,
      'We → Are going to add.',
      'easy',
      'future-going-to-04'
    ),
    dbl(
      'future-going-to-ex-37',
      'future-going-to',
      'Future (Going To) / Interrogative',
      '_______ she _______ (present) the architecture review on Friday?',
      ['Is / going to present', 'Are / going to present', 'Will / present', 'Is / presenting'],
      0,
      'She → Is going to present.',
      'medium',
      'future-going-to-04'
    ),
    dbl(
      'future-going-to-ex-34',
      'future-going-to',
      'Future (Going To) / Interrogative',
      '_______ you _______ (refactor) the authentication module this week?',
      ['Are / going to refactor', 'Will / refactor', 'Are / refactoring', 'Do / refactor'],
      0,
      'Are you going to refactor...?',
      'medium',
      'future-going-to-04'
    ),
    dbl(
      'future-going-to-ex-38',
      'future-going-to',
      'Future (Going To) / Affirmative',
      'The engineers _______ _______ (implement) rate limiting next sprint.',
      ['are / going to implement', 'is / going to implement', 'will / implement', 'are / implementing'],
      0,
      'Engineers (plural) → are going to implement.',
      'medium',
      'future-going-to-04'
    ),
    dbl(
      'future-going-to-ex-39',
      'future-going-to',
      'Future (Going To) / Affirmative',
      'The platform team _______ _______ (migrate) the database next quarter.',
      ['is / going to migrate', 'are / going to migrate', 'will / migrate', 'is / migrating'],
      0,
      'Team (singular) → is going to migrate.',
      'medium',
      'future-going-to-05'
    ),
    dbl(
      'future-going-to-ex-40',
      'future-going-to',
      'Future (Going To) / Affirmative',
      'We _______ _______ (refactor) the authentication module this week.',
      ['are / going to refactor', 'is / going to refactor', 'will / refactor', 'are / refactoring'],
      0,
      'We → are going to refactor.',
      'medium',
      'future-going-to-02'
    ),
    dbl(
      'future-going-to-ex-41',
      'future-going-to',
      'Future (Going To) / Negative',
      'The engineers _______ _______ (deploy) on Friday after all.',
      ['are / not going to deploy', 'is / not going to deploy', 'will / not deploy', 'are / not deploying'],
      0,
      'Engineers → are not going to deploy.',
      'medium',
      'future-going-to-03'
    ),
    dbl(
      'future-going-to-ex-42',
      'future-going-to',
      'Future (Going To) / Negative',
      '_______ the team _______ (migrate) the database this quarter?',
      ['Is / not going to migrate', 'Are / not going to migrate', 'Will / not migrate', 'Is / not migrating'],
      0,
      'Team (singular) → Is not going to migrate.',
      'medium',
      'future-going-to-03'
    ),
    dbl(
      'future-going-to-ex-43',
      'future-going-to',
      'Future (Going To) / Negative',
      'We _______ _______ (skip) the code review this week.',
      ['are / not going to skip', 'is / not going to skip', 'will / not skip', 'are / not skipping'],
      0,
      'We → are not going to skip.',
      'medium',
      'future-going-to-03'
    )
  ],

  'modal-verbs': [
    dbl(
      'modal-verbs-ex-32',
      'modal-verbs',
      'Modal Verbs / Interrogative',
      '_______ you _______ (deploy) to production without QA approval?',
      ['Can / deploy', 'Do / deploy', 'Are / deploy', 'Does / deploy'],
      0,
      'Can you deploy...? (permissão/habilidade).',
      'medium',
      'modal-verbs-08'
    ),
    dbl(
      'modal-verbs-ex-33',
      'modal-verbs',
      'Modal Verbs / Interrogative',
      '_______ all developers _______ (write) unit tests before merging?',
      ['Must / write', 'Do / write', 'Are / write', 'Must / writes'],
      0,
      'Must = obrigação (regra do time).',
      'medium',
      'modal-verbs-03'
    ),
    dbl(
      'modal-verbs-ex-34',
      'modal-verbs',
      'Modal Verbs / Interrogative',
      '_______ you _______ (review) my pull request when you have time?',
      ['Could / review', 'Do / review', 'Are / review', 'Could / reviews'],
      0,
      'Could you...? = pedido educado.',
      'easy',
      'modal-verbs-08'
    ),
    dbl(
      'modal-verbs-ex-35',
      'modal-verbs',
      'Modal Verbs / Interrogative',
      '_______ we _______ (rollback) the release after these test failures?',
      ['Should / rollback', 'Do / rollback', 'Are / rollback', 'Should / rollbacks'],
      0,
      'Should we...? = pedir conselho.',
      'medium',
      'modal-verbs-04'
    ),
    dbl(
      'modal-verbs-ex-36',
      'modal-verbs',
      'Modal Verbs / Interrogative',
      '_______ the build _______ (fail) if we skip integration tests?',
      ['Might / fail', 'Must / fail', 'Do / fail', 'Might / fails'],
      0,
      'Might = possibilidade.',
      'medium',
      'modal-verbs-05'
    ),
    dbl(
      'modal-verbs-ex-37',
      'modal-verbs',
      'Modal Verbs / Interrogative',
      '_______ I _______ (merge) this hotfix without a code review?',
      ['May / merge', 'Do / merge', 'Am / merge', 'May / merges'],
      0,
      'May I...? = permissão formal.',
      'medium',
      'modal-verbs-05'
    ),
    dbl(
      'modal-verbs-ex-38',
      'modal-verbs',
      'Modal Verbs / Affirmative',
      'Every developer _______ _______ (run) tests before opening a pull request.',
      ['must / run', 'must / runs', 'must to / run', 'must / running'],
      0,
      'Must + base verb (run).',
      'medium',
      'modal-verbs-03'
    ),
    dbl(
      'modal-verbs-ex-39',
      'modal-verbs',
      'Modal Verbs / Affirmative',
      'We _______ _______ (add) more logging to the API this sprint.',
      ['should / add', 'should / adds', 'should to / add', 'should / adding'],
      0,
      'Should + base verb (add).',
      'easy',
      'modal-verbs-04'
    ),
    dbl(
      'modal-verbs-ex-40',
      'modal-verbs',
      'Modal Verbs / Affirmative',
      'Senior developers _______ _______ (approve) critical changes to production.',
      ['can / approve', 'can / approves', 'can to / approve', 'can / approving'],
      0,
      'Can = permissão/habilidade.',
      'medium',
      'modal-verbs-02'
    ),
    dbl(
      'modal-verbs-ex-41',
      'modal-verbs',
      'Modal Verbs / Negative',
      'Developers _______ _______ (push) secrets to the repository.',
      ['must / not push', 'must / not pushes', 'must not / push', 'do / not push'],
      0,
      'Must not = proibição.',
      'medium',
      'modal-verbs-07'
    ),
    dbl(
      'modal-verbs-ex-42',
      'modal-verbs',
      'Modal Verbs / Negative',
      '_______ you _______ (commit) API keys to the public repository?',
      ['Can / not commit', 'Do / not commit', 'Are / not commit', 'Can / not commits'],
      0,
      'Can you not...? / Can\'t you...? — proibição informal.',
      'medium',
      'modal-verbs-07'
    ),
    dbl(
      'modal-verbs-ex-43',
      'modal-verbs',
      'Modal Verbs / Negative',
      'New hires _______ _______ (access) production on their first day.',
      ['should / not access', 'should / not accesses', 'should not / access', 'do / not access'],
      0,
      'Should not = conselho negativo.',
      'medium',
      'modal-verbs-07'
    )
  ]
};

export function mergeDoubleBlankExercises(moduleId, baseExercises) {
  const extra = doubleBlankExercisesByModule[moduleId] || [];
  return [...baseExercises, ...extra];
}
