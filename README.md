# PH Variedades

Vitrine da PH Variedades com linhas de embalagens e utensílios de alumínio.

## Editar o catálogo

- Os produtos ficam em `produtos/index.html`. Cada item tem seu próprio bloco `article`; a seção "Itens em avaliação" pode ser atualizada quando houver modelos definidos.
- As imagens e a marca estão na pasta `assets`. As imagens da abertura e da fita adesiva são ilustrativas.
- Para exibir o botão de compra, abra `catalogo.js` e cole o endereço HTTPS do anúncio do Mercado Livre no campo do produto. O nome do campo é o mesmo que aparece em `data-mercado-livre` no HTML. Com o campo vazio, o botão fica oculto.

## Editar a página inicial

O texto de apresentação, as duas linhas e a seção "Sobre a PH Variedades" ficam em `index.html`.

## Abrir o site

O GitHub Pages publica a raiz do branch `main`. Para conferir uma cópia local, execute `python -m http.server` na pasta do projeto e abra o endereço informado no terminal.
