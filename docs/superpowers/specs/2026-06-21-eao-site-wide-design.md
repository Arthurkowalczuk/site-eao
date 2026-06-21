# Revisão Visual Completa do Site EAO

## Contexto

O site já possui conteúdo oficial, rotas estáveis, boa responsividade e uma página inicial visualmente forte. A revisão será uma evolução controlada: preservar marca, conteúdo, URLs e familiaridade, enquanto transforma as páginas internas em uma experiência coerente, acessível e menos genérica.

## Direção

- **Register:** brand, com forte função de serviço público.
- **Creative North Star:** O Pátio Vivo.
- **Design variance:** 4 de 10. Composições variadas, mas previsíveis.
- **Motion intensity:** 3 de 10. Feedback e entradas curtas, sem espetáculo.
- **Visual density:** 5 de 10. Informação escolar completa e escaneável.

## Objetivos

1. Fazer as dez rotas parecerem partes do mesmo produto.
2. Dar identidade própria a cada página interna sem alterar a arquitetura de informação.
3. Melhorar acesso por teclado, semântica, SEO, legibilidade e áreas de interação.
4. Elevar `Comunidade` e `Contato`, hoje as rotas mais genéricas.
5. Reduzir padrões reconhecíveis de interfaces produzidas por IA.
6. Manter o mobile tão expressivo e completo quanto o desktop.

## Fora de Escopo

- Alterar URLs ou nomes da navegação principal.
- Trocar o brasão ou redefinir as cores oficiais.
- Inventar notícias, projetos, contatos ou indicadores.
- Criar login, banco de dados ou painel administrativo.
- Adicionar animações contínuas ou efeitos pesados.

## Base Auditada

- Todas as rotas retornam HTTP 200.
- Não há imagens quebradas ou rolagem horizontal em 390px, 768px e 1440px.
- Há um H1 por rota e a hierarquia de headings não apresenta saltos.
- Movimento reduzido não oculta conteúdo.
- O mobile possui áreas de toque adequadas, com uma exceção de 40px na página inicial.
- Falta link para pular ao conteúdo principal.
- Páginas internas repetem o mesmo herói e a mesma cadência visual.
- Cores estão majoritariamente hardcoded nos componentes.
- Há excesso de microtítulos em caixa alta, cards iguais e SVGs desenhados manualmente.
- Apenas `Cardápio`, `Rotina` e `Documentos` têm metadados próprios.

## Arquitetura Visual

### Tokens

Consolidar cores, radii, sombras, durações e easing em tokens semânticos no stylesheet global. Componentes deixam de carregar hexadecimais sem contexto sempre que a migração for segura.

### Componentes Compartilhados

- `PageHero`: fotografia, título, descrição e composição configuráveis por rota.
- `SectionIntro`: título e texto com variações que evitam eyebrow repetido.
- `ActionLink`: ações primária e secundária com estados consistentes.
- `Icon`: uma única família instalada, com stroke e tamanhos padronizados.
- `InfoRow`: padrão escaneável para documentos, contatos, datas e horários.
- `SkipLink`: acesso por teclado direto ao conteúdo.

Componentes só serão extraídos quando removerem duplicação real. Não haverá biblioteca interna excessiva.

## Tratamento por Página

### Início

Preservar o herói reconhecível, reduzir microinformação acima da dobra e eliminar a faixa lateral mobile. Fortalecer os caminhos para rotina, cardápio, documentos e contato. Substituir SVGs manuais por uma família consistente.

### A Escola

Manter história e equipe como núcleo. Melhorar ritmo da linha do tempo, fotografia da gestão e leitura dos marcos históricos.

### Ensino

Organizar modalidades, critérios de avaliação e temas transversais como informação pedagógica, evitando aparência de dashboard ou progress bars decorativos.

### Estudantes

Manter acesso rápido como prioridade. Reduzir numeração decorativa, melhorar nome acessível da imagem de horário e tornar uniforme, avaliações e recreio mais escaneáveis.

### Rotina

Preservar o seletor funcional de turno e etapa. Melhorar hierarquia das tabelas, leitura de horários e relação entre calendário, portões e documentos oficiais.

### Cardápio

Preservar o explorador semanal. Simplificar o herói, aumentar legibilidade de informações pequenas e manter a origem oficial visível sem competir com a consulta diária.

### Documentos

Manter documentos em linhas, não em excesso de cards. Reforçar tipo de arquivo, público e ação, com estados de foco claros.

### Comunidade

Receber a maior recomposição. Usar fotografia real, participação como narrativa e blocos distintos para Conselho Escolar, CPM e Grêmio. Evitar três cards idênticos.

### Notícias

Manter agenda oficial como fonte principal. Melhorar distinção entre próximo evento, calendário e eventos futuros sem simular um portal de notícias que ainda não existe.

### Contato

Receber recomposição focada em ação. Telefone, WhatsApp e mapa aparecem como caminhos imediatos, com horários, endereço e orientação em linguagem simples.

## Movimento

Personalidade corporativa e acolhedora.

- **Quick:** 120ms para pressão e feedback.
- **Standard:** 220ms para hover, menu e seleção.
- **Slow:** 420ms para entrada de herói.
- **Signature easing:** `cubic-bezier(0.2, 0, 0, 1)`.

Animações usam transform e opacity, permanecem interruptíveis e respeitam `prefers-reduced-motion`. Não haverá parallax, marquee, bounce ou animação em toda seção.

## Acessibilidade e SEO

- Adicionar skip link e identificador no `main`.
- Garantir 44px para controles e foco de 3px.
- Manter contraste WCAG AA e zoom habilitado.
- Garantir nomes acessíveis em links baseados em imagem.
- Adicionar metadados próprios para todas as rotas.
- Manter um H1 e hierarquia semântica por página.
- Preservar texto alternativo descritivo para fotos relevantes.

## Validação

1. ESLint e build de produção.
2. Detector Impeccable sem ocorrências relevantes.
3. Teste em 375px, 390px, 768px, 1024px e 1440px.
4. Retrato e paisagem mobile.
5. Navegação completa por teclado.
6. Movimento reduzido.
7. Imagens carregadas, sem CLS aparente e sem rolagem horizontal.
8. Menu, cardápio e seletor de horários testados por interação.
9. Todas as rotas públicas retornando HTTP 200 após deploy.

## Critérios de Aceitação

- Todas as páginas apresentam identidade EAO sem parecerem cópias da mesma estrutura.
- Nenhuma rota, documento ou conteúdo oficial é perdido.
- Comunidade e Contato possuem qualidade visual equivalente às rotas mais fortes.
- Mobile possui conteúdo completo, sem áreas de toque menores que 44px.
- Não há bordas laterais decorativas, gradiente em texto, cards aninhados ou ícones manuais.
- Conteúdo continua visível quando movimento reduzido está ativo.
- Build, lint, auditoria visual e deploy final passam sem erros.
