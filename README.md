# Vite, Rollup e Webpack

O que é um bundler e como Vite, Rollup e Webpack empacotam o mesmo projeto.

## O que é um bundler

Um projeto de verdade tem dezenas de arquivos JavaScript importando uns aos outros. O **bundler** junta tudo em poucos arquivos otimizados para o navegador:

- resolve os `import` e `export`
- remove o código que não é usado (**tree shaking**)
- minifica o resultado

Neste projeto, a função `unused()` em `src/math.js` nunca é importada. Procure por ela nos bundles: ela não está lá.

## As três ferramentas

| | Vite | Rollup | Webpack |
|---|---|---|---|
| Foco | desenvolvimento rápido | bibliotecas | aplicações grandes |
| Servidor de dev | sim, instantâneo | não | com plugin |
| Configuração | quase nenhuma | simples | mais detalhada |
| Por baixo | usa Rollup no build | — | — |

## Como rodar

```bash
npm install
npm run dev          # servidor do Vite
npm run build:all    # gera dist-vite, dist-rollup e dist-webpack
```

## Exercício

1. Rode `npm run build:all` e compare o tamanho dos três `bundle.js`.
2. Importe a função `unused()` no `main.js`, gere de novo e veja o que muda.
