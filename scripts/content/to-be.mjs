import { lesson, mc, tr, wo, err } from '../lib/exercise-builders.mjs';

const moduleId = 'to-be';

export const lessons = [
  lesson(moduleId, 1, 'Introdução ao To Be',
    'O verbo to be (ser/estar) é o verbo mais fundamental do inglês. Ele conecta o sujeito a uma característica, estado ou identidade.',
    'Subject + am/is/are + complement',
    [
      { en: 'I am a student.', pt: 'Eu sou estudante.' },
      { en: 'She is happy.', pt: 'Ela está feliz.' },
      { en: 'They are friends.', pt: 'Eles são amigos.' }
    ],
    ['Nunca omita o to be: *I student* → I am a student.', 'Use is com he/she/it, não are.']),
  lesson(moduleId, 2, 'Forma afirmativa',
    'Na afirmativa, usamos am com I, is com he/she/it, e are com you/we/they.',
    'I + am | He/She/It + is | You/We/They + are',
    [
      { en: 'I am tired.', pt: 'Eu estou cansado.' },
      { en: 'He is a doctor.', pt: 'Ele é médico.' },
      { en: 'We are ready.', pt: 'Nós estamos prontos.' }
    ],
    ['He/She/It exige is, nunca are.', 'I sempre usa am, nunca is ou are.']),
  lesson(moduleId, 3, 'Forma negativa',
    'A negativa adiciona not após o verbo: am not, is not (isn\'t), are not (aren\'t).',
    'Subject + am/is/are + not + complement',
    [
      { en: 'I am not late.', pt: 'Eu não estou atrasado.' },
      { en: 'She isn\'t here.', pt: 'Ela não está aqui.' },
      { en: 'They aren\'t students.', pt: 'Eles não são estudantes.' }
    ],
    ['Não use don\'t com to be — use isn\'t/aren\'t.', 'I am not (não I not am).']),
  lesson(moduleId, 4, 'Forma interrogativa',
    'Inverte-se a ordem: Am I? Is he? Are they?',
    'Am/Is/Are + subject + complement?',
    [
      { en: 'Are you okay?', pt: 'Você está bem?' },
      { en: 'Is he from Brazil?', pt: 'Ele é do Brasil?' },
      { en: 'Am I right?', pt: 'Estou certo?' }
    ],
    ['A palavra interrogativa vem no início.', 'Não use do/does com to be.']),
  lesson(moduleId, 5, 'To Be com adjetivos',
    'Adjetivos descrevem estados ou qualidades e vêm após o to be, sem mudar de forma.',
    'Subject + am/is/are + adjective',
    [
      { en: 'The coffee is hot.', pt: 'O café está quente.' },
      { en: 'We are busy.', pt: 'Nós estamos ocupados.' },
      { en: 'It is important.', pt: 'Isso é importante.' }
    ],
    ['Adjetivos não flexionam em número.', 'Não use very antes de is/are sem o adjetivo.']),
  lesson(moduleId, 6, 'To Be com profissões e nacionalidades',
    'Profissões e nacionalidades usam artigo a/an antes do substantivo.',
    'Subject + am/is/are + a/an + noun',
    [
      { en: 'She is an engineer.', pt: 'Ela é engenheira.' },
      { en: 'I am a Brazilian.', pt: 'Eu sou brasileiro.' },
      { en: 'He is a teacher.', pt: 'Ele é professor.' }
    ],
    ['Use an antes de vogal: an engineer.', 'Profissões em inglês não têm gênero.']),
  lesson(moduleId, 7, 'To Be com lugares',
    'Para indicar localização, usamos preposições in, on ou at após o to be.',
    'Subject + am/is/are + in/on/at + place',
    [
      { en: 'I am at home.', pt: 'Estou em casa.' },
      { en: 'She is in the office.', pt: 'Ela está no escritório.' },
      { en: 'They are at school.', pt: 'Eles estão na escola.' }
    ],
    ['At home (não in home).', 'In the office (com the).']),
  lesson(moduleId, 8, 'Contrações',
    'Contrações são comuns na fala: I\'m, you\'re, he\'s, isn\'t, aren\'t.',
    'I\'m = I am | isn\'t = is not | they\'re = they are',
    [
      { en: 'I\'m fine, thanks.', pt: 'Estou bem, obrigado.' },
      { en: 'He\'s not here.', pt: 'Ele não está aqui.' },
      { en: 'We\'re ready.', pt: 'Estamos prontos.' }
    ],
    ['Em textos formais, evite contrações.', 'Your\'re não existe — use you\'re.']),
  lesson(moduleId, 9, 'To Be vs outros verbos',
    'Português usa "estar" e "ser"; inglês usa to be para ambos. Não confunda com have ou action verbs.',
    'Estado/identidade → to be | Posse → have | Ação → verbos comuns',
    [
      { en: 'I am hungry. (not I have hungry)', pt: 'Estou com fome.' },
      { en: 'She is 25 years old.', pt: 'Ela tem 25 anos.' },
      { en: 'They are at the park.', pt: 'Eles estão no parque.' }
    ],
    ['Idade usa to be: She is 25.', 'Fome/sede: I am hungry/thirsty.']),
  lesson(moduleId, 10, 'Revisão do To Be',
    'Revise afirmativa, negativa, interrogativa e usos com adjetivos, profissões e lugares.',
    'Am/Is/Are + (not) + complement',
    [
      { en: 'Isn\'t she a nurse?', pt: 'Ela não é enfermeira?' },
      { en: 'We aren\'t late.', pt: 'Não estamos atrasados.' },
      { en: 'Are they at work?', pt: 'Eles estão no trabalho?' }
    ],
    ['Revise contrações e preposições.', 'Pratique todas as três formas.'])
];

