# Docs/AdoptionGuide.md — Guia de Adoção do Nébula Design

> Este guia descreve como adotar o framework **Nébula Design** em um produto real sem transformar o método em burocracia, dogma matemático ou sobrecarga operacional.
>
> **Objetivo:** sair de um framework autoral abstrato para um sistema de design utilizável, versionado, auditável e sustentável em produção.

---

## 1. O que este guia resolve

Os documentos do framework têm papéis distintos:

- `Docs/DesignSystem.md` — define o método, a lógica e a teoria aplicada
- `Templates/Anchors.template.md` — registra o ponto de partida do projeto
- `Templates/Exceptions.template.md` — governa desvios aprovados
- `Templates/ValidationChecklist.template.md` — define o checklist de validação
- `Tokens/` na raiz — mantém templates de referência (`primitives`, `semantics`, `components`, `Tokens.json`)
- `Tokens/tokens.example.json` — mostra a convenção estrutural de tokens

No uso real, esses artefatos são instanciados no projeto alvo em `<project-root>/nebula/`.

Este guia existe para responder à pergunta prática: **como um time realmente adota isso sem se perder?**

---

## 2. Princípio de adoção

O Nébula Design não deve entrar no projeto como uma camada ornamental.
Ele deve entrar como uma **infraestrutura de decisão**.

Isso significa:

- as âncoras nascem do contexto do produto
- a derivação é registrada
- a quantização é explícita
- os tokens são publicados com semântica
- as exceções têm governança
- a recalibração é tratada como maturidade, não como falha

```text
Não adote o framework para parecer sofisticado.
Adote o framework para reduzir arbitrariedade e aumentar previsibilidade.
```

---

## 3. Quando vale a pena adotar

A adoção do Nébula Design faz mais sentido quando o projeto possui ao menos parte destas características:

- terá mais de uma tela ou fluxo importante
- terá evolução contínua
- terá reutilização de componentes
- design e desenvolvimento precisam compartilhar linguagem comum
- o produto quer reduzir inconsistência futura
- há intenção de documentar decisões de design

### Contextos especialmente favoráveis

- SaaS
- dashboards
- apps web com crescimento contínuo
- apps mobile com sistema próprio
- landing pages escaláveis em família de páginas
- frameworks autorais de UI/UX
- estúdios e times que querem método próprio

### Contextos em que a adoção deve ser mais cautelosa

- MVP extremamente curto
- interface descartável
- projeto fortemente preso a tokens proprietários preexistentes
- sistemas regulados que já impõem padrões rígidos
- time sem disponibilidade mínima para documentar e validar

---

## 4. Níveis de adoção

Nem todo projeto precisa adotar o framework em profundidade máxima no primeiro dia.

### Nível 1 — Adoção mínima

Objetivo: criar coerência básica sem grande sobrecarga.

Inclui: preencher âncoras · derivar spacing e typography · publicar tokens primitivos e semânticos básicos · validar ergonomia e acessibilidade mínimas.

Indicado para: projetos menores, fase inicial de produto, times de 1–2 pessoas.

### Nível 2 — Adoção operacional

Objetivo: transformar o framework em sistema de design utilizável.

Inclui: tudo do nível 1 · derivação de color, motion, shape e radius · tokens de componente · exceções documentadas · checklist de validação antes de publicar.

Indicado para: SaaS em crescimento, dashboards, produtos com biblioteca de componentes.

### Nível 3 — Adoção sistêmica

Objetivo: usar o framework como base de governança de design.

Inclui: tudo do nível 2 · versionamento rigoroso de âncoras · auditoria de overrides · recalibração formal · múltiplas plataformas ou temas · internacionalização.

Indicado para: produtos maduros, ecossistemas multi-app, design systems internos, frameworks autorais publicados.

---

## 5. Ordem recomendada de implantação

### Etapa 1 — Confirmar compatibilidade

Antes de qualquer documento, responda:

- este produto realmente precisa de sistema?
- haverá benefício claro em consistência e manutenção?
- o time consegue manter ao menos âncoras + validação básica?

Se a resposta for "não", não force a adoção completa.

### Etapa 2 — Preencher âncoras

Use `Templates/Anchors.template.md` para instanciar `<project-root>/nebula/Anchors.md`.

Âncoras mínimas obrigatórias:

- `BASE_FONT`
- `RAZÃO`
- step Fibonacci âncora do spacing
- `BASE_SPACE`
- `BASE_DURATION`
- `H₀`
- `RADIUS_UNIT`
- `SHADOW_Y_UNIT` (opcional)
- contexto de grid, viewport, plataforma e acessibilidade

> **Sem âncoras definidas e registradas, não gere tokens finais.**

### Etapa 3 — Derivar os sistemas centrais

Siga a ordem preferencial de derivação:

1. spacing
2. typography
3. line-height
4. color
5. motion
6. shape / radius / stroke / depth

**Prioridade real:** spacing + typography primeiro. São os dois subsistemas com maior poder de estruturar o restante.

### Etapa 4 — Quantizar

