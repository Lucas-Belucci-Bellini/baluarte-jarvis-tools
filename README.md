# baluarte-jarvis-tools

Domínio do [Projeto Nexus Baluarte](https://github.com/Lucas-Belucci-Bellini/Projeto-Baluarte).

**Responsabilidade:** Capacidades do agente: skills do Git Nexus, visão, geração de código e ponte de APIs.

**Estado:** `vazio` — nada foi extraído ainda. Enquanto este domínio não
estiver `estavel`, **a versão que vale é a do Projeto-Baluarte**.

---

## Rotas planejadas

Ainda não publicadas — `baluarte.module.js` declara `rotas: []` porque nada
foi extraído. Cada uma entra junto com a página, uma por vez.

| Rota | Página | Origem no monólito | Peso |
|---|---|---|---|
| `/git-nexus` | Git Nexus | `src/pages/git-nexus.js` | pesado |
| `/gerar-codigo` | Gerar código | `src/pages/gerar-codigo.js` | pesado |
| `/jarvis-vision` | JARVIS Vision | `src/pages/jarvis-vision.js` | pesado |
| `/visao` | Visão | `src/pages/visao.js` | pesado |
| `/apis` | APIs | `src/pages/apis.js` | pesado |

> `peso: pesado` = só carrega no app desktop (`window.baluarte.native`);
> na web vira teaser "abre no app". Regra do mega-plano #238.

## O que vem do monólito

Arquivos que este domínio herda na extração:

- `src/pages/git-nexus.js`
- `src/pages/git-nexus-gate.js`
- `src/pages/git-nexus-cockpit.js`
- `src/pages/git-nexus-nucleo.js`
- `src/pages/gerar-codigo.js`
- `src/pages/jarvis-vision.js`
- `src/pages/visao.js`
- `src/pages/apis.js`
- `src/utils/git-nexus-engine.js`
- `src/utils/git-nexus-graph.js`
- `src/utils/git-nexus-graph3d.js`
- `src/utils/jarvis-tools.js`
- `src/utils/jarvis-skills.js`
- `src/utils/jarvis-nexus-tools.js`
- `src/utils/jarvis-arquivos.js`
- `src/utils/jarvis-hermes-agent.js`
- `src/utils/jarvis-hermes-native.js`
- `src/utils/nexus.js`
- `src/utils/nucleo-scene.js`
- `src/utils/nucleo-socket.js`

## Contrato

Implementa o **contrato v1.0.0**
([`docs/NEXUS-CONTRATO.md`](https://github.com/Lucas-Belucci-Bellini/Projeto-Baluarte/blob/main/docs/NEXUS-CONTRATO.md)).
Entrada única: [`baluarte.module.js`](baluarte.module.js) — o orquestrador não
lê mais nada daqui.

- **Precisa:** `baluarte-core`, `baluarte-jarvis-core`, `baluarte-desktop`
- **Não importa outro domínio direto.** Só o `core` e o contrato.

`npm run verificar` valida o manifesto contra o contrato — e roda no CI.

## Rodar

```bash
npm install
npm run verificar    # o manifesto bate com o contrato?
```

## Gate do mega-plano #238

Tudo aqui é **pesado**: web mostra teaser "abre no app", app carrega de verdade.
O chunk do Git Nexus sozinho é ~49 kB gz — ele **não** pode ser referenciado
pelo entry do boot da web. Gate por `window.baluarte.native`.

## Regras herdadas

- **JS puro (ES2022)**, sem TypeScript e sem framework. Vite só empacota.
- **Tokens primeiro:** nada de hex ou px solto — sempre `variables.css`.
- **Por feature:** branch própria → commit → PR draft → merge com CI verde.
- **Validar no navegador**, não só no build.
- **Número sem fonte não entra.** O que não foi medido aparece como ausente,
  nunca como zero.
