import { lesson, mc, tr, wo, err } from '../lib/exercise-builders.mjs';

const moduleId = 'in-on-at';
const prep = ['in', 'on', 'at'];

function prepMc(id, prompt, correct, explanation, difficulty = 'easy', lessonRef = 'in-on-at-02') {
  const wrong = prep.filter(option => option !== correct);
  const options = [correct, ...wrong.slice(0, 3)];
  return mc(id, moduleId, prompt, options, 0, explanation, difficulty, lessonRef);
}

export const lessons = [
  lesson(moduleId, 1, 'Introdução: In, On e At',
    'In, on e at são preposições de tempo e lugar. A escolha depende do contexto: ponto exato, superfície ou período.',
    'at + ponto | on + superfície/dias | in + período/espaço fechado',
    [
      { en: 'The keys are on the counter.', pt: 'As chaves estão no balcão.' },
      { en: 'I have a meeting at 9 AM.', pt: 'Tenho reunião às 9h.' },
      { en: 'She was born in October.', pt: 'Ela nasceu em outubro.' }
    ],
    ['At = ponto específico (at home, at 9).', 'In = meses, anos, países, períodos.']),
  lesson(moduleId, 2, 'At — lugares e horários pontuais',
    'Use at para endereços específicos, horários, paradas e expressões fixas.',
    'at + address / time / bus stop / the weekend (BrE)',
    [
      { en: 'Meet me at the bus stop.', pt: 'Me encontre no ponto de ônibus.' },
      { en: 'The store is at 55 Main Street.', pt: 'A loja fica na Main Street, 55.' },
      { en: 'I have a meeting at 9:00 AM.', pt: 'Tenho reunião às 9h.' }
    ],
    ['At the bus stop (ponto).', 'At 9:00 AM (horário exato).']),
  lesson(moduleId, 3, 'On — superfícies e dias',
    'Use on para superfícies, dias da semana, datas e meios de transporte/mídia.',
    'on + surface / day / date / TV',
    [
      { en: 'The report is on the desk.', pt: 'O relatório está na mesa.' },
      { en: 'She was born on July 4th.', pt: 'Ela nasceu em 4 de julho.' },
      { en: 'I saw it on TV.', pt: 'Vi na TV.' }
    ],
    ['On the desk (superfície).', 'On Monday / on July 4th (dia/data).']),
  lesson(moduleId, 4, 'In — períodos e espaços',
    'Use in para meses, anos, estações, países, cidades e períodos de tempo.',
    'in + month / year / country / period',
    [
      { en: 'My birthday is in October.', pt: 'Meu aniversário é em outubro.' },
      { en: 'He lives in London.', pt: 'Ele mora em Londres.' },
      { en: 'Finish it in two weeks.', pt: 'Termine em duas semanas.' }
    ],
    ['In October / in 2025.', 'In Brazil / in two weeks.']),
  lesson(moduleId, 5, 'Lugares: in vs at vs on',
    'In = dentro de área; at = ponto específico; on = superfície ou andar.',
    'in the drawer | at the top | on the table',
    [
      { en: 'The papers are in the drawer.', pt: 'Os papéis estão na gaveta.' },
      { en: 'Write your name at the top.', pt: 'Escreva seu nome no topo.' },
      { en: 'The keys are on the counter.', pt: 'As chaves estão no balcão.' }
    ],
    ['In the drawer (dentro).', 'On the counter (superfície).']),
  lesson(moduleId, 6, 'Tempo: in vs on vs at',
    'In + mês/ano/estação; on + dia/data; at + hora/fim de semana (BrE).',
    'in winter | on Tuesday | at night',
    [
      { en: 'They ski in winter.', pt: 'Eles esquiam no inverno.' },
      { en: 'She was born on a Tuesday.', pt: 'Ela nasceu numa terça.' },
      { en: 'We relax on the weekend.', pt: 'Relaxamos no fim de semana.' }
    ],
    ['In winter (estação).', 'On the weekend (AmE comum).']),
  lesson(moduleId, 7, 'Endereços e vias',
    'At + número/endereço; on + rua/estrada.',
    'at 55 Main Street | on the highway',
    [
      { en: 'The store is at 55 Main Street.', pt: 'A loja fica no 55 Main Street.' },
      { en: 'Traffic on the highway.', pt: 'Trânsito na rodovia.' },
      { en: 'He lives in a beautiful apartment.', pt: 'Ele mora num apartamento lindo.' }
    ],
    ['At + endereço numérico.', 'On the highway (via).']),
  lesson(moduleId, 8, 'Transporte e mídia',
    'On TV / on the radio; at the bus stop; in the car (dentro).',
    'on TV | at the station | in the car',
    [
      { en: 'I saw a documentary on TV.', pt: 'Vi um documentário na TV.' },
      { en: 'Meet at the bus stop.', pt: 'Encontre no ponto.' },
      { en: 'She is in the car.', pt: 'Ela está no carro.' }
    ],
    ['On TV (mídia).', 'At the bus stop (ponto).']),
  lesson(moduleId, 9, 'Erros comuns',
    'Evite *in Monday, *at October, *on the drawer.',
    'on Monday | in October | in the drawer',
    [
      { en: 'Correct: on Monday (not in Monday).', pt: 'Correto: on Monday.' },
      { en: 'Correct: in October (not at October).', pt: 'Correto: in October.' },
      { en: 'Correct: in the drawer (not on the drawer).', pt: 'Correto: in the drawer.' }
    ],
    ['Dias → on.', 'Meses → in.']),
  lesson(moduleId, 10, 'Revisão In, On e At',
    'Consolide tempo, lugar, endereço e expressões fixas.',
    'at point/time | on surface/day | in period/space',
    [
      { en: 'Technology changed in the 21st century.', pt: 'A tecnologia mudou no século XXI.' },
      { en: 'I left my sunglasses on the table.', pt: 'Deixei os óculos na mesa.' },
      { en: 'Travel in December.', pt: 'Viajar em dezembro.' }
    ],
    ['Revise at/on/in.', 'Pratique contexto antes da forma.'])
];

