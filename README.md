# Atol Trends: site de catálogo e vendas

Site estático (HTML, CSS e JS puro, sem build). Abra o `index.html` ou sirva a pasta:

```bash
python3 -m http.server 8000   # http://localhost:8000
```

Pode ser publicado em qualquer hospedagem estática (Netlify, Vercel, GitHub Pages, Hostinger…).

## Páginas
- `#/` é a página inicial: destaque, marcas, categorias, novidades e a loja.
- `#/todos`, `#/roupas`, `#/calcados` e `#/acessorios` são as abas do catálogo. Cada aba tem seus próprios filtros:
  tipo/modelo, marca, tamanho/numeração, faixa de preço, novidades e ofertas, com a contagem por opção.
  Os filtros ativos aparecem como etiquetas removíveis. No celular, os filtros abrem numa gaveta lateral.
- Atalho por link: `#/todos?marca=Ellus` ou `#/roupas?tipo=Shorts`.

## Como funciona a venda
1. O cliente navega pelas abas, filtra, busca e ordena.
2. Escolhe tamanho e quantidade e adiciona à sacola (salva no navegador).
3. No checkout informa nome, WhatsApp, entrega (envio ou retirada; o CEP preenche o endereço via ViaCEP) e forma de pagamento.
4. O pedido sai formatado para o WhatsApp da loja, que responde com o frete e o **link de pagamento do PagSeguro**. É o mesmo fluxo que a loja já usa no Instagram.

## Visual e vídeos
- Estilo praia/lifestyle: areia, mar profundo e pôr do sol, com títulos em serifa (Fraunces).
- Os vídeos ficam em `media/` e tocam só quando aparecem na tela (sem som). Quem prefere menos movimento no sistema vê só a imagem parada.
- Os vídeos atuais são da [Mixkit](https://mixkit.co/license/#videoFree), com licença gratuita para uso comercial e sem crédito obrigatório. São cenas genéricas de praia e cidade, **não** são campanhas das marcas.
  Para usar os vídeos de campanha da Ellus, Rip Curl, Richards ou Ficco, peça autorização ou o material ao representante da marca e troque os arquivos em `media/` (mesmo nome) ou os caminhos em `js/config.js` → `marcasInfo`.
- Os textos de cada marca ficam em `js/config.js` → `marcasInfo`.

## Onde editar
| O quê | Arquivo |
|---|---|
| Produtos, preços, tamanhos, fotos | `js/products.js` |
| WhatsApp, endereço, horário, frete grátis | `js/config.js` |
| Cores e visual | `css/style.css` (variáveis no topo) |
| Fotos | `img/` |

## Informações extraídas do Instagram (@atoltrends), em 08/12/2026
- **Nome no perfil:** Fabio Zeni (@atoltrends). O logo diz "ATOL TRENDS", uma elipse prateada sobre fundo preto.
- **Bio:** "Enviamos para todo Brasil 🇧🇷🚚✈️....via Pagseguro !!! Compra 💯% segura !!! WhatsApp 19 996585272"
- **Números:** 7.118 seguidores, cerca de 7.400 seguindo, 3.332 publicações
- **Marcas (destaques e posts):** Ellus, Ellus Deluxe (tênis), Richards (shorts praia "Balneário", Summer 26/27), Rip Curl
- **Posts recentes:** "Vitrine @ellus", "Horários especiais de Natal !!!", "Natal chegando !!! @ellus", "Shorts @richards74 …Summer 26/27", "Camiseta @ellus logo espelhado foil dourado", "Shorts praia @richards74", "Tênis @ellusdeluxeoficial 🔥"
- **Loja física:** fachada com o número **37**. Interior com parede de concreto e prateleiras pretas.
- **Mix de produtos:** camisetas, polos, camisas, shorts praia, tênis, óculos, mochilas e bonés

## Pendências (dados que não estavam públicos)
- [ ] **Preços reais.** Os valores em `products.js` são exemplos.
- [ ] Endereço completo e cidade (o DDD 19 indica a região de Campinas/SP)
- [ ] Horário de funcionamento, incluindo o horário especial de Natal
- [ ] Valor mínimo para frete grátis (hoje R$ 499 de exemplo; use `null` para desativar)
- [ ] Fotos dos produtos. Hoje não há nenhuma (as do Instagram foram removidas) e cada produto mostra um cartão com ícone, marca e tipo. Para adicionar uma foto, coloque o arquivo em `img/` e preencha `imagem: "img/arquivo.jpg"` no produto.
- [ ] **Ficco:** não achei site nem Instagram oficial da marca. Confirmar o que a loja vende dela, o texto, o link e cadastrar os produtos (hoje ela aparece sem peças, com o botão "Consultar modelos").
- [ ] Parcelamento: hoje aparece "10x sem juros". Confirmar no PagSeguro.
