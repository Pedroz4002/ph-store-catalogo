# Sublime Variedades

Site estático com fita adesiva por rolo e fitilho preto por quilo.

## Conteúdo

- A página inicial fica em `index.html`.
- As fichas e os campos da lista ficam em `produtos/index.html`.
- O arquivo `catalogo.pdf` é a versão para compartilhar e imprimir.
- `assets/marca.svg` é a assinatura horizontal. `assets/icone.svg` é o monograma.
- `styles.css` contém os estilos e o recorte da foto do fitilho. A imagem da fita é ilustrativa.

## Preços e links

Ao alterar preços, atualize as duas páginas, a conta em centavos em `catalogo.js` e o catálogo em PDF. O ajuste do fitilho é por grama com incremento estimado de 450 g. O valor final depende da pesagem.

Para exibir um botão do Mercado Livre, insira em `linksDoMercadoLivre` o endereço HTTPS oficial do anúncio correspondente. Os botões sem endereço permanecem ocultos. A lista de compras é calculada no navegador. A pessoa escolhe onde compartilhar o texto.

## Site local

Dentro desta pasta execute `py -3.10 -m http.server 38310 --bind 127.0.0.1` e abra http://127.0.0.1:38310. Só publique o conteúdo deste projeto estático. Mantenha os registros comerciais privados fora deste repositório.
