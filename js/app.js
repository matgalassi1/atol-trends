(function () {
  "use strict";

  const LOJA = window.LOJA;
  const PRODUTOS = window.CATALOGO;
  const CART_KEY = "atol_sacola_v1";
  const PARCELAS = 10;

  const CATS = {
    todos: { nome: "Todos os produtos", curto: "Todos" },
    roupas: { nome: "Roupas", curto: "Roupas" },
    calcados: { nome: "Calçados", curto: "Calçados" },
    acessorios: { nome: "Acessórios", curto: "Acessórios" }
  };
  const ORDEM_TAMANHOS = ["PP", "P", "M", "G", "GG", "XG", "Único"];

  const ICONS = {
    roupas: '<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"><path d="M22 8 8 16l5 12 6-3v31h26V25l6 3 5-12-14-8c-1 5-5 8-10 8s-9-3-10-8Z"/></svg>',
    calcados: '<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"><path d="M6 44V24h14l6 8 10 3 16 3c4 1 6 3 6 6v4H6Z"/><path d="M6 48h52M22 32l-4 4M28 34l-3 4"/></svg>',
    acessorios: '<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"><circle cx="18" cy="36" r="10"/><circle cx="46" cy="36" r="10"/><path d="M28 34c2-2 6-2 8 0M8 34 4 24M56 34l4-10"/></svg>'
  };

  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const brl = (v) => v.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const norm = (s) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
  const byId = (id) => PRODUTOS.find((p) => p.id === id);
  const whatsUrl = (msg) => `https://wa.me/${LOJA.whatsapp}?text=${encodeURIComponent(msg)}`;
  const uniq = (arr) => [...new Set(arr)];

  /* ---------- Dados da loja ---------- */
  $("#year").textContent = new Date().getFullYear();
  $("#store-owner").textContent = LOJA.responsavel;
  $("#store-address").textContent = LOJA.endereco;
  $("#store-hours").textContent = LOJA.horario;
  $("#store-whats").textContent = LOJA.whatsappExibicao;
  $("#store-whats").dataset.msg = "Olá! Vim pelo site da Atol Trends.";
  const insta = $("#store-insta");
  insta.textContent = "@" + LOJA.instagram;
  insta.href = "https://www.instagram.com/" + LOJA.instagram + "/";
  $("#topbar-frete").textContent = LOJA.freteGratisAcima
    ? `Frete grátis acima de ${brl(LOJA.freteGratisAcima)}`
    : "Parcele em até 10x";

  document.addEventListener("click", (e) => {
    const a = e.target.closest(".js-whats");
    if (!a) return;
    e.preventDefault();
    window.open(whatsUrl(a.dataset.msg || "Olá! Vim pelo site da Atol Trends."), "_blank", "noopener");
  });

  /* ---------- Cartão de produto ---------- */
  function media(p) {
    return p.imagem
      ? `<img src="${esc(p.imagem)}" alt="${esc(p.nome)}" loading="lazy">`
      : `<div class="ph"><div>${ICONS[p.categoria] || ""}<b>${esc(p.marca)}</b><small>${esc(p.tipo)}</small></div></div>`;
  }
  function priceHtml(p) {
    if (p.preco == null) return `<span class="price">Consulte</span>`;
    const old = p.precoDe ? `<span class="price-old">${brl(p.precoDe)}</span>` : "";
    return `${old}<span class="price">${brl(p.preco)}</span>`;
  }
  const parcelas = (p) => (p.preco ? `ou ${PARCELAS}x de ${brl(p.preco / PARCELAS)}` : "");
  function cardHtml(p) {
    const badge = p.precoDe ? `<span class="badge sale">Oferta</span>` : p.novo ? `<span class="badge">Novidade</span>` : "";
    return `
      <button class="card" data-id="${esc(p.id)}">
        <div class="card-media">${media(p)}${badge}<span class="quick-add">Ver produto</span></div>
        <div class="card-body">
          <div class="card-brand">${esc(p.marca)}</div>
          <div class="card-name">${esc(p.nome)}</div>
          <div>${priceHtml(p)}</div>
          <div class="installments">${parcelas(p)}</div>
        </div>
      </button>`;
  }
  document.addEventListener("click", (e) => {
    const card = e.target.closest(".card");
    if (card) openProduct(card.dataset.id);
  });

  /* ---------- Início ---------- */
  // Uma marca "pai" inclui suas linhas (ex.: Ellus inclui Ellus Deluxe)
  const daMarca = (m) => PRODUTOS.filter((p) => p.marca === m || p.marca.startsWith(m + " "));
  const linkMarca = (m) => `#/todos?marca=${encodeURIComponent(m)}`;

  // Letreiro: a lista é duplicada para o loop ficar contínuo
  const itensMarquee = LOJA.marcas.map((m) => `<a href="${linkMarca(m)}">${esc(m)}</a>`).join("");
  $("#marquee").innerHTML = (itensMarquee + itensMarquee).repeat(2);

  $("#brand-stories").innerHTML = (LOJA.marcasInfo || []).map((b) => {
    const n = daMarca(b.nome).length;
    const ver = n
      ? `<a href="${linkMarca(b.nome)}" class="btn btn-dark">Ver peças ${esc(b.nome)}</a>`
      : `<a href="#" class="btn btn-dark js-whats" data-msg="${esc(`Olá! Quero ver os modelos ${b.nome} disponíveis.`)}">Consultar modelos</a>`;
    const site = b.site ? `<a href="${esc(b.site)}" class="btn btn-outline-dark" target="_blank" rel="noopener">Site oficial ↗</a>` : "";
    return `
      <article class="story">
        <div class="story-media">
          <video class="js-video" muted loop playsinline preload="none" poster="${esc(b.poster)}"><source src="${esc(b.video)}" type="video/mp4"></video>
          <span class="story-wordmark">${esc(b.nome)}</span>
        </div>
        <div class="story-text">
          <p class="eyebrow dark">${esc(b.slogan)}</p>
          <h3>${esc(b.nome)}</h3>
          <p>${esc(b.texto)}</p>
          <div class="story-actions">${ver}${site}</div>
          <p class="count">${n ? `${n} ${n === 1 ? "peça" : "peças"} no catálogo` : "Em breve no catálogo online"}</p>
        </div>
      </article>`;
  }).join("");

  const destaques = [...PRODUTOS.filter((p) => p.novo || p.precoDe), ...PRODUTOS.filter((p) => !p.novo && !p.precoDe)].slice(0, 4);
  $("#home-grid").innerHTML = destaques.map(cardHtml).join("");

  /* ---------- Vídeos: tocam só quando visíveis ---------- */
  const semMovimento = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const io = new IntersectionObserver((entries) => {
    entries.forEach(({ target: v, isIntersecting }) => {
      if (isIntersecting && !semMovimento) v.play().catch(() => {});
      else v.pause();
    });
  }, { threshold: 0.15 });
  const observarVideos = () => $$("video.js-video").forEach((v) => { v.muted = true; io.observe(v); });
  observarVideos();

  // Cabeçalho transparente sobre o vídeo do topo
  const header = $("#header");
  const atualizarHeader = () => {
    const sobreVideo = window.scrollY < 40;
    header.classList.toggle("over", sobreVideo);
  };
  window.addEventListener("scroll", atualizarHeader, { passive: true });

  const VIDEO_ABA = {
    todos: "media/hero-surf",
    roupas: "media/summer-casal",
    calcados: "media/ellus-urbano",
    acessorios: "media/richards-por-do-sol"
  };
  function videoDaAba(aba) {
    const v = $("#shop-video");
    const base = VIDEO_ABA[aba];
    if (v.dataset.base === base) return;
    v.dataset.base = base;
    v.poster = base + ".jpg";
    v.src = base + ".mp4";
    if (!semMovimento) v.play().catch(() => {});
  }

  /* ---------- Estado dos filtros ---------- */
  const F = {
    tab: "todos",
    tipos: new Set(),
    marcas: new Set(),
    tamanhos: new Set(),
    min: null,
    max: null,
    novo: false,
    oferta: false,
    busca: "",
    ordem: "destaque"
  };
  function resetFiltros() {
    F.tipos.clear(); F.marcas.clear(); F.tamanhos.clear();
    F.min = F.max = null; F.novo = F.oferta = false;
  }

  // Testa um produto contra os filtros, ignorando opcionalmente uma faceta
  // (assim cada grupo mostra quantos itens haveria se aquela opção fosse marcada).
  function passa(p, ignorar) {
    if (F.tab !== "todos" && p.categoria !== F.tab) return false;
    if (ignorar !== "tipo" && F.tipos.size && !F.tipos.has(p.tipo)) return false;
    if (ignorar !== "marca" && F.marcas.size && !F.marcas.has(p.marca)) return false;
    if (ignorar !== "tamanho" && F.tamanhos.size && !p.tamanhos.some((t) => F.tamanhos.has(t))) return false;
    if (F.min != null && (p.preco == null || p.preco < F.min)) return false;
    if (F.max != null && (p.preco == null || p.preco > F.max)) return false;
    if (F.novo && !p.novo) return false;
    if (F.oferta && !p.precoDe) return false;
    if (F.busca) {
      const q = norm(F.busca.trim());
      if (q && !norm(`${p.nome} ${p.marca} ${p.tipo} ${p.descricao || ""}`).includes(q)) return false;
    }
    return true;
  }
  const daAba = () => PRODUTOS.filter((p) => F.tab === "todos" || p.categoria === F.tab);

  function ordenar(lista) {
    const preco = (p) => (p.preco == null ? Infinity : p.preco);
    if (F.ordem === "menor") lista.sort((a, b) => preco(a) - preco(b));
    else if (F.ordem === "maior") lista.sort((a, b) => (b.preco ?? -1) - (a.preco ?? -1));
    else if (F.ordem === "nome") lista.sort((a, b) => a.nome.localeCompare(b.nome, "pt-BR"));
    else lista.sort((a, b) => (b.novo || b.precoDe ? 1 : 0) - (a.novo || a.precoDe ? 1 : 0));
    return lista;
  }

  /* ---------- Painel de filtros ---------- */
  const abertos = new Set(["tipo", "marca", "tamanho", "preco", "outros"]);

  function grupo(key, titulo, corpo) {
    return `<details class="fgroup" data-g="${key}" ${abertos.has(key) ? "open" : ""}>
      <summary>${titulo}</summary>${corpo}</details>`;
  }
  function checks(key, valores, sel, contar) {
    return `<div class="fopts">${valores.map((v) => {
      const n = contar(v);
      const on = sel.has(v);
      return `<label class="fcheck${!n && !on ? " disabled" : ""}">
        <input type="checkbox" data-f="${key}" value="${esc(v)}" ${on ? "checked" : ""} ${!n && !on ? "disabled" : ""}>
        ${esc(v)}<span class="n">${n}</span></label>`;
    }).join("")}</div>`;
  }

  function renderFiltros() {
    const base = daAba();
    const tipos = uniq(base.map((p) => p.tipo)).sort((a, b) => a.localeCompare(b, "pt-BR"));
    const mcs = uniq(base.map((p) => p.marca)).sort();
    const tams = uniq(base.flatMap((p) => p.tamanhos)).sort((a, b) => {
      const ia = ORDEM_TAMANHOS.indexOf(a), ib = ORDEM_TAMANHOS.indexOf(b);
      if (ia > -1 || ib > -1) return (ia < 0 ? 99 : ia) - (ib < 0 ? 99 : ib);
      return parseFloat(a) - parseFloat(b);
    });
    const precos = base.map((p) => p.preco).filter((v) => v != null);
    const teto = precos.length ? Math.ceil(Math.max(...precos) / 100) * 100 : 1000;
    const faixas = [[0, 200], [200, 400], [400, 600], [600, teto]].filter(([a]) => a < teto);

    let html = "";
    if (tipos.length > 1) html += grupo("tipo", F.tab === "calcados" ? "Modelo" : "Tipo", checks("tipo", tipos, F.tipos, (v) => base.filter((p) => p.tipo === v && passa(p, "tipo")).length));
    html += grupo("marca", "Marca", checks("marca", mcs, F.marcas, (v) => base.filter((p) => p.marca === v && passa(p, "marca")).length));
    if (tams.length > 1) html += grupo("tamanho", F.tab === "calcados" ? "Numeração" : "Tamanho", `<div class="fopts fsizes">${tams.map((t) =>
      `<button type="button" class="fsize${F.tamanhos.has(t) ? " active" : ""}" data-size="${esc(t)}">${esc(t)}</button>`).join("")}</div>`);
    html += grupo("preco", "Preço", `
      <div class="fprice">
        <input type="number" min="0" step="10" placeholder="Mín." id="f-min" value="${F.min ?? ""}" aria-label="Preço mínimo">
        <span class="muted">até</span>
        <input type="number" min="0" step="10" placeholder="Máx." id="f-max" value="${F.max ?? ""}" aria-label="Preço máximo">
      </div>
      <div class="fprice-presets">${faixas.map(([a, b]) =>
        `<button type="button" class="fsize${F.min === a && F.max === b ? " active" : ""}" data-range="${a}-${b}">${a ? brl(a).replace(",00", "") : "Até"}${a ? "–" : " "}${brl(b).replace(",00", "")}</button>`).join("")}</div>`);
    html += grupo("outros", "Destaques", `<div class="fopts">
      <label class="fcheck"><input type="checkbox" data-flag="novo" ${F.novo ? "checked" : ""}> Novidades<span class="n">${base.filter((p) => p.novo).length}</span></label>
      <label class="fcheck"><input type="checkbox" data-flag="oferta" ${F.oferta ? "checked" : ""}> Em oferta<span class="n">${base.filter((p) => p.precoDe).length}</span></label>
    </div>`);
    $("#filters").innerHTML = html;
  }

  const filtersEl = $("#filters");
  filtersEl.addEventListener("toggle", (e) => {
    const g = e.target.dataset.g;
    if (g) e.target.open ? abertos.add(g) : abertos.delete(g);
  }, true);
  filtersEl.addEventListener("change", (e) => {
    const t = e.target;
    if (t.dataset.f) {
      const set = { tipo: F.tipos, marca: F.marcas }[t.dataset.f];
      t.checked ? set.add(t.value) : set.delete(t.value);
    } else if (t.dataset.flag) {
      F[t.dataset.flag] = t.checked;
    } else if (t.id === "f-min" || t.id === "f-max") {
      const v = t.value === "" ? null : Math.max(0, +t.value);
      F[t.id === "f-min" ? "min" : "max"] = v;
    } else return;
    atualizar();
  });
  filtersEl.addEventListener("click", (e) => {
    const s = e.target.closest("[data-size]");
    const r = e.target.closest("[data-range]");
    if (s) {
      const v = s.dataset.size;
      F.tamanhos.has(v) ? F.tamanhos.delete(v) : F.tamanhos.add(v);
    } else if (r) {
      const [a, b] = r.dataset.range.split("-").map(Number);
      if (F.min === a && F.max === b) F.min = F.max = null;
      else { F.min = a; F.max = b; }
    } else return;
    atualizar();
  });

  /* ---------- Resultados ---------- */
  function chipsAtivos() {
    const c = [];
    F.tipos.forEach((v) => c.push(["tipo", v, "Tipo"]));
    F.marcas.forEach((v) => c.push(["marca", v, "Marca"]));
    F.tamanhos.forEach((v) => c.push(["tamanho", v, "Tam."]));
    if (F.min != null || F.max != null) c.push(["preco", "", `${F.min != null ? brl(F.min) : "R$ 0"} – ${F.max != null ? brl(F.max) : "∞"}`]);
    if (F.novo) c.push(["novo", "", "Novidades"]);
    if (F.oferta) c.push(["oferta", "", "Em oferta"]);
    if (F.busca.trim()) c.push(["busca", "", `“${F.busca.trim()}”`]);
    return c;
  }

  function atualizar() {
    const lista = ordenar(PRODUTOS.filter((p) => passa(p)));
    $("#grid").innerHTML = lista.map(cardHtml).join("");
    $("#empty").hidden = lista.length > 0;
    $("#result-count").textContent = `${lista.length} ${lista.length === 1 ? "produto" : "produtos"}`;
    $("#apply-count").textContent = lista.length;

    const ativos = chipsAtivos();
    $("#active-filters").innerHTML = ativos.length
      ? ativos.map(([k, v, label]) =>
          `<span class="af">${v ? `<b>${label}:</b> ${esc(v)}` : esc(label)}
            <button class="modal-close static" style="width:auto;height:auto;font-size:1rem" data-rm="${k}" data-v="${esc(v)}" aria-label="Remover filtro">×</button></span>`
        ).join("") + `<button class="af-clear" data-rm="all">Limpar tudo</button>`
      : "";
    const badge = $("#filters-badge");
    const nFiltros = ativos.filter(([k]) => k !== "busca").length;
    badge.hidden = !nFiltros;
    badge.textContent = nFiltros;

    $$("#tabs a").forEach((a) => {
      const n = PRODUTOS.filter((p) => a.dataset.tab === "todos" || p.categoria === a.dataset.tab).length;
      if (!a.querySelector(".n")) a.insertAdjacentHTML("beforeend", `<span class="n">${n}</span>`);
    });
    renderFiltros();
  }

  $("#active-filters").addEventListener("click", (e) => {
    const b = e.target.closest("[data-rm]");
    if (!b) return;
    const { rm, v } = b.dataset;
    if (rm === "all") { resetFiltros(); limparBusca(); }
    else if (rm === "tipo") F.tipos.delete(v);
    else if (rm === "marca") F.marcas.delete(v);
    else if (rm === "tamanho") F.tamanhos.delete(v);
    else if (rm === "preco") F.min = F.max = null;
    else if (rm === "busca") limparBusca();
    else F[rm] = false;
    atualizar();
  });
  const limparTudo = () => { resetFiltros(); limparBusca(); atualizar(); };
  $("#filters-clear").addEventListener("click", limparTudo);
  $("#empty-clear").addEventListener("click", limparTudo);
  $("#sort").addEventListener("change", (e) => { F.ordem = e.target.value; atualizar(); });

  // Filtros no celular (gaveta)
  const sidebar = $("#sidebar");
  const fecharFiltros = () => { sidebar.classList.remove("open"); document.body.style.overflow = ""; };
  $("#filters-open").addEventListener("click", () => { sidebar.classList.add("open"); document.body.style.overflow = "hidden"; });
  $("#filters-close").addEventListener("click", fecharFiltros);
  $("#filters-apply").addEventListener("click", fecharFiltros);
  document.addEventListener("click", (e) => {
    if (sidebar.classList.contains("open") && !sidebar.contains(e.target) && !e.target.closest("#filters-open")) fecharFiltros();
  });

  /* ---------- Rotas: #/ (início) e #/todos, #/roupas, #/calcados, #/acessorios ---------- */
  function rota() {
    const m = location.hash.match(/^#\/([a-z]*)(?:\?(.*))?$/);
    const prod = location.hash.match(/^#produto=(.+)$/);
    if (prod) { mostrar("home"); openProduct(decodeURIComponent(prod[1])); return; }
    const aba = m && CATS[m[1]] ? m[1] : null;
    if (!aba) { mostrar("home"); return; }

    if (aba !== F.tab) resetFiltros();
    F.tab = aba;
    const params = new URLSearchParams(m[2] || "");
    if (params.get("marca")) {
      resetFiltros();
      const m = params.get("marca");
      const linhas = uniq(daMarca(m).map((p) => p.marca));
      (linhas.length ? linhas : [m]).forEach((x) => F.marcas.add(x));
    }
    if (params.get("tipo")) { resetFiltros(); F.tipos.add(params.get("tipo")); }

    $("#shop-title").textContent = CATS[aba].nome;
    $("#crumb-cat").textContent = CATS[aba].curto;
    $$("#tabs a").forEach((a) => a.classList.toggle("active", a.dataset.tab === aba));
    mostrar("shop", aba);
    videoDaAba(aba);
    atualizar();
  }
  function mostrar(view, aba) {
    const shop = view === "shop";
    $("#view-home").hidden = shop;
    $("#view-shop").hidden = !shop;
    $$("#nav a").forEach((a) => a.classList.toggle("active", shop ? a.dataset.nav === aba : a.dataset.nav === "home"));
    document.title = shop ? `${CATS[aba].nome} — Atol Trends` : "Atol Trends — Moda masculina, calçados e acessórios";
    window.scrollTo(0, 0);
    atualizarHeader();
  }
  window.addEventListener("hashchange", rota);

  /* ---------- Cabeçalho: menu e busca ---------- */
  $("#menu-toggle").addEventListener("click", () => $("#nav").classList.toggle("open"));
  $$("#nav a").forEach((a) => a.addEventListener("click", () => $("#nav").classList.remove("open")));
  $('[data-goto="loja"]').addEventListener("click", (e) => {
    e.preventDefault();
    if (!$("#view-home").hidden) $("#loja").scrollIntoView();
    else { history.pushState(null, "", "#/"); rota(); setTimeout(() => $("#loja").scrollIntoView(), 0); }
  });

  const searchBar = $("#search-bar");
  const searchInput = $("#search-input");
  function limparBusca() { F.busca = ""; searchInput.value = ""; }
  $("#search-toggle").addEventListener("click", () => {
    searchBar.classList.toggle("open");
    if (searchBar.classList.contains("open")) searchInput.focus();
  });
  searchInput.addEventListener("input", () => {
    F.busca = searchInput.value;
    if ($("#view-shop").hidden) location.hash = "#/todos";
    else atualizar();
  });

  /* ---------- Modal de produto ---------- */
  const modal = $("#product-modal");
  let atual = null, tamanho = null, qtd = 1;

  function openProduct(id) {
    atual = byId(id);
    if (!atual) return;
    tamanho = atual.tamanhos.length === 1 ? atual.tamanhos[0] : null;
    qtd = 1;
    $("#pm-media").innerHTML = media(atual);
    $("#pm-brand").textContent = atual.marca;
    $("#pm-title").textContent = atual.nome;
    $("#pm-price").innerHTML = priceHtml(atual);
    $("#pm-installments").textContent = parcelas(atual) ? parcelas(atual) + " sem juros" : "";
    $("#pm-desc").textContent = atual.descricao || "";
    $("#pm-sizes").innerHTML = atual.tamanhos
      .map((t) => `<button type="button" class="size${t === tamanho ? " active" : ""}" data-t="${esc(t)}">${esc(t)}</button>`)
      .join("");
    $("#pm-qty").textContent = qtd;
    $("#pm-error").hidden = true;
    $("#pm-add").textContent = atual.preco == null ? "Adicionar à sacola (consultar preço)" : "Adicionar à sacola";
    modal.hidden = false;
    document.body.style.overflow = "hidden";
  }
  function closeProduct() {
    modal.hidden = true;
    document.body.style.overflow = "";
    if (location.hash.startsWith("#produto=")) history.replaceState(null, "", "#/");
  }

  $("#pm-sizes").addEventListener("click", (e) => {
    const b = e.target.closest(".size");
    if (!b) return;
    tamanho = b.dataset.t;
    $$("#pm-sizes .size").forEach((s) => s.classList.toggle("active", s === b));
    $("#pm-error").hidden = true;
  });
  $("#pm-minus").addEventListener("click", () => { qtd = Math.max(1, qtd - 1); $("#pm-qty").textContent = qtd; });
  $("#pm-plus").addEventListener("click", () => { qtd = Math.min(10, qtd + 1); $("#pm-qty").textContent = qtd; });
  $("#pm-add").addEventListener("click", () => {
    if (!tamanho) { $("#pm-error").hidden = false; return; }
    addToCart(atual.id, tamanho, qtd);
    closeProduct();
    toast(`${atual.nome} (${tamanho}) adicionado à sacola`);
  });
  $("#pm-ask").addEventListener("click", (e) => {
    e.preventDefault();
    const t = tamanho ? ` no tamanho ${tamanho}` : "";
    window.open(whatsUrl(`Olá! Tenho interesse no produto *${atual.nome}* (${atual.marca})${t}. Ainda tem disponível?`), "_blank", "noopener");
  });
  modal.addEventListener("click", (e) => { if (e.target.closest("[data-close]")) closeProduct(); });

  /* ---------- Sacola ---------- */
  let cart = load();
  function load() {
    try {
      const c = JSON.parse(localStorage.getItem(CART_KEY)) || [];
      return c.filter((i) => byId(i.id));
    } catch { return []; }
  }
  function save() { localStorage.setItem(CART_KEY, JSON.stringify(cart)); updateCart(); }
  function addToCart(id, t, q) {
    const item = cart.find((i) => i.id === id && i.t === t);
    if (item) item.q = Math.min(10, item.q + q);
    else cart.push({ id, t, q });
    save();
  }
  const subtotal = () => cart.reduce((s, i) => s + (byId(i.id).preco || 0) * i.q, 0);
  const temConsulta = () => cart.some((i) => byId(i.id).preco == null);

  function updateCart() {
    const n = cart.reduce((s, i) => s + i.q, 0);
    $("#cart-count").textContent = n;
    $("#cart-empty").hidden = cart.length > 0;
    $("#cart-next").disabled = cart.length === 0;
    $("#cart-next").style.opacity = cart.length ? 1 : .5;
    $("#cart-items").innerHTML = cart.map((i, idx) => {
      const p = byId(i.id);
      const preco = p.preco == null ? "Consulte" : brl(p.preco * i.q);
      return `
        <div class="cart-item">
          <div class="cart-thumb">${media(p)}</div>
          <div>
            <h4>${esc(p.nome)}</h4>
            <div class="meta">${esc(p.marca)} · Tam. ${esc(i.t)}</div>
            <div class="qty">
              <button type="button" data-act="minus" data-idx="${idx}" aria-label="Diminuir">−</button>
              <span>${i.q}</span>
              <button type="button" data-act="plus" data-idx="${idx}" aria-label="Aumentar">+</button>
            </div>
          </div>
          <div style="text-align:right">
            <div class="price">${preco}</div>
            <button type="button" class="remove" data-act="remove" data-idx="${idx}">Remover</button>
          </div>
        </div>`;
    }).join("");
    const sub = subtotal();
    $("#cart-subtotal").textContent = brl(sub) + (temConsulta() ? " + itens a consultar" : "");
    let nota = "Frete calculado no atendimento.";
    if (LOJA.freteGratisAcima) {
      nota = sub >= LOJA.freteGratisAcima
        ? "✓ Você ganhou frete grátis!"
        : `Faltam ${brl(LOJA.freteGratisAcima - sub)} para frete grátis.`;
    }
    $("#cart-shipping-note").textContent = nota;
  }

  $("#cart-items").addEventListener("click", (e) => {
    const b = e.target.closest("[data-act]");
    if (!b) return;
    const i = cart[+b.dataset.idx];
    if (b.dataset.act === "plus") i.q = Math.min(10, i.q + 1);
    if (b.dataset.act === "minus") i.q = Math.max(1, i.q - 1);
    if (b.dataset.act === "remove") cart.splice(+b.dataset.idx, 1);
    save();
  });

  const drawer = $("#cart-drawer");
  const stepItems = $("#cart-step-items");
  const stepCheckout = $("#cart-step-checkout");
  function showStep(checkout) {
    stepItems.hidden = checkout;
    stepCheckout.hidden = !checkout;
    $("#cart-title").textContent = checkout ? "Finalizar pedido" : "Sua sacola";
    $("#cart-next").textContent = checkout ? "Enviar pedido pelo WhatsApp" : "Finalizar pedido";
  }
  function openCart() { showStep(false); drawer.hidden = false; document.body.style.overflow = "hidden"; }
  function closeCart() { drawer.hidden = true; document.body.style.overflow = ""; }
  $("#cart-open").addEventListener("click", openCart);
  drawer.addEventListener("click", (e) => { if (e.target.closest("[data-close-cart]")) closeCart(); });
  $("#back-to-cart").addEventListener("click", () => showStep(false));

  const form = stepCheckout;
  form.addEventListener("change", (e) => {
    if (e.target.name === "entrega") $("#address-fields").hidden = e.target.value === "retirada";
  });

  // Autopreenchimento de endereço pelo CEP (ViaCEP)
  form.cep.addEventListener("input", async () => {
    const v = form.cep.value.replace(/\D/g, "").slice(0, 8);
    form.cep.value = v.length > 5 ? v.slice(0, 5) + "-" + v.slice(5) : v;
    if (v.length !== 8) return;
    try {
      const r = await fetch(`https://viacep.com.br/ws/${v}/json/`);
      const d = await r.json();
      if (d.erro) return;
      form.endereco.value = d.logradouro || form.endereco.value;
      form.bairro.value = d.bairro || form.bairro.value;
      form.cidade.value = d.localidade ? `${d.localidade}/${d.uf}` : form.cidade.value;
      form.numero.focus();
    } catch { /* sem internet: preenchimento manual */ }
  });

  $("#cart-next").addEventListener("click", () => {
    if (!cart.length) return;
    if (stepCheckout.hidden) { showStep(true); return; }
    const erro = validar();
    const errEl = $("#checkout-error");
    if (erro) { errEl.textContent = erro; errEl.hidden = false; return; }
    errEl.hidden = true;
    window.open(whatsUrl(mensagemPedido()), "_blank", "noopener");
    toast("Pedido enviado! Continue o atendimento no WhatsApp.");
  });

  function validar() {
    const f = form;
    if (f.nome.value.trim().length < 3) return "Informe seu nome completo.";
    if (f.telefone.value.replace(/\D/g, "").length < 10) return "Informe um WhatsApp válido com DDD.";
    if (f.entrega.value === "envio") {
      if (f.cep.value.replace(/\D/g, "").length !== 8) return "Informe um CEP válido.";
      if (!f.endereco.value.trim() || !f.numero.value.trim() || !f.cidade.value.trim()) return "Preencha endereço, número e cidade.";
    }
    return "";
  }

  function mensagemPedido() {
    const f = form;
    const linhas = cart.map((i) => {
      const p = byId(i.id);
      const v = p.preco == null ? "consultar" : brl(p.preco * i.q);
      return `• ${i.q}x ${p.nome} — ${p.marca} — Tam. ${i.t} — ${v}`;
    });
    const entrega = f.entrega.value === "retirada"
      ? "Retirar na loja"
      : `Enviar para: ${f.endereco.value}, ${f.numero.value}${f.complemento.value ? " - " + f.complemento.value : ""} — ${f.bairro.value} — ${f.cidade.value} — CEP ${f.cep.value}`;
    return [
      "*Novo pedido pelo site — Atol Trends*",
      "",
      ...linhas,
      "",
      `*Subtotal:* ${brl(subtotal())}${temConsulta() ? " (+ itens a consultar)" : ""}`,
      "",
      `*Cliente:* ${f.nome.value.trim()}`,
      `*WhatsApp:* ${f.telefone.value.trim()}`,
      `*Entrega:* ${entrega}`,
      `*Pagamento:* ${f.pagamento.value} (PagSeguro)`,
      f.obs.value.trim() ? `*Obs.:* ${f.obs.value.trim()}` : "",
      "",
      "Aguardo o link de pagamento e o valor do frete. Obrigado!"
    ].filter((l, i, arr) => !(l === "" && arr[i - 1] === "")).join("\n");
  }

  /* ---------- Util ---------- */
  let toastTimer;
  function toast(msg) {
    const t = $("#toast");
    t.textContent = msg;
    t.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => (t.hidden = true), 2600);
  }

  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    if (!modal.hidden) closeProduct();
    else if (!drawer.hidden) closeCart();
    else if (sidebar.classList.contains("open")) fecharFiltros();
  });

  /* ---------- Início ---------- */
  updateCart();
  rota();
})();
