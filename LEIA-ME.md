# Site do mandato: Saulo Dantas

## O que tem nesta pasta

| Arquivo | Para que serve | Precisa editar? |
|---|---|---|
| `dados.js` | **Todo o conteúdo do site**: textos, leis, requerimentos, contatos | Sim, é aqui que você atualiza |
| `index.html` | Estrutura da página | Raramente |
| `estilo.css` | Cores e visual (as cores ficam no topo do arquivo) | Só para mudar o visual |
| `script.js` | Monta a página a partir do `dados.js` | Não |
| `img/` | Fotos otimizadas, logo (branca e azul) e ícone da aba | Quando trocar fotos |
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
3. Salve e abra o `index.html` no navegador para conferir.
4. Publique de novo (veja abaixo).

Cuidados: mantenha as aspas `"..."` e a vírgula no fim de cada item. Se a página ficar em branco, quase sempre é uma vírgula ou aspa faltando no `dados.js`.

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

## Como publicar de graça

### Opção 1: Netlify Drop (a mais simples)
1. Crie uma conta gratuita em netlify.com.
2. Monte uma pasta só com: `index.html`, `estilo.css`, `script.js`, `dados.js` e as pastas `img` e `cartilhas`.
3. Acesse app.netlify.com/drop e arraste essa pasta para a página.
4. Em segundos o site fica no ar, num endereço como `saulodantas.netlify.app`. Dá para trocar o nome em *Site configuration > Change site name*.
5. Para atualizar, entre no site no painel, vá em *Deploys* e arraste a pasta de novo.

### Opção 2: GitHub Pages
Gratuito e com histórico de cada alteração. Precisa de uma conta no GitHub e de um pouco mais de configuração. Eu posso fazer essa configuração para você.

### Domínio próprio (opcional, pago)
Um endereço como `saulodantas.com.br` custa cerca de R$ 40 por ano no registro.br. A hospedagem continua gratuita: basta apontar o domínio para a Netlify.

## Observação
Em ano eleitoral, a legislação impõe limites à divulgação de atos de mandato. Revise o conteúdo do site antes do período de campanha.
