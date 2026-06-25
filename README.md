# English Verbs Master

Plataforma educacional offline-first para dominar os principais tempos verbais do inglês. Desenvolvida com Angular 9, conteúdo JSON local e persistência via LocalStorage.

## Requisitos

- Node.js 16+ (recomendado Node 20 com `NODE_OPTIONS=--openssl-legacy-provider`)
- npm 8+

## Instalação

```bash
npm install
```

## Desenvolvimento

```bash
npm start
```

Abra [http://localhost:4200](http://localhost:4200).

## Build de produção

```bash
npm run build
```

Artefatos em `dist/english-verbs-master/`.

## Conteúdo

```bash
npm run generate:content   # Gera JSON em src/assets/content/
npm run validate:content   # Valida schemas e contagens
```

Meta do MVP: **9 módulos**, **90 lições**, **1125 exercícios** (125 por módulo).

## Testes

```bash
npm test
```

## Funcionalidades

- Dashboard com XP, nível, streak e progresso
- 8 tempos verbais + preposições In/On/At
- Exercícios com correção automática
- Revisão espaçada de erros
- Estatísticas de desempenho
- Modo Verb Master (certificação)
- PWA offline em produção

## Deploy estático

### Netlify

O arquivo `netlify.toml` já configura SPA redirect e pasta de publicação.

### GitHub Pages / qualquer host estático

Publique o conteúdo de `dist/english-verbs-master` e configure fallback para `index.html`.

## Estrutura

```
src/app/
├── core/           # Serviços, modelos, repositórios
├── shared/         # Componentes reutilizáveis
├── layout/         # Shell e header
└── features/       # Dashboard, lições, exercícios, revisão, estatísticas, verb master
```

## Design

Baseado no design system **Wise** via [getdesign.md](https://getdesign.md/). Veja `DESIGN.md` e `DESIGN-EXTENSIONS.md`.
