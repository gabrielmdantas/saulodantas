# Site do mandato: Saulo Dantas

## O que tem nesta pasta

| Arquivo | Para que serve | Precisa editar? |
|---|---|---|
| `dados.js` | **Todo o conteúdo do site**: textos, leis, requerimentos, contatos | Sim, é aqui que você atualiza |
| `index.html` | Estrutura da página. O conteúdo entre `<!--g:...-->` e `<!--/g:...-->` é preenchido pelo `gerar.js` | Raramente, e nunca entre esses marcadores |
| `gerar.js` | Grava no `index.html` o conteúdo do `dados.js` e atualiza a data do `sitemap.xml` | Não, só rodar (`node gerar.js`) |
| `montar.js` | Monta o HTML de cada parte (usado pelo `gerar.js` e pelo `script.js`) | Não |
| `estilo.css` | Cores e visual (as cores ficam no topo do arquivo) | Só para mudar o visual |
| `script.js` | Filtros, busca, formulário de demanda e menu no navegador | Não |
| `404.html` | Página mostrada quando alguém abre um endereço que não existe | Não |
| `sitemap.xml` | Lista de páginas para o Google (a data é atualizada pelo `gerar.js`) | Não |
| `img/` | Fotos otimizadas (JPG e WebP), logo (branca e azul) e ícone da aba | Quando trocar fotos |
| `cartilhas/` | PDFs (e capas) das cartilhas | Quando publicar uma cartilha |
| `Fotos de saulo/` | Fotos originais (pesadas). **Não sobem para o site** | Não |

## Como atualizar o conteúdo

1. Abra `dados.js` no Bloco de Notas (ou no VS Code, que é gratuito).
2. Altere o que precisar. Exemplos:
   - **Novo requerimento:** copie uma linha da lista `requerimentos`, cole abaixo e troque número, assunto, local, tema, etapa e link.
   - **Requerimento atendido:** mude `etapa: 1` para `etapa: 3` e troque a `nota`.
   - **Nova lei:** copie uma linha da lista `projetos` e use `situacao: "lei"`.
   - **Próxima edição do Saulo no Seu Bairro:** preencha `agenda`, por exemplo:
     `agenda: [ { data: "2026-12-06", local: "Poço", endereco: "Praça do Poço, das 8h às 12h" } ]`
3. Salve e, dentro da pasta do site, rode:
   ```
   node gerar.js
   ```
   Ele grava o conteúdo novo dentro do `index.html` e atualiza a data do `sitemap.xml`. **Sempre rode antes de publicar.** Sem isso, quem visita o site vê o conteúdo novo, mas buscadores e robôs de IA que não rodam JavaScript continuam lendo o antigo.
4. Abra o `index.html` no navegador para conferir.
5. Publique de novo (veja abaixo).

Cuidados: mantenha as aspas `"..."` e a vírgula no fim de cada item. Se o `gerar.js` mostrar um erro ou a página ficar em branco, quase sempre é uma vírgula ou aspa faltando no `dados.js`.

### Fotos novas
Toda foto JPG da pasta `img` tem uma versão `.webp` (mais leve), que o site usa nos navegadores compatíveis. Ao trocar ou acrescentar uma foto, gere também a versão `.webp` (qualidade 80) com o mesmo nome. Pelo Claude Code, peça "gere a versão WebP da foto nova".

### Números da faixa verde (provas)
Ficam em `provas` e `provasNota`, no `dados.js`. Use só números com fonte. O "161 proposições em 2025" foi conferido na API pública do SAPL em 22/11/2026 e inclui coautorias. Se atualizar o número, confira de novo no SAPL.

### Cartilhas
1. Coloque o PDF na pasta `cartilhas` (ex.: `cartilhas/direitos-da-gestante.pdf`). Use nomes sem espaço e sem acento.
2. Opcional: coloque também uma capa em JPG ou PNG. Sem capa, o site desenha uma capa azul com o título.
3. No `dados.js`, em `cartilhas`, copie a linha "Modelo", cole entre os colchetes `[ ]` e preencha título, tema, descrição, arquivo, capa, tamanho e data.

A seção "Cartilhas" e o link no menu só aparecem quando houver pelo menos uma. Com dois temas ou mais, aparecem botões para filtrar por tema. Ao publicar, envie a pasta `cartilhas` junto com o resto do site.

### Formulário de demanda
Aparece sozinho quando `contato.whatsapp` estiver preenchido. Ele monta a mensagem com nome, bairro e pedido, e abre o WhatsApp do gabinete. Nenhum dado fica guardado no site.

### Etapas dos requerimentos
- `etapa: 1`: protocolado
- `etapa: 2`: aprovado na Câmara
- `etapa: 3`: atendido

## Onde o site está publicado

- **Endereço:** https://gabrielmdantas.github.io/saulodantas/
- **Hospedagem:** GitHub Pages, gratuita, na conta `gabrielmdantas`.
- **Repositório:** https://github.com/gabrielmdantas/saulodantas (cada alteração fica guardada no histórico).

As pastas `Fotos de saulo` e `Referência` ficam só no computador. Elas estão no `.gitignore` e não vão para a internet.

## Como atualizar o site no ar

Depois de editar o `dados.js` (ou qualquer outro arquivo), rode o `gerar.js` e envie as mudanças. O site se atualiza sozinho em 1 ou 2 minutos.

**Pelo Claude Code:** peça "publique as alterações do site". O Claude roda o `node gerar.js` antes do commit.

**Pelo terminal**, dentro da pasta do site:

```
node gerar.js
git add -A
git commit -m "Descreva aqui o que mudou"
git push
```

**Pelo navegador:** abra o repositório no GitHub, clique no arquivo (ex.: `dados.js`), clique no lápis para editar e depois em *Commit changes*. Atenção: por esse caminho o `gerar.js` não roda, então o `index.html` fica desatualizado para os buscadores até a próxima publicação feita pelo computador.

## Domínio próprio (opcional, pago)
Um endereço como `saulodantas.com.br` custa cerca de R$ 40 por ano no registro.br. A hospedagem continua gratuita: basta configurar o domínio em *Settings > Pages* do repositório e apontar o DNS para o GitHub.

## Observação
Em ano eleitoral, a legislação impõe limites à divulgação de atos de mandato. Revise o conteúdo do site antes do período de campanha.
