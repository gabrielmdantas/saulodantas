/* =====================================================================
   Monta o HTML de cada parte do site a partir de dados.js.
   Usado em dois lugares, para que os dois deem sempre o mesmo resultado:
   - gerar.js (Node): grava esse HTML dentro do index.html, para o site
     ser lido por buscadores e robôs que não rodam JavaScript;
   - script.js (navegador): usa as mesmas funções nos filtros e na busca.
   Normalmente não é preciso editar este arquivo.
   ===================================================================== */
(function (raiz) {
  "use strict";

  const esc = (t) => String(t ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const negrito = (t) => esc(t).replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
  const meses = ["jan.", "fev.", "mar.", "abr.", "maio", "jun.", "jul.", "ago.", "set.", "out.", "nov.", "dez."];
  function data(d) {
    if (!d) return "";
    const [a, m, dia] = d.split("-");
    if (dia) return `${dia}/${m}/${a}`;
    if (m) return `${meses[+m - 1]} ${a}`;
    return a;
  }
  /* Link com seta. Sem endereço (ou só "#"), não mostra nada.
     "qual" (opcional) diz a leitores de tela e robôs a que o link se refere,
     sem aparecer na tela: "Ver no SAPL: Lei nº 2.345/2025". */
  function linkSeta(url, texto, qual) {
    if (!url || url === "#") return "";
    const externo = /^https?:/.test(url);
    return `<a class="link-seta" href="${esc(url)}"${externo ? ' target="_blank" rel="noopener"' : ""}>${esc(texto)}${qual ? `<span class="visualmente-oculto">: ${esc(qual)}</span>` : ""}${externo ? '<span class="visualmente-oculto"> (abre em nova aba)</span>' : ""}</a>`;
  }
  const whatsDe = (S) => ((S.contato && S.contato.whatsapp) || "").replace(/\D/g, "");
  const formatarFone = (n) => { const m = n.match(/^55(\d{2})(\d{4,5})(\d{4})$/); return m ? `(${m[1]}) ${m[2]}-${m[3]}` : n; };
  const arroba = (url) => { const m = url.match(/instagram\.com\/([^/?#]+)/); return m ? "@" + m[1] : url; };

  /* ---------- Partes que mudam com filtro ou busca ---------- */
  const nomesEtapas = ["Protocolado", "Aprovado na Câmara", "Atendido"];
  function etapasHTML(n) {
    const prog = (Math.max(1, n) - 1) / 2;
    return `<div class="etapas" style="--progresso: calc((100% - 18px) * ${prog})" role="img" aria-label="Etapa ${n} de 3: ${nomesEtapas[n - 1]}">
      ${nomesEtapas.map((nome, i) => `<span class="etapa${i < n ? " etapa--feita" : ""}${i === n - 1 ? " etapa--atual" : ""}" aria-hidden="true">${nome}</span>`).join("")}
    </div>`;
  }
  function pedidos(lista) {
    return lista.length ? lista.map((r) => `
      <li class="pedido">
        <div>
          <div class="pedido__topo"><span class="pedido__numero">${esc(r.numero)}</span><span class="pedido__tema">${esc(r.tema)}</span></div>
          <h3 class="pedido__assunto">${esc(r.assunto)}</h3>
          <p class="pedido__local"><strong>Onde:</strong> ${esc(r.local)}</p>
        </div>
        <div class="pedido__lado">
          ${etapasHTML(r.etapa)}
          <p class="pedido__nota">${esc(r.nota)}</p>
          ${linkSeta(r.link, "Ver no SAPL", r.numero || r.assunto)}
        </div>
      </li>`).join("") : `<li class="vazio">Nenhum pedido encontrado. Tente outro bairro ou assunto, ou escolha "Todos".</li>`;
  }
  const contagem = (n) => `${n} ${n === 1 ? "pedido" : "pedidos"}`;
  function filtros(temas, ativo) {
    return temas.map((t) => `<button type="button" class="filtro" aria-pressed="${t === ativo}">${esc(t)}</button>`).join("");
  }
  function cartilhas(lista) {
    return lista.map((c) => {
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
  const temasRequerimentos = (S) => ["Todos", ...new Set(S.requerimentos.map((r) => r.tema))];
  const temasCartilhas = (S) => { const t = [...new Set((S.cartilhas || []).map((c) => c.tema).filter(Boolean))]; return t.length > 1 ? ["Todas", ...t] : []; };

  /* ---------- Tudo o que vai para o index.html ----------
     "html": conteúdo de cada contêiner (pelo id); "texto": campos com data-campo. */
  function montar(S) {
    const html = {};

    /* Abertura e data */
    html["hero-fato"] = esc(S.fatoAbertura || "");
    html["atualizado"] = esc(data(S.atualizadoEm));

    /* Provas */
    html["provas"] = (S.provas || []).map((p) => `
    <li>
      <span class="provas__numero">${esc(p.numero)}</span>
      <span class="provas__texto">${esc(p.texto)}</span>
      ${linkSeta(p.fonte, p.fonteTexto || "Ver a fonte")}
    </li>`).join("");
    html["provas-nota"] = esc(S.provasNota || "");

    /* Sobre e bandeiras */
    html["sobre-texto"] = S.sobre.map((p) => `<p>${negrito(p)}</p>`).join("");
    html["bandeiras"] = S.bandeiras.map((b) => `<li class="bandeira"><strong>${esc(b.titulo)}</strong><span>${esc(b.texto)}</span></li>`).join("");

    /* Destaque saúde */
    const D = S.destaqueSaude;
    html["saude-titulo"] = esc(D.titulo);
    html["saude-texto"] = D.texto.map((p) => `<p>${esc(p)}</p>`).join("");
    html["saude-proximo"] = D.proximo ? `<strong>Próximo passo.</strong> ${esc(D.proximo)}` : "";
    html["saude-etapas"] = D.etapas.map((e) => `
    <li class="linha__item">
      ${e.data ? `<time class="linha__data" datetime="${esc(e.data)}">${data(e.data)}</time>` : ""}
      <h3>${esc(e.titulo)}</h3>
      <p>${esc(e.texto)}</p>
      ${linkSeta(e.link, "Ver documento", e.titulo)}
    </li>`).join("");

    /* Leis */
    const leis = S.projetos.filter((p) => p.situacao.startsWith("lei"));
    const vetados = S.projetos.filter((p) => p.situacao === "vetado");
    const tramitando = S.projetos.filter((p) => p.situacao === "tramitando");
    const extenso = ["zero", "uma", "duas", "três", "quatro", "cinco", "seis", "sete", "oito", "nove", "dez"];
    const qtd = leis.length <= 10 ? extenso[leis.length] : String(leis.length);
    html["leis-titulo"] = esc(`${qtd.charAt(0).toUpperCase() + qtd.slice(1)} ideias do mandato que viraram lei`);
    html["leis-sub"] = esc("Cada uma começou como projeto de Saulo Dantas, passou pela Câmara e hoje vale para toda Cabedelo." +
      (vetados.length === 1 ? " Um projeto foi vetado pelo Executivo e também está aqui." : vetados.length > 1 ? ` ${vetados.length} projetos foram vetados pelo Executivo e também estão aqui.` : ""));
    html["lista-leis"] = [...leis, ...tramitando, ...vetados].map((p) => {
      const vet = p.situacao === "vetado";
      const numero = vet ? "Vetado" : p.situacao === "tramitando" ? "Em tramitação" : p.lei;
      const partes = [];
      if (p.numero) partes.push(p.numero);
      if (p.situacao === "lei-veto-parcial") partes.push("Sancionada com veto parcial");
      if (p.nota) partes.push(p.nota);
      return `<li class="lei${vet ? " lei--vetado" : ""}">
      <span class="lei__numero">${esc(numero)}</span>
      <span class="lei__titulo">${esc(p.titulo)}</span>
      <span class="lei__origem">${esc(partes.join(". "))}</span>
      ${linkSeta(p.link, "Ver no SAPL", p.lei ? (/^lei/i.test(p.lei) ? p.lei : "Lei " + p.lei) : (p.numero || p.titulo))}
    </li>`;
    }).join("");

    /* Requerimentos (lista completa, filtro "Todos") */
    html["filtros"] = filtros(temasRequerimentos(S), "Todos");
    html["contagem"] = contagem(S.requerimentos.length);
    html["lista-pedidos"] = pedidos(S.requerimentos);

    /* Saulo no Seu Bairro */
    const B = S.bairro;
    html["bairro-num"] = esc(B.atendimentosTotal);
    html["bairro-num-rotulo"] = esc(B.atendimentosRotulo);
    html["bairro-locais-num"] = String(B.locais.length);
    html["bairro-texto"] = B.texto.map((p) => `<p>${esc(p)}</p>`).join("");
    html["bairro-servicos"] = B.servicos.map((s) => `<li>${esc(s)}</li>`).join("");
    html["bairro-locais"] = B.locais.map((s) => `<li>${esc(s)}</li>`).join("");
    html["bairro-agenda"] = B.agenda && B.agenda.length
      ? `<div class="agenda"><h3>Próximas edições</h3><ul>${B.agenda.map((a) => `<li><strong>${data(a.data)}, ${esc(a.local)}</strong>${a.endereco ? `. ${esc(a.endereco)}` : ""}</li>`).join("")}</ul></div>`
      : "";

    /* Cartilhas */
    html["filtros-cartilhas"] = filtros(temasCartilhas(S), "Todas");
    html["lista-cartilhas"] = cartilhas(S.cartilhas || []);

    /* Outras frentes (sem link, sem botão) */
    html["lista-frentes"] = S.frentes.map((f) => `
    <article class="frente">
      <p class="selo ${["Implantação iniciada", "Em atividade"].includes(f.situacao) ? "selo--azul" : "selo--laranja"}">${esc(f.situacao)}</p>
      <h3>${esc(f.titulo)}</h3>
      <p>${esc(f.texto)}</p>
      <ul class="marcos">${f.marcos.map((m) => `<li><time datetime="${esc(m.data)}">${data(m.data)}</time><span>${esc(m.texto)}</span></li>`).join("")}</ul>
      ${linkSeta(f.link, f.linkTexto)}
    </article>`).join("");

    /* Contatos do rodapé */
    const C = S.contato, whats = whatsDe(S), itens = [];
    if (whats) itens.push(["WhatsApp do gabinete", `<a href="https://wa.me/${whats}" target="_blank" rel="noopener">${esc(formatarFone(whats))}</a>`]);
    if (C.email) itens.push(["E-mail", `<a href="mailto:${esc(C.email)}">${esc(C.email)}</a>`]);
    if (C.instagram) itens.push(["Instagram", `<a href="${esc(C.instagram)}" target="_blank" rel="noopener">${esc(arroba(C.instagram))}</a>`]);
    if (C.facebook) itens.push(["Facebook", `<a href="${esc(C.facebook)}" target="_blank" rel="noopener">Página no Facebook</a>`]);
    if (C.youtube) itens.push(["YouTube", `<a href="${esc(C.youtube)}" target="_blank" rel="noopener">Canal no YouTube</a>`]);
    if (C.endereco) itens.push(["Gabinete", `<span class="valor">${esc(C.endereco)}</span>`]);
    if (C.horario) itens.push(["Atendimento", `<span class="valor">${esc(C.horario)}</span>`]);
    if (C.paginaCamara) itens.push(["Câmara Municipal de Cabedelo", `<a href="${esc(C.paginaCamara)}" target="_blank" rel="noopener">Página oficial do vereador</a>`]);
    html["contato-lista"] = itens.map(([r, v]) => `<li><span class="contato__rotulo">${r}</span>${v}</li>`).join("");

    /* Perguntas frequentes (cada uma abre e fecha; o texto já fica no HTML) */
    html["faq-lista"] = (S.perguntas || []).map((q, i) => `
    <details class="faq__item"${i === 0 ? " open" : ""}>
      <summary class="faq__pergunta"><h3>${esc(q.pergunta)}</h3></summary>
      <p class="faq__resposta">${esc(q.resposta)}</p>
    </details>`).join("");

    /* Campos de texto simples (data-campo) */
    const texto = {};
    ["nome", "cargo", "partido", "mandato", "frase", "chamadaSobre"].forEach((k) => { texto[k] = esc(S[k] ?? ""); });

    /* Elementos que aparecem ou somem, e links que vêm de dados.js */
    const temCartilhas = (S.cartilhas || []).length > 0;
    const estado = {
      ocultos: { "cartilhas": !temCartilhas, "form-demanda": !whats, "sem-whats": !!whats, "todos-sapl": !S.requerimentosTodosLink },
      seCartilhas: temCartilhas,
      links: { "todos-sapl": S.requerimentosTodosLink || "#", "link-camara": C.paginaCamara || "#" }
    };

    return { html, texto, estado };
  }

  /* JSON-LD FAQPage com as mesmas perguntas e respostas (gravado pelo gerar.js) */
  function faqJsonLd(S, enderecoSite) {
    const dados = {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "@id": enderecoSite + "#perguntas",
      "mainEntity": (S.perguntas || []).map((q) => ({
        "@type": "Question",
        "name": q.pergunta,
        "acceptedAnswer": { "@type": "Answer", "text": q.resposta }
      }))
    };
    /* "<" vira < para o texto nunca fechar a tag <script> por engano */
    return JSON.stringify(dados, null, 2).replace(/</g, "\\u003c");
  }

  raiz.MONTAR = { montar, faqJsonLd, pedidos, contagem, filtros, cartilhas, temasRequerimentos, temasCartilhas, whatsDe, data, esc };
})(typeof window !== "undefined" ? window : globalThis);