Todo valor derivado precisa ser publicado em forma operacional.

Exemplos: `9.88px → 10px`, `25.88px → 26px`, `41.88px → 42px`.

A derivação permanece documentada. O token publicado precisa ser implementável.

### Etapa 5 — Validar em interface real

Antes de considerar o sistema pronto, valide com:

- conteúdo real
- fonte real
- componente real
- light/dark quando aplicável
- viewport real
- contexto de uso real

Use `<project-root>/nebula/ValidationChecklist.md` (instanciado a partir de `Templates/ValidationChecklist.template.md`). Esta validação acontece antes da publicação definitiva dos tokens.

### Etapa 6 — Criar camadas de token (pós-validação)

Organize em três níveis na seguinte ordem:

1. primitivos
2. semânticos
3. de componente

Nunca inverta essa ordem.

### Etapa 7 — Registrar exceções

Se algo precisar divergir do sistema, registre em `<project-root>/nebula/Exceptions.md` (instanciado a partir de `Templates/Exceptions.template.md`).

### Etapa 8 — Publicar versão de tokens

Publique tokens apenas quando:

- as âncoras estiverem aprovadas
- os valores estiverem quantizados
- a validação estiver concluída
- as exceções estiverem registradas

---

## 6. Fluxo operacional resumido

```text
1.  Escolher o nível de adoção
2.  Preencher as âncoras
3.  Derivar spacing e typography
4.  Derivar os demais subsistemas (line-height, color, motion, shape)
5.  Quantizar os valores
6.  Validar com checklist
7.  Gerar primitivos
8.  Mapear semânticos
9.  Aplicar em componentes
10. Registrar exceções
11. Publicar versão de tokens
12. Auditar recorrência de exceções
13. Recalibrar quando necessário (referência orientativa: recorrência acima de ~20% dos casos)
```

---

## 7. Estrutura de trabalho

```text
NebulaDesign/                          ← framework (instruções, templates, exemplos)
  Docs/
    DesignSystem.md
    AdoptionGuide.md
  Templates/
    Anchors.template.md
    Exceptions.template.md
    ValidationChecklist.template.md
    Tokens.example.template.json
  Tokens/
    primitives/
    semantics/
    components/
    Tokens.json
    tokens.example.json
  css/
    primitives.tokens.example.css
    semantics.tokens.example.css
    components.tokens.example.css
    Tokens.css
  Examples/
    saas-dashboard/
    landing-page/
    mobile-app/

<project-root>/nebula/                 ← saída real do projeto alvo
  Anchors.md
  Exceptions.md
  ValidationChecklist.md
  Tokens/
    primitives/
    semantics/
    components/
    Tokens.json
  css/          (quando aplicável)
  json/         (quando aplicável)
  tailwind/     (quando aplicável)
```

**Sugestão prática:**

- Mantenha `Docs/DesignSystem.md` como base estável do método.
- Instancie `Anchors.md`, `Exceptions.md` e `ValidationChecklist.md` dentro de `<project-root>/nebula/`.
- Mantenha as saídas reais (`Tokens/`, `css/`, `json/`, `tailwind/`) dentro do projeto alvo.
- Use os templates de `Tokens/` na raiz como referência para gerar artefatos por projeto.
- Trate `Tokens/tokens.example.json` como referência de convenção estrutural, não como preset universal.

---

## 8. Como introduzir o framework no time

### 8.1 Time pequeno (1–2 pessoas)

- Adote as âncoras primeiro.
- Publique spacing + typography.
- Use semânticos desde o início.
- Documente exceções mínimas.

O ganho principal vem da redução de arbitrariedade futura.

### 8.2 Time com design e desenvolvimento

Introduza o framework como linguagem comum.

Design define: âncoras · intenções semânticas · validação perceptiva.

Engenharia define: estrutura de tokens · publicação em CSS/JSON/Tailwind · auditoria de uso · prevenção de valores literais em componentes.

### 8.3 Time com sistema parcial existente

Não migre tudo de uma vez. Comece por spacing, typography e componentes-base. Depois expanda para color, motion e depth.

> **Regra:** migração parcial só vale se reduzir inconsistência. Se criar duas lógicas conflitantes, a adoção está mal desenhada.

---

## 9. Estratégia por tipo de produto

### Dashboard / Admin

Priorize: razão menor (`1.125–1.200`) · spacing compacto · motion rápido · controle semântico forte.
Risco: exagerar na hierarquia e perder densidade operacional.

### SaaS / Produto Web

Priorize: razão entre `1.200–1.333` · boa relação entre clareza e densidade · componentes-base bem tokenizados · escalabilidade semântica.
Risco: sistema bonito no documento e frágil no componente real.

### App Mobile

Priorize: ergonomia de toque · body text seguro em mobile · spacing compatível com uso em mão · reduced motion e estados claros.
Risco: derivar valores bons em desktop e ruins no uso móvel.

### Landing Page / Marketing

Priorize: hierarquia tipográfica expressiva · spacing generoso · tokens display bem definidos · transições ricas com responsabilidade.
Risco: exagerar na expressividade e perder consistência interna.

