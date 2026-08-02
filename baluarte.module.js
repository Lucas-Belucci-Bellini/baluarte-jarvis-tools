/**
 * Entrada única do domínio — contrato v1.0.0.
 *
 * O orquestrador do Nexus não lê mais nada deste repositório além deste
 * arquivo. Tudo que o domínio publica (rotas, eventos, dependências) passa
 * por aqui — é o que impede a unificação de virar dependência invisível.
 *
 * Especificação: docs/NEXUS-CONTRATO.md no Projeto-Baluarte.
 */

export default {
  nome: 'jarvis-tools',
  versao: '0.1.0',
  contrato: '1.1.0',
  natureza: 'paginas',

  /* Vazio de propósito: nada foi extraído ainda. Declarar rota cujo load
   * aponta pra arquivo inexistente seria o orquestrador prometendo tela
   * que quebra ao abrir. Cada entrada chega junto com a página dela. */
  rotas: [],

  /* O que VAI ser publicado. Existe pra que o mapa do Nexus e este
   * repositório não contem histórias diferentes enquanto o domínio
   * está vazio. */
  planejado: [
    { path: '/git-nexus', titulo: 'Git Nexus', peso: 'pesado', origem: 'src/pages/git-nexus.js' },
    { path: '/gerar-codigo', titulo: 'Gerar código', peso: 'pesado', origem: 'src/pages/gerar-codigo.js' },
    { path: '/jarvis-vision', titulo: 'JARVIS Vision', peso: 'pesado', origem: 'src/pages/jarvis-vision.js' },
    { path: '/visao', titulo: 'Visão', peso: 'pesado', origem: 'src/pages/visao.js' },
    { path: '/apis', titulo: 'APIs', peso: 'pesado', origem: 'src/pages/apis.js' },
  ],

  /* O que este domínio expõe na home (contrato §1.2, decisão D-003).
   *
   * Este contador estava CRAVADO no home.js como literal 187, sem dizer de
   * onde vinha. Ele tem fonte — é o tamanho do grafo do codemap — mas, como
   * literal solto numa página de outro domínio, ele envelhece calado toda vez
   * que o codemap é regerado. Declarado aqui, com fonte, o dono do número
   * passa a ser quem o produz. */
  destaques: [
    {
      rotulo: 'Módulos',
      rota: '/git-nexus',
      total: 187,
      fonte: 'src/data/codemap.json — nodes.length (medido em 2026-08-02; regerado por npm run gen-codemap)',
    },
  ],

  /* Declarar é obrigatório: evento não declarado é acoplamento escondido. */
  eventos: {
    emite: [],
    escuta: [],
  },

  precisa: ['baluarte-core', 'baluarte-jarvis-core', 'baluarte-desktop'],

  /** Sobe quando o módulo entra. `ctx` traz router, bus, appState, storage. */
  async iniciar(_ctx) {},

  /** Desmonta: solte listener, timer e worker. O que sobra vaza entre rotas. */
  async parar() {},
};
