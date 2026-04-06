# Exceptions.template.md

## Template de Registro de Exceções do Sistema

> Documento de governança para registrar desvios aprovados em relação à derivação, quantização ou publicação padrão do framework.
>
> **Regra:** toda exceção deve ser explícita, rastreável, revisável e vinculada a um motivo real. Exceção recorrente sem recalibração é dívida técnica documentada, não solução permanente.

---

## 1. Objetivo do Documento

Este arquivo existe para registrar situações em que o sistema derivado não pode ser aplicado literalmente sem comprometer:

* acessibilidade
* ergonomia
* percepção óptica
* coerência semântica
* restrições técnicas reais
* adequação ao contexto do produto

Uma exceção não invalida o framework. Ela faz parte da sua governança.

**Princípio central:**

```text
Se a exceção é rara e bem justificada, ela fortalece o sistema.
Se a exceção é recorrente e não leva à recalibração, ela enfraquece o sistema.
```

---

## 2. Quando Registrar uma Exceção

Registre neste documento quando ocorrer ao menos uma das situações abaixo:

* o valor derivado viola contraste, legibilidade ou segurança de movimento (motion safety)
* o valor derivado viola ergonomia mínima de uso
* o valor matematicamente correto parece incorreto perceptivamente
* o token semântico pretendido não comunica a intenção real
* a plataforma impõe uma limitação técnica incontornável
* o componente exige adaptação local justificada
* a publicação do valor precisa divergir da derivação documentada

**Não registrar como exceção quando:**

* for apenas indecisão de design
* for preferência subjetiva sem critério verificável
* o problema for sistêmico e já caracterizar recalibração
* o valor ainda não passou por validação real

---

## 3. Classificação das Exceções

Toda exceção deve ser classificada em um tipo principal.

### 3.1 Tipos

* **Acessibilidade**
  contraste, tamanho mínimo, reduced motion (movimento reduzido), foco visível

* **Ergonômica**
  toque, densidade, legibilidade, conforto de uso

* **Perceptiva / Óptica**
  compensação visual, peso percebido, centralização óptica, equivalência de área

* **Semântica**
  quando a intenção do token publicado precisa diferir do valor esperado para preservar leitura de interface

* **Técnica**
  limitação de plataforma, renderização, suporte de navegador, restrição de framework

* **Contextual**
  necessidade específica do produto, componente ou domínio de uso

### 3.2 Severidade

* **Baixa** — ajuste local, impacto pequeno, sem propagação relevante
* **Média** — afeta um token semântico importante ou um componente-base
* **Alta** — afeta vários componentes, vários tokens ou sugere recalibração iminente
* **Crítica** — torna a âncora inadequada ou compromete o sistema em produção

---

## 4. Registro Canônico de Exceção

Copie este bloco para cada nova exceção.

```md
### EXC-000

**Título:** _______________________________________________

**Status:**
- [ ] Proposta
- [ ] Em validação
- [ ] Aprovada
- [ ] Rejeitada
- [ ] Substituída por recalibração
- [ ] Encerrada

**Tipo principal:**
- [ ] Acessibilidade
- [ ] Ergonômica
- [ ] Perceptiva / Óptica
- [ ] Semântica
- [ ] Técnica
- [ ] Contextual

**Severidade:**
- [ ] Baixa
- [ ] Média
- [ ] Alta
- [ ] Crítica

**Área do sistema:**
- [ ] Espaçamento
- [ ] Tipografia
- [ ] Line-height
- [ ] Movimento
- [ ] Cor
- [ ] Grid / Layout
- [ ] Radius / Stroke / Elevação
- [ ] Tokens semânticos
- [ ] Componente
- [ ] Outro: ________________________________

**Token(s) afetado(s):**
__________________________________________________________

**Componente(s) afetado(s):**
__________________________________________________________

**Valor derivado / esperado:**
__________________________________________________________

**Valor adotado:**
__________________________________________________________

**Diferença em relação ao sistema:**
__________________________________________________________

**Justificativa objetiva:**
__________________________________________________________
__________________________________________________________

**Constraint real que obriga a exceção:**
__________________________________________________________
__________________________________________________________

**Evidência usada:**
- [ ] Teste visual
- [ ] Teste com conteúdo real
- [ ] Teste ergonômico
- [ ] Auditoria de acessibilidade
- [ ] Limitação técnica reproduzível
- [ ] Feedback de usuário
- [ ] Outro: ________________________________

**Detalhes da evidência:**
__________________________________________________________
__________________________________________________________

**Impacto esperado:**
- [ ] Local
- [ ] Afeta o componente inteiro
- [ ] Afeta múltiplos componentes
- [ ] Sugere recalibração futura

**Alternativas consideradas:**
1. _______________________________________________
2. _______________________________________________
3. _______________________________________________

**Por que foram rejeitadas:**
__________________________________________________________
__________________________________________________________

**Prazo de revisão:** ____ / ____ / ______

**Responsável pela proposta:** ________________________________
**Responsável pela aprovação:** ________________________________
**Data:** ____ / ____ / ______

**Decisão final:**
__________________________________________________________
__________________________________________________________
```

---

## 5. Registro Simplificado para Uso Rápido

Use este formato apenas para triagem inicial. Toda exceção aprovada deve migrar para o formato canônico.

| ID      | Área       | Token / Componente | Exceção    | Tipo       | Severidade | Status     | Revisão    |
| ------- | ---------- | ------------------ | ---------- | ---------- | ---------- | ---------- | ---------- |
| EXC-000 | __________ | __________         | __________ | __________ | __________ | __________ | __________ |
| EXC-001 | __________ | __________         | __________ | __________ | __________ | __________ | __________ |
| EXC-002 | __________ | __________         | __________ | __________ | __________ | __________ | __________ |

