# Workflow.md — Procedimento Operacional do Nébula Design

> `NebulaDesign/` contém as instruções, templates e exemplos do framework.
> A saída final é sempre gravada no projeto alvo, nunca dentro de `NebulaDesign/`.

---

## 1. Regra central

```text
Nunca comece pelos tokens.
Sempre comece pelas instruções.
Sempre defina âncoras antes de derivar.
Sempre valide antes de publicar.
Sempre registre exceções.
Recalibre quando exceções deixarem de ser raras.
Nunca grave saída dentro de NebulaDesign/.
```

---

## 2. Separação obrigatória: framework × saída

| Camada           | Localização              | Conteúdo                              |
|------------------|--------------------------|---------------------------------------|
| Framework        | `NebulaDesign/`          | Instruções, docs, templates, exemplos |
| Saída do projeto | `<project-root>/nebula/` | Tokens, CSS, JSON, Tailwind derivados |

---

## 3. Leitura obrigatória (nesta ordem)

1. `README.md`
2. `Docs/DesignSystem.md`
3. `Docs/AdoptionGuide.md`
4. `Workflow.md`
5. `Templates/Anchors.template.md`

Consulte quando necessário: `Templates/Exceptions.template.md` · `Templates/ValidationChecklist.template.md` · `Templates/Tokens.example.template.json` · `Examples/` (referência contextual; não são presets universais).

---

## 4. Fluxo obrigatório

### Passo 1 — Entender o framework
Leia os cinco arquivos obrigatórios listados na seção 3.

### Passo 2 — Identificar o projeto alvo
Defina o diretório raiz que receberá a saída: `<project-root>`.

### Passo 3 — Criar a área de saída
Crie, se ainda não existir:

```text
<project-root>/nebula/
<project-root>/nebula/Tokens/
<project-root>/nebula/css/        (quando aplicável)
<project-root>/nebula/json/       (quando aplicável)
<project-root>/nebula/tailwind/   (quando aplicável)
```

### Passo 4 — Instanciar os templates no projeto alvo

| Template (framework)                        | Destino (projeto alvo)                             |
|---------------------------------------------|----------------------------------------------------|
| `Templates/Anchors.template.md`             | `<project-root>/nebula/Anchors.md`                 |
| `Templates/Exceptions.template.md`          | `<project-root>/nebula/Exceptions.md`              |
| `Templates/ValidationChecklist.template.md` | `<project-root>/nebula/ValidationChecklist.md`     |

### Passo 5 — Definir âncoras
Preencha `<project-root>/nebula/Anchors.md` com as âncoras mínimas obrigatórias:

- `BASE_FONT`
- `RAZÃO`
- step Fibonacci âncora do spacing
- `BASE_SPACE`
- `BASE_DURATION`
- `H₀`
- `RADIUS_UNIT`

> **Sem âncoras definidas e registradas, não gere tokens finais.**

### Passo 6 — Derivar os sistemas
Siga a ordem preferencial de derivação:

1. spacing
2. typography
3. line-height
4. color
5. motion
6. shape / radius / stroke / depth

### Passo 7 — Quantizar
Converta valores ideais em valores publicáveis.
Exemplos: `9.88px → 10px`, `25.88px → 26px`, `41.88px → 42px`.

### Passo 8 — Publicar tokens
Gere saída em:

```text
<project-root>/nebula/Tokens/primitives/
<project-root>/nebula/Tokens/semantics/
<project-root>/nebula/Tokens/components/
<project-root>/nebula/Tokens/Tokens.json
```

### Passo 9 — Gerar implementações (quando aplicável)
Gere saída em:

```text
<project-root>/nebula/css/
<project-root>/nebula/json/
<project-root>/nebula/tailwind/
```

### Passo 10 — Validar
Execute `<project-root>/nebula/ValidationChecklist.md`.

### Passo 11 — Registrar exceções
Registre desvios relevantes em `<project-root>/nebula/Exceptions.md`.

### Passo 12 — Recalibrar
Se exceções se tornarem recorrentes, reavalie as âncoras e reinicie o fluxo a partir do Passo 5.

---

## 5. Ordem de precedência

Quando há conflito entre valores derivados e constraints reais, aplique nesta ordem: (1) Acessibilidade · (2) Ergonomia · (3) Percepção óptica · (4) Coerência semântica · (5) Derivação matemática.

> A matemática não tem prioridade sobre acessibilidade real nem sobre ergonomia real.

---

## 6. Regras obrigatórias

**Faça:** derive a partir de âncoras definidas · diferencie valor ideal de valor publicado · separe primitivos, semânticos e componentes · valide antes de publicar · registre todas as exceções · identifique sinais de recalibração · grave a saída apenas no projeto alvo.

**Não faça:** não copie `tokens.example.json` como saída final · não comece pelos exemplos · não use primitivos diretamente em componentes · não ignore a ordem de precedência · não publique sem validação · não trate exceção recorrente como detalhe local · não grave saída dentro de `NebulaDesign/`.

---

## 7. Critério de sucesso

O framework foi usado corretamente quando é possível responder às seguintes perguntas: (1) Quais âncoras geraram a escala? (2) Qual quantização foi aplicada? (3) Quais semânticos foram mapeados? (4) Quais exceções existem? (5) Há sinais de recalibração? (6) Por que a saída foi gravada no projeto alvo e não no framework?

---

## 8. Prompt-base recomendado

```text
Você está usando o Nébula Design.
Leia README.md, Docs/DesignSystem.md e Docs/AdoptionGuide.md.
Identifique o projeto alvo.
Crie <project-root>/nebula/.
Use os arquivos em Templates/ apenas como base para instanciação.
Gere Anchors.md, Exceptions.md e ValidationChecklist.md no projeto alvo.
Derive tokens a partir das âncoras definidas.
Quantize os valores para publicação.
Gere primitives, semantics e component tokens em <project-root>/nebula/Tokens/.
Gere Tokens.json consolidado em <project-root>/nebula/Tokens/Tokens.json.
Gere implementações em css/, json/ e tailwind/ quando aplicável.
Valide com <project-root>/nebula/ValidationChecklist.md.
Registre desvios em <project-root>/nebula/Exceptions.md.
Se exceções recorrentes aparecerem, recomende recalibração.
Nunca use Tokens/tokens.example.json como preset universal.
Nunca use primitivos diretamente como solução final de componente.
Nunca grave saída dentro de NebulaDesign/.
```

---

## 9. Resumo do pipeline

```text
ENTRADA (framework)
  README.md · Docs/ · Templates/ · Tokens/ · css/ · Examples/

SETUP DO PROJETO
  Identificar <project-root>
  Criar <project-root>/nebula/
  Instanciar Anchors.md · Exceptions.md · ValidationChecklist.md

PROCESSO
  Definir âncoras → derivar → quantizar → primitivos → semânticos → componentes

VALIDAÇÃO
  Executar ValidationChecklist.md
  Registrar exceções em Exceptions.md
  Recalibrar se exceções forem recorrentes

SAÍDA (projeto alvo)
  <project-root>/nebula/Tokens/primitives/
  <project-root>/nebula/Tokens/semantics/
  <project-root>/nebula/Tokens/components/
  <project-root>/nebula/Tokens/Tokens.json
  <project-root>/nebula/css/        (quando aplicável)
  <project-root>/nebula/json/       (quando aplicável)
  <project-root>/nebula/tailwind/   (quando aplicável)
```