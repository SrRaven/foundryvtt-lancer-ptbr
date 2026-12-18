# Notas da tradução pt-BR

## v3.1.3-ptbr.1

- Tradução completa da interface do LANCER v3.1.3 para pt-BR:
  - `public/lang/en.json` e `public/lang/pt-BR.json` com 1.203 chaves cada; 0 chaves faltando, 0 sobrando, 0 divergências de tokens.
  - 38 templates `.hbs`, 12 componentes `.svelte` e 67 arquivos `.ts` ajustados.
  - Adicionadas 94 chaves para rótulos de enums, títulos de fluxo e fallbacks de refs.
  - `src/system.json` com idioma `pt-BR` e metadados do repositório.
- Build Vite concluído em `dist/` (687 arquivos), zip de release com `system.json` na raiz.
- Corrigidos erros de sintaxe em `src/module/helpers/item.ts` encontrados durante o primeiro build.
- Mantidos em inglês: valores persistidos de enums, `"Ship-class"` e conteúdo dos compêndios gerados a partir dos pacotes de dados.
