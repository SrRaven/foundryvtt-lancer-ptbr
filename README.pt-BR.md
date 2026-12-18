# LANCER para Foundry VTT — Tradução pt-BR

Fork **LANCER pt-BR** (versão do sistema `3.1.4`, base LANCER v3.1.3) para Foundry VTT v13 com interface, dados de compêndio, tours e packs traduzidos para português do Brasil. Na primeira abertura de um mundo, os compêndios de conteúdo são instalados automaticamente.

- Repositório: https://github.com/SrRaven/foundryvtt-lancer-ptbr
- Base: [Eranziel/foundryvtt-lancer](https://github.com/Eranziel/foundryvtt-lancer) v3.1.3 (GNU GPLv3)
- Interface: 1.206 chaves em `public/lang/pt-BR.json` (paridade com `en.json`), 38 templates `.hbs`, 12 componentes `.svelte` e 67 arquivos `.ts`.
- Dados: 9 pacotes, 81 JSONs em `src/module/data-ptbr/` (1.264.045 bytes); 5.434 folhas, 4.571 localizáveis traduzidas, 0 folhas sem tradução, 0 divergências de estrutura.
- Tours: 5 arquivos em `public/tours/`, 72 strings traduzidas.
- Packs: 25 macros + 2 pastas em `src/packs/core_macros/` (27 YAMLs) e o diário `src/packs/lancer_info/` (4 páginas, 60 segmentos, 778 palavras).

## Instalação no Foundry VTT

Use o link do manifest abaixo em **Configurar > Sistemas de Jogo > Instalar Sistema > URL do Manifest**:

```
https://github.com/SrRaven/foundryvtt-lancer-ptbr/releases/latest/download/system.json
```

Alternativa fixa pela release:

```
https://github.com/SrRaven/foundryvtt-lancer-ptbr/releases/download/v3.1.4-ptbr.3/system.json
```

Passos:

1. No Foundry, abra **Configurar > Sistemas de Jogo > Instalar Sistema**.
2. Cole a URL do manifest no campo **URL do Manifest** e clique em **Instalar**.
3. O sistema usa o id `lancer`. Se você já tem o LANCER original instalado, desinstale-o antes ou substitua a instalação para evitar conflito de id.
4. Crie/abra o mundo com o sistema LANCER (pt-BR) como GM. Na primeira abertura, o sistema importa automaticamente os 9 pacotes oficiais traduzidos para os compêndios do mundo e mostra uma notificação de progresso; não é preciso clicar em Importar no Gerenciador de Compêndios.
5. Dentro do mundo, escolha **Português (Brasil)** em **Configurar > Idioma** (configuração do cliente).
6. Faça backup do mundo antes de trocar o sistema em um mundo existente.

O pacote baixado é o zip `lancer-v3.1.4-ptbr.3.zip`, com `system.json` na raiz e o build em `dist/`. Os packs estáticos `packs/core_macros` e `packs/lancer_info` já vêm no zip; os compêndios de itens, atores e status são criados no mundo pela importação automática.

**Compêndios após a instalação:** em um mundo novo, com `coreDataVersion` vazio, `installBundledCompendia()` (`src/module/world_migration.ts`) percorre os 9 pacotes oficiais retornados por `getOfficialData()` (`src/module/util/lcps.ts`) — livro básico + Long Rim, Wallflower, KTB, OSR, Dustgrave, SSMR, OWS e SotW — e chama `importCP()` para cada um. As versões dos 8 suplementos entram no índice de LCPs e a versão do livro básico vai para `coreDataVersion`. Se a importação falhar, o erro aparece no console e uma notificação permanente; `coreDataVersion` permanece vazio para nova tentativa na próxima abertura. O Gerenciador de Compêndios LANCER continua disponível na aba de Compêndios para limpar, reinstalar ou importar LCPs externos.

## O que está traduzido

- **Interface completa**: templates Handlebars, componentes Svelte, notificações, diálogos, menus, tooltips, rótulos de enums e mensagens de fluxo.
- **Arquivos de idioma**: `public/lang/en.json` e `public/lang/pt-BR.json`, ambos com 1.206 chaves e os mesmos placeholders.
- **Dados de compêndio**: os 9 pacotes npm (`@massif/lancer-data`, `long-rim-data`, `wallflower-data`, `ktb-data`, `osr-data`, `dustgrave-data`, `ssmr-data`, `ows-data`, `sotw-data`) foram copiados para `src/module/data-ptbr/<pacote>/lib/` e traduzidos folha a folha:
  - 81 JSONs, 1.264.045 bytes, 5.434 folhas;
  - 4.571 folhas localizáveis traduzidas (`name`, `description`, `effect`, `terse`, `detail`, `flavor`, `passive_name`, `active_name`, `label`, `trigger`, `on_hit`, `on_crit`, etc.);
  - 0 folhas localizáveis sem tradução, 0 divergências de chaves/estrutura;
  - 69 strings idênticas ao inglês por serem nomes próprios/marcas (ex.: `GMS`, `IPS-N`, nomes de mechas).
- **Integração dos dados**: `src/module/util/lcps.ts` importa os manifests e dados de `src/module/data-ptbr/<pacote>`; `src/module/actor/lancer-actor.ts` consome os dados pt-BR; `LCPManager.svelte` aceita tanto o manifest pt-BR ("Dados do Livro Básico do Lancer") quanto manifests em inglês de LCPs externos.
- **Tours**: `public/tours/*.json` (5 arquivos) com 72 strings de `localization` traduzidas; chaves, passos e `suggestedNextTours` preservados. Nomes de demonstração em `src/module/tours/lancer-tour.ts` traduzidos.
- **Macros**: 25 macros e 2 pastas em `src/packs/core_macros/` com nomes, notificações, mensagens de chat e HTML de cartões traduzidos.
- **Diário**: `src/packs/lancer_info/` traduzido ("Informações do Sistema LANCER", 4 páginas, 60 segmentos, 778 palavras), com HTML e `_id` preservados.

## Limites conhecidos

- O pacote npm `@massif/lancer-data@3.1.7` não inclui as classes, características e modelos de NPC do livro básico (`npc_classes`, `npc_features`, `npc_templates` vêm vazios); o compêndio de NPCs só é populado com um LCP externo. `dustgrave` e `sotw` têm características/modelos, mas não classes.
- Valores persistidos de enums em `src/module/enums.ts`, `"Ship-class"` em `src/module/models/items/mech_weapon.ts` e ids/chaves internas permanecem em inglês para não quebrar dados salvos e código.
- Comentários internos de código em macros e JS não são exibidos na interface.
- A importação automática dos compêndios (`installBundledCompendia()`) não foi testada em uma instância viva do Foundry VTT; o build Vite, a validação de chaves, a validação folha a folha dos dados, a resolução de imports do bundle e a leitura dos packs compilados em LevelDB passaram.

## Compilar do código

Requer Node.js 22+ (testado com Node 24.14.1).

```bash
npm ci --ignore-scripts
npm run build
```

Saída em `dist/`, incluindo `dist/packs/` (LevelDB compilado), `dist/tours/` e os módulos de dados pt-BR. O zip de release é o conteúdo de `dist/` compactado na raiz, com `system.json` na raiz.

## Créditos e licença

- Sistema original: Eranziel e contribuidores de `Eranziel/foundryvtt-lancer`.
- Lancer é propriedade da Massif Press; este é um trabalho de terceiros sob a Lancer Third Party License.
- Código sob GNU GPLv3; veja `LICENSE`.
- Tradução pt-BR da interface, dados, tours e packs por SrRaven.
