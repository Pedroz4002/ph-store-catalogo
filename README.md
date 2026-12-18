# Sublime Variedades

Vitrine de alumínios Destak e embalagens no GitHub Pages. O catálogo mostra as opções de cada produto e permite copiar uma lista para consultar a loja.

## Conteúdo

- `produtos.js` reúne os itens, tamanhos, capacidades, acabamentos e referências das fotos.
- `catalogo.js` controla os destaques, os filtros, a escolha de versões e a lista.
- `index.html` contém a apresentação da loja. `produtos/index.html` contém a página do catálogo.
- `assets/destak/` reúne as fotos dos alumínios. Quando não houver uma foto confirmada, use `image: null` para mostrar “Foto em breve”.
- `catalogo.pdf` é a edição pública para download, com links para os produtos. Mantenha o PDF sincronizado com a vitrine e sem contatos pessoais.
- `styles.css` define o tema e as adaptações para celulares e telas grandes.

## Manutenção

Cada produto precisa de uma chave exclusiva em `key`. Mantenha essa chave e o campo `anchor`, quando houver, para preservar os links. O site usa a família para organizar o filtro e permite consultar a mesma peça em tamanhos diferentes. A lista permanece na sessão da aba. Nada é enviado automaticamente.

A fita é vendida por rolo. Cada toque no botão de soma do fitilho acrescenta cerca de 450 g. O cliente pode informar o peso desejado em gramas.

Para habilitar um anúncio do Mercado Livre, inclua o endereço HTTPS oficial em `linksDoMercadoLivre`, em `catalogo.js`. Sem um endereço válido, o botão permanece oculto.

Ao publicar, atualize os identificadores de versão nas duas páginas. Mantenha informações internas, dados pessoais e documentos de fornecedores fora do repositório.

## Teste local

Nesta pasta, execute `py -m http.server 38310 --bind 127.0.0.1` e abra http://127.0.0.1:38310.
