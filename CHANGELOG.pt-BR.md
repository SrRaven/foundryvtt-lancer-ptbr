# Notas da tradução pt-BR

## v3.1.4-ptbr.3

- Corrige a instalação que chegava sem compêndios de conteúdo:
  - Diagnóstico: os compêndios de itens, atores e status nunca são packs estáticos do sistema; o fluxo original só os criava em `world.*` depois que o GM clicava em Importar no Gerenciador de Compêndios. O primeiro acesso apenas abria o gerenciador e um diálogo, então um mundo novo exibia só os 2 packs estáticos (`core_macros` e `lancer_info`).
  - `src/module/world_migration.ts` ganhou `installBundledCompendia()`, chamado no hook `ready` via `doMigration()` quando `coreDataVersion` está vazio. Ele importa automaticamente os 9 pacotes oficiais (livro básico + Long Rim, Wallflower, KTB, OSR, Dustgrave, SSMR, OWS e SotW) com `importCP()`, mostra notificação de progresso, grava `coreDataVersion` e registra as versões no índice de LCPs. Em falha, registra erro no console, mostra notificação permanente e mantém `coreDataVersion` vazio para nova tentativa.
  - `importCP()` em `src/module/comp-builder.ts` agora retorna `boolean` (`true`/`false`) para a importação automática detectar falhas.
  - Removido o diálogo manual `promptInstallCoreData()` de `src/lancer.ts`; o Gerenciador de Compêndios LANCER continua disponível na aba de Compêndios.
  - 3 chaves novas em `public/lang/en.json` e `public/lang/pt-BR.json` (`auto-installing`, `auto-installed`, `auto-install-failed`): 1.206 chaves em cada arquivo, 0 faltando/sobrando.
  - `version` do sistema elevada de `3.1.3` para `3.1.4` em `src/system.json` para o Foundry reconhecer a atualização; download aponta para a release `v3.1.4-ptbr.3`.
- Build Vite concluído com 687 arquivos em `dist/` e packs LevelDB `core_macros` (27 entradas) e `lancer_info` (1 diário + 4 páginas) recompilados.
- Não testado em instância viva do Foundry VTT; a importação automática em si depende de validação no navegador do Foundry.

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
