---
name: Escola Ernesto Alves
description: Informação escolar clara, viva e profundamente ligada à comunidade.
colors:
  eao-deep: "#062E22"
  eao-forest: "#0B3F2E"
  eao-leaf: "#43874C"
  eao-spring: "#8FBD58"
  eao-soft: "#B7D889"
  canvas: "#F4F7F1"
  surface: "#FFFFFF"
  ink: "#0F172A"
  muted-ink: "#475569"
  border: "#D6E0D8"
typography:
  display:
    fontFamily: "Public Sans Variable, Public Sans, sans-serif"
    fontSize: "clamp(2.25rem, 5vw, 4rem)"
    fontWeight: 900
    lineHeight: 1.05
    letterSpacing: "0"
  headline:
    fontFamily: "Public Sans Variable, Public Sans, sans-serif"
    fontSize: "clamp(1.75rem, 3vw, 2.5rem)"
    fontWeight: 800
    lineHeight: 1.15
  body:
    fontFamily: "Public Sans Variable, Public Sans, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.7
  label:
    fontFamily: "Public Sans Variable, Public Sans, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 800
    lineHeight: 1.4
    letterSpacing: "0.08em"
rounded:
  sm: "4px"
  md: "8px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "16px"
  lg: "24px"
  xl: "48px"
components:
  button-primary:
    backgroundColor: "{colors.eao-forest}"
    textColor: "{colors.surface}"
    rounded: "{rounded.md}"
    padding: "12px 20px"
    height: "48px"
  button-primary-hover:
    backgroundColor: "{colors.eao-leaf}"
    textColor: "{colors.surface}"
  button-secondary:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.eao-forest}"
    rounded: "{rounded.md}"
    padding: "12px 20px"
    height: "48px"
  card:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.md}"
    padding: "24px"
---

# Design System: Escola Ernesto Alves

## Overview

**Creative North Star: "O Pátio Vivo"**

O sistema visual deve lembrar a experiência de chegar a uma escola pública bem cuidada: sinalização clara, materiais honestos, áreas verdes, movimento humano e informações que orientam sem intimidar. A identidade nasce do brasão, da arquitetura, das fotografias reais e da cor institucional.

A composição é sólida e direta, com densidade suficiente para tarefas escolares, mas sem aparência burocrática. As páginas compartilham o mesmo sistema e recebem ritmos próprios por meio de imagem, escala e organização de conteúdo. O resultado não pode parecer um template genérico de IA, uma landing page de SaaS ou um site infantilizado.

**Key Characteristics:**

- Institucional sem ser frio.
- Fotográfico e ligado ao campus real.
- Alto contraste e leitura rápida.
- Mobile completo, não apenas comprimido.
- Movimento corporativo, curto e funcional.

## Colors

A paleta parte do verde histórico da escola e usa superfícies quase neutras para impedir que o site fique pesado ou monocromático.

### Primary

- **Verde Brasão:** estrutura, navegação, rodapé e ações principais.
- **Verde Folha:** estados ativos, links importantes e destaques funcionais.

### Secondary

- **Verde Primavera:** datas, marcadores breves e pontos de atenção positivos.
- **Verde Pátio:** fundos de apoio e informação secundária sobre superfícies escuras.

### Neutral

- **Papel Claro:** fundo principal com leve vínculo ao verde da marca.
- **Branco de Quadro:** superfícies de leitura e conteúdo denso.
- **Tinta Institucional:** títulos e informação de alta prioridade.
- **Texto de Apoio:** parágrafos, legendas e explicações.

**The Green Weight Rule.** Verde escuro estrutura a página, mas nunca domina todas as seções consecutivas. Superfícies claras são obrigatórias para respiro e leitura.

**The One Accent Rule.** Verde Folha é o único acento de ação. Amarelo, azul ou roxo não entram como cores decorativas.

## Typography

**Display Font:** Public Sans Variable (com fallback sans-serif)

**Body Font:** Public Sans Variable (com fallback sans-serif)

**Character:** Uma única família humanista mantém coerência, boa leitura em telas pequenas e autoridade sem rigidez. Personalidade vem do contraste de peso, escala e composição, não da mistura arbitrária de fontes.

### Hierarchy