### Editorial / Blog

Priorize: line-height refinado · largura de coluna · legibilidade sustentada · ritmo vertical forte.
Risco: aplicar lógica de UI densa em contexto de leitura longa.

---

## 10. O que validar primeiro em produção

### Rodada 1
Valide: body text · título principal · spacing md/lg · botão · campo de entrada · card.

### Rodada 2
Valide: cores semânticas · dark mode · focus ring · modal · dropdown · animação.

### Rodada 3
Valide: internacionalização · multiplataforma · tokens de componentes complexos · auditoria de overrides · sinais de recalibração.

---

## 11. Como saber se a adoção está funcionando

A adoção está funcionando quando:

- o time cria telas novas sem inventar valores a todo momento
- novos componentes nascem com menos discussão arbitrária
- design e engenharia falam em tokens, não em "uns pixels a mais"
- exceções aparecem, mas são poucas e bem justificadas
- a recorrência de exceções fica abaixo do limite de recalibração (referência orientativa: ~20%)
- mudanças de escala propagam com previsibilidade

A adoção não está funcionando quando:

- ninguém consulta as âncoras
- componentes usam primitivos direto ou valores literais
- exceções não são registradas
- o framework é citado, mas ignorado na implementação
- cada tela começa a parecer de um sistema diferente

---

## 12. Sinais de adoção superficial

A adoção virou superficial quando:

- o time copiou valores de exemplo sem preencher âncoras
- o framework foi reduzido a um arquivo CSS pronto
- ninguém consegue explicar por que os tokens existem
- a matemática virou argumento de autoridade, não critério verificável
- o sistema não passa por validação real

```text
Copiar tokens sem derivar = usar resultado sem método.
Isso não é adoção do framework.
```

---

## 13. Governança mínima recomendada

Mesmo em times pequenos, mantenha ao menos:

- um documento de âncoras preenchido
- um arquivo de tokens publicado
- um checklist de validação por versão importante
- um registro de exceções aprovadas

Se o sistema crescer, adicione: changelog de tokens · auditoria de componentes · métrica de overrides · revisão periódica de recalibração.

---

## 14. Estratégia de versionamento

**Versão patch** — quando: corrigir descrição · ajustar nomenclatura sem impacto real · corrigir documentação menor.

**Versão minor** — quando: adicionar tokens novos · expandir semânticos · ajustar componentes sem mudar âncoras · introduzir novo subsistema controlado.

**Versão major** — quando: alterar âncoras · recalibrar escala · mudar a razão tipográfica principal · mudar a forma base · reorganizar semântica de maneira incompatível.

---

## 15. Exemplo de adoção em sequência real

**Cenário: SaaS Admin**

1. Produto exige alta densidade e legibilidade.
2. Time escolhe `BASE_FONT=16`, `RAZÃO=1.200`.
3. Spacing ancora em `F(9)=34 → 16px`.
4. Motion ancora em `120ms`.
5. `RADIUS_UNIT` em `2px`.
6. Derivam primitivos.
7. Publicam semânticos.
8. Aplicam em botão, campo de entrada, card e tabela.
9. Validam com checklist.
10. Descobrem que caption ficou pequeno demais com a fonte real.
11. Registram exceção.
12. Após recorrência, recalibram o token tipográfico menor.

Esse é o comportamento esperado do framework em uso real.

---

## 16. Relação entre os documentos

| Documento | Papel |
|---|---|
| `Docs/DesignSystem.md` | Explica o método, a lógica, a teoria aplicada e a governança |
| `Docs/AdoptionGuide.md` | Orquestra a implantação real em projeto |
| `Templates/Anchors.template.md` | Define o ponto de partida específico do projeto |
| `Templates/Exceptions.template.md` | Formato para registrar desvios aprovados |
| `Templates/ValidationChecklist.template.md` | Formato para o checklist instanciado no projeto alvo |
| `<project-root>/nebula/ValidationChecklist.md` | Confirma se o sistema instanciado está pronto para publicação |
| `Tokens/tokens.example.json` | Mostra a convenção estrutural de tokens do framework |
| `Tokens/` (primitives, semantics, components, Tokens.json) | Templates de referência para derivação e geração de artefatos |

---

## 17. Recomendações finais de adoção

1. Comece pequeno, mas com método.
2. Não publique tokens sem âncoras.
3. Não trate o exemplo como preset universal.
4. Valide com interface real, não apenas com tabela.
5. Documente exceções cedo.
6. Não tenha medo de recalibrar.
7. Preserve semântica acima de literalidade.
8. Faça o sistema servir ao produto, não o produto servir ao sistema.

---

## 18. Resumo executivo

```text
Adotar o Nébula Design não é copiar valores.
É definir âncoras, derivar relações, quantizar publicações,
validar uso real, governar exceções e recalibrar quando necessário.
```

> **Regra final:** o framework só foi realmente adotado quando o time consegue explicar de onde os tokens vêm, por que existem e quando precisam mudar.