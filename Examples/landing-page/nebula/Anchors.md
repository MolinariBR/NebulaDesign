# Anchors.md

## Identificação do Projeto

**Projeto:** `Landing Page Example`  
**Produto / Marca:** `Nébula Studio`  
**Versão do sistema:** `0.1.0`  
**Data:** `2026-04-06`

**Documento de referência do framework:**

- [x] `Docs/DesignSystem.md` consultado
- [x] `Docs/AdoptionGuide.md` consultado
- [x] Escopo compatível com `Landing page / Marketing`

## Resumo Executivo

**Tipo de produto:** `Landing page / Marketing`  
**Densidade desejada:** `Média`  
**Tom formal do sistema:** `Amigável / Moderno`

**Objetivo visual:**

- hierarquia tipográfica clara para leitura rápida
- ritmo de espaçamento coerente entre blocos
- CTA principal destacado sem comprometer contraste

## Âncoras Fundamentais

### Tipografia

- `BASE_FONT`: `18px`
- `RAZÃO`: `1.333` (Quarta Perfeita)

### Espaçamento

- Step Fibonacci âncora: `F(9)=34`
- `BASE_SPACE`: `16px`
- Fórmula: `F(n) x 16/34`

### Movimento

- `BASE_DURATION`: `180ms`
- Estratégia reduced motion: `Seletiva`

### Cor

- `H0` da marca: `208deg`
- Espaço de cor publicado: `oklch`

### Forma

- `RADIUS_UNIT`: `3px`
- `SHADOW_Y_UNIT` (opcional): `3px`

## Derivação e Quantização

### 1) Espaçamento (F(n) x 16/34)

- `F(8)=21` -> `9.88px` -> `10px`
- `F(9)=34` -> `16.00px` -> `16px`
- `F(10)=55` -> `25.88px` -> `26px`
- `F(11)=89` -> `41.88px` -> `42px`
- `F(12)=144` -> `67.76px` -> `68px`
- `F(13)=233` -> `109.65px` -> `110px`

### 2) Tipografia (`18px x 1.333^n`)

- `n=-1` -> `13.50px` -> `14px` (`sm`)
- `n=0` -> `18.00px` -> `18px` (`body`)
- `n=1` -> `24.00px` -> `24px` (`h3`)
- `n=2` -> `31.99px` -> `32px` (`h2`)
- `n=3` -> `42.65px` -> `43px` (`h1`)
- `n=4` -> `56.85px` -> `57px` (`display`)

### 3) Line-height

- `display`: `1.05`
- `heading`: `1.15`
- `body`: `1.55`
- `compact`: `1.35`

### 4) Movimento (base x phi^n, quantizado)

- `instant`: `180 / phi^2 = 68.8ms` -> `69ms`
- `fast`: `180 / phi = 111.2ms` -> `111ms`
- `normal`: `180ms`
- `slow`: `180 x phi = 291.2ms` -> `291ms`
- `slower`: `180 x phi^2 = 471.2ms` -> `471ms`
- `slowest`: `180 x phi^3 = 762.4ms` -> `762ms`

### 5) Cor (distribuicao por theta a partir de `H0=208deg`)

- `H0`: `208deg` (primary)
- `H1`: `345.5deg` (accent)
- `H2`: `123.0deg` (success)
- conversoes finais ajustadas por contraste em `oklch`

### 6) Forma

- radius: `3, 6, 9, 15, 24, 9999`
- stroke: `1, 1.5, 2, 3`

## Contexto de Uso

- Plataforma alvo: `Web`
- Tema aplicado: `Light`
- Modo de uso: `Landing page de marketing`
- Prioridade de precedencia: `Acessibilidade > Ergonomia > Percepcao > Semantica > Matematica`
