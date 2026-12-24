# Logo do Chapadinhos

O símbolo é uma chapada, o morro de topo reto, em três alturas como um pódio. O nome vem em IBM Plex Sans Bold, já convertido em curvas nos arquivos.

As cores, a tipografia e a voz seguem o [manual de marca da Caramelo Tech](https://github.com/caramelotech/.github/tree/main/brand).

## Qual arquivo usar

| Situação                              | Arquivo                                                                     |
| ------------------------------------- | --------------------------------------------------------------------------- |
| Fundo claro                           | `horizontal.svg`, `empilhado.svg` ou `simbolo.svg`                          |
| Fundo escuro                          | Os mesmos nomes com `-escuro`                                               |
| Uma cor só, fundo claro               | Os mesmos nomes com `-mono-carvao`                                          |
| Uma cor só, fundo escuro ou Telha     | Os mesmos nomes com `-mono-offwhite`                                        |
| Favicon e ícone pequeno               | `icone.svg`, com vãos mais largos para não fecharem                         |
| Foto de perfil                        | `png/avatar-512.png`                                                        |
| Onde SVG não funciona                 | `png/horizontal-1600.png`, `png/horizontal-escuro-1600.png`, `png/simbolo-1024.png` |

A versão horizontal é a padrão. Use a empilhada em capas e slides, e só o símbolo quando o nome já aparece por perto.

## Cores

| Uso                     | Tema claro | Tema escuro |
| ----------------------- | ---------- | ----------- |
| Símbolo (Telha)         | `#A84300`  | `#FFB085`   |
| Nome                    | `#1E1D1B`  | `#EFEEEB`   |

## Tamanho e respiro

- O símbolo funciona a partir de 24 px de largura. Abaixo disso, use `icone.svg`.
- A versão horizontal precisa de pelo menos 120 px de largura.
- Deixe livre, em todos os lados, um terço da altura do símbolo.

## O que não fazer

- Esticar, inclinar ou separar os três blocos.
- Trocar as cores fora das versões desta pasta.
- Aplicar sombra, brilho, degradê ou contorno.
- Colocar direto sobre foto. Use o avatar, que já tem fundo.
- Reescrever o nome em outra fonte ou em maiúsculas.

## No código

O app desenha o símbolo em `src/components/LogoMark.tsx`. Os ícones do navegador ficam em `src/app/` (`icon.svg`, `favicon.ico` e `apple-icon.png`). Se o desenho mudar, atualize os dois lugares e esta pasta.
