# Validation.template.md

> Compatibilidade: este arquivo legado foi mantido.
> Nome canônico atual no workflow: `Templates/ValidationChecklist.template.md`.

## Checklist Operacional de Validação do Sistema

> Documento de verificação antes da publicação inicial ou revisão relevante de tokens.
>
> **Regra:** nenhum conjunto de tokens deve ser considerado estável sem passar por validação perceptiva, ergonômica, acessível, semântica e operacional.

---

## 1. Objetivo do Documento

Este checklist existe para confirmar que os tokens derivados:

* foram quantizados corretamente
* funcionam com conteúdo e interface reais
* respeitam acessibilidade e ergonomia
* preservam coerência semântica
* não acumulam exceções não documentadas
* podem ser publicados com segurança

**Este documento não substitui** o `Docs/DesignSystem.md`, o `Templates/Anchors.template.md` ou o `Templates/Exceptions.template.md`. Ele opera como camada de validação final antes da publicação.

---

## 2. Identificação da Validação

**Projeto:** ________________________________
**Produto / módulo:** ________________________________
**Versão avaliada:** ________________________________
**Data:** ____ / ____ / ______
**Responsável pela validação:** ________________________________
**Revisores:** ________________________________

**Documentos usados nesta validação:**

* [ ] `Docs/DesignSystem.md`
* [ ] `Templates/Anchors.template.md`
* [ ] `Templates/Exceptions.template.md`
* [ ] Tokens atuais
* [ ] Protótipos / telas reais
* [ ] Implementação real

---

## 3. Escopo da Validação

Marque o que está sendo validado nesta rodada.

* [ ] Espaçamento
* [ ] Tipografia
* [ ] Tipografia fluida
* [ ] Line-height
* [ ] Movimento / animação
* [ ] Cor
* [ ] Grid / layout
* [ ] Radius / stroke / elevação
* [ ] Tokens semânticos
* [ ] Componentes-base
* [ ] Modos light / dark
* [ ] Multi-plataforma
* [ ] Multi-idioma

**Observações sobre escopo:**

---

---

---

## 4. Pré-condições

Antes de validar, confirme:

* [ ] As âncoras do projeto estão preenchidas e aprovadas
* [ ] Os tokens foram derivados a partir dessas âncoras
* [ ] Os valores publicados já estão quantizados
* [ ] As exceções existentes foram registradas
* [ ] Há telas ou componentes reais para testar
* [ ] Há ambientes suficientes para testar (viewport, tema, plataforma)

**Se qualquer item acima falhar, interromper a validação:**

* [ ] Sim, pré-condições atendidas
* [ ] Não, pendências impedem validação confiável

---

## 5. Validação Perceptiva

### 5.1 Tipografia

* [ ] Todos os níveis tipográficos são distinguíveis sem legenda
* [ ] H1, H2, H3 e texto de corpo (body) preservam hierarquia clara
* [ ] Caption e textos auxiliares permanecem legíveis
* [ ] Escala parece coerente no contexto do produto
* [ ] A fonte real confirma a intenção prevista da escala
* [ ] Não há steps (degraus) visualmente redundantes ou agressivos demais

**Observações:**

---

---

### 5.2 Espaçamento

* [ ] A progressão entre steps (degraus) parece suave
* [ ] Não há saltos abruptos entre tokens vizinhos
* [ ] Micro-steps não estão sendo usados como estrutura principal
* [ ] Gaps, insets e seções preservam ritmo consistente
* [ ] O sistema cobre os casos reais sem exigir valores literais frequentes

**Observações:**

---

---

### 5.3 Forma e profundidade

* [ ] Raio de borda (border radius) parece proporcional ao tamanho dos elementos
* [ ] Larguras de stroke parecem coerentes entre si
* [ ] Elevação é perceptível sem parecer artificial
* [ ] Em modo escuro (dark mode), a profundidade continua legível mesmo sem sombra convencional

**Observações:**

---

---

### 5.4 Movimento

* [ ] Durações parecem naturais no uso real
* [ ] Easing não gera sensação estranha ou artificial
* [ ] Massa percebida dos elementos está coerente com a duração
* [ ] Micro-feedback é rápido o suficiente
* [ ] Transições de elementos maiores têm duração proporcional

