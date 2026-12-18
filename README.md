# Sublime Variedades

Vitrine e catálogo de fita adesiva por rolo e fitilho preto por quilo. O site funciona no GitHub Pages sem servidor de pagamentos.

## Páginas e arquivos

- `index.html` contém a vitrine, o destaque de produtos, a história e as dúvidas frequentes.
- `produtos/index.html` contém a busca, os filtros e os detalhes de cada item.
- `catalogo.pdf` é a versão de uma página para encaminhar ou imprimir. O QR Code leva ao catálogo online.
- `styles.css` define a apresentação e respeita a preferência de redução de movimento.
- `assets/` reúne a marca, as fontes e as imagens. A fita e o cenário de caixas são ilustrativos.

## Manutenção

Ao mudar um preço, atualize as duas páginas, os valores em centavos no início da lista de produtos de `catalogo.js` e o PDF. Confira também o valor do exemplo com 450 g. Para atualizar a cópia em cache, incremente as versões dos links para os arquivos modificados.

O fitilho é calculado em gramas. O botão de soma acrescenta cerca de 450 g por rolo. O valor final depende da pesagem. A lista permanece na sessão da aba e o cliente pode copiar o resumo para enviar à loja. O site não envia pedidos automaticamente.

Para exibir o botão do Mercado Livre, adicione em `linksDoMercadoLivre` o endereço HTTPS oficial do anúncio correspondente. Botões sem endereço ficam ocultos.

## Teste local

Nesta pasta, execute `py -3.10 -m http.server 38310 --bind 127.0.0.1` e abra http://127.0.0.1:38310. Mantenha os registros comerciais privados fora deste repositório.
