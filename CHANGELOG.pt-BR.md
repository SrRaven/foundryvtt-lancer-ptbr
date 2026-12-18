# Notas da tradução pt-BR

## v3.1.3-ptbr.2

- Tradução completa dos dados de compêndio e packs do LANCER v3.1.3 para pt-BR:
  - 9 pacotes npm copiados para `src/module/data-ptbr/<pacote>/lib/` com `index.ts` por pacote: `lancer-data`, `long-rim-data`, `wallflower-data`, `ktb-data`, `osr-data`, `dustgrave-data`, `ssmr-data`, `ows-data`, `sotw-data`.
  - 81 JSONs, 1.264.045 bytes, 5.434 folhas; 4.571 folhas localizáveis traduzidas; 0 sem tradução, 0 divergências de chaves/estrutura, 69 strings idênticas intencionais (marcas/nomes de mechas).
  - Integração: `src/module/util/lcps.ts` importa manifestos e dados de `../data-ptbr/<pacote>`; `src/module/actor/lancer-actor.ts` importa `../data-ptbr/lancer-data`; `LCPManager.svelte` reconhece o manifest pt-BR ("Dados do Livro Básico do Lancer") e manifests em inglês.
  - Tours: 5 arquivos em `public/tours/` com 72 strings de `localization` traduzidas e nomes de demonstração de `lancer-tour.ts` em pt-BR.
  - Macros: 25 macros + 2 pastas (27 YAMLs) em `src/packs/core_macros/` com nomes, notificações, mensagens de chat e cartões traduzidos.
  - Diário: `src/packs/lancer_info/` traduzido ("Informações do Sistema LANCER", 4 páginas, 60 segmentos, 778 palavras).
- Build Vite concluído em `dist/`; packs compilados em `dist/packs/core_macros` e `dist/packs/lancer_info`; tours em `dist/tours/`; dados pt-BR no bundle.
- `src/system.json` atualizado para download da release `v3.1.3-ptbr.2`.
- Mantidos em inglês: valores persistidos de enums, `"Ship-class"`, ids/chaves internas e comentários de código. O npm `@massif/lancer-data@3.1.7` não traz classes/características/modelos de NPC do livro básico; o compêndio de NPCs depende de LCP externo.
- Não testado em instância viva do Foundry VTT; build, validação de dados, tours, chaves de idioma e leitura dos packs LevelDB passaram.

## v3.1.3-ptbr.1

- Tradução completa da interface do LANCER v3.1.3 para pt-BR:
  - `public/lang/en.json` e `public/lang/pt-BR.json` com 1.203 chaves cada; 0 chaves faltando, 0 sobrando, 0 divergências de tokens.
  - 38 templates `.hbs`, 12 componentes `.svelte` e 67 arquivos `.ts` ajustados.
  - Adicionadas 94 chaves para rótulos de enums, títulos de fluxo e fallbacks de refs.
  - `src/system.json` com idioma `pt-BR` e metadados do repositório.
- Build Vite concluído em `dist/` (687 arquivos), zip de release com `system.json` na raiz.
- Corrigidos erros de sintaxe em `src/module/helpers/item.ts` encontrados durante o primeiro build.
- Mantidos em inglês: valores persistidos de enums, `"Ship-class"` e conteúdo dos compêndios gerados a partir dos pacotes de dados.