export const exercises = [
  prepMc('in-on-at-ex-01', 'The keys are _____ the kitchen counter.', 'on', 'Superfície plana → on.', 'easy', 'in-on-at-05'),
  prepMc('in-on-at-ex-02', 'I have a meeting _____ 9:00 AM tomorrow.', 'at', 'Horário exato → at.', 'easy', 'in-on-at-02'),
  prepMc('in-on-at-ex-03', 'My birthday is _____ October.', 'in', 'Meses → in.', 'easy', 'in-on-at-04'),
  prepMc('in-on-at-ex-04', 'They love to go skiing _____ winter.', 'in', 'Estações do ano → in.', 'easy', 'in-on-at-06'),
  prepMc('in-on-at-ex-05', 'He lives _____ a beautiful apartment in London.', 'in', 'Espaço/cidade → in.', 'easy', 'in-on-at-04'),
  prepMc('in-on-at-ex-06', 'The grocery store is located _____ 55 Main Street.', 'at', 'Endereço específico → at.', 'medium', 'in-on-at-07'),
  prepMc('in-on-at-ex-07', 'We usually relax _____ the weekend.', 'on', 'Fim de semana (AmE) → on the weekend.', 'medium', 'in-on-at-06'),
  prepMc('in-on-at-ex-08', 'The project needs to be finished _____ two weeks.', 'in', 'Período de tempo → in.', 'medium', 'in-on-at-04'),
  prepMc('in-on-at-ex-09', 'She was born _____ July 4th.', 'on', 'Datas → on.', 'easy', 'in-on-at-03'),
  prepMc('in-on-at-ex-10', 'I will meet you _____ the bus stop.', 'at', 'Ponto específico → at.', 'easy', 'in-on-at-02'),
  prepMc('in-on-at-ex-11', 'The report is _____ the desk.', 'on', 'Superfície → on.', 'easy', 'in-on-at-03'),
  prepMc('in-on-at-ex-12', 'My family loves to travel _____ December.', 'in', 'Meses → in.', 'easy', 'in-on-at-04'),
  prepMc('in-on-at-ex-13', 'I saw an interesting documentary _____ TV last night.', 'on', 'Mídia → on TV.', 'easy', 'in-on-at-08'),
  prepMc('in-on-at-ex-14', 'The missing papers were found _____ the drawer.', 'in', 'Dentro de → in.', 'easy', 'in-on-at-05'),
  prepMc('in-on-at-ex-15', 'She was born _____ a Tuesday.', 'on', 'Dias da semana → on.', 'easy', 'in-on-at-06'),
  prepMc('in-on-at-ex-16', 'There is a lot of traffic _____ the highway today.', 'on', 'Vias/estradas → on.', 'medium', 'in-on-at-07'),
  prepMc('in-on-at-ex-17', 'He spent his childhood _____ Brazil.', 'in', 'Países → in.', 'easy', 'in-on-at-04'),
  prepMc('in-on-at-ex-18', 'Please write your name _____ the top of the page.', 'at', 'Ponto específico → at the top.', 'medium', 'in-on-at-05'),
  prepMc('in-on-at-ex-19', 'Technology has changed a lot _____ the 21st century.', 'in', 'Séculos/periodos longos → in.', 'medium', 'in-on-at-04'),
  prepMc('in-on-at-ex-20', 'I left my sunglasses _____ the kitchen table.', 'on', 'Superfície → on.', 'easy', 'in-on-at-05'),
  tr('in-on-at-ex-21', moduleId, 'pt_to_en', 'As chaves estão no balcão da cozinha.', ['The keys are on the kitchen counter.'], 'On para superfície.', 'easy', 'in-on-at-05'),
  tr('in-on-at-ex-22', moduleId, 'en_to_pt', 'She was born in October.', ['Ela nasceu em outubro.'], 'Meses com in.', 'easy', 'in-on-at-04'),
  tr('in-on-at-ex-23', moduleId, 'pt_to_en', 'Vou te encontrar no ponto de ônibus.', ['I will meet you at the bus stop.'], 'At para ponto.', 'easy', 'in-on-at-02'),
  tr('in-on-at-ex-24', moduleId, 'en_to_pt', 'I saw a documentary on TV.', ['Vi um documentário na TV.'], 'On TV.', 'easy', 'in-on-at-08'),
  tr('in-on-at-ex-25', moduleId, 'pt_to_en', 'Ele morou no Brasil na infância.', ['He spent his childhood in Brazil.', 'He lived in Brazil in his childhood.'], 'Países com in.', 'medium', 'in-on-at-04'),
  wo('in-on-at-ex-26', moduleId, 'Ordene:', ['The', 'keys', 'are', 'on', 'the', 'counter', '.'], ['The', 'keys', 'are', 'on', 'the', 'counter', '.'], 'On the counter.', 'easy', 'in-on-at-05'),
  wo('in-on-at-ex-27', moduleId, 'Ordene:', ['I', 'have', 'a', 'meeting', 'at', '9', 'AM', '.'], ['I', 'have', 'a', 'meeting', 'at', '9', 'AM', '.'], 'At 9 AM.', 'easy', 'in-on-at-02'),
  wo('in-on-at-ex-28', moduleId, 'Ordene:', ['She', 'was', 'born', 'on', 'July', '4th', '.'], ['She', 'was', 'born', 'on', 'July', '4th', '.'], 'On + date.', 'easy', 'in-on-at-03'),
  wo('in-on-at-ex-29', moduleId, 'Ordene:', ['The', 'papers', 'are', 'in', 'the', 'drawer', '.'], ['The', 'papers', 'are', 'in', 'the', 'drawer', '.'], 'In the drawer.', 'easy', 'in-on-at-05'),
  wo('in-on-at-ex-30', moduleId, 'Ordene:', ['We', 'relax', 'on', 'the', 'weekend', '.'], ['We', 'relax', 'on', 'the', 'weekend', '.'], 'On the weekend.', 'medium', 'in-on-at-06'),
  err('in-on-at-ex-31', moduleId, 'My birthday is at October.', 'My birthday is in October.', 'Meses → in, não at.', 'easy', 'in-on-at-09'),
  err('in-on-at-ex-32', moduleId, 'The keys are in the kitchen counter.', 'The keys are on the kitchen counter.', 'Superfície → on.', 'easy', 'in-on-at-05'),
  err('in-on-at-ex-33', moduleId, 'I have a meeting in 9:00 AM.', 'I have a meeting at 9:00 AM.', 'Horário → at.', 'easy', 'in-on-at-02'),
  err('in-on-at-ex-34', moduleId, 'She was born in July 4th.', 'She was born on July 4th.', 'Datas → on.', 'medium', 'in-on-at-03'),
  err('in-on-at-ex-35', moduleId, 'I saw a documentary in TV.', 'I saw a documentary on TV.', 'Mídia → on TV.', 'easy', 'in-on-at-08')
];
