# Inventário de migração — baluarte-jarvis-tools

> Gerado em 2026-08-01 a partir de `Lucas-Belucci-Bellini/Projeto-Baluarte`.
> **28 arquivos** em 28 grupos.

Esta lista não é um chute: cada padrão abaixo foi expandido contra a árvore real do
monólito por `gerar-nexus.py` (em `baluarte-docs`), que aborta se um padrão não casar
com nada. Se um arquivo sumiu do monólito, a próxima geração falha em vez de mentir.

O que a lista **não** garante: que o recorte por domínio esteja perfeito. Alguns
arquivos servem a dois domínios e a fronteira final só aparece quando a extração
acontecer de verdade. Divergiu? Corrija na tabela do gerador, não à mão aqui.

## Ordem de trabalho

1. Extrair os arquivos abaixo do monólito preservando o histórico (`git filter-repo`
   ou `git subtree`), não copiar e colar.
2. Ajustar os imports que atravessam a fronteira do domínio — cada um deles é uma
   dependência que precisa aparecer no `contrato.json`.
3. Fazer o domínio rodar isolado.
4. Registrar no orquestrador e validar no navegador.
5. Só então remover a cópia antiga do monólito.

## Arquivos mapeados

### `src/pages/git-nexus.js`

- `src/pages/git-nexus.js`

### `src/pages/git-nexus-cockpit.js`

- `src/pages/git-nexus-cockpit.js`

### `src/pages/git-nexus-gate.js`

- `src/pages/git-nexus-gate.js`

### `src/pages/git-nexus-nucleo.js`

- `src/pages/git-nexus-nucleo.js`

### `src/utils/jarvis-tools.js`

- `src/utils/jarvis-tools.js`

### `src/utils/jarvis-nexus-tools.js`

- `src/utils/jarvis-nexus-tools.js`

### `src/utils/jarvis-skills.js`

- `src/utils/jarvis-skills.js`

### `src/utils/jarvis-arquivos.js`

- `src/utils/jarvis-arquivos.js`

### `src/utils/jarvis-hermes-agent.js`

- `src/utils/jarvis-hermes-agent.js`

### `src/utils/jarvis-hermes-native.js`

- `src/utils/jarvis-hermes-native.js`

### `src/utils/hermes-local.js`

- `src/utils/hermes-local.js`

### `src/utils/hx-beacon.js`

- `src/utils/hx-beacon.js`

### `src/utils/git-nexus-engine.js`

- `src/utils/git-nexus-engine.js`

### `src/utils/git-nexus-graph.js`

- `src/utils/git-nexus-graph.js`

### `src/utils/git-nexus-graph3d.js`

- `src/utils/git-nexus-graph3d.js`

### `src/utils/nexus.js`

- `src/utils/nexus.js`

### `src/utils/nucleo-scene.js`

- `src/utils/nucleo-scene.js`

### `src/utils/nucleo-socket.js`

- `src/utils/nucleo-socket.js`

### `api/hermes.py`

- `api/hermes.py`

### `api/nucleo.py`

- `api/nucleo.py`

### `scripts/instalar-hermes.sh`

- `scripts/instalar-hermes.sh`

### `scripts/instalar-hermes.ps1`

- `scripts/instalar-hermes.ps1`

### `supabase/migrations/20260706021058_nucleo_events.sql`

- `supabase/migrations/20260706021058_nucleo_events.sql`

### `supabase/migrations/20260711020000_nexus.sql`

- `supabase/migrations/20260711020000_nexus.sql`

### `supabase/migrations/20260711022148_nexus_fix_event_types_e_hardening.sql`

- `supabase/migrations/20260711022148_nexus_fix_event_types_e_hardening.sql`

### `supabase/migrations/20260711022335_nexus_buscar_juris_revoke_public.sql`

- `supabase/migrations/20260711022335_nexus_buscar_juris_revoke_public.sql`

### `src/styles/git-nexus.css`

- `src/styles/git-nexus.css`

### `src/styles/nucleo-screen.css`

- `src/styles/nucleo-screen.css`

## Dependências declaradas

- `baluarte-jarvis-core`

## Domínios que dependem deste

— nenhum
