# Anchors.md

## Identificacao do Projeto

**Projeto:** `SaaS Dashboard Example`  
**Produto / Marca:** `Nebula Ops`  
**Versao do sistema:** `0.1.0`  
**Data:** `2026-04-06`

**Documento de referencia do framework:**

- [x] `Docs/DesignSystem.md` consultado
- [x] `Docs/AdoptionGuide.md` consultado
- [x] Escopo compativel com `Dashboard / Admin`

## Resumo Executivo

**Tipo de produto:** `Dashboard / Admin`  
**Densidade desejada:** `Alta`  
**Tom formal do sistema:** `Neutro / Profissional`

**Objetivo visual:**

- leitura rapida de indicadores
- alta densidade sem perda de legibilidade
- padronizacao de superficies, tabela e navegacao lateral

## Ancoras Fundamentais

### Tipografia

- `BASE_FONT`: `16px`
- `RAZAO`: `1.25`

### Espacamento

- Step Fibonacci ancora: `F(9)=34`
- `BASE_SPACE`: `14px`
- Formula: `F(n) x 14/34`

### Movimento

- `BASE_DURATION`: `140ms`
- Estrategia reduced motion: `Seletiva`

### Cor

- `H0` da marca: `222deg`
- Espaco de cor publicado: `oklch`

### Forma

- `RADIUS_UNIT`: `2px`
- `SHADOW_Y_UNIT` (opcional): `2px`

## Derivacao e Quantizacao

### 1) Espacamento (F(n) x 14/34)

- `F(6)=8` -> `3.29px` -> `3px`
- `F(7)=13` -> `5.35px` -> `5px`
- `F(8)=21` -> `8.65px` -> `9px`
- `F(9)=34` -> `14.00px` -> `14px`
- `F(10)=55` -> `22.65px` -> `23px`
- `F(11)=89` -> `36.65px` -> `37px`
- `F(12)=144` -> `59.29px` -> `59px`
- `F(13)=233` -> `95.94px` -> `96px`

### 2) Tipografia (`16px x 1.25^n`)

- `n=-1` -> `12.8px` -> `13px` (`sm`)
- `n=0` -> `16.0px` -> `16px` (`body`)
- `n=1` -> `20.0px` -> `20px` (`h3`)
- `n=2` -> `25.0px` -> `25px` (`h2`)
- `n=3` -> `31.25px` -> `31px` (`h1`)
- `n=4` -> `39.06px` -> `39px` (`display`)

### 3) Line-height

- `display`: `1.1`
- `heading`: `1.2`
- `body`: `1.5`
- `compact`: `1.35`

### 4) Movimento (base x phi^n, quantizado)

- `instant`: `140 / phi^2 = 53.5ms` -> `54ms`
- `fast`: `140 / phi = 86.5ms` -> `87ms`
- `normal`: `140ms`
- `slow`: `140 x phi = 226.5ms` -> `227ms`
- `slower`: `140 x phi^2 = 366.5ms` -> `367ms`
- `slowest`: `140 x phi^3 = 593.0ms` -> `594ms`

### 5) Cor

- Hue base: `222deg` para identidade SaaS
- tons de superficie claros para leitura de dados
- primario escurecido para garantir contraste em botoes

### 6) Forma

- radius: `2, 4, 6, 10, 16, 9999`
- stroke: `1, 1.5, 2, 3`

## Contexto de Uso

- Plataforma alvo: `Web`
- Tema aplicado: `Light`
- Modo de uso: `Painel operacional`
- Prioridade: `Acessibilidade > Ergonomia > Percepcao > Semantica > Matematica`
