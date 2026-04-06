# SaaS Dashboard Example

Exemplo prático para validar o framework Nébula Design em um dashboard operacional, com saída local em `nebula/`.

## Objetivo

Aplicar o fluxo do `Workflow.md` ponta a ponta para um contexto de UI mais denso:

1. Definir âncoras
2. Derivar e quantizar
3. Publicar primitivos, semânticos e componentes
4. Implementar interface com tokens
5. Registrar validação e exceções

## Estrutura deste exemplo

- `index.html`: interface do dashboard
- `styles.css`: implementação visual com tokens
- `nebula/Anchors.md`: âncoras da instância
- `nebula/ValidationChecklist.md`: checklist operacional detalhado
- `nebula/Validation.md`: resumo de validação
- `nebula/Exceptions.md`: governança de desvios
- `nebula/Tokens/primitives/saas-dashboard.primitives.json`
- `nebula/Tokens/semantics/saas-dashboard.semantics.json`
- `nebula/Tokens/components/saas-dashboard.components.json`
- `nebula/css/saas-dashboard.tokens.css`
- `nebula/json/saas-dashboard.tokens.json`
- `nebula/tailwind/saas-dashboard.tokens.cjs`
- `nebula/Validation/reports/axe-saas-dashboard-contrast-before-fix.json`
- `nebula/Validation/reports/axe-saas-dashboard-contrast-after-fix.json`

## Importante

Este example é isolado de `landing-page` e `mobile-app`.
Nenhum arquivo dessas instâncias foi sobrescrito para construir esta instância.