export const exercises = [
  mc('to-be-ex-01', moduleId, 'Complete: The API ___ responding.', ['is', 'am', 'are', 'be'], 0, 'The API (singular) usa is.', 'easy', 'to-be-02'),
  mc('to-be-ex-02', moduleId, 'Complete: The unit tests ___ not passing.', ['are', 'is', 'am', 'be'], 0, 'Tests (plural) usa are + not.', 'easy', 'to-be-03'),
  mc('to-be-ex-03', moduleId, 'Complete: ___ you ready for the code review?', ['Are', 'Is', 'Am', 'Be'], 0, 'Com you usamos Are no início.', 'easy', 'to-be-04'),
  mc('to-be-ex-04', moduleId, 'Complete: I ___ a software developer.', ['am', 'is', 'are', 'be'], 0, 'Com I usamos am.', 'easy', 'to-be-02'),
  mc('to-be-ex-05', moduleId, 'Complete: The build ___ not green.', ['is', 'am', 'are', 'be'], 0, 'Negativa com the build: is not / isn\'t.', 'medium', 'to-be-03'),
  tr('to-be-ex-06', moduleId, 'pt_to_en', 'Eu sou desenvolvedor backend.', ['I am a backend developer.'], 'I am a backend developer.', 'easy', 'to-be-02'),
  tr('to-be-ex-07', moduleId, 'en_to_pt', 'The staging server is online.', ['O servidor de staging está online.'], 'To be = estar/ser.', 'easy', 'to-be-05'),
  tr('to-be-ex-08', moduleId, 'pt_to_en', 'Nós estamos em uma sprint review.', ['We are in a sprint review.', 'We are at a sprint review.'], 'We are in/at a sprint review.', 'easy', 'to-be-02'),
  tr('to-be-ex-09', moduleId, 'en_to_pt', 'They are not in the standup.', ['Eles não estão no standup.', 'Eles não estão na daily.'], 'Negativa: are not = aren\'t.', 'medium', 'to-be-03'),
  tr('to-be-ex-10', moduleId, 'pt_to_en', 'Ele é engenheiro de software.', ['He is a software engineer.'], 'He is a software engineer.', 'medium', 'to-be-06'),
  wo('to-be-ex-11', moduleId, 'Ordene as palavras:', ['am', 'I', 'Brazilian', 'a', '.'], ['I', 'am', 'a', 'Brazilian', '.'], 'I am a Brazilian.', 'easy', 'to-be-06'),
  wo('to-be-ex-12', moduleId, 'Ordene as palavras:', ['is', 'She', 'home', 'at', '.'], ['She', 'is', 'at', 'home', '.'], 'She is at home.', 'easy', 'to-be-07'),
  wo('to-be-ex-13', moduleId, 'Ordene as palavras:', ['you', 'Are', 'ready', '?'], ['Are', 'you', 'ready', '?'], 'Are you ready?', 'medium', 'to-be-04'),
  wo('to-be-ex-14', moduleId, 'Ordene as palavras:', ['not', 'They', 'are', 'here', '.'], ['They', 'are', 'not', 'here', '.'], 'They are not here.', 'medium', 'to-be-03'),
  wo('to-be-ex-15', moduleId, 'Ordene as palavras:', ['a', 'He', 'is', 'teacher', '.'], ['He', 'is', 'a', 'teacher', '.'], 'He is a teacher.', 'easy', 'to-be-06'),
  err('to-be-ex-16', moduleId, 'She are happy.', 'She is happy.', 'He/She/It usa is, não are.', 'easy', 'to-be-02'),
  err('to-be-ex-17', moduleId, 'I is a student.', 'I am a student.', 'I sempre usa am.', 'easy', 'to-be-02'),
  err('to-be-ex-18', moduleId, 'They is friends.', 'They are friends.', 'They usa are.', 'easy', 'to-be-02'),
  err('to-be-ex-19', moduleId, 'He are not here.', 'He is not here.', 'He usa is na negativa.', 'medium', 'to-be-03'),
  err('to-be-ex-20', moduleId, 'Are she a doctor?', 'Is she a doctor?', 'She usa Is na interrogativa.', 'medium', 'to-be-04'),
  mc('to-be-ex-21', moduleId, 'The deployment scripts _______ (be) ready in the repository for the release.', ['are', 'is', 'am', 'be'], 0, 'Scripts (plural) → are.', 'medium', 'to-be-05')
];