---

## 6. Regras de Decisão

### 6.1 Perguntas obrigatórias antes de aprovar

Antes de aprovar uma exceção, responder:

1. O problema é real e verificável?
2. Ele viola precedência de acessibilidade, ergonomia ou percepção?
3. O desvio é realmente local?
4. A exceção preserva a coerência semântica do sistema?
5. Essa decisão pode se repetir em outros componentes?
6. Se se repetir, o caso já indica recalibração?
7. O motivo está bem documentado o suficiente para outra pessoa auditar depois?

### 6.2 Ordem de precedência da decisão

Em caso de dúvida, usar a mesma ordem do framework:

```text
1. Acessibilidade
2. Ergonomia
3. Percepção óptica
4. Coerência semântica
5. Derivação matemática
```

### 6.3 O que não é justificativa suficiente

Não aprovar exceção com base apenas em:

* “ficou mais bonito assim”
* “sempre fazemos desse jeito”
* “o time preferiu”
* “pareceu melhor sem testar”
* “vai mais rápido” sem impacto documentado

---

## 7. Sinais de que a Exceção Deve Virar Recalibração

Quando qualquer um dos sinais abaixo aparecer, abrir revisão sistêmica em vez de seguir acumulando exceções:

* a mesma exceção aparece em mais de 3 componentes-base
* mais de 20% dos casos de um subsistema exigem override
* o mesmo tipo de correção volta em todas as entregas
* o token semântico deixa de cobrir o uso real do produto
* uma âncora começa a gerar ajustes previsíveis demais
* a exceção afeta mais de um modo (claro/escuro, light/dark) ou mais de uma plataforma

**Regra prática:**

```text
Exceção isolada = governança.
Exceção recorrente = sintoma.
Sintoma recorrente = recalibração.
```

---

## 8. Exceções por Categoria

### 8.1 Espaçamento

Usar quando:

* micro-step precisa virar estrutural
* gap derivado colapsa visualmente
* padding derivado quebra ergonomia
* o step ideal precisa ser quantizado fora da tolerância prevista

Campos de atenção:

* step Fibonacci original
* valor ideal
* valor quantizado publicado
* erro relativo
* frequência real de uso

### 8.2 Tipografia

Usar quando:

* step não funciona com a fonte real
* caption ou texto de corpo (body) ficam ilegíveis
* heading (título) perde hierarquia real
* rem derivado precisa ser ajustado para evitar frações problemáticas

Campos de atenção:

* fonte usada
* tamanho derivado
* tamanho adotado
* contexto de leitura
* viewport afetada

### 8.3 Line-height

Usar quando:

* leading derivado não funciona com a família tipográfica
* script multilíngue exige expansão
* colunas reais exigem ajuste
* texto de corpo e heading (título) precisam de compensação local

### 8.4 Movimento

Usar quando:

* animação espacial precisa ser removida
* feedback funcional precisa ser preservado em reduced motion (movimento reduzido)
* duração derivada parece lenta demais ou brusca demais
* massa percebida exige ajuste local documentado

### 8.5 Cor

Usar quando:

* o par de uso previsto falha contraste
* token em oklch sofre clipping de gamut relevante
* cor de status falha no modo escuro (dark mode)
* semântica cromática do produto exige desvio do arranjo esperado

### 8.6 Forma, Stroke e Elevação

Usar quando:

* radius derivado gera leitura formal errada
* stroke precisa de ajuste intermediário
* sombra não comunica profundidade adequadamente
* modo escuro (dark mode) exige expressão alternativa de elevação

---

## 9. Matriz de Avaliação da Exceção

Use esta matriz para discussão rápida.

| Critério         | Pergunta                                  | Resposta   |
| ---------------- | ----------------------------------------- | ---------- |
| Verificabilidade | O problema é observável por outra pessoa? | __________ |
| Relevância       | O impacto é real em uso ou só em teoria?  | __________ |
| Localidade       | A exceção é realmente local?              | __________ |
| Risco sistêmico  | Pode se repetir em outros casos?          | __________ |
| Compatibilidade  | Continua coerente com o sistema?          | __________ |
| Revisabilidade   | É fácil reavaliar depois?                 | __________ |

---

## 10. Workflow Recomendado

```text
1. Detectar problema real
2. Confirmar que não é apenas preferência subjetiva
3. Identificar subsistema afetado
4. Registrar proposta de exceção
5. Validar com evidência real
6. Aprovar ou rejeitar
7. Publicar decisão
8. Marcar revisão futura
9. Observar recorrência
10. Converter em recalibração se necessário
```

---

## 11. Changelog de Exceções

| Versão     | Data       | Alteração         | Responsável |
| ---------- | ---------- | ----------------- | ----------- |
| 0.1.0      | __________ | Documento inicial | __________  |
| __________ | __________ | __________        | __________  |
| __________ | __________ | __________        | __________  |

---

## 12. Resumo Executivo do Estado das Exceções

Preencher periodicamente.

**Total de exceções abertas:** __________
**Total de exceções aprovadas:** __________
**Total de exceções encerradas:** __________
**Total de exceções convertidas em recalibração:** __________

**Subsistemas mais afetados:**

1. ---
2. ---
3. ---

**Há sinal de recalibração iminente?**

* [ ] Não
* [ ] Sim

Se sim, qual área?

---

---

## 13. Resumo Final

```text
Toda exceção deve:
- ter motivo real
- ter evidência verificável
- preservar a precedência do framework
- ser revisável no tempo
- indicar recalibração quando deixar de ser rara
```

---

**Regra final:** um sistema maduro não é o que não tem exceções. É o que sabe distingui-las de sintomas sistêmicos.
