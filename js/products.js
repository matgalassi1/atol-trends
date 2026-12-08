/*
 * CATÁLOGO ATOL TRENDS
 * ------------------------------------------------------------
 * Edite este arquivo para cadastrar, alterar ou remover produtos.
 *
 * Campos:
 *   id        identificador único (sem espaços)
 *   nome      nome do produto
 *   marca     "Ellus" | "Ellus Deluxe" | "Richards" | "Rip Curl" | outra
 *   categoria "roupas" | "calcados" | "acessorios"
 *   tipo      subcategoria livre (Camisetas, Polos, Shorts, Tênis...)
 *   preco     número em reais (ex.: 289.9). Use null para "Consulte".
 *   precoDe   preço antigo (opcional, mostra como promoção)
 *   tamanhos  lista de tamanhos disponíveis
 *   imagem    caminho da foto (opcional: sem foto mostra um cartão neutro)
 *   novo      true para o selo "Novidade"
 *   descricao texto curto
 *
 * ATENÇÃO: os preços abaixo são EXEMPLOS. Substitua pelos preços reais.
 */
window.CATALOGO = [
  {
    id: "ellus-camiseta-foil",
    nome: "Camiseta Logo Espelhado Foil Dourado",
    marca: "Ellus",
    categoria: "roupas",
    tipo: "Camisetas",
    preco: 299.9,
    tamanhos: ["P", "M", "G", "GG"],
    novo: true,
    descricao: "Camiseta em algodão com logo espelhado em foil dourado. Coleção atual Ellus."
  },
  {
    id: "ellus-camiseta-classic",
    nome: "Camiseta Ellus Classic Bege",
    marca: "Ellus",
    categoria: "roupas",
    tipo: "Camisetas",
    preco: 259.9,
    tamanhos: ["P", "M", "G", "GG"],
    descricao: "Camiseta bege com logotipo Ellus clássico no peito."
  },
  {
    id: "ellus-polo-verde",
    nome: "Polo Piquet Verde Água",
    marca: "Ellus",
    categoria: "roupas",
    tipo: "Polos",
    preco: 349.9,
    tamanhos: ["P", "M", "G", "GG"],
    novo: true,
    descricao: "Polo em piquet com caimento slim, ideal para o verão."
  },
  {
    id: "ellus-camisa-linho",
    nome: "Camisa Manga Longa Off White",
    marca: "Ellus",
    categoria: "roupas",
    tipo: "Camisas",
    preco: 489.9,
    tamanhos: ["P", "M", "G", "GG"],
    descricao: "Camisa social casual em tecido leve, manga longa."
  },
  {
    id: "richards-shorts-conchas",
    nome: "Shorts Praia Estampa Conchas",
    marca: "Richards",
    categoria: "roupas",
    tipo: "Shorts",
    preco: 389.9,
    tamanhos: ["P", "M", "G", "GG"],
    novo: true,
    descricao: "Shorts de praia Balneário Richards, coleção Summer 26/27."
  },
  {
    id: "richards-shorts-balneario",
    nome: "Shorts Balneário Listrado Azul",
    marca: "Richards",
    categoria: "roupas",
    tipo: "Shorts",
    preco: 389.9,
    tamanhos: ["P", "M", "G", "GG"],
    descricao: "Shorts praia com cordão, secagem rápida. Summer 26/27."
  },
  {
    id: "richards-camiseta-estonada",
    nome: "Camiseta Estonada Grafite",
    marca: "Richards",
    categoria: "roupas",
    tipo: "Camisetas",
    preco: 279.9,
    tamanhos: ["P", "M", "G", "GG"],
    descricao: "Camiseta com lavagem estonada em tom grafite."
  },
  {
    id: "ripcurl-bermuda-boardshort",
    nome: "Boardshort Mirage",
    marca: "Rip Curl",
    categoria: "roupas",
    tipo: "Bermudas",
    preco: 329.9,
    tamanhos: ["38", "40", "42", "44"],
    descricao: "Boardshort de surf com tecido elástico e secagem rápida."
  },
  {
    id: "ripcurl-camiseta-logo",
    nome: "Camiseta Logo Rip Curl",
    marca: "Rip Curl",
    categoria: "roupas",
    tipo: "Camisetas",
    preco: 169.9,
    precoDe: 199.9,
    tamanhos: ["P", "M", "G", "GG"],
    descricao: "Camiseta básica com logo frontal."
  },
  {
    id: "ellus-deluxe-tenis-preto",
    nome: "Tênis Ellus Deluxe Preto",
    marca: "Ellus Deluxe",
    categoria: "calcados",
    tipo: "Tênis",
    preco: 699.9,
    tamanhos: ["38", "39", "40", "41", "42", "43"],
    novo: true,
    descricao: "Tênis em couro com solado de borracha. Linha Ellus Deluxe."
  },
  {
    id: "ellus-deluxe-tenis-off",
    nome: "Tênis Ellus Deluxe Off White",
    marca: "Ellus Deluxe",
    categoria: "calcados",
    tipo: "Tênis",
    preco: 699.9,
    tamanhos: ["38", "39", "40", "41", "42", "43"],
    descricao: "Tênis em couro off white com detalhes em camurça."
  },
  {
    id: "ripcurl-chinelo",
    nome: "Chinelo Rip Curl",
    marca: "Rip Curl",
    categoria: "calcados",
    tipo: "Chinelos",
    preco: 129.9,
    tamanhos: ["37/38", "39/40", "41/42", "43/44"],
    descricao: "Chinelo com palmilha macia e tira ajustada."
  },
  {
    id: "ellus-oculos",
    nome: "Óculos de Sol Ellus",
    marca: "Ellus",
    categoria: "acessorios",
    tipo: "Óculos",
    preco: 459.9,
    tamanhos: ["Único"],
    descricao: "Óculos de sol com proteção UV400 e estojo."
  },
  {
    id: "ellus-mochila",
    nome: "Mochila Ellus Preta",
    marca: "Ellus",
    categoria: "acessorios",
    tipo: "Bolsas e mochilas",
    preco: 549.9,
    tamanhos: ["Único"],
    descricao: "Mochila em nylon com compartimento para notebook."
  },
  {
    id: "ellus-bone",
    nome: "Boné Ellus Logo",
    marca: "Ellus",
    categoria: "acessorios",
    tipo: "Bonés",
    preco: 199.9,
    tamanhos: ["Único"],
    descricao: "Boné aba curva com logo bordado."
  },
  {
    id: "ripcurl-carteira",
    nome: "Carteira Rip Curl",
    marca: "Rip Curl",
    categoria: "acessorios",
    tipo: "Carteiras",
    preco: null,
    tamanhos: ["Único"],
    descricao: "Carteira compacta. Consulte modelos disponíveis."
  }
];