**Observações:**

---

---

---

## 6. Validação Ergonômica

### 6.1 Interação e toque

* [ ] Todos os elementos interativos respeitam mínimo tocável adotado
* [ ] Botões pequenos têm hit area expandida quando necessário
* [ ] Campos de entrada (inputs) mantêm área confortável de uso
* [ ] Densidade da interface é compatível com o contexto do produto

**Tamanho mínimo tocável adotado:** ________________________________

**Observações:**

---

---

### 6.2 Leitura e escaneabilidade

* [ ] Corpo de texto é confortável em tela real
* [ ] Line-height funciona com conteúdo real
* [ ] Largura de coluna e leading não comprometem leitura
* [ ] A hierarquia principal pode ser escaneada rapidamente
* [ ] Não há sensação de interface “apertada” ou “vazia demais”

**Observações:**

---

---

### 6.3 Contexto de uso

* [ ] A escala tipográfica é adequada à densidade do produto
* [ ] O espaçamento é adequado ao contexto operacional
* [ ] O sistema parece compatível com o domínio do produto
* [ ] Não há evidência de que a âncora está errada para o contexto

**Observações:**

---

---

---

## 7. Validação de Acessibilidade

### 7.1 Contraste

* [ ] Texto normal atinge contraste mínimo exigido
* [ ] Texto grande atinge contraste mínimo exigido
* [ ] Componentes informativos atingem contraste mínimo
* [ ] Anel de foco (focus ring) é visível em todos os estados necessários
* [ ] Modo escuro (dark mode) foi validado com pares de uso previsto
* [ ] Cores de status são legíveis em ambos os modos

**WCAG alvo:**

* [ ] AA
* [ ] AAA

**Ferramentas usadas:**

* [ ] axe
* [ ] Colour Contrast Analyser
* [ ] DevTools
* [ ] Inspeção manual
* [ ] Outra: ________________________________

**Observações:**

---

---

### 7.2 Movimento reduzido

* [ ] `prefers-reduced-motion` foi testado
* [ ] Movimento espacial é suprimido corretamente
* [ ] Feedback funcional preservado, se aplicável
* [ ] Não há dependência de movimento para compreensão de estado

**Estratégia usada:**

* [ ] Conservadora
* [ ] Seletiva

**Observações:**

---

---

### 7.3 Tamanho e legibilidade

* [ ] Texto de corpo (body) em contexto móvel está em tamanho seguro
* [ ] Campos de entrada (inputs) não disparam zoom automático indesejado no iOS
* [ ] Tokens de caption não caem abaixo do piso aceitável no contexto real
* [ ] Scripts multilíngues mantêm legibilidade mínima

**Observações:**

---

---

---

## 8. Validação de Cor e Gamut

* [ ] Tokens em `oklch` foram validados para clipping de gamut
* [ ] Croma excessivo foi ajustado quando necessário
* [ ] Valores se comportam adequadamente no espaço-alvo
* [ ] Fallbacks foram definidos quando o suporte exigir
* [ ] Não há pares cromáticos semanticamente ambíguos

**Espaço de cor publicado:**

* [ ] `oklch`
* [ ] HSL fallback
* [ ] Ambos

**Ferramentas usadas:**

* [ ] oklch.com
* [ ] Color.js
* [ ] Outra: ________________________________

**Observações:**

---

---

---

## 9. Validação de Responsividade e Layout

* [ ] Tipografia fluida foi validada em VP_MIN e VP_MAX reais
* [ ] Layout não quebra antes dos breakpoints definidos
* [ ] Breakpoints foram ajustados por conteúdo quando necessário
* [ ] Gutter e margin permanecem coerentes entre faixas
* [ ] A grade não colapsa semanticamente em mobile
* [ ] Componentes maiores mantêm legibilidade em viewports críticas

**Viewports testadas:**

---

---

**Observações:**

---

---

---

## 10. Validação Multiplataforma e Internacionalização

### 10.1 Plataformas

* [ ] Web validada
* [ ] iOS validado
* [ ] Android validado
* [ ] Desktop / Electron validado
* [ ] Renderização de fonte observada em múltiplos sistemas
* [ ] Hairline / sub-pixel se comportam adequadamente

