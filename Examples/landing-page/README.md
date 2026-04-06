# Landing Page Example

Exemplo prático para validar o framework Nébula Design em interface real, com saída local em `nebula/`.

## Objetivo

Aplicar o fluxo do `Workflow.md` de ponta a ponta:

1. Definir âncoras
2. Derivar e quantizar
3. Publicar primitivos, semânticos e componentes
4. Implementar interface consumindo tokens
5. Registrar validação e exceções

## Estrutura deste exemplo

- `index.html`: interface da landing page
- `styles.css`: implementação visual da interface
- `nebula/Anchors.md`: âncoras da instância
- `nebula/ValidationChecklist.md`: checklist operacional detalhado
- `nebula/Validation.md`: resumo de validação
- `nebula/Exceptions.md`: registro de desvios
- `nebula/Tokens/primitives/landing-page.primitives.json`
- `nebula/Tokens/semantics/landing-page.semantics.json`
- `nebula/Tokens/components/landing-page.components.json`
- `nebula/css/landing-page.tokens.css`
- `nebula/json/landing-page.tokens.json`
- `nebula/tailwind/landing-page.tokens.cjs`
- `nebula/Validation/reports/axe-landing-page-contrast-before-fix.json`
- `nebula/Validation/reports/axe-landing-page-contrast-after-fix.json`

## Como abrir

Abra `index.html` no navegador.

## Rastreabilidade do workflow

- Etapas 1-4 (`entender`, `âncoras`, `derivar`, `quantizar`):
  - `Docs/DesignSystem.md`
  - `Docs/AdoptionGuide.md`
  - `nebula/Anchors.md`
- Etapas 5-7 (`primitivos`, `semânticos`, `componentes`):
  - `nebula/Tokens/primitives/landing-page.primitives.json`
  - `nebula/Tokens/semantics/landing-page.semantics.json`
  - `nebula/Tokens/components/landing-page.components.json`
- Etapa 8 (`implementação`):
  - `nebula/css/landing-page.tokens.css`
  - `nebula/tailwind/landing-page.tokens.cjs`
  - `styles.css`
- Etapas 9-10 (`validar` e `registrar exceções`):
  - `nebula/ValidationChecklist.md`
  - `nebula/Validation.md`
  - `nebula/Exceptions.md`
