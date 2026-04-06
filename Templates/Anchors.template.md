# Anchors.template.md

## Template de Âncoras do Sistema

> Documento-base para registrar as âncoras que definem a derivação do sistema em um projeto específico.
>
> **Regra:** este arquivo deve ser preenchido antes da publicação de tokens. Mudanças em qualquer âncora exigem versionamento, rederivação, revalidação e atualização dos tokens publicados.

---

## 1. Identificação do Projeto

**Projeto:** ________________________________
**Produto / Marca:** ________________________________
**Versão do sistema:** ________________________________
**Data:** ____ / ____ / ______
**Responsável principal:** ________________________________
**Revisores:** ________________________________

**Documento de referência do framework:**

* [ ] `Docs/DesignSystem.md` consultado e aceito para este projeto
* [ ] Escopo do framework compatível com o produto
* [ ] Limites de aplicação avaliados

---

## 2. Resumo Executivo

Preencha em linguagem curta e objetiva.

**Tipo de produto:**

* [ ] Dashboard / Admin
* [ ] SaaS / Produto web
* [ ] App móvel
* [ ] Landing page / Marketing
* [ ] E-commerce
* [ ] Editorial / Blog
* [ ] Portfólio / Criativo
* [ ] Outro: ________________________________

**Objetivo visual do sistema:**

---

---

**Densidade desejada da interface:**

* [ ] Alta
* [ ] Média
* [ ] Baixa

**Tom formal do sistema:**

* [ ] Sharp / Corporativo
* [ ] Neutro / Profissional
* [ ] Amigável / Moderno
* [ ] Suave / Consumer
* [ ] Expressivo / Editorial

**Observações gerais:**

---

---

---

## 3. Âncoras Fundamentais

### 3.1 Tipografia

**BASE_FONT:** __________ px
**Justificativa:**

---

---

**RAZÃO TIPOGRÁFICA PRINCIPAL:** __________

* [ ] 1.067 — Segunda Menor
* [ ] 1.125 — Segunda Maior
* [ ] 1.200 — Terça Menor
* [ ] 1.250 — Terça Maior
* [ ] 1.333 — Quarta Perfeita
* [ ] 1.414 — Quarta Aumentada
* [ ] 1.500 — Quinta Perfeita
* [ ] 1.618 — Razão Áurea
* [ ] Outra: __________

**Justificativa da razão:**

---

---

**Escala híbrida?**

* [ ] Não
* [ ] Sim

Se sim, descreva:

**Razão para UI densa:** __________
**Razão para display/editorial:** __________
**Justificativa:**

---

---

---

### 3.2 Espaçamento

> **Nota:** a âncora de espaçamento é composta por dois elementos: o **step Fibonacci âncora** e o **valor em px** ao qual ele é ancorado.

**Step Fibonacci âncora:** __________
Ex.: F(8)=21, F(9)=34, F(10)=55

**BASE_SPACE (valor em px):** __________ px

**Derivação equivalente:**
`F(step_âncora) / BASE_SPACE = __________________`

**Justificativa:**

---

---

**Perfil esperado da escala de espaçamento:**

* [ ] Compacta
* [ ] Equilibrada
* [ ] Ampla
* [ ] Editorial / espaçosa

**Observações:**

---

---

---

### 3.3 Movimento

**BASE_DURATION:** __________ ms

**Contexto predominante:**

* [ ] Ferramenta de produtividade
* [ ] Produto / SaaS
* [ ] Consumer / e-commerce
* [ ] Marketing / onboarding
* [ ] Outro: ________________________________

**Justificativa:**

---

---

**Estratégia de segurança de movimento (motion safety):**

* [ ] Conservadora — remover praticamente todo movimento
* [ ] Seletiva — preservar apenas feedback funcional não espacial

**Observações:**

---

---

---

### 3.4 Cor

**Hue âncora da marca (`H₀`):** __________ °

**Cor-base aproximada:** ________________________________
Ex.: azul, violeta, verde, âmbar

**Justificativa de marca / identidade:**

---

---

**Sistema de cor será publicado em:**

* [ ] `oklch`
* [ ] HSL fallback
* [ ] Ambos

**Validação de gamut necessária no espaço-alvo:**

* [ ] Sim
* [ ] Não

**Observações:**

---

---

---

### 3.5 Forma

**RADIUS_UNIT:** __________ px

**Caráter formal pretendido:**

* [ ] Sharp / Corporativo
* [ ] Neutro / Profissional
* [ ] Moderno / amigável
* [ ] Suave / consumer

**Justificativa:**

---

---

**Stroke exige adaptação especial?**

* [ ] Não
* [ ] Sim

Se sim, descreva:

---

---

---

### 3.6 Profundidade

**SHADOW_Y_UNIT (opcional):** __________ px

**Elevação será comunicada principalmente por:**

* [ ] Sombra
* [ ] Variação tonal de superfície
* [ ] Borda sutil
* [ ] Blur / translucidez
* [ ] Combinação dos anteriores

**Observações:**

---

---

---

## 4. Contexto de Plataforma

**Plataformas-alvo:**

* [ ] Web
* [ ] iOS
* [ ] Android
* [ ] Desktop nativo / Electron
* [ ] Outro: ________________________________

**Mobile-first:**

