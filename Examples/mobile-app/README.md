# Mobile App Example

Exemplo prático para validar o framework Nébula Design em um app mobile real, com saída local em `nebula/`.

## Objetivo

Aplicar o fluxo do `Workflow.md` de ponta a ponta:

1. Definir âncoras
2. Derivar e quantizar
3. Publicar primitivos, semânticos e componentes
4. Implementar interface consumindo tokens
5. Registrar validação e exceções

## Estrutura deste exemplo

- `index.html`: interface mobile
- `styles.css`: implementação visual com tokens
- `nebula/Anchors.md`: âncoras usadas na derivação
- `nebula/ValidationChecklist.md`: checklist operacional detalhado
- `nebula/Validation.md`: resumo de validação da instância
- `nebula/Exceptions.md`: registro de desvios
- `nebula/Tokens/primitives/mobile-app.primitives.json`
- `nebula/Tokens/semantics/mobile-app.semantics.json`
- `nebula/Tokens/components/mobile-app.components.json`
- `nebula/css/mobile-app.tokens.css`
- `nebula/json/mobile-app.tokens.json`
- `nebula/tailwind/mobile-app.tokens.cjs`
- `nebula/Validation/reports/axe-mobile-app-contrast-before-fix.json`
- `nebula/Validation/reports/axe-mobile-app-contrast-after-fix.json`

## Importante

Este example é isolado de `landing-page` e `saas-dashboard`.
Nenhum arquivo dessas instâncias foi sobrescrito para construir o `mobile-app`.