**Plataformas efetivamente testadas:**

---

**Observações:**

---

---

### 10.2 Idiomas e scripts

* [ ] Idiomas expandidos não quebram componentes
* [ ] Tokens de line-height por script funcionam quando aplicados
* [ ] Layout suporta expansão de texto prevista
* [ ] Propriedades lógicas CSS foram usadas em vez de físicas
* [ ] RTL funciona corretamente quando aplicável

**Idiomas / scripts testados:**

---

**Observações:**

---

---

---

## 11. Validação Semântica dos Tokens

### 11.1 Primitivos

* [ ] Todos os primitivos estão quantizados
* [ ] Não há duplicatas desnecessárias
* [ ] A nomenclatura é consistente
* [ ] A derivação de cada primitivo está documentada

### 11.2 Semânticos

* [ ] Tokens semânticos cobrem os contextos reais do produto
* [ ] Tokens semânticos não são apenas aliases arbitrários
* [ ] A intenção comunicativa dos semânticos está clara
* [ ] Não há lacunas frequentes que levem a valores literais

### 11.3 Componentes

* [ ] Componentes usam semânticos, não primitivos diretamente
* [ ] Overrides estão sob controle
* [ ] Não há novos tokens criados sem necessidade real
* [ ] Componentes-base já conseguem operar dentro do sistema

**Observações:**

---

---

---

## 12. Exceções e Recalibração

### 12.1 Estado das exceções

* [ ] Todas as exceções aprovadas estão documentadas
* [ ] Não existem exceções implementadas sem registro
* [ ] Exceções críticas têm prazo de revisão
* [ ] Exceções não mascaram problemas sistêmicos

**Documento consultado:**

* [ ] `Templates/Exceptions.template.md`

**Observações:**

---

---

### 12.2 Sinais de recalibração

* [ ] Não há sinal de recalibração iminente
* [ ] Há sinais moderados de recalibração futura
* [ ] Há sinais fortes de recalibração necessária

**Sinais observados:**

* [ ] Mais de 20% dos casos exigem override
* [ ] Tokens semânticos não cobrem uso real
* [ ] A mesma exceção reaparece continuamente
* [ ] A âncora parece inadequada ao contexto
* [ ] Outro: ________________________________

**Observações:**

---

---

---

## 13. Critérios de Publicação

Marque apenas quando realmente concluído.

### 13.1 Apto para publicar

* [ ] Sim
* [ ] Não
* [ ] Sim, com ressalvas

### 13.2 Pendências abertas

Liste pendências que impedem publicação plena:

1. ---
2. ---
3. ---

### 13.3 Ressalvas aceitas

Liste o que será publicado mesmo com limitação conhecida:

1. ---
2. ---
3. ---

---

## 14. Resumo Executivo Final

**Resultado da validação:**

* [ ] Aprovado
* [ ] Aprovado com ressalvas
* [ ] Reprovado
* [ ] Exige recalibração antes de publicar

**Resumo curto:**

---

---

---

**Responsável pela decisão final:** ________________________________
**Data:** ____ / ____ / ______

---

## 15. Changelog da Validação

| Versão     | Data       | Alteração         | Responsável |
| ---------- | ---------- | ----------------- | ----------- |
| 0.1.0      | __________ | Documento inicial | __________  |
| __________ | __________ | __________        | __________  |
| __________ | __________ | __________        | __________  |

---

## 16. Resumo de Aprovação Rápida

```text
Âncoras aprovadas?              [  ]
Derivação documentada?          [  ]
Quantização consistente?        [  ]
Hierarquia perceptiva válida?   [  ]
Ergonomia validada?             [  ]
Acessibilidade validada?        [  ]
Motion safety validado?         [  ]
Gamut / cor validado?           [  ]
Semânticos coerentes?           [  ]
Exceções documentadas?          [  ]
Sinais de recalibração?         [  ]
Publicação aprovada?            [  ]
```

---

**Regra final:** publicar tokens sem checklist é trocar consistência auditável por confiança implícita. O framework existe justamente para evitar isso.
