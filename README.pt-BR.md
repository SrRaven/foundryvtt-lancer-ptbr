# LANCER para Foundry VTT — Tradução pt-BR

Sistema **LANCER** (v3.1.3) para Foundry VTT v13 com a interface traduzida para português do Brasil.

- Repositório: https://github.com/SrRaven/foundryvtt-lancer-ptbr
- Base: [Eranziel/foundryvtt-lancer](https://github.com/Eranziel/foundryvtt-lancer) v3.1.3 (GNU GPLv3)
- Tradução da interface: 1.203 chaves em `public/lang/pt-BR.json` (paridade com `en.json`), 38 templates `.hbs`, 12 componentes `.svelte` e 67 arquivos `.ts`.

## Instalação no Foundry VTT

Use o link do manifest abaixo em **Configurar > Sistemas de Jogo > Instalar Sistema > URL do Manifest**:

```
https://github.com/SrRaven/foundryvtt-lancer-ptbr/releases/latest/download/system.json
```

Alternativa fixa pela release:

```
https://github.com/SrRaven/foundryvtt-lancer-ptbr/releases/download/v3.1.3-ptbr.1/system.json
```

Passos:

1. No Foundry, abra **Configurar > Sistemas de Jogo > Instalar Sistema**.
2. Cole a URL do manifest no campo **URL do Manifest** e clique em **Instalar**.
3. O sistema usa o id `lancer`. Se você já tem o LANCER original instalado, desinstale-o antes ou substitua a instalação para evitar conflito de id.
4. Dentro do mundo, escolha **Português (Brasil)** em **Configurar > Idioma** (configuração do cliente).
5. Faça backup do mundo antes de trocar o sistema em um mundo existente.

O pacote baixado é o zip `lancer-v3.1.3-ptbr.1.zip`, com `system.json` na raiz e o build em `dist/`.

## O que está traduzido

- Interface completa: templates Handlebars, componentes Svelte, notificações, diálogos, menus, tooltips, rótulos de enums e mensagens de fluxo.
- Arquivos de idioma: `public/lang/en.json` e `public/lang/pt-BR.json`, ambos com 1.203 chaves e os mesmos placeholders.
- `src/system.json` registra `pt-BR` como idioma.

## Limites conhecidos

- O conteúdo dos compêndios (descrições de armas, sistemas, chassis, talentos, NPCs etc.) é gerado em tempo de build a partir dos pacotes npm `@massif/lancer-data` e expansões, que permanecem em inglês. A interface em volta está em pt-BR.
- Valores persistidos de enums em `src/module/enums.ts` e `"Ship-class"` em `src/module/models/items/mech_weapon.ts` permanecem em inglês para não quebrar dados salvos.
- Não testado em uma instância viva do Foundry VTT; o build Vite e a validação de chaves passaram.

## Compilar do código

Requer Node.js 22+ (testado com Node 24.14.1).

```bash
npm ci --ignore-scripts
npm run build
```

Saída em `dist/`. O zip de release é o conteúdo de `dist/` compactado na raiz.

## Créditos e licença

- Sistema original: Eranziel e contribuidores de `Eranziel/foundryvtt-lancer`.
- Lancer é propriedade da Massif Press; este é um trabalho de terceiros sob a Lancer Third Party License.
- Código sob GNU GPLv3; veja `LICENSE`.
- Tradução pt-BR da interface por SrRaven.