* [ ] Sim
* [ ] Não

**Tema:**

* [ ] Light only
* [ ] Dark only
* [ ] Light + Dark
* [ ] Auto

**WCAG alvo:**

* [ ] AA
* [ ] AAA

**Tamanho mínimo de toque adotado:** __________
Ex.: 44px, 48dp

**Idiomas / scripts previstos:**

* [ ] Latino
* [ ] CJK
* [ ] RTL
* [ ] Árabe
* [ ] Devanagari
* [ ] Outro: ________________________________

**Observações de plataforma:**

---

---

---

## 5. Responsividade e Grid

**VP_MIN:** __________ px
**VP_MAX:** __________ px

**Fluid type:**

* [ ] Sim
* [ ] Não

**Grid por breakpoint:**

| Breakpoint | Viewport   | Colunas    | Gutter     | Margin     | Observações |
| ---------- | ---------- | ---------- | ---------- | ---------- | ----------- |
| xs         | __________ | __________ | __________ | __________ | __________  |
| sm         | __________ | __________ | __________ | __________ | __________  |
| md         | __________ | __________ | __________ | __________ | __________  |
| lg         | __________ | __________ | __________ | __________ | __________  |
| xl         | __________ | __________ | __________ | __________ | __________  |

**Breakpoints são:**

* [ ] Harmônicos de partida ajustados por conteúdo
* [ ] Definidos diretamente por ruptura de layout/conteúdo
* [ ] Mistos

**Observações:**

---

---

---

## 6. Decisões Semânticas Iniciais

### Espaçamento semântico

**Tokens previstos:**

* [ ] `--space-inset-*`
* [ ] `--space-gap-*`
* [ ] `--space-section-*`
* [ ] Outros: ________________________________

### Tipografia semântica

**Tokens previstos:**

* [ ] `--text-caption`
* [ ] `--text-sm`
* [ ] `--text-body`
* [ ] `--text-lead`
* [ ] `--text-h3`
* [ ] `--text-h2`
* [ ] `--text-h1`
* [ ] `--text-display`
* [ ] Outros: ________________________________

### Cor semântica

**Tokens previstos:**

* [ ] `--surface-*`
* [ ] `--text-*`
* [ ] `--color-interactive-*`
* [ ] `--color-status-*`
* [ ] Outros: ________________________________

### Componente

**Componentes prioritários para primeira derivação:**

* [ ] Button
* [ ] Input
* [ ] Card
* [ ] Modal
* [ ] Dropdown
* [ ] Tooltip
* [ ] Table
* [ ] Sidebar
* [ ] Outro: ________________________________

**Observações:**

---

---

---

## 7. Exceções Previstas

Liste aqui exceções já esperadas antes da publicação inicial.

| Área       | Token / Subsistema | Exceção prevista | Motivo     | Revisar em |
| ---------- | ------------------ | ---------------- | ---------- | ---------- |
| __________ | __________         | __________       | __________ | __________ |
| __________ | __________         | __________       | __________ | __________ |
| __________ | __________         | __________       | __________ | __________ |

**Observações adicionais:**

---

---

---

## 8. Riscos de Recalibração

Marque sinais já percebidos no contexto do projeto.

* [ ] Interface extremamente densa pode exigir razão tipográfica menor
* [ ] Conteúdo editorial pode exigir leading acima do valor inicial
* [ ] Modo escuro (dark mode) provavelmente exigirá paleta própria de status
* [ ] Espaçamento pode precisar de micro-step adicional
* [ ] Plataforma móvel exige restrições ergonômicas fortes
* [ ] Multi-idioma pode exigir line-height (entrelinhamento) por script
* [ ] Produto já nasce com exceções recorrentes previsíveis
* [ ] Outro risco: __________________________________________

**Notas:**

---

---

---

## 9. Aprovação

**Documento aprovado para derivação inicial?**

* [ ] Sim
* [ ] Não

**Aprovado por design:** ________________________________
**Aprovado por engenharia:** ________________________________
**Aprovado por produto (se aplicável):** ________________________________

**Data de aprovação:** ____ / ____ / ______

---

## 10. Changelog de Âncoras

> Toda mudança neste bloco deve ser registrada. Alterar âncoras sem changelog quebra a auditabilidade do framework.

| Versão     | Data       | Mudança           | Impacto esperado  | Responsável |
| ---------- | ---------- | ----------------- | ----------------- | ----------- |
| 0.1.0      | __________ | Documento inicial | Derivação inicial | __________  |
| __________ | __________ | __________        | __________        | __________  |
| __________ | __________ | __________        | __________        | __________  |

---

## 11. Resumo Final Preenchido

Preencher após consolidar as escolhas.

```text
BASE_FONT      = __________
RAZÃO          = __________
STEP_ÂNCORA    = __________
BASE_SPACE     = __________
BASE_DURATION  = __________
H₀             = __________
RADIUS_UNIT    = __________
SHADOW_Y_UNIT  = __________
VP_MIN / MAX   = __________ / __________
WCAG TARGET    = __________
MODOS          = __________
PLATAFORMAS    = __________
```

---

**Regra final:** este template não é burocracia. Ele é o ponto em que o framework deixa de ser abstrato e passa a ser específico, auditável e reutilizável para um produto real.
