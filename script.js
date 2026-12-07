/* Parte interativa do site: filtros, busca, formulário de demanda e menu.
   O conteúdo já vem pronto no index.html (gerado pelo gerar.js). Aqui ele é
   montado de novo com as mesmas funções (montar.js), trocando o conteúdo de
   cada contêiner: o resultado é idêntico e nada fica duplicado.
   Normalmente não é preciso editar este arquivo. */
(function () {
  "use strict";
  document.documentElement.classList.add("js");

  const S = SITE;      /* definido em dados.js */
  const M = MONTAR;    /* definido em montar.js */
  const $ = (sel) => document.querySelector(sel);
  const semAcento = (t) => t.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();

  /* Conteúdo vindo de dados.js (igual ao que o gerar.js grava no HTML) */
  const R = M.montar(S);
  Object.entries(R.html).forEach(([id, html]) => { const el = document.getElementById(id); if (el) el.innerHTML = html; });
  document.querySelectorAll("[data-campo]").forEach((el) => { el.textContent = S[el.dataset.campo] ?? ""; });
  Object.entries(R.estado.ocultos).forEach(([id, sim]) => { const el = document.getElementById(id); if (el) el.hidden = sim; });
  document.querySelectorAll("[data-se-cartilhas]").forEach((el) => { el.hidden = !R.estado.seCartilhas; });
  Object.entries(R.estado.links).forEach(([id, url]) => { const el = document.getElementById(id); if (el) el.href = url; });

  /* Requerimentos: filtro por tema e busca */
  let temaAtual = "Todos";
  function desenharPedidos() {
    const termo = semAcento($("#busca").value.trim());
    const lista = S.requerimentos.filter((r) =>
      (temaAtual === "Todos" || r.tema === temaAtual) &&
      (!termo || semAcento(`${r.numero} ${r.assunto} ${r.local} ${r.tema}`).includes(termo)));
    $("#contagem").textContent = M.contagem(lista.length);
    $("#lista-pedidos").innerHTML = M.pedidos(lista);
  }
  $("#filtros").addEventListener("click", (e) => {
    const b = e.target.closest(".filtro");
    if (!b) return;
    temaAtual = b.textContent;
    document.querySelectorAll("#filtros .filtro").forEach((f) => f.setAttribute("aria-pressed", String(f === b)));
    desenharPedidos();
  });
  $("#busca").addEventListener("input", desenharPedidos);

  /* Cartilhas: filtro por tema */
  $("#filtros-cartilhas").addEventListener("click", (e) => {
    const b = e.target.closest(".filtro"); if (!b) return;
    const tema = b.textContent;
    document.querySelectorAll("#filtros-cartilhas .filtro").forEach((f) => f.setAttribute("aria-pressed", String(f === b)));
    $("#lista-cartilhas").innerHTML = M.cartilhas((S.cartilhas || []).filter((c) => tema === "Todas" || c.tema === tema));
  });

  /* Formulário de demanda: monta a mensagem e abre o WhatsApp do gabinete */
  const whats = M.whatsDe(S);
  const form = $("#form-demanda");
  /* O botão vem desativado no HTML: sem este script, enviar o formulário
     poria nome, bairro e pedido no endereço da página. */
  if (whats) {
    form.querySelector("[type=submit]").disabled = false;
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
