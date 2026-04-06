# Anchors.md

## Identificacao do Projeto

**Projeto:** `Mobile App Example`  
**Produto / Marca:** `Nebula Mobile`  
**Versao do sistema:** `0.1.0`  
**Data:** `2026-04-06`

**Documento de referencia do framework:**

- [x] `Docs/DesignSystem.md` consultado
- [x] `Docs/AdoptionGuide.md` consultado
- [x] Escopo compativel com `App movel`

## Resumo Executivo

**Tipo de produto:** `App movel`  
**Densidade desejada:** `Media`  
**Tom formal do sistema:** `Amigavel / Moderno`

**Objetivo visual:**

- fluidez de navegacao em tela pequena
- legibilidade elevada para textos curtos e cards
- consistencia entre header, cards, chips e tabbar

## Ancoras Fundamentais

### Tipografia

- `BASE_FONT`: `17px`
- `RAZAO`: `1.2`

### Espacamento

- Step Fibonacci ancora: `F(8)=21`
- `BASE_SPACE`: `12px`
- Formula: `F(n) x 12/21`

### Movimento

- `BASE_DURATION`: `170ms`
- Estrategia reduced motion: `Seletiva`

### Cor

- `H0` da marca: `214deg`
- Espaco de cor publicado: `oklch`

### Forma

- `RADIUS_UNIT`: `3px`
- `SHADOW_Y_UNIT` (opcional): `2px`

## Derivacao e Quantizacao

### 1) Espacamento (F(n) x 12/21)

- `F(5)=5` -> `2.86px` -> `3px`
- `F(6)=8` -> `4.57px` -> `5px`
- `F(7)=13` -> `7.43px` -> `7px`
- `F(8)=21` -> `12.00px` -> `12px`
- `F(9)=34` -> `19.43px` -> `19px`
- `F(10)=55` -> `31.43px` -> `31px`
- `F(11)=89` -> `50.86px` -> `51px`
- `F(12)=144` -> `82.29px` -> `82px`

### 2) Tipografia (`17px x 1.2^n`)

- `n=-1` -> `14.17px` -> `14px` (`sm`)
- `n=0` -> `17.00px` -> `17px` (`body`)
- `n=1` -> `20.40px` -> `20px` (`lead`)
- `n=2` -> `24.48px` -> `24px` (`h3`)
- `n=3` -> `29.38px` -> `29px` (`h2`)
- `n=4` -> `35.25px` -> `35px` (`h1`)

### 3) Line-height

- `display`: `1.1`
- `heading`: `1.22`
- `body`: `1.52`
- `compact`: `1.35`

### 4) Movimento (base x phi^n, quantizado)

- `instant`: `170 / phi^2 = 64.9ms` -> `65ms`
- `fast`: `170 / phi = 105.1ms` -> `105ms`
- `normal`: `170ms`
- `slow`: `170 x phi = 275.1ms` -> `275ms`
- `slower`: `170 x phi^2 = 445.1ms` -> `445ms`
- `slowest`: `170 x phi^3 = 720.2ms` -> `720ms`

### 5) Cor

- Hue base: `214deg` para identidade principal
- acento secundario em magenta para CTA e FAB
- estados de status escurecidos para manter contraste em chips

### 6) Forma

- radius: `3, 6, 9, 15, 24, 9999`
- stroke: `1, 1.5, 2, 3`

## Contexto de Uso

- Plataforma alvo: `Web mobile`
- Tema aplicado: `Light`
- Modo de uso: `App de tarefas e habitos`
- Prioridade: `Acessibilidade > Ergonomia > Percepcao > Semantica > Matematica`
