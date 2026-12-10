/* =====================================================================
   gerar.js: grava no index.html o conteúdo que está em dados.js.

   Uso (dentro da pasta do site):   node gerar.js

   Rode sempre depois de editar o dados.js e antes de publicar. Assim o
   index.html já sai com todo o texto pronto (leis, pedidos, bairro etc.)
   e buscadores e robôs de IA que não rodam JavaScript leem tudo.
   Também atualiza a data <lastmod> do sitemap.xml com "atualizadoEm".
   ===================================================================== */
"use strict";
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const pasta = __dirname;
const arq = (n) => path.join(pasta, n);

/* 1. Lê dados.js e montar.js como o navegador leria */
const ctx = {};
vm.createContext(ctx);
vm.runInContext(fs.readFileSync(arq("dados.js"), "utf8") + "\n;globalThis.SITE = SITE;", ctx, { filename: "dados.js" });
vm.runInContext(fs.readFileSync(arq("montar.js"), "utf8"), ctx, { filename: "montar.js" });
const S = ctx.SITE;
const { html, texto, estado } = ctx.MONTAR.montar(S);

/* 2. Troca o conteúdo entre os marcadores <!--g:nome--> e <!--/g:nome--> */
const original = fs.readFileSync(arq("index.html"), "utf8");
let pagina = original;
const faltando = [];
function preencher(nome, conteudo) {
  const re = new RegExp(`(<!--g:${nome}-->)[\\s\\S]*?(<!--/g:${nome}-->)`, "g");
  if (!re.test(pagina)) { faltando.push(nome); return; }
  pagina = pagina.replace(re, (_, a, b) => a + conteudo + b);
}
Object.entries(html).forEach(([nome, c]) => preencher(nome, c));
Object.entries(texto).forEach(([nome, c]) => { if (pagina.includes(`<!--g:${nome}-->`)) preencher(nome, c); });
if (faltando.length) {
  console.error("Faltam marcadores no index.html para: " + faltando.join(", "));
  process.exit(1);
}

/* 3. Mostra ou esconde elementos (atributo hidden) */
function ocultar(seletorAttr, sim) {
  const re = new RegExp(`(<[a-z]+\\b[^>]*\\b${seletorAttr}[^>]*?)(\\s+hidden)?(\\s*>)`, "g");
  if (!re.test(pagina)) throw new Error("Elemento não encontrado: " + seletorAttr);
  pagina = pagina.replace(re, (_, a, _h, b) => a + (sim ? " hidden" : "") + b);
}
Object.entries(estado.ocultos).forEach(([id, sim]) => ocultar(`id="${id}"`, sim));
ocultar("data-se-cartilhas", !estado.seCartilhas);

/* 4. Links que vêm de dados.js */
Object.entries(estado.links).forEach(([id, url]) => {
  const re = new RegExp(`(<a\\b[^>]*\\bid="${id}"[^>]*?\\bhref=")[^"]*(")`);
  if (!re.test(pagina)) throw new Error("Link não encontrado: " + id);
  pagina = pagina.replace(re, (_, a, b) => a + ctx.MONTAR.esc(url) + b);
});

/* 4b. Dados estruturados das perguntas frequentes (FAQPage), com as mesmas perguntas da página */
{
  const canonico = (pagina.match(/<link rel="canonical" href="([^"]+)"/) || [])[1] || "";
  const re = /(<script type="application\/ld\+json" id="jsonld-faq">)[\s\S]*?(<\/script>)/;
  if (!re.test(pagina)) throw new Error('Falta <script type="application/ld+json" id="jsonld-faq"> no index.html');
  const json = ctx.MONTAR.faqJsonLd(S, canonico).replace(/\n/g, "\n  ");
  pagina = pagina.replace(re, (_, a, b) => a + "\n  " + json + "\n  " + b);
}

/* 5. Grava o index.html e o sitemap.xml */
if (pagina !== original) fs.writeFileSync(arq("index.html"), pagina);
let sitemapMudou = false;
if (S.atualizadoEm && fs.existsSync(arq("sitemap.xml"))) {
  const sm = fs.readFileSync(arq("sitemap.xml"), "utf8");
  const novo = sm.replace(/<lastmod>[^<]*<\/lastmod>/, `<lastmod>${S.atualizadoEm}</lastmod>`);
  if (novo !== sm) { fs.writeFileSync(arq("sitemap.xml"), novo); sitemapMudou = true; }
}

const leis = S.projetos.filter((p) => p.situacao.startsWith("lei")).length;
console.log(`index.html ${pagina !== original ? "atualizado" : "já estava em dia"}: ${leis} leis, ${S.requerimentos.length} pedidos, ${S.frentes.length} frentes, ${(S.cartilhas || []).length} cartilhas.`);
console.log(`sitemap.xml ${sitemapMudou ? "atualizado" : "já estava em dia"} (lastmod ${S.atualizadoEm}).`);