- **Display** (900, escala fluida, 1.05): títulos de herói e momentos institucionais.
- **Headline** (800, escala fluida, 1.15): títulos de seção e mensagens de ação.
- **Title** (800, 1.25rem-1.5rem, 1.25): agrupamentos, cards realmente necessários e itens de serviço.
- **Body** (400, 1rem, 1.7): texto principal com largura máxima de 70ch.
- **Label** (800, 0.75rem, 0.08em): categorias curtas e raras. Nunca se repete acima de toda seção.

**The Plain Language Rule.** Títulos dizem diretamente o que o usuário encontra. Frases vagas, metafóricas ou promocionais demais são proibidas em páginas de serviço.

## Elevation

O sistema é plano por padrão. Profundidade vem de contraste tonal, sobreposição fotográfica e bordas suaves. Sombras aparecem somente em navegação, elementos sobre fotografia e estados de interação que realmente precisam se separar do fundo.

### Shadow Vocabulary

- **Navegação:** sombra curta e esverdeada para separar a marca do conteúdo sem criar um cartão flutuante exagerado.
- **Sobreposição fotográfica:** sombra média sob placas informativas posicionadas sobre imagens.
- **Interação:** pequena mudança de sombra ou tom durante hover e focus, sem deslocar o layout.

**The Flat-By-Default Rule.** Borda larga somada a sombra difusa no mesmo elemento é proibida. Escolha uma forma de separação.

## Components

### Buttons

- **Shape:** cantos contidos (8px), altura mínima de 44px e texto em uma linha.
- **Primary:** Verde Brasão, texto branco e ação concreta.
- **Hover / Focus:** Verde Folha em 150ms, foco de 3px e feedback de pressão por escala até 0.98.
- **Secondary:** superfície clara, borda institucional de 1px e texto Verde Brasão.

### Chips

- **Style:** usados apenas para filtros, datas ou estado selecionável. Não servem como decoração.
- **State:** seleção combina texto, contraste e atributo semântico. Cor nunca é o único indicador.

### Cards / Containers

- **Corner Style:** cantos de 8px.
- **Background:** Branco de Quadro ou tom claro diretamente ligado à função.
- **Shadow Strategy:** nenhuma sombra em repouso na maioria dos casos.
- **Border:** 1px neutro quando o conteúdo exige separação.
- **Internal Padding:** 20px-28px conforme densidade.

### Inputs / Fields

- **Style:** fundo branco, borda de 1px, altura mínima de 48px e label visível.
- **Focus:** contorno Verde Primavera de 3px com alto contraste.
- **Error / Disabled:** mensagem próxima ao campo e diferença sem depender apenas de cor.

### Navigation

Barra de até 80px, marca em uma única unidade visual e itens com área mínima de 44px. O estado atual é indicado por fundo e peso. No mobile, o menu abre em painel sólido, mantém foco previsível e fecha ao navegar.

### Page Hero

Cada rota usa uma fotografia ou recorte próprio, título direto e no máximo uma descrição. O mesmo herói não pode ser duplicado em todas as páginas. A página inicial continua sendo o momento mais expressivo.

## Do's and Don'ts

### Do:

- **Do** preservar o brasão, os verdes institucionais e fotografias reais da escola.
- **Do** oferecer o mesmo conteúdo e as mesmas ações em desktop e mobile.
- **Do** limitar movimento a transform e opacity, com durações de 120ms, 220ms e 420ms.
- **Do** usar listas e faixas de informação quando cards não acrescentarem hierarquia.
- **Do** manter foco visível, contraste WCAG AA e áreas de toque de pelo menos 44px.
- **Do** dar a cada página interna uma composição reconhecível sem mudar sua rota.

### Don't:

- **Don't** criar um template genérico produzido por IA, com cards repetidos e páginas indistinguíveis.
- **Don't** usar aparência de landing page de SaaS, métricas decorativas, excesso de pills, vidro ou gradientes.
- **Don't** infantilizar a comunicação nem trocar fotos reais por imagens genéricas.
- **Don't** usar borda lateral colorida maior que 1px como detalhe de card ou seção.
- **Don't** repetir microtítulos em caixa alta acima de toda seção.
- **Don't** desenhar ícones SVG manualmente quando existir uma família de ícones consistente.
- **Don't** usar animações contínuas, bounce ou efeitos que atrasem a leitura.
