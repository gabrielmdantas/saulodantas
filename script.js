/* Monta a página a partir de dados.js. Normalmente não é preciso editar este arquivo. */
(function () {
  "use strict";
  document.documentElement.classList.add("js");

  const S = SITE; /* definido em dados.js */
  const $ = (sel) => document.querySelector(sel);
  const esc = (t) => String(t ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const meses = ["jan.", "fev.", "mar.", "abr.", "maio", "jun.", "jul.", "ago.", "set.", "out.", "nov.", "dez."];
  function data(d) {
    if (!d) return "";
    const [a, m, dia] = d.split("-");
    if (dia) return `${dia}/${m}/${a}`;
    if (m) return `${meses[+m - 1]} ${a}`;
    return a;
  }
  const semAcento = (t) => t.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
  function linkSeta(url, texto) {
    if (!url) return "";
    const externo = /^https?:/.test(url);
    return `<a class="link-seta" href="${esc(url)}"${externo ? ' target="_blank" rel="noopener"' : ""}>${esc(texto)}${externo ? '<span class="visualmente-oculto"> (abre em nova aba)</span>' : ""}</a>`;
  }

  /* Campos simples */
  document.querySelectorAll("[data-campo]").forEach((el) => { el.textContent = S[el.dataset.campo] ?? ""; });
  $("#atualizado").textContent = data(S.atualizadoEm);
  $("#hero-fato").textContent = S.fatoAbertura || "";

  /* Provas */
  $("#provas").innerHTML = (S.provas || []).map((p) => `
    <li>
      <span class="provas__numero">${esc(p.numero)}</span>
      <span class="provas__texto">${esc(p.texto)}</span>
      ${linkSeta(p.fonte, p.fonteTexto || "Ver a fonte")}
    </li>`).join("");
  $("#provas-nota").textContent = S.provasNota || "";

  /* Destaque saúde */
  const D = S.destaqueSaude;
  $("#saude-titulo").textContent = D.titulo;
  $("#saude-texto").innerHTML = D.texto.map((p) => `<p>${esc(p)}</p>`).join("");
  $("#saude-proximo").innerHTML = D.proximo ? `<strong>Próximo passo.</strong> ${esc(D.proximo)}` : "";
  $("#saude-etapas").innerHTML = D.etapas.map((e) => `
    <li class="linha__item">
      ${e.data ? `<time class="linha__data" datetime="${esc(e.data)}">${data(e.data)}</time>` : ""}
      <h3>${esc(e.titulo)}</h3>
      <p>${esc(e.texto)}</p>
      ${linkSeta(e.link, "Ver documento")}
    </li>`).join("");

  /* Leis */
  const leis = S.projetos.filter((p) => p.situacao.startsWith("lei"));
  const vetados = S.projetos.filter((p) => p.situacao === "vetado");
  const tramitando = S.projetos.filter((p) => p.situacao === "tramitando");
  const numeroExtenso = ["zero", "uma", "duas", "três", "quatro", "cinco", "seis", "sete", "oito", "nove", "dez"];
  const qtd = leis.length <= 10 ? numeroExtenso[leis.length] : leis.length;
  $("#leis-titulo").textContent = `${qtd.charAt ? qtd.charAt(0).toUpperCase() + qtd.slice(1) : qtd} ideias do mandato que viraram lei`;
  $("#leis-sub").textContent = "Cada uma começou como projeto de Saulo Dantas, passou pela Câmara e hoje vale para toda Cabedelo." +
    (vetados.length === 1 ? " Um projeto foi vetado pelo Executivo e também está aqui." : vetados.length > 1 ? ` ${vetados.length} projetos foram vetados pelo Executivo e também estão aqui.` : "");
  $("#lista-leis").innerHTML = [...leis, ...tramitando, ...vetados].map((p) => {
    const vet = p.situacao === "vetado";
    const numero = vet ? "Vetado" : p.situacao === "tramitando" ? "Em tramitação" : p.lei;
    const partes = [];
    if (p.numero) partes.push(p.numero);
    if (p.situacao === "lei-veto-parcial") partes.push("Sancionada com veto parcial");
    if (p.nota) partes.push(p.nota);
    const origem = partes.join(". ");
    return `<li class="lei${vet ? " lei--vetado" : ""}">
      <span class="lei__numero">${esc(numero)}</span>
      <span class="lei__titulo">${esc(p.titulo)}</span>
      <span class="lei__origem">${esc(origem)}</span>
      ${linkSeta(p.link, "Ver no SAPL")}
    </li>`;
  }).join("");

  /* Requerimentos */
  const nomesEtapas = ["Protocolado", "Aprovado na Câmara", "Atendido"];
  const temas = ["Todos", ...new Set(S.requerimentos.map((r) => r.tema))];
  let temaAtual = "Todos";
  $("#filtros").innerHTML = temas.map((t) => `<button type="button" class="filtro" aria-pressed="${t === "Todos"}">${esc(t)}</button>`).join("");
  function etapasHTML(n) {
    const prog = (Math.max(1, n) - 1) / 2;
    return `<div class="etapas" style="--progresso: calc((100% - 18px) * ${prog})" role="img" aria-label="Etapa ${n} de 3: ${nomesEtapas[n - 1]}">
      ${nomesEtapas.map((nome, i) => `<span class="etapa${i < n ? " etapa--feita" : ""}${i === n - 1 ? " etapa--atual" : ""}" aria-hidden="true">${nome}</span>`).join("")}
    </div>`;
  }
  function desenharPedidos() {
    const termo = semAcento($("#busca").value.trim());
    const lista = S.requerimentos.filter((r) =>
      (temaAtual === "Todos" || r.tema === temaAtual) &&
      (!termo || semAcento(`${r.numero} ${r.assunto} ${r.local} ${r.tema}`).includes(termo)));
    $("#contagem").textContent = `${lista.length} ${lista.length === 1 ? "pedido" : "pedidos"}`;
    $("#lista-pedidos").innerHTML = lista.length ? lista.map((r) => `
      <li class="pedido">
        <div>
          <div class="pedido__topo"><span class="pedido__numero">${esc(r.numero)}</span><span class="pedido__tema">${esc(r.tema)}</span></div>
          <h3 class="pedido__assunto">${esc(r.assunto)}</h3>
          <p class="pedido__local"><strong>Onde:</strong> ${esc(r.local)}</p>
        </div>
        <div class="pedido__lado">
          ${etapasHTML(r.etapa)}
          <p class="pedido__nota">${esc(r.nota)}</p>
          ${linkSeta(r.link, "Ver no SAPL")}
        </div>
      </li>`).join("") : `<li class="vazio">Nenhum pedido encontrado. Tente outro bairro ou assunto, ou escolha "Todos".</li>`;
  }
  $("#filtros").addEventListener("click", (e) => {
    const b = e.target.closest(".filtro");
    if (!b) return;
    temaAtual = b.textContent;
    document.querySelectorAll("#filtros .filtro").forEach((f) => f.setAttribute("aria-pressed", String(f === b)));
    desenharPedidos();
  });
  $("#busca").addEventListener("input", desenharPedidos);
  if (S.requerimentosTodosLink) { const t = $("#todos-sapl"); t.href = S.requerimentosTodosLink; t.hidden = false; }
  desenharPedidos();

  /* Conheça e bandeiras */
  const negrito = (t) => esc(t).replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
  $("#sobre-texto").innerHTML = S.sobre.map((p) => `<p>${negrito(p)}</p>`).join("");
  $("#bandeiras").innerHTML = S.bandeiras.map((b) => `<li class="bandeira"><strong>${esc(b.titulo)}</strong><span>${esc(b.texto)}</span></li>`).join("");

  /* Saulo no Seu Bairro */
  const B = S.bairro;
  $("#bairro-num").textContent = B.atendimentosTotal;
  $("#bairro-num-rotulo").textContent = B.atendimentosRotulo;
  $("#bairro-locais-num").textContent = B.locais.length;
  $("#bairro-texto").innerHTML = B.texto.map((p) => `<p>${esc(p)}</p>`).join("");
  $("#bairro-servicos").innerHTML = B.servicos.map((s) => `<li>${esc(s)}</li>`).join("");
  $("#bairro-locais").innerHTML = B.locais.map((s) => `<li>${esc(s)}</li>`).join("");
  if (B.agenda && B.agenda.length) {
    $("#bairro-agenda").innerHTML = `<div class="agenda"><h3>Próximas edições</h3><ul>${B.agenda.map((a) =>
      `<li><strong>${data(a.data)}, ${esc(a.local)}</strong>${a.endereco ? `. ${esc(a.endereco)}` : ""}</li>`).join("")}</ul></div>`;
  }

  /* Cartilhas: a seção e os links do menu só aparecem quando houver alguma */
  const cartilhas = S.cartilhas || [];
  if (cartilhas.length) {
    $("#cartilhas").hidden = false;
    document.querySelectorAll("[data-se-cartilhas]").forEach((el) => { el.hidden = false; });
    const temasC = [...new Set(cartilhas.map((c) => c.tema).filter(Boolean))];
    let temaC = "Todas";
    function desenharCartilhas() {
      $("#lista-cartilhas").innerHTML = cartilhas.filter((c) => temaC === "Todas" || c.tema === temaC).map((c) => {
        const capa = c.capa
          ? `<img src="${esc(c.capa)}" alt="" loading="lazy">`
          : `<div class="cartilha__capa-texto"><small>Cartilha${c.tema ? " de " + esc(c.tema) : ""}</small><span>${esc(c.titulo)}</span></div>`;
        const info = [c.data && data(c.data), c.tamanho && "PDF, " + c.tamanho].filter(Boolean).join(" · ");
        return `<li class="cartilha">
          <div class="cartilha__capa">${capa}</div>
          <div class="cartilha__corpo">
            ${c.tema ? `<span class="cartilha__tema">${esc(c.tema)}</span>` : ""}
            <h3>${esc(c.titulo)}</h3>
            ${c.descricao ? `<p>${esc(c.descricao)}</p>` : ""}
            ${info ? `<span class="cartilha__info">${esc(info)}</span>` : ""}
            <a class="botao botao--marinho" href="${esc(c.arquivo)}" download target="_blank" rel="noopener">Baixar a cartilha<span class="visualmente-oculto">: ${esc(c.titulo)}</span></a>
          </div>
        </li>`;
      }).join("");
    }
    if (temasC.length > 1) {
      $("#filtros-cartilhas").innerHTML = ["Todas", ...temasC].map((t) => `<button type="button" class="filtro" aria-pressed="${t === "Todas"}">${esc(t)}</button>`).join("");
      $("#filtros-cartilhas").addEventListener("click", (e) => {
        const b = e.target.closest(".filtro"); if (!b) return;
        temaC = b.textContent;
        document.querySelectorAll("#filtros-cartilhas .filtro").forEach((f) => f.setAttribute("aria-pressed", String(f === b)));
        desenharCartilhas();
      });
    }
    desenharCartilhas();
  }

  /* Frentes */
  const corSelo = { "Implantação iniciada": "selo--azul", "Em atividade": "selo--azul" };
  $("#lista-frentes").innerHTML = S.frentes.map((f) => `
    <article class="frente">
      <p class="selo ${corSelo[f.situacao] || "selo--laranja"}">${esc(f.situacao)}</p>
      <h3>${esc(f.titulo)}</h3>
      <p>${esc(f.texto)}</p>
      <ul class="marcos">${f.marcos.map((m) => `<li><time datetime="${esc(m.data)}">${data(m.data)}</time><span>${esc(m.texto)}</span></li>`).join("")}</ul>
      ${linkSeta(f.link, f.linkTexto)}
    </article>`).join("");

  /* Contato */
  const C = S.contato;
  const whats = (C.whatsapp || "").replace(/\D/g, "");
  const itens = [];
  if (whats) itens.push(["WhatsApp do gabinete", `<a href="https://wa.me/${whats}" target="_blank" rel="noopener">${esc(formatarFone(whats))}</a>`]);
  if (C.email) itens.push(["E-mail", `<a href="mailto:${esc(C.email)}">${esc(C.email)}</a>`]);
  if (C.instagram) itens.push(["Instagram", `<a href="${esc(C.instagram)}" target="_blank" rel="noopener">${esc(arroba(C.instagram))}</a>`]);
  if (C.facebook) itens.push(["Facebook", `<a href="${esc(C.facebook)}" target="_blank" rel="noopener">Página no Facebook</a>`]);
  if (C.youtube) itens.push(["YouTube", `<a href="${esc(C.youtube)}" target="_blank" rel="noopener">Canal no YouTube</a>`]);
  if (C.endereco) itens.push(["Gabinete", `<span class="valor">${esc(C.endereco)}</span>`]);
  if (C.horario) itens.push(["Atendimento", `<span class="valor">${esc(C.horario)}</span>`]);
  if (C.paginaCamara) itens.push(["Câmara Municipal de Cabedelo", `<a href="${esc(C.paginaCamara)}" target="_blank" rel="noopener">Página oficial do vereador</a>`]);
  $("#contato-lista").innerHTML = itens.map(([r, v]) => `<li><span class="contato__rotulo">${r}</span>${v}</li>`).join("");
  function formatarFone(n) { const m = n.match(/^55(\d{2})(\d{4,5})(\d{4})$/); return m ? `(${m[1]}) ${m[2]}-${m[3]}` : n; }
  function arroba(url) { const m = url.match(/instagram\.com\/([^/?#]+)/); return m ? "@" + m[1] : url; }

  /* Formulário de demanda: monta a mensagem e abre o WhatsApp do gabinete */
  const form = $("#form-demanda");
  if (whats) {
    form.hidden = false;
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const f = new FormData(form);
      const nome = (f.get("nome") || "").trim(), bairro = (f.get("bairro") || "").trim(), pedido = (f.get("pedido") || "").trim();
      const faltando = [!nome && "seu nome", !bairro && "o bairro", !pedido && "o que precisa"].filter(Boolean);
      if (faltando.length) {
        const lista = faltando.length > 1 ? faltando.slice(0, -1).join(", ") + " e " + faltando.at(-1) : faltando[0];
        $("#form-erro").textContent = `Preencha ${lista} para enviar.`;
        form.querySelector(!nome ? "[name=nome]" : !bairro ? "[name=bairro]" : "[name=pedido]").focus();
        return;
      }
      $("#form-erro").textContent = "";
      const msg = `Olá! Meu nome é ${nome}, moro em ${bairro}.\n\n${pedido}`;
      window.open(`https://wa.me/${whats}?text=${encodeURIComponent(msg)}`, "_blank", "noopener");
    });
  } else {
    $("#sem-whats").hidden = false;
    $("#link-camara").href = C.paginaCamara || "#";
  }
  /* "Pedir uma edição no meu bairro" já deixa o assunto escrito no formulário */
  document.querySelectorAll("[data-assunto]").forEach((a) => a.addEventListener("click", () => {
    const campo = form.querySelector("[name=pedido]");
    if (campo && !campo.value) campo.value = a.dataset.assunto + ".";
  }));

  /* Menu no celular */
  const botao = $(".menu-botao"), menu = $("#menu");
  function fechar() { menu.classList.remove("aberto"); botao.setAttribute("aria-expanded", "false"); botao.setAttribute("aria-label", "Abrir menu"); document.body.style.overflow = ""; }
  botao.addEventListener("click", () => {
    const abrir = !menu.classList.contains("aberto");
    menu.classList.toggle("aberto", abrir);
    botao.setAttribute("aria-expanded", String(abrir));
    botao.setAttribute("aria-label", abrir ? "Fechar menu" : "Abrir menu");
    document.body.style.overflow = abrir ? "hidden" : "";
  });
  menu.addEventListener("click", (e) => { if (e.target.closest("a")) fechar(); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && menu.classList.contains("aberto")) { fechar(); botao.focus(); } });

  /* Barra do celular: some na abertura e no contato */
  const barra = $(".barra-acao");
  if ("IntersectionObserver" in window) {
    const visiveis = new Set();
    const obs = new IntersectionObserver((entradas) => {
      entradas.forEach((e) => e.isIntersecting ? visiveis.add(e.target.id) : visiveis.delete(e.target.id));
      barra.classList.toggle("escondida", visiveis.size > 0);
    }, { threshold: 0.05 });
    obs.observe($("#inicio")); obs.observe($("#contato"));
  }

  requestAnimationFrame(() => document.documentElement.classList.add("pronto"));
})();
