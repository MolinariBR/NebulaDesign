# DesignSystem.md
## Proporções Matemáticas Harmônicas — Guia de Derivação de Design Tokens
### Versão 4.3 — Lapidação Editorial Final

---

> **Nota editorial da v4.3:** Esta versão aplica lapidação editorial final sobre a v4.2. Ajustes: (1) título da seção 20 atualizado para "Exemplo de Implementação em Código", alinhando sumário com conteúdo; (2) adicionado microfluxo executivo sintético na seção de adoção; (3) escopo menciona grid com nuance de "referências de breakpoint ajustadas por conteúdo"; (4) âncora de espaçamento explicitada como composta por step Fibonacci + valor em px; (5) distinção entre feedback funcional e movimento expressivo adicionada à seção de animação; (6) formulação de limites de aplicação tornado mais precisa; (7) distinção entre framework de derivação e biblioteca de tokens adicionada às notas finais. Nenhuma mudança na base matemática ou na arquitetura do framework.

---

## Sumário

1. [Introdução](#1-introdução)
2. [Objetivo e Escopo](#2-objetivo-e-escopo)
3. [O que este sistema resolve e não resolve](#3-o-que-este-sistema-resolve-e-não-resolve)
4. [Sistema Matemático e Sistema Editorial](#4-sistema-matemático-e-sistema-editorial)
5. [Fundamentos Matemáticos](#5-fundamentos-matemáticos)
6. [Princípios de Derivação](#6-princípios-de-derivação)
7. [Camadas do Sistema](#7-camadas-do-sistema)
8. [Princípios de Precedência](#8-princípios-de-precedência)
9. [Espaçamento](#9-espaçamento)
10. [Tipografia](#10-tipografia)
11. [Line-height e Ritmo Vertical](#11-line-height-e-ritmo-vertical)
12. [Movimento e Animação](#12-movimento-e-animação)
13. [Cor](#13-cor)
14. [Grid e Layout](#14-grid-e-layout)
15. [Bordas, Raios, Elevação e Stroke](#15-bordas-raios-elevação-e-stroke)
16. [Responsividade e Tipografia Fluida](#16-responsividade-e-tipografia-fluida)
17. [Plataformas e Contextos](#17-plataformas-e-contextos)
18. [Internacionalização e Tipografia Multilíngue](#18-internacionalização-e-tipografia-multilíngue)
19. [Tokens: Primitivos, Semânticos e de Componente](#19-tokens-primitivos-semânticos-e-de-componente)
20. [Exemplo de Implementação em Código](#20-exemplo-de-implementação-em-código)
21. [Anti-padrões](#21-anti-padrões)
22. [Regras de Exceção](#22-regras-de-exceção)
23. [Quando Recalibrar o Sistema](#23-quando-recalibrar-o-sistema)
24. [Critérios de Validação](#24-critérios-de-validação)
25. [Métricas de Sucesso do Sistema](#25-métricas-de-sucesso-do-sistema)
26. [Processo de Adoção em Projeto Real](#26-processo-de-adoção-em-projeto-real)
27. [Tabelas de Referência](#27-tabelas-de-referência)
28. [Notas Finais](#28-notas-finais)

---

## 1. Introdução

Este documento define um modelo de derivação matemática de design tokens baseado em três constantes: a Razão Áurea (Φ), a Sequência de Fibonacci e o Ângulo Áureo (θ). Seu propósito é fornecer uma estrutura que produza **coerência proporcional interna** em sistemas de design — não como garantia de beleza universal, mas como método que reduz arbitrariedade e aumenta consistência.

A matemática aqui não é decoração intelectual. Ela serve a um objetivo concreto: quando um time deriva espaçamento, tipografia, animação e cor a partir das mesmas razões subjacentes, os tokens resultantes guardam relações estruturais entre si. Essa coerência reduz decisões ad hoc, facilita manutenção e produz sistemas que se comportam de forma previsível ao escalar.

**O que este sistema é:**
Um framework de derivação matemática que serve como ponto de partida, estrutura decisória e sistema de referência para tokens de design.

**O que este sistema não é:**
Uma prova de que proporções matemáticas são universalmente "corretas" para o olho humano, nem um substituto para pesquisa de usuário, teste de usabilidade e julgamento editorial.

---

## 2. Objetivo e Escopo

### Objetivo

Fornecer um método rigoroso, auditável e calibrável para derivar tokens de design a partir de princípios matemáticos, reduzindo decisões arbitrárias sem eliminar julgamento criativo.

### Escopo

Este documento cobre a **derivação** de:

- Escala de espaçamento
- Escala tipográfica e tipografia fluida
- Line-height e ritmo vertical
- Sistema de cores (distribuição de matizes, escala de luminosidade, contraste)
- Animação (durações e curvas de easing)
- Border radius, elevação/sombra e stroke
- Grid, gutters e referências de breakpoint ajustadas por conteúdo
- Tokens semânticos e pipeline de implementação

### Fora do escopo

Este documento não cobre escolha de fontes específicas, direção de arte ou identidade visual, padrões de componentes ou UX patterns, nem pesquisa e testes de usabilidade.

---

## 3. O que este sistema resolve e não resolve

### Resolve

**Arbitrariedade sem referência.** Sem um sistema, decisões de espaçamento ("esse gap parece bom") e tipografia ("aumentei 2px porque ficou melhor") acumulam inconsistências que se tornam dívida técnica.

**Desconexão entre subsistemas.** Espaçamento derivado de uma lógica, tipografia de outra, animação de uma terceira — o resultado são sistemas que funcionam em partes mas não comunicam unidade formal.

**Dificuldade de escalar decisões.** Um sistema derivável permite que novos membros reconstruam decisões a partir de regras documentadas, não de intuições pessoais intransferíveis.

**Falta de critério para exceções.** Sem uma base explícita, não há como saber se uma exceção é justificada ou simplesmente inconsistência não reconhecida.

### Não resolve

**Percepção óptica não é álgebra.** Proporções matematicamente perfeitas frequentemente precisam de compensação óptica para parecerem corretas. Este sistema gera pontos de partida — o olho tem a palavra final.

**Harmonia proporcional não garante boa UX.** Um componente com espaçamentos matematicamente harmônicos pode ter hierarquia confusa, affordance inadequada ou ergonomia insuficiente. UX é multidimensional; matemática organiza apenas a dimensão proporcional.

**Phi não é lei perceptiva universal.** Há pesquisas que encontram preferências por proporções próximas de Φ em contextos específicos, e há pesquisas que não replicam esses resultados. O que Φ oferece a sistemas de design é **consistência de razão** — não preferência universal garantida.

**O sistema não elimina a necessidade de julgamento.** Ele organiza o espaço de decisão. Dentro desse espaço, julgamento editorial, contexto de produto e pesquisa de usuário continuam sendo determinantes.

---

## 4. Sistema Matemático e Sistema Editorial

Este framework opera em dois níveis complementares que coexistem em toda decisão de design.

**O nível matemático** deriva relações proporcionais a partir de constantes verificáveis — Fibonacci, Φ, θ. Ele estabelece âncoras, progressões, razões e faixas. Suas saídas são valores ideais com justificativa auditável.

**O nível editorial** seleciona, comprime, quantiza e valida essas relações para o contexto específico de uso. Ele decide qual razão usar, onde abrir exceção, como nomear os tokens, o que priorizar quando há conflito. Suas saídas são os tokens publicados.

```
NÍVEL MATEMÁTICO                    NÍVEL EDITORIAL
─────────────────────────────────   ────────────────────────────────
Fórmulas e constantes               Âncoras escolhidas por contexto
Progressões ideais                  Quantização prática
Valores derivados                   Tokens publicados
Estrutura de relações               Semântica e nomeação
Tolerâncias calculadas              Exceções documentadas
```

**A distinção é essencial:** um documento que apresenta apenas o nível matemático é um manifesto. Um documento que apresenta apenas o nível editorial é um guia de estilo. Este framework pretende ser os dois ao mesmo tempo — e a qualidade do resultado depende de tratar cada nível com o rigor que lhe cabe.

> **Princípio:** a fidelidade do sistema não é medida pela preservação literal de cada valor derivado, mas pela manutenção do ritmo de progressão e das relações de escala dentro de tolerâncias operacionais definidas.

---

## 5. Fundamentos Matemáticos

### 5.1 Φ — Razão Áurea

```
Φ      = 1.6180339887498948...  (irracional, infinito)
Φ⁻¹    = 0.6180339887498948...  (recíproco)
Φ²     = 2.6180339887498948...
Φ³     = 4.2360679774997896...
Φ⁴     = 6.8541019662496847...
Φ⁵     = 11.090169943749474...

Propriedade fundamental:  Φ² = Φ + 1
Propriedade recíproca:    Φ⁻¹ = Φ - 1
Auto-similaridade:        Φ / Φ⁻¹ = Φ²
```

**O que é matematicamente verificável:** Φ emerge da solução da equação x² = x + 1, tem propriedade de auto-similaridade única (um retângulo áureo, ao remover um quadrado, produz outro retângulo áureo), e aparece como limite da razão entre termos consecutivos de Fibonacci.

**O que não deve ser afirmado como fato estabelecido:** que o cérebro humano "prefere" Φ intrinsecamente. Estudos sobre preferência pela proporção áurea têm resultados mistos e metodologias contestadas. O que Φ oferece a sistemas de design é **consistência de razão e auto-similaridade** — não preferência universal garantida.

**Por que usamos Φ:** porque gera progressões geométricas com razão constante e auto-similar, produzindo escalas onde cada nível guarda a mesma relação com os adjacentes. Isso é matematicamente elegante e operacionalmente útil.

### 5.2 Fibonacci — A Sequência

```
F(1)=1   F(2)=1   F(3)=2   F(4)=3   F(5)=5   F(6)=8
F(7)=13  F(8)=21  F(9)=34  F(10)=55 F(11)=89 F(12)=144
F(13)=233  F(14)=377  F(15)=610

Regra:        F(n) = F(n-1) + F(n-2)
Convergência: F(n) / F(n-1) → Φ conforme n cresce

Erro relativo vs Φ:
  F(8)/F(7)  = 21/13  = 1.6154  (Δ = −0.16%)
  F(9)/F(8)  = 34/21  = 1.6190  (Δ = +0.06%)
  F(10)/F(9) = 55/34  = 1.6176  (Δ = −0.02%)
  F(12)/F(11)= 144/89 = 1.6180  (Δ < 0.01%)
```

Fibonacci produz progressões **aditivas** — cada valor é a soma dos dois anteriores — que criam escalonamentos com saltos crescentes mas não explosivos. Em espaçamento de design, isso tende a produzir um conjunto de valores que cobre bem o range de micro (2–8px) a macro (55–144px) sem exigir interpolação arbitrária.

A distinção entre usar Fibonacci diretamente (valores inteiros discretos) e usar Φ como razão geométrica contínua é importante: **Fibonacci para espaçamento** (valores discretos, práticos), **Φ como razão** para escalas tipográficas e de animação (onde a continuidade da razão importa mais que os valores absolutos).

### 5.3 θ — Ângulo Áureo (Golden Angle)

```
θ = 360° × (1 − Φ⁻¹) = 360° / Φ² ≈ 137.508°

Propriedade matemática: dividir um círculo pelo Golden Angle
e repetir n vezes produz distribuição que maximiza a separação
mínima entre pontos — nenhum passo sobrepõe um anterior
por ser irracional e não periódico.
```

**Por que é útil em cores:** o Golden Angle distribui matizes no círculo cromático de forma que cada novo matiz adicionado seja colocado no ponto de **maior separação angular dos já existentes**. Isso produz paletas de n cores com separação de matiz crescente e matematicamente maximizada — propriedade verificável, não apenas estética.

**Nota de precisão técnica:** "separação angular máxima no círculo cromático" não é sinônimo de "separação perceptual máxima". Separação perceptual de cor depende também de luminância, croma, não-linearidade do sistema visual e contexto de fundo. O Golden Angle resolve a distribuição de matizes — os demais parâmetros exigem ajuste editorial.

---

## 6. Princípios de Derivação

### 6.1 Âncoras do Sistema

Toda derivação começa com âncoras — valores absolutos escolhidos por critérios ergonômicos, contextuais e editoriais, a partir dos quais a matemática se propaga.

**Âncoras fundamentais:**

| Âncora | Descrição | Critério de escolha |
|--------|-----------|---------------------|
| `BASE_FONT` | Tamanho do corpo de texto (px) | Legibilidade ergonômica no contexto do produto |
| `RAZÃO` | Razão de escala tipográfica | Caráter hierárquico desejado e densidade de interface |
| `BASE_SPACE` | Espaçamento âncora (px) | Densidade visual e ergonomia de toque |
| `BASE_DURATION` | Duração de transição normal (ms) | Responsividade percebida |
| `H₀` | Hue âncora da marca (0–360°) | Identidade de marca |
| `RADIUS_UNIT` | Unidade de arredondamento (px) | Linguagem formal do produto |

**Princípio:** as âncoras são escolhidas por julgamento (nível editorial); a matemática organiza tudo o que deriva delas (nível matemático).

> **Nota sobre a âncora de espaçamento:** em espaçamento, a âncora operacional é composta por dois elementos interdependentes — o step Fibonacci escolhido (ex: F(9)=34) e o valor em px ao qual ele é ancorado (ex: 16px). Mudar qualquer um dos dois reconstrói toda a escala. `BASE_SPACE` no bloco de âncoras captura o valor em px; o step Fibonacci é definido junto com ele na Seção 9.

### 6.2 A Escolha da Razão — Intervalos Musicais

A analogia musical é estrutural, não apenas metafórica. Intervalos consonantes na teoria musical são produzidos por razões numéricas simples entre frequências. As mesmas razões, aplicadas a proporções visuais, produzem escalas com diferentes graus de contraste hierárquico.

| Razão | Nome Musical | Valor | Caráter em UI | Melhor para |
|-------|-------------|-------|---------------|-------------|
| 1.067 | Segunda Menor | 1.067 | Quase imperceptível | Notação ultra-densa, legendas |
| 1.125 | Segunda Maior | 1.125 | Sutil, conservador | Admin panels, documentação técnica |
| 1.200 | Terça Menor | 1.200 | Suave, legível | Blogs, e-books, conteúdo longo |
| 1.250 | Terça Maior | 1.250 | Equilibrado, versátil | SaaS, dashboards, produtos |
| 1.333 | Quarta Perfeita | 1.333 | Clara, assertiva | Marketing, landing pages |
| 1.414 | Quarta Aumentada (√2) | 1.414 | Dramático | Portfólios criativos |
| 1.500 | Quinta Perfeita | 1.500 | Editorial forte | Revistas, jornais |
| 1.618 | Razão Áurea (Φ) | 1.618 | Expressivo, luxuoso | Luxury brands, hero sections |

**Como escolher:**

1. **Avalie a densidade.** Interfaces densas pedem razões menores (1.125–1.250). Interfaces de baixa densidade toleram razões maiores (1.333–1.618).
2. **Conte os níveis.** Com Φ e BASE=16px: body=16px, H2=41.9px, H1=67.8px. Com Quarta Perfeita: H1=37.9px. Se H1 e body convivem no mesmo viewport, use razão menor.
3. **Teste com conteúdo real** em pelo menos 3 telas representativas antes de fixar a escolha.
4. **Mistura de razões é válida:** razão menor para UI densa + razão maior para tipografia editorial no mesmo produto. Cada subsistema deve ser internamente consistente, e a decisão deve ser documentada.

---

## 7. Camadas do Sistema

O framework opera em seis camadas distintas e sequenciais. Confundir camadas é a fonte mais comum de problemas na adoção:

```
Camada 1: DERIVAÇÃO IDEAL
  ↓  Aplicar fórmulas matemáticas puras às âncoras
  ↓  Resultado: valores teóricos (podem incluir 9.9px, 25.9px, etc.)

Camada 2: QUANTIZAÇÃO PRÁTICA
  ↓  Arredondar para valores operacionais sem destruir a lógica harmônica
  ↓  Resultado: tokens numéricos limpos e implementáveis

Camada 3: VALIDAÇÃO PERCEPTIVA
  ↓  Testar se os valores quantizados funcionam visualmente
  ↓  Verificar compensações ópticas necessárias
  ↓  Resultado: ajustes por exceção documentados

Camada 4: VALIDAÇÃO ERGONÔMICA
  ↓  Verificar tamanhos mínimos de toque, conforto de leitura, densidade
  ↓  Resultado: floor values e constraints ergonômicos

Camada 5: VALIDAÇÃO DE ACESSIBILIDADE
  ↓  Verificar contraste WCAG, tamanhos mínimos de texto
  ↓  Verificar prefers-reduced-motion para animação
  ↓  Resultado: tokens validados para conformidade

Camada 6: SEMÂNTICA DE TOKENS
  ↓  Mapear tokens numéricos para nomes semânticos
  ↓  Separar primitivos de semânticos de componente
  ↓  Resultado: API de tokens utilizável por designers e devs
```

**Regra:** nunca pule camadas. Tokens que vão direto da derivação para implementação sem passar por validação são a causa de sistemas que parecem corretos no papel mas não funcionam na tela.

---

## 8. Princípios de Precedência

Quando há conflito entre camadas ou entre valores derivados e constraints externos, esta é a ordem de precedência:

```
1 — ACESSIBILIDADE (absoluta)
    Contraste WCAG, tamanhos mínimos, reduced motion.
    Nenhuma outra consideração pode sobrepor.

2 — ERGONOMIA
    Tamanhos de toque (≥ 44px), legibilidade mínima de corpo,
    densidade operacional. Sobrepõe derivação matemática.

3 — PERCEPÇÃO ÓPTICA
    Compensações ópticas necessárias para que valores corretos
    matematicamente pareçam corretos visualmente.

4 — COERÊNCIA SEMÂNTICA
    A intenção comunicativa do token deve ser preservada.
    Um token chamado "surface-card" deve ler como card, não como
    fundo de página — independente do valor matemático.

5 — DERIVAÇÃO MATEMÁTICA
    Os valores ideais derivados das fórmulas.
    Têm a menor precedência em conflito — são ponto de partida,
    não ponto de chegada obrigatório.
```

> **Formulação central:** a matemática proporciona a estrutura de relações. A ergonomia, a percepção e a acessibilidade definem os limites dentro dos quais essa estrutura pode operar. O julgamento editorial decide o que publicar dentro desses limites.

---

## 9. Espaçamento

### 9.1 Fórmula de Derivação (Camada 1)

```
space(n) = F(n) / BASE_DIVISOR

BASE_DIVISOR = F(step_âncora) / tamanho_desejado_em_px
```

O espaçamento usa Fibonacci diretamente — não Φ como razão geométrica contínua — porque valores inteiros discretos são mais práticos, e porque na faixa F(7)–F(13) a razão entre termos consecutivos já se aproxima de Φ com erro < 0.2%.

**Exemplo com âncora em F(9)=34 → 16px:**

```
BASE_DIVISOR = 34 / 16 = 2.125 (ou equivalentemente: F(n) × 16/34)

Valores ideais:
  F(5)=5   →  5 × (16/34) =  2.35px
  F(6)=8   →  8 × (16/34) =  3.76px
  F(7)=13  → 13 × (16/34) =  6.12px
  F(8)=21  → 21 × (16/34) =  9.88px
  F(9)=34  → 34 × (16/34) = 16.00px  ← ÂNCORA
  F(10)=55 → 55 × (16/34) = 25.88px  = (55/34) × 16 ≈ Φ × 16
  F(11)=89 → 89 × (16/34) = 41.88px  = (89/34) × 16 ≈ Φ² × 16
  F(12)=144→144 × (16/34) = 67.76px
  F(13)=233→233 × (16/34) =109.65px
```

### 9.2 Quantização Prática (Camada 2)

O sistema de espaçamento é **Fibonacci na derivação e aproximado na publicação**. Sua fidelidade não é medida pela preservação literal de cada valor ideal, mas pela manutenção do ritmo de progressão e das relações de escala dentro de tolerâncias operacionais definidas.

**Regras de quantização:**

```
REGRA 1 — Tolerâncias por tipo de step

  STEPS CENTRAIS DA ESCALA (âncora e adjacentes, usados estruturalmente):
    Tolerância alvo: até 5% de erro relativo.
    9.88px  → 10px  (erro: +1%  ✓)
    16.00px → 16px  (erro:  0%  ✓ âncora)
    25.88px → 26px  (erro: +0.5% ✓)
    41.88px → 42px  (erro: +0.3% ✓)
    67.76px → 68px  (erro: +0.4% ✓)

  MICRO-STEPS ATÉ F(6) (usados como ajuste fino, não estrutural):
    Tolerância ampliada: até 15% é aceitável, desde que o token
    não seja estrutural e seja tratado como micro-ajuste.
    3.76px → 4px   (erro: +6%  — limite aceitável para step utilitário)
    2.35px → 2px   (erro: −15% — aceitável apenas como offset/gap mínimo)
    Se um micro-step se tornar estrutural, reconsidere a reancoragem.

REGRA 2 — Quantização para múltiplos de 2 ou 4 (grids pixel-par)
  Em sistemas com base-8 ou base-4, alinhar para múltiplos de 2/4
  sem violar as tolerâncias da REGRA 1 para steps estruturais:
  3.76px → 4px   (múltiplo de 4, erro +6%)
  6.12px → 6px   (múltiplo de 2, erro −2%)
  9.88px → 10px  (múltiplo de 2, erro +1%)

  9.88px → 8px (erro −19%) só é aceitável como token utilitário
  não estrutural explicitamente documentado para contexto compacto.
  Critério: primeiro preservar tolerância estrutural, depois alinhar ao grid.

REGRA 3 — Documentar derivação, publicar o valor quantizado
  O token publicado é o valor quantizado.
  A derivação ideal fica documentada como referência auditável.
  Nunca publique valores com mais de uma casa decimal em espaçamento.
```

### 9.3 Convenção de Nomenclatura — Espaçamento

O sistema usa **dois níveis de token** com convenções distintas:

**Primitivos** — nomeados pelo valor quantizado publicado:

```
--space-2   = 2px
--space-4   = 4px
--space-6   = 6px
--space-10  = 10px
--space-16  = 16px   ← âncora
--space-26  = 26px
--space-42  = 42px
--space-68  = 68px
--space-110 = 110px
```

**Semânticos** — nomeados pela intenção de uso, mapeiam primitivos:

```
--space-inset-xs:        var(--space-4)   /* padding interno compacto */
--space-inset-sm:        var(--space-6)   /* padding de badge, tag */
--space-inset-md:        var(--space-10)  /* padding de botão, input */
--space-inset-lg:        var(--space-16)  /* padding de card */
--space-inset-xl:        var(--space-26)  /* padding de seção */

--space-gap-xs:          var(--space-4)   /* gap entre elementos inline */
--space-gap-sm:          var(--space-6)   /* gap entre componentes compactos */
--space-gap-md:          var(--space-10)  /* gap padrão entre componentes */
--space-gap-lg:          var(--space-16)  /* gap entre grupos */
--space-gap-xl:          var(--space-26)  /* gap entre seções */

--space-section-sm:      var(--space-42)  /* espaçamento entre seções menores */
--space-section-md:      var(--space-68)  /* espaçamento entre seções */
--space-section-lg:      var(--space-110) /* espaçamento entre seções maiores */
```

**Regra:** componentes sempre usam tokens semânticos. Tokens primitivos ficam na camada de definição do sistema — nunca são usados diretamente em componentes ou em estilização de produto.

### 9.4 Escala Completa de Referência

| Primitivo | Step Fib. | Valor ideal | Quantizado | Erro | Uso semântico típico |
|-----------|----------|------------|-----------|------|----------------------|
| `--space-2` | F(5) | 2.35px | 2px | −15% | Offset mínimo, separador hairline |
| `--space-4` | F(6) | 3.76px | 4px | +6% | Gap xs, inset xs |
| `--space-6` | F(7) | 6.12px | 6px | −2% | Inset de badge/tag, gap sm |
| `--space-10` | F(8) | 9.88px | 10px | +1% | Padding de botão/input, gap md |
| `--space-16` | F(9) | 16.00px | **16px** | 0% | **Âncora** — inset de card, gap lg |
| `--space-26` | F(10) | 25.88px | 26px | +0.5% | Gap xl, padding de seção |
| `--space-42` | F(11) | 41.88px | 42px | +0.3% | Espaçamento entre seções sm |
| `--space-68` | F(12) | 67.76px | 68px | +0.4% | Espaçamento entre seções md |
| `--space-110` | F(13) | 109.65px | 110px | +0.3% | Espaçamento de hero/layout macro |

### 9.5 Escolhendo a Âncora por Contexto

| Contexto | F âncora | Valor âncora | BASE_DIVISOR | Derivação |
|---------|---------|-------------|-------------|-----------|
| App mobile compacto | F(8)=21 | 12px | 21/12 = 1.75 | F(n) × (12/21) |
| App produto / SaaS | F(9)=34 | 16px | 34/16 = 2.125 | F(n) × (16/34) |
| Dashboard / admin | F(9)=34 | 14px | 34/14 = 2.43 | F(n) × (14/34) |
| Site marketing | F(10)=55 | 20px | 55/20 = 2.75 | F(n) × (20/55) |
| Editorial / blog | F(10)=55 | 24px | 55/24 = 2.29 | F(n) × (24/55) |

### 9.6 Validação Ergonômica do Espaçamento (Camada 4)

- Nenhum `padding` em elemento interativo menor que `--space-6` (6px) internamente
- Gap mínimo em grids de 4px (`--space-4`) — abaixo disso, colapso visual em mobile
- Para hit areas de elementos interativos: mínimo 44px de área tocável (ver Seção 15.4)

---

## 10. Tipografia

### 10.1 Fórmula de Derivação (Camada 1)

```
type(n) = BASE_SIZE × RAZÃO^n

n pode ser negativo (menor que base) ou positivo (maior)
```

**Multiplicadores por razão:**

> **Nota de precisão:** a coluna de razão decimal é representativa. Os multiplicadores foram calculados a partir das razões canônicas dos intervalos quando aplicável (`16/15`, `9/8`, `6/5`, `5/4`, `4/3`, `√2`, `3/2`, `Φ`) e arredondados para 3 casas.

| n | Φ (1.618) | Quarta Perf. (1.333) | Terça Maior (1.250) | Seg. Maior (1.125) |
|---|-----------|---------------------|--------------------|--------------------|
| −3 | 0.236 | 0.422 | 0.512 | 0.702 |
| −2 | 0.382 | 0.563 | 0.640 | 0.790 |
| −1 | 0.618 | 0.750 | 0.800 | 0.889 |
| 0 | 1.000 | 1.000 | 1.000 | 1.000 ← BASE |
| +1 | 1.618 | 1.333 | 1.250 | 1.125 |
| +2 | 2.618 | 1.778 | 1.563 | 1.266 |
| +3 | 4.236 | 2.370 | 1.953 | 1.424 |
| +4 | 6.854 | 3.160 | 2.441 | 1.602 |
| +5 | 11.090 | 4.214 | 3.052 | 1.802 |

### 10.2 Comparação de Escalas com BASE=16px

| Nível | Φ (1.618) | Quarta Perf. (1.333) | Terça Maior (1.250) | Uso típico |
|-------|-----------|---------------------|--------------------|-----------| 
| n=−2 | 6.1px | 9.0px | 10.2px | Labels, badges, micro |
| n=−1 | 9.9px | 12.0px | 12.8px | Captions, hints |
| n=0 | **16.0px** | **16.0px** | **16.0px** | **Body — ÂNCORA** |
| n=+1 | 25.9px | 21.3px | 20.0px | Lead text, subtítulo |
| n=+2 | 41.9px | 28.4px | 25.0px | H2 |
| n=+3 | 67.8px | 37.9px | 31.3px | H1 |
| n=+4 | 109.7px | 50.6px | 39.1px | Display |
| n=+5 | 177.4px | 67.4px | 48.8px | Hero / Mega |

**Leitura crítica:** com Φ, o H1 derivado de 16px é 67.8px — adequado para landing pages com espaço generoso, mas inapropriado para dashboards onde heading e corpo convivem em proximidade. Com Quarta Perfeita, H1=37.9px — mais equilibrado para UIs densas. **Escolha a razão pelo contexto do produto, não pela elegância matemática do valor.**

### 10.3 Quantização Tipográfica (Camada 2)

```
REGRA TIPO-1 — Arredondamento para 0.5px mais próximo
  9.9px  → 10px    6.1px → 6px
  25.9px → 26px    41.9px → 42px
  67.8px → 68px

REGRA TIPO-2 — Em rem, usar no máximo 3 casas decimais
  6.1px  / 16 → 0.375rem (≈6px) ou 0.381rem (derivado exato)
  9.9px  / 16 → 0.625rem (10px)
  25.9px / 16 → 1.625rem (26px)
  Preferir frações de rem que correspondam a valores inteiros de px

REGRA TIPO-3 — Validar com fonte real
  Valores teóricos assumem fonte hipotética.
  Após escolha da família tipográfica, testar se a hierarquia
  visual esperada é produzida. Ajustes de ±1–2px por step
  são válidos se documentados como exceção.
```

### 10.4 Escolhendo BASE_FONT (BASE_SIZE)

```
Texto denso / leitura longa:        BASE = 16–18px
Dashboard / app utilitário:         BASE = 14–16px
  (14px é piso prático para body em contexto desktop controlado)
Display / marketing:                BASE = 18–22px
Mobile (qualquer contexto):         BASE ≥ 16px
  (abaixo de 16px o iOS aciona zoom automático em inputs)
Interfaces médicas / legais:        BASE ≥ 16px (legibilidade crítica)
```

### 10.5 Substeps e Escalas Híbridas

Quando a razão principal for Φ e a interface precisar de mais granularidade, use substeps interpolados:

```
Substep entre n=0 e n=+1 (Φ):
  type(0.5) = BASE × Φ^0.5 = 16 × 1.272 = 20.4px

Substep entre n=+1 e n=+2 (Φ):
  type(1.5) = 16 × Φ^1.5  = 16 × 2.058 = 32.9px
```

**Escala híbrida válida:** Φ para hierarquia macro-expressiva + razão menor para steps de UI intermediários:

```
Hero:    BASE × Φ^4  = 109.7px  (macro, Φ)
H1:      BASE × Φ^3  =  67.8px  (macro, Φ)
H2:      BASE × Φ^2  =  41.9px  (macro, Φ)
H3:      BASE × 1.333² = 28.4px (UI, Quarta Perfeita)
Lead:    BASE × 1.333  = 21.3px (UI, Quarta Perfeita)
Body:    16px           (âncora)
Caption: BASE × 0.750  = 12.0px
```

Esta decisão deve ser documentada explicitamente no design system com justificativa.

---

## 11. Line-height e Ritmo Vertical

### 11.1 Line-height Não é Universal

Line-height em 1.618 para todo o sistema seria uma simplificação excessiva. Line-height eficaz depende de família tipográfica (fontes com x-height alto pedem menos leading), largura de coluna (colunas largas exigem mais), tamanho da fonte (display pode usar 1.0; caption frequentemente 1.8–2.0), idioma e script, e densidade da interface.

O framework deriva uma **faixa de referência calibrável**, não um valor único.

### 11.2 Faixa de Referência Derivada de Φ

```
leading-display:  1.0 – 1.15   (display isolado, números, títulos hero)
leading-heading:  1 + Φ⁻² = 1.382  (headings — ponto de partida)
leading-body:     Φ    = 1.618  (corpo de texto — ponto de partida)
leading-relaxed:  Φ + Φ⁻² = 2.000  (artigos longos, leitura sustentada)
leading-loose:    Φ + Φ⁻¹ = 2.236  (listas, stepped content)
```

### 11.3 Matriz de Calibração

| Contexto | Ponto de partida | Quando comprimir | Quando expandir |
|---------|-----------------|-----------------|-----------------|
| Display/hero | 1.0–1.15 | Título em linha única | Título em 2+ linhas |
| H1–H2 | 1.382 | Fonte com ascendentes altos | Coluna estreita, texto multilinha |
| H3–H4 | 1.500 | — | Conteúdo denso imediatamente abaixo |
| Body text (latim) | 1.618 | Fonte com x-height alto (ex: Inter) | Colunas acima de 75ch |
| Body text (serifado) | 1.700–1.800 | — | Uso editorial extenso |
| Captions / labels | 1.800–2.000 | — | Labels empilhadas verticalmente |
| Scripts CJK | 1.800–2.000 | — | Tende a requerer leading generoso |
| Árabe / Devanagari | 1.800–2.400 | — | Diacríticos acima/abaixo exigem espaço |

**Tokens multilíngues (quando aplicável):**

```css
--leading-body-latin:   1.618;
--leading-body-cjk:     2.000;
--leading-body-arabic:  2.200;
--leading-body-devanagari: 2.400;
```

### 11.4 Processo de Validação Perceptiva (Camada 3)

1. Definir valor de partida pela tabela acima
2. Renderizar com **fonte real** e **conteúdo real** do projeto
3. Testar em coluna de largura real (não 100% da viewport)
4. Ajustar em incrementos de 0.05–0.1 até conforto de leitura
5. Documentar o valor final como token com justificativa

### 11.5 Baseline Grid — Ritmo Vertical

```
UNIDADE_BASE = font_size_body × leading_body

Exemplo (font-size=16px, leading=1.618):
  UNIDADE_BASE = 16 × 1.618 = 25.888px ≈ 26px

Espaçamentos verticais como múltiplos:
  0.5× = 13px  (inset interno compacto)
  1×   = 26px  (entre parágrafos)
  2×   = 52px  (entre seções menores)
  3×   = 78px  (entre seções maiores)
```

**Em sistemas fluidos:** a unidade base também flui — o baseline grid estrito é impraticável em CSS atual. Use-o como **princípio de proporção**, não como regra pixel-perfect. Para implementação rigorosa, ferramentas como Utopia.fyi auxiliam no cálculo.

---

## 12. Movimento e Animação

### 12.1 Durações — Φ no Tempo

```
duration(n) = T × Φ^n

T = duração âncora do projeto (ms)
```

**Escolha de T por contexto:**

| Contexto | T | Justificativa |
|---------|---|---------------|
| Ferramentas de produtividade, code editors | 80–100ms | Responsividade máxima |
| Apps de produto, SaaS, dashboards | 120–150ms | Equilíbrio padrão |
| Apps consumer, e-commerce | 160–200ms | Expressividade moderada |
| Marketing, portfólios, onboarding | 220–260ms | Expressividade maior |

**Escala com T=150ms:**

| Token | Cálculo | Valor | Uso |
|-------|---------|-------|-----|
| `--duration-instant` | 150 × Φ⁻² | 57ms | Micro-feedback, ripple |
| `--duration-fast` | 150 × Φ⁻¹ | 93ms | Hover, focus |
| `--duration-normal` | 150 × Φ⁰ | **150ms** | Transitions padrão — **âncora** |
| `--duration-slow` | 150 × Φ¹ | 243ms | Entrada de elemento |
| `--duration-slower` | 150 × Φ² | 393ms | Transições de view |
| `--duration-slowest` | 150 × Φ³ | 635ms | Reveals, animações ricas |

**Limites práticos:**

```
FLOOR:   Nenhuma transição visível abaixo de 50ms
         (abaixo disso: processada como instantânea pelo sistema visual)

CEILING: Nenhuma transição bloqueante acima de 700ms em interação direta
         Exceção: animações decorativas autônomas e não-bloqueantes

ESCALA:  Duração deve crescer com distância percorrida e massa visual percebida
         Um modal grande deve durar mais que um tooltip pequeno, mesmo no mesmo nível
```

### 12.2 Easing — Bezier Derivado de Φ

```
Φ⁻¹ = 0.618    1 − Φ⁻¹ = 0.382

--ease-harmonic: cubic-bezier(0.618, 0.000, 0.382, 1.000)
  Aceleração e desaceleração simétricas. Uso geral.

--ease-out-phi:  cubic-bezier(0.000, 0.000, 0.382, 1.000)
  Começa rápido, desacelera suavemente. Entrada de elementos.

--ease-in-phi:   cubic-bezier(0.618, 0.000, 1.000, 1.000)
  Começa lento, acelera. Saída de elementos, colapso.

--ease-bounce:   cubic-bezier(0.382, -0.236, 0.618, 1.236)
  Overshoot leve. Confirmações, sucesso. Use com parcimônia.
```

Os valores 0.618 e 0.382 são Φ⁻¹ e Φ⁻² — a derivação é matematicamente coerente. Porém, a qualidade perceptiva de uma curva Bezier depende também da duração com que é executada. Teste sempre a combinação `easing + duration`, nunca isoladamente.

### 12.3 Massa Percebida e Distância

```
Fator de ajuste por massa visual (heurística):
  Ícone 24px:     ×1.0  (referência)
  Botão padrão:   ×1.0
  Card médio:     ×1.2
  Modal:          ×1.4
  Drawer lateral: ×1.6
  Full-screen:    ×2.0

duration_ajustada = duration_base × fator_massa
```

Esta não é uma fórmula rígida — é uma heurística para produzir animações fisicamente plausíveis. Ajuste por julgamento perceptivo.

### 12.4 Hierarquia de Animação por Intenção

| Tipo de interação | Duração | Easing | Variáveis adicionais |
|-----------------|---------|--------|---------------------|
| Micro-feedback (hover, press) | instant | ease-out-phi | — |
| Toggle / switch | fast | ease-harmonic | — |
| Dropdown open | normal | ease-out-phi | Altura do dropdown |
| Dropdown close | fast | ease-in-phi | — |
| Modal enter | slow | ease-out-phi | Tamanho do modal |
| Modal exit | normal | ease-in-phi | — |
| Page transition | slower | ease-harmonic | Complexidade da view |
| Reveal hero | slowest | ease-out-phi | Distância percorrida |

### 12.5 Acessibilidade de Movimento (Obrigatório)

Nem toda transição é animação expressiva. Mudanças de opacidade, cor e foco funcionam como **feedback funcional** — comunicam estado sem deslocar elementos no espaço. Quando não implicam movimento espacial, podem ser preservadas mesmo em contextos de reduced motion. Já transições com `transform`, `translate`, `scale` ou `rotate` são **movimento expressivo** e devem ser suprimidas para `prefers-reduced-motion: reduce`.

```css
/* Abordagem conservadora: remover todo movimento */
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
}
```

Se o projeto precisar preservar transições não-espaciais (opacidade, cor) como feedback funcional, use a abordagem seletiva — mas de forma mutuamente exclusiva com a abordagem conservadora, nunca em sobreposição:

```css
/* Abordagem seletiva: preservar apenas transições não espaciais */
@media (prefers-reduced-motion: reduce) {
  .animated-element {
    /* Manter: opacity, color, background — feedback funcional sem movimento */
    transition:
      opacity           var(--duration-fast) var(--ease-harmonic),
      background-color  var(--duration-fast) var(--ease-harmonic),
      color             var(--duration-fast) var(--ease-harmonic),
      border-color      var(--duration-fast) var(--ease-harmonic);
    /* transform, translate, scale, rotate são suprimidos por omissão */
  }
}
```

**Regra:** escolha uma das duas abordagens para o projeto e aplique consistentemente. Qualquer animação com movimento espacial (`transform`, `translate`) deve ser suprimida para `prefers-reduced-motion: reduce`. Implementar como requisito, não como opcional.

---

## 13. Cor

O sistema de cores tem quatro dimensões independentes que precisam ser tratadas separadamente:

1. **Distribuição de matizes** — via Golden Angle (separação angular no círculo cromático)
2. **Escala de luminosidade** — via progressão derivada de Fibonacci (em oklch)
3. **Contraste de acessibilidade** — via cálculo WCAG
4. **Semântica cromática** — mapeamento de tokens para significados de UI

### 13.1 Distribuição de Matizes — Golden Angle

```
hue(0) = H₀              (cor âncora — definida pela marca)
hue(n) = (H₀ + n × 137.508°) mod 360°
```

**Exemplo com H₀ = 220° (azul):**

```
accent-1:  220.0°  (azul — âncora)
accent-2:  357.5°  (vermelho-rosa)
accent-3:  135.0°  (verde)
accent-4:  272.5°  (roxo-violeta)
accent-5:   50.0°  (âmbar-amarelo)
```

**Limitação importante:** Golden Angle distribui matizes com **separação angular máxima no círculo cromático**. Ele não garante separação perceptual uniforme (que depende de luminância e croma), nem harmonia estética automática, nem adequação semântica ao produto. São pontos de partida que precisam passar por avaliação editorial e validação de contraste.

### 13.2 Espaço de Cor — Por que oklch

HSL tem luminosidade não-perceptualmente-uniforme: `hsl(60, 100%, 50%)` (amarelo) parece muito mais claro que `hsl(240, 100%, 50%)` (azul) apesar de ambos terem `L=50%`. Em oklch, o canal L é calibrado para corresponder à luminosidade percebida pelo olho humano.

```
oklch(L C H)
  L: 0–1      (luminosidade perceptual uniforme)
  C: 0–0.4    (croma — saturação relativa ao gamut possível para aquele L e H)
  H: 0–360°   (matiz — compatível com Golden Angle)

Suporte: Chromium 111+, Firefox 113+, Safari 16.4+

Fallback para projetos com suporte amplo:
  @supports not (color: oklch(0 0 0)) {
    :root { --color-brand-500: hsl(220, 60%, 45%); }
  }
```

> **Aviso de gamut:** o espaço oklch descreve cores além do gamut sRGB. Nem toda combinação de L, C e H cabe em sRGB — especialmente em cromas altos (C > 0.2) nos extremos de luminosidade. Os valores de `oklch` neste documento são ilustrativos. **Antes de publicar tokens em produção, valide clipping de gamut e equivalência perceptiva no espaço-alvo** usando ferramentas como oklch.com ou Color.js. Copiar esses valores sem validação pode produzir cores que se comportam diferentemente entre navegadores e displays.

### 13.3 Escala de Luminosidade

A escala usa 11 pontos com progressão inspirada em Fibonacci normalizado — ajustada para produzir steps perceptualmente distribuídos em oklch:

```
shade-950: L = 0.10   shade-900: L = 0.15   shade-800: L = 0.24
shade-700: L = 0.35   shade-600: L = 0.47   shade-500: L = 0.56
shade-400: L = 0.65   shade-300: L = 0.75   shade-200: L = 0.84
shade-100: L = 0.92   shade-050: L = 0.97
```

**Nota:** em oklch, o croma máximo disponível varia por matiz e luminosidade (gamut do espaço sRGB). Para tons de L muito alto ou muito baixo, o croma precisa ser reduzido ou a cor sai do gamut. Ferramentas como oklch.com auxiliam nessa verificação.

### 13.4 Contraste — WCAG

```
Luminância relativa de uma cor (sRGB):
  Para cada canal R, G, B em 0–1:
    Se canal ≤ 0.04045: L_canal = canal / 12.92
    Se canal > 0.04045: L_canal = ((canal + 0.055) / 1.055)^2.4
  Luminância = 0.2126R + 0.7152G + 0.0722B

Contraste = (L_claro + 0.05) / (L_escuro + 0.05)
```

Para tokens definidos em `oklch`, converta para o espaço-alvo de renderização (geralmente sRGB) antes do cálculo de contraste. O contraste aprovado deve refletir a implementação final, não apenas o valor nominal no espaço abstrato.

**Requisitos WCAG 2.1 por contexto de uso previsto:**

| Uso | AA | AAA |
|-----|----|----|
| Texto normal (< 18pt / 24px) | ≥ 4.5:1 | ≥ 7.0:1 |
| Texto grande (≥ 18pt / 24px ou negrito ≥ 14pt) | ≥ 3.0:1 | ≥ 4.5:1 |
| Componentes UI e gráficos informativos | ≥ 3.0:1 | — |
| Elementos decorativos | Não se aplica | — |

**Nota:** nem toda cor do sistema precisa ser válida para texto sobre qualquer fundo. O critério de contraste se aplica a **pares de uso previsto** — texto sobre superfície em que será usado. Cores decorativas, gradientes de fundo sem texto e ícones não-informativos têm requisitos diferentes.

**Compensação por matiz:** o sistema visual humano tem sensibilidade espectral diferente por comprimento de onda (Verde: 71.5%, Vermelho: 21.3%, Azul: 7.2%). Cores de mesmo contraste calculado podem ter legibilidade perceptualmente diferente. Para matizes problemáticos:

```
Texto azul puro / roxo sobre fundo claro:    meta ≥ 5.4:1 (4.5 × 1.2)
Texto verde sobre fundo claro:               4.5:1 tende a ser suficiente
Texto vermelho puro sobre fundo claro:       meta ≥ 5.0:1
```

### 13.5 Tokens Semânticos de Cor

Golden Angle e a escala de shades produzem primitivos. Um sistema de cor completo exige tokens semânticos:

```css
/* SEMÂNTICOS DE SUPERFÍCIE */
--surface-page:      oklch(0.97 0.01 220);  /* fundo de página */
--surface-card:      oklch(0.92 0.01 220);  /* fundo de card */
--surface-elevated:  oklch(1.00 0.00 0);    /* branco puro — modais */
--surface-overlay:   oklch(0.10 0.02 220 / 0.5); /* overlay translúcido */

/* SEMÂNTICOS DE TEXTO */
--text-primary:   oklch(0.15 0.02 220);  /* corpo, conteúdo principal */
--text-secondary: oklch(0.35 0.02 220);  /* texto auxiliar */
--text-muted:     oklch(0.56 0.02 220);  /* placeholders, hints */
--text-disabled:  oklch(0.65 0.01 220);  /* estados desabilitados */
--text-inverse:   oklch(0.97 0.01 220);  /* texto sobre fundo escuro */

/* SEMÂNTICOS DE INTERAÇÃO */
--color-interactive:       oklch(0.56 0.18 220);
--color-interactive-hover: oklch(0.47 0.20 220);
--color-interactive-active:oklch(0.35 0.22 220);
--color-focus-ring:        oklch(0.65 0.16 220);

/* SEMÂNTICOS DE STATUS */
--color-status-error:    oklch(0.56 0.22 29);
--color-status-success:  oklch(0.56 0.18 145);
--color-status-warning:  oklch(0.78 0.18 80);
--color-status-info:     oklch(0.65 0.16 220);
```

### 13.6 Dark Mode

Dark mode não é inversão — é um sistema paralelo que preserva hierarquia semântica em contexto de luminosidade invertida.

```
Light                   Dark
shade-050 (page bg)  → shade-950
shade-100 (card)     → shade-900
shade-200 (border)   → shade-700
shade-900 (text body)→ shade-100
shade-950 (heading)  → shade-050
accent-500           → accent-400 (ajustar para manter contraste sobre dark bg)
error/warning/success→ versão recalibrada (não inverter simplesmente)
```

```css
:root {
  --surface-page:  oklch(0.97 0.01 220);
  --text-primary:  oklch(0.15 0.02 220);
}
[data-theme="dark"] {
  --surface-page:  oklch(0.10 0.02 220);
  --text-primary:  oklch(0.92 0.01 220);
}
```

**Validação obrigatória em dark mode:** revalidar todos os pares de uso previsto com contraste ≥ 4.5:1. Cores de status (especialmente warning/amarelo) frequentemente falham sobre fundos escuros e exigem recalibração de croma e matiz — não apenas de luminosidade.

**Elevação em dark mode:** sombras são invisíveis sobre fundos escuros. Substituir por variação de luminosidade de superfície:

```
Nível 0: L = 0.10  (fundo base)
Nível 1: L = 0.14  (cards)
Nível 2: L = 0.18  (dropdowns)
Nível 3: L = 0.22  (drawers)
Nível 4: L = 0.26  (modais)
```

---

## 14. Grid e Layout

### 14.1 Anatomia do Grid

```
col_width = (CONTAINER − 2×MARGIN − (N_COL − 1)×GUTTER) / N_COL

Exemplo: container=1200px, 12 col, gutter=24px, margin=48px:
  col_width = (1200 − 96 − 264) / 12 = 70px
```

Valores de gutter e margin devem ser selecionados do sistema de espaçamento derivado (Seção 9) — não definidos independentemente.

### 14.2 Número de Colunas por Breakpoint

| Breakpoint | Viewport | Colunas | Gutter | Margin |
|-----------|---------|---------|--------|--------|
| xs | < 480px | 4 | `--space-10` (10px) | `--space-16` (16px) |
| sm | 480–799px | 8 | `--space-16` (16px) | `--space-26` (26px) |
| md | 800–1279px | 8 ou 12 | `--space-26` (26px) | `--space-42` (42px) |
| lg | 1280–1439px | 12 | `--space-42` (42px) | `--space-68` (68px) |
| xl | ≥ 1440px | 12 + max-width | `--space-42` (42px) | auto |

### 14.3 Proporções de Coluna com Fibonacci

```
Golden split em 12 colunas:
  12 / Φ ≈ 7.4 → arredondar para 7+5 ou 8+4

  8:4 = 2.0:1  (conteúdo dominante + sidebar)
  7:5 = 1.4:1  (equilíbrio, corpo denso)
  5:7 = 0.71:1 (sidebar maior, área editorial)
```

### 14.4 Breakpoints — Referência Harmônica de Partida

Breakpoints podem ser inicialmente derivados por progressão harmônica para estabelecer pontos de referência consistentes. Esta derivação serve como **referência de partida**, não como núcleo identitário do framework — o coração do sistema está em espaçamento, tipografia, ritmo, animação, cor e governança.

```
UNIT = 160px  (10 × base 16px)

BP_XS  = UNIT × F(3) = 160 × 2  =  320px
BP_SM  = UNIT × F(4) = 160 × 3  =  480px
BP_MD  = UNIT × F(5) = 160 × 5  =  800px
BP_LG  = UNIT × F(6) = 160 × 8  = 1280px
BP_XL  = UNIT × F(7) = 160 × 13 = 2080px

Razão entre consecutivos: 480/320=1.50, 800/480=1.67, 1280/800=1.60 (≈ Φ)
```

**Importante:** em sistemas reais, breakpoints devem ser ajustados **prioritariamente pelos pontos de ruptura do conteúdo, da grade e dos componentes**. Os valores derivados acima são referências de consistência — se o layout quebra em 720px, o breakpoint vai para 720px, não para 800px por purismo matemático. Qualquer desvio dos valores de referência para acomodar comportamento real de conteúdo não é exceção ao sistema: é o comportamento esperado.

**Abordagem fluida (alternativa):** eliminar breakpoints de tipografia e espaçamento via `clamp()`, mantendo apenas 1–2 breakpoints estruturais para mudança de grid. Mais sofisticada, requer maior domínio técnico.

---

## 15. Bordas, Raios, Elevação e Stroke

### 15.1 Border Radius — Escala Fibonacci

```
radius(n) = F(n) × RADIUS_UNIT

RADIUS_UNIT define o caráter formal:
  1px → sistema sharp / corporativo
  2px → sistema neutro / profissional
  4px → sistema amigável / moderno
  6px → sistema suave / consumer
```

**Escala com RADIUS_UNIT = 2px:**

| Token | Fibonacci | Valor | Uso |
|-------|----------|-------|-----|
| `--radius-xs` | F(2)×2 | 2px | Quase imperceptível |
| `--radius-sm` | F(3)×2 | 4px | Tags, badges, chips |
| `--radius-md` | F(4)×2 | 6px | Inputs, botões |
| `--radius-lg` | F(5)×2 | 10px | Cards, containers |
| `--radius-xl` | F(6)×2 | 16px | Modais, painéis |
| `--radius-2xl` | F(7)×2 | 26px | Elementos grandes |
| `--radius-pill` | — | 9999px | Pílulas, circulares |

**Raio concêntrico:**

```
radius_interno = radius_externo − padding_interno

Exemplo:
  Card: radius=16px, padding=12px → elemento interno: radius=4px
  Card: radius=12px, padding=8px  → elemento interno: radius=4px

Mínimo: se radius_externo ≤ padding, usar 2px como floor
Arredondar para step Fibonacci mais próximo se diferença < 2px
```

### 15.2 Elevação — Semântica e Expressão Visual

Elevação é um sinal semântico de profundidade, não sinônimo de sombra. Em diferentes contextos, ela será expressa por sombra, contraste tonal de superfície, borda sutil, translucidez, blur de backdrop, ou combinação destes.

**Semântica de nível:**

| Nível | Significado | Exemplos |
|-------|------------|---------|
| 0 — Flat | Plano base da interface | Fundos de página, seções |
| 1 — Raised | Elemento interativo acima do plano | Cards clicáveis, botões |
| 2 — Floating | Elemento temporário próximo | Dropdowns, tooltips |
| 3 — Overlay | Painel adjacente | Drawers, side panels |
| 4 — Modal | Interrupção de contexto | Diálogos, modais |
| 5 — Toast | Alerta global | Notificações, snackbars |

**Expressão via sombra (light mode, modelo físico):**

```
box-shadow: 0 Y_OFFSET BLUR 0 rgba(0,0,0, OPACITY)
BLUR ≈ Y_OFFSET × Φ  (difusão física plausível)
```

| Nível | Y-offset | Blur | Opacity |
|-------|---------|------|---------|
| 0 | 0 | 0 | — |
| 1 | 2px | 3px | 0.13 |
| 2 | 4px | 6px | 0.11 |
| 3 | 8px | 13px | 0.10 |
| 4 | 16px | 26px | 0.09 |
| 5 | 24px | 39px | 0.08 |

**Em dark mode:** sombras são ineficazes. Usar variação de luminosidade de superfície (ver Seção 13.6) combinada com borda sutil (1px, opacity 0.1–0.15) para separar níveis.

### 15.3 Stroke e Border Width

```
--stroke-hairline: 0.5px   (separadores de tabela, divisores sutis)
--stroke-thin:     1px     (bordas padrão de input, card, container)
--stroke-base:     1.5px   (hover state, bordas enfatizadas)
--stroke-medium:   2px     (focus ring, seleção ativa)
--stroke-thick:    3px     (tab ativa, indicador de progresso)
--stroke-heavy:    5px     (barras de destaque, callout border)
--stroke-display:  8px     (bordas decorativas macro)

Progressão: 0.5 → 1 → 1.5 → 2 → 3 → 5 → 8
```

**Nota:** esta progressão é **inspirada** nos valores de Fibonacci, não estritamente derivada como o sistema de espaçamento. Os valores foram ajustados para satisfazer necessidades práticas de stroke (sub-pixel, meios valores, 1.5px de hover) que uma derivação Fibonacci pura não endereça bem. A coerência de progressão é preservada; a fidelidade matemática estrita, não.

### 15.4 Compensação Óptica

Matemática correta não é sempre percepção correta. Os ajustes abaixo são **heurísticas de partida** — não constantes universais. Variam por fonte, peso tipográfico, forma do elemento e contraste do contexto.

**Equivalência de área por forma:**

```
Círculo equivalente ao quadrado N×N:
  diâmetro = N × √(4/π) ≈ N × 1.128

Triângulo equivalente ao quadrado N×N:
  lado ≈ N × 1.52

Aplicação em grade de ícones 24×24px:
  Ícone quadrado:    ~20×20px (margem óptica interna de 2px)
  Ícone circular:    ~22×22px (maior para compensar área percebida)
  Ícone triangular:  ~22×22px + pequeno offset vertical positivo
```

**Centro óptico em tipografia:**

O olho percebe texto centralizado geometricamente num retângulo como visualmente baixo demais. O centro óptico tende a estar levemente acima do centro matemático.

```
Ajuste heurístico (varia por fonte e contexto):
  padding-top ≈ padding-bottom × (0.88–0.94)

Em botões:
  padding-block-start: calc(var(--space-inset-md) × 0.92)
  padding-block-end:   var(--space-inset-md)

Validar visualmente — o valor exato depende da fonte usada.
```

**Tamanhos mínimos tocáveis (ergonômico — Camada 4):**

```
Referências práticas amplamente adotadas:
  Apple HIG:    mínimo 44 × 44pt
  Material You: mínimo 48 × 48dp
  WCAG 2.5.5:   mínimo 44 × 44px (critério AAA)
  WCAG 2.5.8:   mínimo 24 × 24px (critério AA)

Se o sistema derivar elemento interativo < 44px:
  Manter tamanho visual da escala
  Expandir hit area via padding ou ::after

.btn-sm {
  height: 28px;                          /* tamanho visual derivado */
  padding-block: calc((44px - 28px)/2); /* hit area expandida para 44px */
}
```

---

## 16. Responsividade e Tipografia Fluida

### 16.1 Fórmula CSS clamp()

```
font-size: clamp(MIN, SLOPE_EXPRESSION, MAX);

SLOPE     = (MAX − MIN) / (VP_MAX − VP_MIN)
INTERCEPT = MIN − SLOPE × VP_MIN

Exemplo: body de 14px em 320px até 18px em 1440px:
  SLOPE     = (18 − 14) / (1440 − 320) = 0.003571
  INTERCEPT = 14 − 0.003571 × 320 = 12.857px

  font-size: clamp(14px, 12.857px + 0.3571vw, 18px);

  Em rem (base=16px):
  font-size: clamp(0.875rem, 0.804rem + 0.357vi, 1.125rem);
```

Use `vi` (inline-size) em vez de `vw` para suporte correto a writing-modes verticais. Em projetos LTR/RTL apenas, `vw` funciona identicamente.

### 16.2 Escala Modular Fluida

Os limites MIN e MAX de cada step derivam das duas âncoras: BASE mobile e BASE desktop.

```
/* Quarta Perfeita canônica (4/3 ≈ 1.333), BASE mobile=14px, BASE desktop=18px */
/* VP_MIN=320px, VP_MAX=1440px */

Nível     MIN                       MAX
caption   14 × (4/3)⁻¹ = 10.50px   18 × (4/3)⁻¹ = 13.50px
body      14.0px                    18.0px
lead      14 × (4/3)¹ = 18.67px    18 × (4/3)¹ = 24.00px
h2        14 × (4/3)² = 24.89px    18 × (4/3)² = 32.00px
h1        14 × (4/3)³ = 33.19px    18 × (4/3)³ = 42.67px

Tokens CSS resultantes:
--text-caption: clamp(0.656rem, 0.603rem + 0.268vi, 0.844rem);
--text-body:    clamp(0.875rem, 0.804rem + 0.357vi, 1.125rem);
--text-lead:    clamp(1.167rem, 1.071rem + 0.476vi, 1.500rem);
--text-h2:      clamp(1.556rem, 1.429rem + 0.635vi, 2.000rem);
--text-h1:      clamp(2.074rem, 1.905rem + 0.847vi, 2.667rem);
```

Os valores acima usam a razão canônica `4/3`; `1.333` é apenas sua representação editorial abreviada. Os `clamp()` foram recalculados a partir dos valores exatos e arredondados a no máximo 3 casas em `rem` e `vi`.

### 16.3 Limites da Proporcionalidade Responsiva

Proporções matematicamente derivadas podem produzir resultados contraintuitivos em responsividade:

- Uma coluna de ~38% da viewport (Φ⁻¹) pode ser ideal em desktop e inutilizável em mobile pequeno
- Espaçamentos proporcionais ao viewport crescem demais em ultra-wide sem max-width
- A grade de 12 colunas pode colapsar semanticamente em mobile — não apenas visualmente

**Regra:** proporções matemáticas definem estrutura ideal em ponto de referência. Breakpoints corrigem comportamentos que quebram ergonomia. Essas correções não são falhas do sistema — são adaptações necessárias e esperadas.

---

## 17. Plataformas e Contextos

### 17.1 Web

O sistema completo é otimizado para web. Custom properties CSS e `clamp()` suportam toda a derivação fluida nativamente.

Considerações específicas: renderização de fonte varia entre OS — validar em macOS, Windows e Linux. Pixel density (1x vs 2x) afeta percepção de stroke width. Hairline (0.5px) pode desaparecer em telas 1x.

### 17.2 iOS Nativo

```
Unidade: pt (1pt = 1px em 1x, 2px em 2x Retina, 3px em 3x)
Tamanho mínimo tocável: 44 × 44pt (Apple HIG)
BASE_FONT: 17pt (padrão iOS — próximo de 16px web)
Tradução: 1rem web ≈ 17pt iOS (reancoragem necessária)
Dynamic Type: considerar escalabilidade por categoria de texto
```

### 17.3 Android Nativo

```
Unidade: dp (density-independent pixels)
Tamanho mínimo tocável: 48 × 48dp (Material Design)
BASE_FONT: 16sp (scale-independent pixels)
Tradução: 1rem web ≈ 16sp Android
Large Text: suporte a configurações de acessibilidade de tamanho
```

**Princípio entre plataformas:** a escala de proporções é preservada. Os valores absolutos precisam de re-ancoragem nas unidades nativas de cada plataforma.

### 17.4 Desktop Nativo / Electron

- BASE_SIZE pode ser menor (13–14px aceitável em desktop com distância de tela controlada)
- Densidade de informação maior tolerada — razões menores (1.125–1.200)
- Tamanhos de toque não se aplicam, mas keyboard navigation e focus rings sim
- Scaling de sistema (125%, 150%, 200%) deve ser testado explicitamente

---

## 18. Internacionalização e Tipografia Multilíngue

### 18.1 Scripts e Métricas Tipográficas

Diferentes scripts têm requisitos estruturalmente incompatíveis com escalas latinas:

| Script | Line-height típico | Tokens recomendados |
|--------|------------------|---------------------|
| Latino | 1.4–1.8 | `--leading-body-latin` |
| Árabe / Hebreu | 1.6–2.2 | `--leading-body-arabic` |
| Devanagari | 1.8–2.4 | `--leading-body-devanagari` |
| CJK | 1.8–2.2 | `--leading-body-cjk` |
| Tailandês | 2.0–2.8 | `--leading-body-thai` |

Em projetos multilíngues, expor tokens de line-height por script como variáveis separadas, aplicadas via atributo de idioma:

```css
:lang(zh), :lang(ja), :lang(ko) {
  --leading-body: var(--leading-body-cjk);
}
:lang(ar), :lang(he) {
  --leading-body: var(--leading-body-arabic);
}
```

### 18.2 Expansão de Texto em Tradução

Texto traduzido expande ou comprime em relação ao inglês:

| Idioma | Expansão típica |
|--------|----------------|
| Alemão | +30–35% |
| Francês | +15–20% |
| Português | +15–20% |
| Espanhol | +20–25% |
| Japonês | −10 a −40% |
| Árabe | −20 a +30% (direção variável) |

**Implicação para tokens:** não defina larguras de componente baseadas em comprimento de texto em inglês. Use grid, proporção ou conteúdo dinâmico. Reserve margem de pelo menos 30–40% para localização em componentes com texto fixo.

### 18.3 RTL e Writing Modes

Tokens de espaçamento devem usar propriedades lógicas CSS em vez de físicas:

```css
/* Usar */
padding-inline-start: var(--space-inset-md);
margin-block-end: var(--space-gap-lg);

/* Evitar */
padding-left: var(--space-inset-md);
margin-bottom: var(--space-gap-lg);
```

Isso garante que o sistema de espaçamento funcione corretamente em LTR e RTL sem overrides manuais.

---

## 19. Tokens: Primitivos, Semânticos e de Componente

### 19.1 Hierarquia de Três Camadas

```
CAMADA 1 — PRIMITIVOS
  Valores derivados matematicamente, quantizados.
  Nomeados pelo valor ou posição na escala.
  NUNCA usados diretamente em componentes.

  Exemplos:
    --space-16
    --color-blue-500
    --text-26
    --radius-10

CAMADA 2 — SEMÂNTICOS
  Mapeiam primitivos para intenções de uso.
  Usados em componentes.

  Exemplos:
    --space-inset-md   → var(--space-10)
    --color-interactive → var(--color-blue-500)
    --text-body         → var(--text-16)
    --surface-card      → var(--color-neutral-100)

CAMADA 3 — COMPONENTE
  Mapeiam semânticos para partes específicas de componentes.
  Usados para overrides e theming granular.

  Exemplos:
    --button-padding-x    → var(--space-inset-md)
    --card-border-radius  → var(--radius-10)
    --input-text-color    → var(--text-primary)
```

**Por que separar:** primitivos mudam quando a matemática muda. Semânticos mudam quando a estratégia de design muda. Componentes mudam quando UX patterns mudam. Misturar as três camadas cria fragilidade — uma mudança de primitivo não deve quebrar componentes diretamente.

### 19.2 Convenção de Nomenclatura Unificada

```
PRIMITIVOS:
  --[categoria]-[valor-quantizado]
  --space-16, --color-blue-500, --text-26, --radius-10

SEMÂNTICOS:
  --[contexto]-[propriedade]-[modificador?]
  --surface-page, --text-primary, --space-inset-md, --color-interactive-hover

COMPONENTE:
  --[componente]-[parte]-[propriedade]-[estado?]
  --button-label-size, --card-padding, --input-border-focus
```

### 19.3 Formato de Token para Pipeline

```json
{
  "space": {
    "16": {
      "value": "16px",
      "type": "dimension",
      "description": "Âncora do sistema — F(9) × (16/34) = 16px exato",
      "attributes": {
        "category": "spacing",
        "fibonacci-step": 9,
        "ideal-value": "16.00px",
        "quantization-error": "0%",
        "anchor": true
      }
    },
    "10": {
      "value": "10px",
      "type": "dimension",
      "description": "Derivado de F(8) × (16/34) = 9.88px, quantizado para 10px",
      "attributes": {
        "category": "spacing",
        "fibonacci-step": 8,
        "ideal-value": "9.88px",
        "quantization-error": "+1.2%"
      }
    }
  }
}
```

---

## 20. Exemplo de Implementação em Código

> **Nota:** o bloco de CSS abaixo é um **exemplo operacional** derivado de uma configuração específica de âncoras e razões (BASE_FONT=16px, Quarta Perfeita para UI, BASE_DURATION=150ms para animação, RADIUS_UNIT=2px). Ele não representa a única configuração possível do framework — qualquer combinação de âncoras e razões documentada na Seção 26 produz um bloco equivalente com valores diferentes. Use este bloco como referência de estrutura, não como prescrição de valores.

> **Nota de derivação tipográfica:** neste exemplo, `--text-caption`, `--text-body`, `--text-lead`, `--text-h2` e `--text-h1` seguem a derivação canônica da Seção 16.2 com razão `4/3`. Já `--text-sm`, `--text-h3` e `--text-display` são extensões editoriais documentadas para implementação prática: respectivamente `12px → 14px`, `22.4px → 28px` e `42.7px → 54px` entre `320px` e `1440px`. Como não são continuidade geométrica obrigatória da escala principal, devem ser tratados como extensão local explicitamente documentada.

### 20.1 CSS Custom Properties

```css
/* ─── PRIMITIVOS DE ESPAÇAMENTO ────────────────────────── */
:root {
  --space-2:   2px;
  --space-4:   4px;
  --space-6:   6px;
  --space-10:  10px;
  --space-16:  16px;    /* âncora Fibonacci F(9) */
  --space-26:  26px;
  --space-42:  42px;
  --space-68:  68px;
  --space-110: 110px;
}

/* ─── SEMÂNTICOS DE ESPAÇAMENTO ─────────────────────────── */
:root {
  --space-inset-xs: var(--space-4);
  --space-inset-sm: var(--space-6);
  --space-inset-md: var(--space-10);
  --space-inset-lg: var(--space-16);
  --space-inset-xl: var(--space-26);

  --space-gap-xs:   var(--space-4);
  --space-gap-sm:   var(--space-6);
  --space-gap-md:   var(--space-10);
  --space-gap-lg:   var(--space-16);
  --space-gap-xl:   var(--space-26);

  --space-section-sm: var(--space-42);
  --space-section-md: var(--space-68);
  --space-section-lg: var(--space-110);
}

/* ─── TIPOGRAFIA FLUIDA ──────────────────────────────────── */
:root {
  --text-caption: clamp(0.656rem, 0.603rem + 0.268vi, 0.844rem);
  --text-sm:      clamp(0.750rem, 0.714rem + 0.179vi, 0.875rem); /* substep utilitário entre caption e body */
  --text-body:    clamp(0.875rem, 0.804rem + 0.357vi, 1.125rem);
  --text-lead:    clamp(1.167rem, 1.071rem + 0.476vi, 1.500rem);
  --text-h3:      clamp(1.400rem, 1.300rem + 0.500vi, 1.750rem); /* substep editorial entre lead e h2 */
  --text-h2:      clamp(1.556rem, 1.429rem + 0.635vi, 2.000rem);
  --text-h1:      clamp(2.074rem, 1.905rem + 0.847vi, 2.667rem);
  --text-display: clamp(2.669rem, 2.467rem + 1.009vi, 3.375rem); /* step macro calibrado acima de h1 */
}

/* ─── LINE-HEIGHT ────────────────────────────────────────── */
:root {
  --leading-display: 1.1;
  --leading-tight:   1.382;
  --leading-snug:    1.500;
  --leading-normal:  1.618;
  --leading-relaxed: 2.000;
  --leading-loose:   2.236;

  /* Multilíngue */
  --leading-body-latin:      1.618;
  --leading-body-cjk:        2.000;
  --leading-body-arabic:     2.200;
  --leading-body-devanagari: 2.400;
}

/* ─── ANIMAÇÃO ───────────────────────────────────────────── */
:root {
  --duration-instant:  57ms;
  --duration-fast:     93ms;
  --duration-normal:   150ms;
  --duration-slow:     243ms;
  --duration-slower:   393ms;
  --duration-slowest:  635ms;

  --ease-harmonic: cubic-bezier(0.618, 0.000, 0.382, 1.000);
  --ease-out-phi:  cubic-bezier(0.000, 0.000, 0.382, 1.000);
  --ease-in-phi:   cubic-bezier(0.618, 0.000, 1.000, 1.000);
  --ease-bounce:   cubic-bezier(0.382, -0.236, 0.618, 1.236);
}

/* ─── BORDER RADIUS ──────────────────────────────────────── */
:root {
  --radius-xs:   2px;
  --radius-sm:   4px;
  --radius-md:   6px;
  --radius-lg:   10px;
  --radius-xl:   16px;
  --radius-2xl:  26px;
  --radius-pill: 9999px;
}

/* ─── CORES SEMÂNTICAS ───────────────────────────────────── */
:root {
  --surface-page:         oklch(0.97 0.01 220);
  --surface-card:         oklch(0.92 0.01 220);
  --surface-elevated:     oklch(1.00 0.00   0);
  --text-primary:         oklch(0.15 0.02 220);
  --text-secondary:       oklch(0.35 0.02 220);
  --text-muted:           oklch(0.56 0.02 220);
  --color-interactive:    oklch(0.56 0.18 220);
  --color-status-error:   oklch(0.56 0.22  29);
  --color-status-success: oklch(0.56 0.18 145);
  --color-status-warning: oklch(0.78 0.18  80);
}

[data-theme="dark"] {
  --surface-page:   oklch(0.10 0.02 220);
  --surface-card:   oklch(0.14 0.02 220);
  --text-primary:   oklch(0.92 0.01 220);
  --text-secondary: oklch(0.75 0.01 220);
  --text-muted:     oklch(0.56 0.02 220);
}

/* ─── MOTION SAFETY ─────────────────────────────────────── */
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
}
```

### 20.2 Integração com Tailwind CSS

> **Nota de versão:** exemplo compatível com configuração `tailwind.config.js` em formato CommonJS (fluxo típico do Tailwind v3). Em Tailwind v4+ (CSS-first), mapear estes mesmos tokens para `@theme` mantendo nomenclatura e semântica equivalentes.

```javascript
// tailwind.config.js
module.exports = {
  theme: {
    spacing: {
      '2':   '2px',
      '4':   '4px',
      '6':   '6px',
      '10':  '10px',
      '16':  '16px',
      '26':  '26px',
      '42':  '42px',
      '68':  '68px',
      '110': '110px',
    },
    borderRadius: {
      'xs':   '2px',
      'sm':   '4px',
      DEFAULT:'6px',
      'lg':   '10px',
      'xl':   '16px',
      '2xl':  '26px',
      'full': '9999px',
    },
    fontSize: {
      'caption': ['var(--text-caption)', { lineHeight: 'var(--leading-relaxed)' }],
      'sm':      ['var(--text-sm)',      { lineHeight: 'var(--leading-normal)' }],
      'base':    ['var(--text-body)',    { lineHeight: 'var(--leading-normal)' }],
      'lead':    ['var(--text-lead)',    { lineHeight: 'var(--leading-tight)' }],
      'h3':      ['var(--text-h3)',      { lineHeight: 'var(--leading-tight)' }],
      'h2':      ['var(--text-h2)',      { lineHeight: 'var(--leading-tight)' }],
      'h1':      ['var(--text-h1)',      { lineHeight: 'var(--leading-display)' }],
      'display': ['var(--text-display)', { lineHeight: 'var(--leading-display)' }],
    },
    transitionDuration: {
      'instant': '57ms',
      'fast':    '93ms',
      'normal':  '150ms',
      'slow':    '243ms',
      'slower':  '393ms',
    },
    transitionTimingFunction: {
      'harmonic': 'cubic-bezier(0.618, 0, 0.382, 1)',
      'out-phi':  'cubic-bezier(0, 0, 0.382, 1)',
      'in-phi':   'cubic-bezier(0.618, 0, 1, 1)',
    },
  },
}
```

---

## 21. Anti-padrões

Os seguintes comportamentos comprometem a integridade do sistema e devem ser identificados e corrigidos.

### 21.1 Anti-padrões de Token

**Usar tokens primitivos diretamente em componentes**

```css
/* ❌ Errado */
.button { padding: var(--space-10); }

/* ✓ Correto */
.button { padding: var(--space-inset-md); }
/* --space-inset-md: var(--space-10) — o mapeamento semântico existe na camada 2 */
```

**Publicar valores com casas decimais desnecessárias**

```css
/* ❌ Errado */
--space-leading: 9.882px;

/* ✓ Correto */
--space-10: 10px;  /* quantizado, documentado como F(8)=9.88px */
```

**Misturar duas escalas diferentes sem documentação**

Se o sistema usa Quarta Perfeita para UI e Phi para displays, isso deve ser documentado explicitamente. Aplicar valores de escalas diferentes sem declarar a intenção cria inconsistências não rastreáveis.

### 21.2 Anti-padrões de Derivação

**Aplicar Phi em tudo por obrigação**

Phi como razão tipográfica pode ser inadequado para dashboards. Phi como razão de animação pode produzir durações demais para ferramentas de produtividade. Phi é uma opção dentro de um menu de razões — escolhida pelo contexto, não por dogma.

**Usar Golden Angle como substituto para sistema de contraste**

Golden Angle distribui matizes. Ele não garante que as cores resultantes sejam acessíveis, perceptualmente distintas para daltônicos, ou adequadas para texto. Após aplicar o Golden Angle, o trabalho de validação cromática apenas começa.

**Tratar o valor ideal como o valor publicado**

O valor derivado de F(8) com a fórmula é 9.88px. O token publicado é 10px. Se o sistema publicar 9.88px em produção, ele criará sub-pixels, confusão em handoff e inconsistências de renderização. A derivação é interna; a publicação é quantizada.

### 21.3 Anti-padrões de Governança

**Tratar exceção recorrente como exceção em vez de recalibrar a âncora**

Se mais de 20–30% dos componentes requerem um override de line-height, o problema não está nos componentes — está na âncora. Recalibrar o sistema é a resposta correta; acumular exceções é dívida técnica disfarçada de flexibilidade.

**Aplicar exceção sem documentação**

Toda exceção deve registrar: token afetado, valor derivado, valor adotado, motivo, constraint, responsável e data. Exceção não documentada em três meses é inconsistência não reconhecida.

**Criar tokens ad hoc fora do sistema**

```css
/* ❌ Errado */
.hero-title { font-size: 72px; }  /* de onde vem 72? */

/* ✓ Correto */
.hero-title { font-size: var(--text-display); }
/* --text-display: clamp(2.669rem, ..., 3.375rem) — step macro calibrado e documentado */
```

---

## 22. Regras de Exceção

### 22.1 Quando Abrir Exceção

Uma exceção é justificada quando:

1. **Constraint ergonômico obriga:** o valor derivado viola tamanho mínimo de toque (44px) ou legibilidade mínima (14px body). Precedência sobre derivação.

2. **Constraint de acessibilidade obriga:** contraste insuficiente, tamanho de fonte abaixo de requisito. Precedência absoluta.

3. **Compensação óptica necessária:** o valor percebido difere do valor correto de forma objetivamente verificável (ex: círculo menor que quadrado equivalente).

4. **Contexto de produto incompatível:** a razão ou âncora escolhida produz resultados inadequados para o contexto específico. Neste caso, considerar recalibração (Seção 23) em vez de exceção pontual.

5. **Limitação técnica real:** a plataforma não suporta determinada propriedade CSS, ou o framework tem constraints que não podem ser contornados.

### 22.2 Como Documentar Exceções

```
REGISTRO DE EXCEÇÃO:
  Token afetado:   --text-caption
  Valor derivado:  6.1px (BASE × Φ⁻² = 16 × 0.382)
  Valor adotado:   10px
  Razão:           6.1px viola legibilidade em contexto mobile touchscreen
  Constraint:      Ergonômico — legibilidade mínima em tela pequena
  Tipo:            Ergonômica (precedência sobre derivação matemática)
  Responsável:     [designer]
  Data:            [data]
  Revisão em:      [próxima versão do sistema]
```

### 22.3 Limites de Aplicação

O sistema tem aplicabilidade limitada, ou exige adaptação substancial, em:

- Interfaces médicas ou de segurança crítica (padrões regulatórios específicos têm precedência)
- Projetos com design system consolidado onde migração parcial criaria mais inconsistência que consistência
- MVPs de prazo extremamente curto onde a overhead de derivação completa não é justificável
- Projetos onde o cliente ou marca tem sistema de tokens proprietário preexistente

---

## 23. Quando Recalibrar o Sistema

Recalibração é diferente de exceção. Uma exceção é pontual e documentada. Recalibração significa que uma âncora ou razão fundamental está incorreta para o contexto e precisa ser reajustada.

### 23.1 Sinais de que o Sistema Precisa Recalibrar

**Tipografia:**

```
SINAL: mais de 25% dos headings precisam de correção manual de tamanho
CAUSA PROVÁVEL: a razão tipográfica escolhida está errada para o contexto
AÇÃO: recalibrar RAZÃO, não abrir exceções por componente

SINAL: body text está sendo aumentado em componentes específicos com frequência
CAUSA PROVÁVEL: BASE_FONT está pequena demais para o contexto real
AÇÃO: reancoragem de BASE_FONT

SINAL: line-height está sendo overridden em praticamente todos os componentes
CAUSA PROVÁVEL: a âncora de leading não corresponde à família tipográfica usada
AÇÃO: recalibrar --leading-body com a fonte real
```

**Espaçamento:**

```
SINAL: tokens de espaçamento frequentemente "pulam" dois steps (nunca usam o intermediário)
CAUSA PROVÁVEL: o range de Fibonacci está mal posicionado para a escala do produto
AÇÃO: reancoragem de BASE_SPACE ou mudança do step-âncora

SINAL: espaçamentos menores que --space-4 são usados com frequência
CAUSA PROVÁVEL: a granularidade da escala está muito esparsa para a densidade do produto
AÇÃO: considerar adicionar --space-3 (3px, arredondamento de F(4)/34 × 16)
```

**Cor:**

```
SINAL: versão dark mode de cores de status frequentemente falha em contraste
CAUSA PROVÁVEL: os shades de status foram derivados para light sem versão dark
AÇÃO: derivar paleta de status separadamente para cada modo

SINAL: novos designers frequentemente escolhem cores fora do sistema
CAUSA PROVÁVEL: o sistema não cobre os casos semânticos reais do produto
AÇÃO: expandir tokens semânticos, não abrir primitivos ad hoc
```

### 23.2 Processo de Recalibração

```
1. Identificar a âncora problemática (não sintoma — causa)
2. Propor nova âncora com justificativa
3. Derivar e quantizar a nova escala
4. Comparar diff visual: quais tokens mudam? Quanto?
5. Avaliar impacto em componentes existentes
6. Implementar em branch / versão separada
7. Validar contra critérios (Seção 24)
8. Publicar com changelog de versão
9. Atualizar documentação de âncoras e exceções
```

**Nota:** recalibração é sinal de maturidade do sistema, não de falha. Um sistema que nunca precisa recalibrar provavelmente nunca está sendo usado de verdade.

---

## 24. Critérios de Validação

### 24.1 Validação Perceptiva (Camada 3)

| Critério | Método | Aprovação |
|---------|--------|---------|
| Hierarquia tipográfica distinguível | Renderizar todos os steps juntos | Cada nível distinguível sem legenda |
| Progressão de espaçamento coerente | Renderizar escala em blocos | Progressão suave sem saltos abruptos |
| Sombras fisicamente plausíveis | Renderizar todos os níveis sobrepostos | Nenhuma sombra parece "artificial" |
| Border radius proporcional ao tamanho | Renderizar todos os elementos | Raios parecem coerentes entre si |
| Animações sem estranheza perceptiva | Testar todas as durações em interação real | Nenhuma transição parece lenta ou artificial |

### 24.2 Validação Ergonômica (Camada 4)

| Critério | Método | Aprovação |
|---------|--------|---------|
| Tamanho mínimo de toque | Medir hit areas de todos os elementos interativos | ≥ 44px em todas as dimensões |
| Legibilidade de corpo de texto | Parágrafo de 3–4 linhas em tela real, distância de uso | Leitura confortável sem esforço |
| Escaneabilidade de hierarquia | Mostrar tela por 5s para 3+ pessoas; perguntar o que notaram | Hierarquia visual alinha com intenção de conteúdo |
| Densidade adequada ao contexto | Avaliar com usuários do perfil do produto | Sem sensação de "lotado" ou "vazio demais" |

### 24.3 Validação de Acessibilidade (Camada 5)

| Critério | Ferramenta | Aprovação |
|---------|-----------|---------|
| Contraste de texto | axe, Colour Contrast Analyser | ≥ 4.5:1 (AA) para texto de uso previsto |
| Contraste de texto grande | axe | ≥ 3.0:1 para texto ≥ 24px ou negrito ≥ 18.7px |
| Contraste de componentes UI | axe, inspeção manual | ≥ 3.0:1 para bordas e ícones informativos |
| Tamanho de texto | Inspeção manual | ≥ 16px em mobile para body |
| Reduced motion | Simular `prefers-reduced-motion` | Nenhuma animação espacial ativa |
| Focus ring | Teste manual por teclado | Visível em todos os elementos interativos |

### 24.4 Checklist de Publicação

**Tipografia:**
- [ ] Todos os steps têm nome semântico
- [ ] Body text tem contraste ≥ 4.5:1 em todos os fundos de uso previsto
- [ ] Tipografia fluida testada em VP_MIN e VP_MAX reais
- [ ] Hierarquia H1→Body visualmente clara em 3 telas representativas

**Espaçamento:**
- [ ] Todos os tokens primitivos têm valor quantizado sem decimais
- [ ] Tokens semânticos mapeiam primitivos corretamente
- [ ] Gap mínimo em grids ≥ 4px
- [ ] Derivação de cada step documentada com step Fibonacci e erro de quantização

**Cor:**
- [ ] Todos os pares de uso previsto validados em light e dark mode
- [ ] Cores de status legíveis em ambos os modos
- [ ] Nenhum par de uso previsto falha WCAG AA
- [ ] Tokens de `oklch` validados para clipping de gamut no espaço-alvo
- [ ] Tokens semânticos cobrem os casos de uso do produto (não apenas abstrações genéricas)

**Animação:**
- [ ] `prefers-reduced-motion` implementado
- [ ] Nenhuma transição bloqueante acima de 700ms
- [ ] Easing curves testadas com duração real (não em isolamento)

**Tokens:**
- [ ] Primitivos nunca usados diretamente em componentes
- [ ] Semânticos cobrem todos os contextos de uso do produto
- [ ] Todas as exceções documentadas com razão e responsável

---

## 25. Métricas de Sucesso do Sistema

Um design system não é um artefato estático — é uma ferramenta operacional. Estas métricas ajudam a avaliar se o sistema está funcionando depois de adotado.

### 25.1 Métricas de Consistência

```
VARIAÇÕES ARBITRÁRIAS DE ESPAÇAMENTO
  Meta: < 5% de componentes com valores fora da escala derivada
  Medição: auditoria de tokens usados em produção vs. tokens publicados
  Sinal de problema: > 20% dos componentes usam valores ad hoc

OVERRIDES DE COMPONENTES
  Meta: < 15% de instâncias de componente com overrides de token
  Medição: análise de uso em código ou design tool
  Sinal de problema: > 30% de instâncias com overrides

TOKENS DUPLICADOS (mesmo valor, nomes diferentes)
  Meta: zero duplicatas de primitivos
  Medição: diff automático de token output
```

### 25.2 Métricas de Processo

```
EXCEPTIONS DOCUMENTADAS vs. EXCEPTIONS ABERTAS
  Meta: 100% das exceções têm registro formal
  Medição: auditoria de registro de exceções vs. overrides em código

PREVISIBILIDADE DE NOVOS COMPONENTES
  Meta: designer consegue propor novo componente
        usando apenas tokens existentes em > 80% dos casos
  Medição: survey de designers após criação de componente novo

HANDOFF DESIGN→DEV
  Meta: < 2 idas e vindas por componente por causa de token discrepancy
  Medição: tracking de ciclos de revisão por componente
```

### 25.3 Métrica Operacional — Autonomia de Composição

```
DECISÕES RESOLVIDAS SEM TOKEN NOVO
  Meta: > 85% das decisões de design resolvidas com tokens existentes,
        sem necessidade de criar primitivo ou semântico novo
  Medição: log de tokens criados vs. reusados por sprint ou ciclo
  Sinal de problema: > 3 tokens novos por semana após fase de estabilização

  Por que importa: um sistema maduro deve cobrir o espaço decisório real
  do produto. Criação frequente de tokens indica que ou o sistema está
  subdimensionado para os casos de uso reais, ou há pressão por
  granularidade desnecessária. Ambos são sinais de recalibração pendente.
```

### 25.4 Sinais de Sistema Funcionando

- Novos designers conseguem criar componentes coerentes sem perguntar sobre cada valor
- Refatorações visuais de escala (ex: aumentar BASE_FONT) propagam corretamente sem quebrar componentes
- Designers e desenvolvedores usam a mesma linguagem de token
- Exceções são abertas raramente e fechadas rapidamente
- O sistema é consultado, não contornado

### 25.5 Sinais de Sistema em Colapso

- Tokens semânticos sendo ignorados em favor de valores literais
- Escala de espaçamento com mais de 20 valores distintos em produção
- Nenhuma exceção documentada (impossível — ou o sistema é perfeito ou não está sendo usado)
- Reclamações frequentes de "o sistema não funciona para X" sem recalibração formal

---

## 26. Processo de Adoção em Projeto Real

### 26.1 Fluxo Resumido — Referência Rápida

Para uso no dia a dia, o processo completo se reduz a dez passos sequenciais:

```
1.  Definir âncoras              — BASE_FONT, RAZÃO, BASE_SPACE, BASE_DURATION, H₀, RADIUS_UNIT
2.  Derivar valores ideais        — fórmulas matemáticas aplicadas às âncoras
3.  Quantizar                    — arredondar para valores operacionais limpos
4.  Validar percepção            — testar hierarquia e progressão com olho e conteúdo real
5.  Validar ergonomia            — tamanhos de toque, legibilidade, densidade
6.  Validar acessibilidade       — contraste WCAG, motion, tamanhos mínimos
7.  Publicar primitivos          — tokens nomeados pelo valor, sem decimais
8.  Mapear semânticos            — tokens nomeados pela intenção, referenciando primitivos
9.  Aplicar em componentes       — componentes usam semânticos, nunca primitivos diretamente
10. Registrar exceções e recalibrar quando o sistema não resolve mais de 20% dos casos
```

### 26.2 Fluxo Detalhado em 8 Macroetapas

| Passo | Ação | Entregável |
|-------|------|-----------|
| 1 | Preencher bloco de âncoras | Documento de âncoras assinado |
| 2 | Derivar e quantizar espaçamento | Primitivos + semânticos de espaço |
| 3 | Derivar e quantizar tipografia | Tabela de steps + tokens CSS |
| 4 | Converter para fluid type se aplicável | Declarações `clamp()` |
| 5 | Derivar sistema de cor | Primitivos + semânticos de cor (light e dark) |
| 6 | Derivar forma e profundidade | Radius, sombras, strokes |
| 7 | Derivar animação | Durações + curvas |
| 8 | Validar contra critérios (Seção 24) | Checklist preenchido |

### 26.3 Bloco de Âncoras

```
ÂNCORAS DO SISTEMA — [Nome do Projeto]
Data: ___________   Versão: _________   Responsável: ___________

BASE_FONT:        ___px   (justificativa: _______________________)
RAZÃO:            _____   (justificativa: _______________________)
BASE_SPACE:       ___px   (justificativa: _______________________)
BASE_DURATION:    ___ms   (justificativa: _______________________)
H₀ (hue âncora): ___°    (justificativa: _______________________)
RADIUS_UNIT:      ___px   (justificativa: _______________________)
SHADOW_Y_UNIT (opcional): ___px   (justificativa: _______________________)

CONTEXTO:
  Mobile-first:    [ ] Sim  [ ] Não
  Fluid type:      [ ] Sim  [ ] Não
  VP_MIN / MAX:    ___px / ___px
  Breakpoints:     ___px / ___px / ___px
  Grid (col/bp):   ___ / ___ / ___
  WCAG target:     [ ] AA  [ ] AAA
  Modos:           [ ] Light  [ ] Dark  [ ] Auto
  Plataformas:     [ ] Web  [ ] iOS  [ ] Android  [ ] Desktop
  Scripts:         [ ] Latino  [ ] CJK  [ ] RTL  [ ] Outros: ___

EXCEÇÕES PREVISTAS:
  ___________________________________________________
```

---

## 27. Tabelas de Referência

### Constantes Matemáticas

```
Φ    = 1.6180339887498948
Φ⁻¹  = 0.6180339887498948
Φ²   = 2.6180339887498948
Φ³   = 4.2360679774997896
Φ⁴   = 6.8541019662496847
Φ⁵   = 11.090169943749474

θ (Golden Angle) = 137.50776405°

Fibonacci F(1)–F(16):
  1, 1, 2, 3, 5, 8, 13, 21, 34, 55, 89, 144, 233, 377, 610, 987
```

### Razões Tipográficas

> **Nota de precisão:** os valores de `n+2` a `n+5` usam as razões canônicas dos intervalos (quando aplicável) com arredondamento a 3 casas; por isso podem divergir ligeiramente do resultado obtido ao elevar apenas a versão decimal truncada da coluna “Razão”.

| Razão | Nome | n+2 | n+3 | n+4 | n+5 | Contexto típico |
|-------|------|-----|-----|-----|-----|-----------------|
| 1.067 | Seg. Menor | 1.138 | 1.214 | 1.295 | 1.381 | Ultra-denso |
| 1.125 | Seg. Maior | 1.266 | 1.424 | 1.602 | 1.802 | Admin, docs |
| 1.200 | Terça Menor | 1.440 | 1.728 | 2.074 | 2.488 | Conteúdo longo |
| 1.250 | Terça Maior | 1.563 | 1.953 | 2.441 | 3.052 | SaaS, produto |
| 1.333 | Quarta Perf. | 1.778 | 2.370 | 3.160 | 4.214 | Marketing |
| 1.414 | Quarta Aum. | 2.000 | 2.828 | 4.000 | 5.657 | Criativo |
| 1.500 | Quinta Perf. | 2.250 | 3.375 | 5.063 | 7.594 | Editorial |
| 1.618 | Φ | 2.618 | 4.236 | 6.854 | 11.090 | Luxury, hero |

### Escala de Espaçamento — Referência Completa (Âncora=16px)

| Primitivo | Step Fib | Ideal | Quantizado | Erro |
|-----------|---------|-------|-----------|------|
| `--space-2` | F(5) | 2.35px | 2px | −15% |
| `--space-4` | F(6) | 3.76px | 4px | +6% |
| `--space-6` | F(7) | 6.12px | 6px | −2% |
| `--space-10` | F(8) | 9.88px | 10px | +1% |
| `--space-16` | **F(9)** | **16.00px** | **16px** | **0% — âncora** |
| `--space-26` | F(10) | 25.88px | 26px | +0.5% |
| `--space-42` | F(11) | 41.88px | 42px | +0.3% |
| `--space-68` | F(12) | 67.76px | 68px | +0.4% |
| `--space-110` | F(13) | 109.65px | 110px | +0.3% |

### Easing Curves

```
--ease-harmonic: cubic-bezier(0.618, 0.000, 0.382, 1.000)
--ease-out-phi:  cubic-bezier(0.000, 0.000, 0.382, 1.000)
--ease-in-phi:   cubic-bezier(0.618, 0.000, 1.000, 1.000)
--ease-bounce:   cubic-bezier(0.382, -0.236, 0.618, 1.236)
```

### Tabela de Decisão por Contexto

| Contexto              | Steps espaço | Steps tipo  | Razão tipo  | T (ms)  | Leading body |
|-----------------------|--------------|-------------|-------------|---------|--------------|
| Dashboard / admin     | F5–F11       | n=−1 a n=+2 | 1.125–1.200 | 100–120 | 1.500–1.618  |
| App utilitário / SaaS | F5–F12       | n=−1 a n=+3 | 1.200–1.333 | 120–150 | 1.618        |
| App mobile | F5–F11   | n=−1 a n=+2  | 1.200–1.333 | 120–150     | 1.618   |              |
| E-commerce | F4–F13   | n=−1 a n=+3  | 1.250–1.333 | 150         | 1.618   |              |
| Marketing / landing   | F5–F14       | n=−2 a n=+4 | 1.333–1.618 | 180–220 | 1.618–2.000  |
| Editorial / blog      | F6–F14       | n=−2 a n=+4 | 1.333–1.500 | 180     | 1.700–1.900  |
| Portfólio / criativo  | F6–F15       | n=−2 a n=+5 | 1.414–1.618 | 200–250 | 1.618        |

---

## 28. Notas Finais

### Sobre a Epistemologia deste Sistema
Este framework é autoral e opinionado. Suas escolhas matemáticas têm fundamentos verificáveis — Fibonacci converge para Φ, o Golden Angle distribui matizes com separação angular máxima, progressões geométricas produzem hierarquias com razão constante. Esses fatos são matematicamente sólidos.

O que não é matematicamente sólido, e deve ser tratado como hipótese de trabalho: a ideia de que o cérebro humano tem preferências inatas por razões áureas, ou que toda interface matematicamente harmônica é necessariamente uma boa interface.

A distinção entre **coerência estrutural** (o que este sistema oferece) e **qualidade de experiência** (o que pesquisa e iteração oferecem) é fundamental. Confundi-las produz sistemas sofisticados no documento e frágeis em uso real.

### Sobre o Valor Real

Um design system derivado matematicamente é melhor que um sistema sem regras. Não porque a matemática seja magicamente correta, mas porque:

1. Reduz decisões sem critério
2. Cria coerência sem exigir centralização
3. Torna auditorias e manutenção possíveis
4. Documenta o raciocínio de design de forma reproduzível
5. Fornece linguagem comum entre designers e engenheiros

O valor real não está nos números — está no processo de derivação que eles tornam possível.

### Sobre Versionar este Documento

Este documento deve ser versionado junto com os tokens. Quando uma âncora muda, a versão muda. Quando uma exceção é aprovada, ela é documentada. Quando o contexto de produto muda e exige recalibração, a história de decisões está preservada.

Matemática sem memória de decisão é tão arbitrária quanto intuição sem documentação.

### Framework de Derivação, não Biblioteca de Tokens

Este documento descreve um **framework de derivação e governança** — não uma biblioteca universal de tokens pronta para copiar. Os blocos de CSS e JSON presentes aqui são instanciações de uma configuração específica de âncoras e razões, não saídas canônicas do método.

O uso correto deste framework começa pelo bloco de âncoras (Seção 26.3), percorre as camadas de derivação e validação, e termina em tokens contextuais para o produto em questão. Copiar os valores de exemplo sem derivar a partir das âncoras do seu contexto é usar o resultado sem o método — e perde o que o framework tem de mais valioso: a auditabilidade da cadeia de decisão.

---

*DesignSystem.md — Versão 4.3*
*Framework de Derivação Matemática de Design Tokens*
*Φ · Fibonacci · θ — com camadas de calibração, validação, exceção e governança*
