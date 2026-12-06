/* =====================================================================
   CONTEÚDO DO SITE — edite apenas este arquivo para atualizar o site.

   Dicas:
   - Mantenha as aspas "..." e as vírgulas no fim de cada item.
   - Datas no formato "AAAA-MM-DD" (ex.: "2025-04-09").
   - Campo vazio ("") não aparece no site.
   - Depois de salvar, abra o index.html no navegador para conferir.
   ===================================================================== */

const SITE = {

  /* ---------- Dados básicos ---------- */
  nome: "Saulo Dantas",
  cargo: "Vereador de Cabedelo",
  partido: "Solidariedade",
  mandato: "2025–2028",
  frase: "Eu vou até o seu bairro, transformo o seu pedido em proposta na Câmara e cobro até sair a resposta.",
  atualizadoEm: "2026-11-29",
  fatoAbertura: "Vereador mais atuante e produtivo de Cabedelo em 2025, segundo levantamento do SAPL.",

  /* ---------- Provas (faixa de números logo abaixo da abertura) ----------
     Use só números que tenham fonte. "fonte" vira um link. */
  provas: [
    { numero: "1º", texto: "lugar no ranking de atuação parlamentar de Cabedelo em 2025", fonte: "https://politicadaparaiba.com.br/2025/12/03/saulo-dantas-e-o-vereador-mais-atuante-de-cabedelo-em-2025-aponta-sapl/", fonteTexto: "Ver a reportagem" },
    { numero: "161", texto: "proposições em 2025, o maior número entre os vereadores da cidade", fonte: "https://sapl.cabedelo.pb.leg.br/materia/pesquisar-materia?ano=2025&autoria__autor=68", fonteTexto: "Ver no SAPL" },
    { numero: "5", texto: "projetos do mandato que já viraram lei", fonte: "#leis", fonteTexto: "Ver as leis" },
    { numero: "400+", texto: "atendimentos realizados pelo Saulo no Seu Bairro", fonte: "#no-bairro", fonteTexto: "Ver detalhes" }
  ],
  // Nota exibida abaixo dos números
  provasNota: "Ranking publicado em 03/12/2025 com dados do SAPL de fevereiro a outubro: produção legislativa, presença (28 de 29 sessões), participação na Ordem do Dia e no Tema Livre. As 161 proposições são a contagem do ano inteiro de 2025 no SAPL, com projetos de lei e requerimentos, incluindo coautorias.",

  /* ---------- Contato (preencha o que tiver; vazio não aparece) ---------- */
  contato: {
    // Só números, com DDI e DDD. Ex.: "5583999999999"
    whatsapp: "5583993527602",
    email: "",
    instagram: "https://www.instagram.com/saulodantaspb",
    facebook: "https://www.facebook.com/saulodantaspb",
    youtube: "",
    endereco: "",    // Ex.: "Câmara Municipal de Cabedelo, gabinete 10"
    horario: "",     // Ex.: "Segunda a sexta, das 8h às 14h"
    paginaCamara: "https://cmcabedelo.pb.gov.br/vereador/saulo-dantas/"
  },

  /* ---------- Sobre ---------- */
  // Use **texto** para deixar em negrito.
  chamadaSobre: "O vereador mais jovem eleito em Cabedelo em 2024. O mais atuante e produtivo de 2025.",
  sobre: [
    "Saulo Dantas (Saulo Gabriel Monteiro Dantas) é vereador de Cabedelo (PB) pelo Solidariedade, no mandato 2025–2028. Resido em Cabedelo desde que nasci e hoje moro em Ponta de Campina. Comecei a empreender aos 18 anos. Sou advogado formado pela Universidade Federal da Paraíba (UFPB) e pós-graduado em Direito Ambiental pela Fundação Getúlio Vargas (FGV).",
    "Antes de chegar à Câmara, trabalhei na gestão municipal nas áreas de Cultura e Transporte. Nesse período, vi de perto como uma demanda que faz parte da rotina de um bairro pode demorar a chegar a quem tem condições de resolvê-la. Foi para encurtar essa distância que entrei na política. Em 2023, realizei a primeira **Ouvidoria Popular** no Mercado Público de Cabedelo. Já na Câmara, essa iniciativa se tornou o **Saulo no Seu Bairro**, que leva o gabinete às comunidades para ouvir os moradores, encaminhar pedidos e acompanhar as respostas.",
    "Em 2024, aos 25 anos, fui eleito o vereador mais jovem de Cabedelo. Em 2025, liderei a produção legislativa da Câmara, com **161 proposições**, entre projetos de lei e requerimentos, segundo o SAPL. Para mim, o trabalho continua depois que o pedido é protocolado. É preciso cobrar uma resposta e voltar ao morador para dizer o que avançou e o que ainda falta resolver."
  ],

  bandeiras: [
    { titulo: "Saúde perto de casa", texto: "Unidade de saúde aberta quando o trabalhador pode ir: à noite e no fim de semana." },
    { titulo: "Saulo no Seu Bairro", texto: "O gabinete na sua rua, com escuta, consulta, aferição de pressão e orientação jurídica." },
    { titulo: "Mobilidade, infraestrutura e segurança", texto: "BR-230 sinalizada, transporte que passa, calçada inteira e orla segura." },
    { titulo: "Empreendedorismo, turismo e emprego", texto: "Pequeno negócio forte e turismo gerando emprego para quem mora em Cabedelo." },
    { titulo: "Inclusão e proteção das famílias", texto: "Acessibilidade, atenção às pessoas com deficiência e neurodivergentes, e cuidado com mães e crianças." }
  ],

  /* ---------- Destaque: saúde em Intermares ---------- */
  destaqueSaude: {
    titulo: "Posto de saúde de Intermares aberto à noite e no fim de semana",
    texto: [
      "Quem trabalha o dia inteiro não consegue ir ao posto no horário comercial. Por isso, pedimos que a Unidade de Saúde da Família de Intermares funcionasse em horário estendido, com atendimento de urgência, servindo também o Poço, o Jacaré, o Recanto do Poço e a Bela Vista.",
      "Levamos a proposta à Secretaria de Saúde. Em abril de 2025, a Prefeitura abriu a unidade à noite e nos fins de semana, pelo programa Cabe Mais Saúde."
    ],
    etapas: [
      { data: "2025-02-04", titulo: "Pedido protocolado na Câmara", texto: "O Requerimento nº 27/2025 pede uma unidade de pronto atendimento em Intermares.", link: "https://sapl.cabedelo.pb.leg.br/media/sapl/public/materialegislativa/2025/10068/requer._no_027_2025_-_ver._saulo_dantas_-_implantacao_upa_intermares.pdf" },
      { data: "", titulo: "Proposta levada à Secretaria de Saúde", texto: "O mandato apresentou o projeto de horário estendido com atendimento de urgência." },
      { data: "2025-04-09", titulo: "USF de Intermares em horário ampliado", texto: "A unidade passa a atender à noite e nos fins de semana. A do Renascer III começou dois dias antes.", link: "https://pbnews.com.br/noticia/50595/usf-no-renascer-3-passa-a-funcionar-nos-fins-de-semana-e-em-horarios-noturnos" }
    ],
    proximo: "O Requerimento nº 97/2025 pede o mesmo cuidado para o Jacaré e a Oceania VI: UPA 24 horas ou atendimento ampliado na USF Oceania VI."
  },

  /* ---------- Projetos de lei ----------
     situacao: "lei" | "lei-veto-parcial" | "vetado" | "tramitando"  */
  projetos: [
    { numero: "PL 29/2025", titulo: "Alerta no Carro: Seu Filho Depende de Você", situacao: "lei", lei: "Lei 2.459/2025", link: "https://sapl.cabedelo.pb.leg.br/media/sapl/public/materialegislativa/2025/10232/ata_da_3a_sessao_ordinaria_-_18-02-2025.pdf" },
    { numero: "PL 30/2025", titulo: "Não Deixe Seu Pet no Carro", situacao: "lei", lei: "Lei 2.460/2025", link: "https://sapl.cabedelo.pb.leg.br/media/sapl/public/materialegislativa/2025/10232/ata_da_3a_sessao_ordinaria_-_18-02-2025.pdf" },
    { numero: "PL 32/2025", titulo: "Semana do Sorriso", situacao: "lei", lei: "Lei 2.461/2025", link: "https://sapl.cabedelo.pb.leg.br/media/sapl/public/materialegislativa/2025/10232/ata_da_3a_sessao_ordinaria_-_18-02-2025.pdf" },
    { numero: "PL 33/2025", titulo: "Campanha de Divulgação dos Direitos das Gestantes, Parturientes e Puérperas", situacao: "lei", lei: "Lei 2.462/2025", link: "https://sapl.cabedelo.pb.leg.br/media/sapl/public/materialegislativa/2025/10232/ata_da_3a_sessao_ordinaria_-_18-02-2025.pdf" },
    { numero: "PL 225/2025", titulo: "Semana do Turismo e Hotelaria", situacao: "lei", lei: "Lei 2.602/2025", link: "https://sapl.cabedelo.pb.leg.br/media/sapl/public/materialegislativa/2025/11679/pl_no_225_2025_-_ver._saulo_dantas_-_institui_a_semana_do_turismo_e_hotelaria_-_lei_no_2.602_2025_-_veto_parcial_mantido.pdf" }
  ],

  /* ---------- Requerimentos e indicações ----------
     Uma seleção dos pedidos de maior impacto. A lista completa fica no SAPL (link "todosLink").
     etapa: 1 = protocolado | 2 = aprovado na Câmara | 3 = atendido
     tema: "Saúde" | "Infraestrutura" | "Segurança" | "Inclusão" | "Economia e turismo"
     Quando um pedido for atendido, mude a etapa para 3 e troque a nota (ex.: "Obra concluída em 03/2026.").  */
  requerimentosTodosLink: "https://sapl.cabedelo.pb.leg.br/materia/pesquisar-materia?autoria__autor=68",
  requerimentos: [
    { numero: "REQ 27/2025", assunto: "Unidade de pronto atendimento em Intermares", local: "Intermares, Poço, Jacaré, Recanto do Poço e Bela Vista", tema: "Saúde", etapa: 3, nota: "Atendido em abril de 2025: a USF de Intermares passou a funcionar à noite e nos fins de semana, com atendimento de urgência.", link: "https://sapl.cabedelo.pb.leg.br/materia/10068" },
    { numero: "REQ 97/2025", assunto: "UPA 24 horas ou atendimento noturno na USF Oceania VI", local: "Oceania VI e Jacaré", tema: "Saúde", etapa: 2, nota: "Aprovado pela Câmara. Aguardando o Executivo colocar em prática.", link: "https://sapl.cabedelo.pb.leg.br/materia/10189" },
    { numero: "REQ 98/2025", assunto: "Programa Remédio em Casa: entrega de medicamentos em domicílio", local: "Todo o município", tema: "Saúde", etapa: 2, nota: "Aprovado pela Câmara. Aguardando o Executivo colocar em prática.", link: "https://sapl.cabedelo.pb.leg.br/materia/10190" },
    { numero: "REQ 573/2025", assunto: "Sala Lilás no Hospital Municipal para acolher mulheres vítimas de violência", local: "Hospital Municipal de Cabedelo", tema: "Saúde", etapa: 2, nota: "Aprovado pela Câmara. Aguardando o Executivo colocar em prática.", link: "https://sapl.cabedelo.pb.leg.br/materia/10898" },
    { numero: "REQ 735/2025", assunto: "Mutirão de neuropediatria para crianças atípicas", local: "Todo o município", tema: "Saúde", etapa: 2, nota: "Aprovado pela Câmara. Aguardando o Executivo colocar em prática.", link: "https://sapl.cabedelo.pb.leg.br/materia/11164" },
    { numero: "REQ 55/2025", assunto: "Pavimentação e drenagem da Rua Santa Ana", local: "Oceania VI", tema: "Infraestrutura", etapa: 2, nota: "Aprovado pela Câmara. Aguardando o Executivo colocar em prática.", link: "https://sapl.cabedelo.pb.leg.br/materia/10132" },
    { numero: "REQ 477/2025", assunto: "Pavimentação da Rua Apicum, acesso à Creche Municipal Tarik Anthony", local: "Portal do Poço", tema: "Infraestrutura", etapa: 2, nota: "Aprovado pela Câmara. Aguardando o Executivo colocar em prática.", link: "https://sapl.cabedelo.pb.leg.br/materia/10778" },
    { numero: "REQ 720/2025", assunto: "Calçamento da Rua Santa Maria Madalena", local: "Jacaré", tema: "Infraestrutura", etapa: 2, nota: "Aprovado pela Câmara. Aguardando o Executivo colocar em prática.", link: "https://sapl.cabedelo.pb.leg.br/materia/11150" },
    { numero: "REQ 842/2025", assunto: "Esgotamento sanitário na Rua Duque de Caxias, na área do Villa do Porto", local: "Vila São João", tema: "Infraestrutura", etapa: 2, nota: "Aprovado pela Câmara. Aguardando o Executivo colocar em prática.", link: "https://sapl.cabedelo.pb.leg.br/materia/11356" },
    { numero: "REQ 681/2026", assunto: "Drenagem e pavimentação da Rua Débora Borges Xavier", local: "Camalaú", tema: "Infraestrutura", etapa: 2, nota: "Aprovado pela Câmara. Aguardando o Executivo colocar em prática.", link: "https://sapl.cabedelo.pb.leg.br/materia/12545" },
    { numero: "REQ 793/2025", assunto: "Reforço do patrulhamento ostensivo", local: "Intermares", tema: "Segurança", etapa: 2, nota: "Aprovado pela Câmara. Aguardando o Executivo colocar em prática.", link: "https://sapl.cabedelo.pb.leg.br/materia/11230" },
    { numero: "IND 79/2026", assunto: "Isenção de IPTU para policiais civis e militares que moram em Cabedelo", local: "Todo o município", tema: "Segurança", etapa: 2, nota: "Aprovada pela Câmara. Aguardando o Executivo enviar o projeto de lei.", link: "https://sapl.cabedelo.pb.leg.br/materia/12636" },
    { numero: "REQ 259/2025", assunto: "Cadeiras anfíbias nos postos de salva-vidas, para pessoas com deficiência entrarem no mar", local: "Praias de Cabedelo", tema: "Inclusão", etapa: 2, nota: "Aprovado pela Câmara. Aguardando o Executivo colocar em prática.", link: "https://sapl.cabedelo.pb.leg.br/materia/10382" },
    { numero: "REQ 518/2026", assunto: "Protetores auriculares para crianças com autismo na rede municipal", local: "Escolas municipais", tema: "Inclusão", etapa: 2, nota: "Aprovado pela Câmara. Aguardando o Executivo colocar em prática.", link: "https://sapl.cabedelo.pb.leg.br/materia/12284" },
    { numero: "REQ 142/2025", assunto: "Feira Móvel do Produtor percorrendo os bairros", local: "Bairros de Cabedelo", tema: "Economia e turismo", etapa: 2, nota: "Aprovado pela Câmara. Aguardando o Executivo colocar em prática.", link: "https://sapl.cabedelo.pb.leg.br/materia/10236" },
    { numero: "REQ 497/2026", assunto: "Restauração e conservação da Fortaleza de Santa Catarina", local: "Fortaleza de Santa Catarina", tema: "Economia e turismo", etapa: 2, nota: "Aprovado pela Câmara. Aguardando o Executivo colocar em prática.", link: "https://sapl.cabedelo.pb.leg.br/materia/12239" }
  ],

  /* ---------- Saulo no Seu Bairro ---------- */
  bairro: {
    atendimentosTotal: "Mais de 400",   // total de atendimentos do Saulo no Seu Bairro
    atendimentosRotulo: "atendimentos realizados",
    texto: [
      "Começou como Ouvidoria Popular em 26 de agosto de 2023, no Mercado Público de Cabedelo, antes do mandato. A ideia era ouvir os moradores e registrar o que cada comunidade precisa.",
      "Desde 4 de maio de 2025 virou gabinete itinerante, com o nome Saulo no Seu Bairro. A equipe recebe sugestões e reclamações, orienta os moradores e encaminha cada pedido ao órgão responsável. Depois, acompanha a resposta: o morador pode procurar o gabinete para saber o que foi feito."
    ],
    servicos: ["Registro de demandas do bairro", "Consultas médicas", "Aferição de pressão arterial", "Teste de glicemia", "Orientação jurídica"],
    locais: ["Intermares", "Mercado Público", "Oceania VI", "Jacaré", "Centro"],
    // Próximas edições. Ex.: { data: "2026-12-06", local: "Poço", endereco: "Praça do Poço, 8h às 12h" }
    agenda: []
  },

  /* ---------- Cartilhas ----------
     Como adicionar uma cartilha:
     1. Coloque o PDF na pasta "cartilhas" (ex.: cartilhas/direitos-da-gestante.pdf).
     2. Opcional: coloque a capa (JPG ou PNG) na mesma pasta. Sem capa, o site desenha uma capa azul com o título.
     3. Copie o modelo abaixo para dentro dos colchetes [ ], tire as duas barras // e preencha.
     A seção "Cartilhas" e o link no menu só aparecem quando houver pelo menos uma.

     Modelo:
     { titulo: "Direitos da Gestante", tema: "Saúde", descricao: "O que a lei garante no pré-natal, no parto e depois do parto.", arquivo: "cartilhas/direitos-da-gestante.pdf", capa: "cartilhas/direitos-da-gestante.jpg", tamanho: "1,2 MB", data: "2026-11" },
  */
  cartilhas: [
  ],

  /* ---------- Outras frentes de trabalho ---------- */
  frentes: [
    {
      titulo: "Ciclofaixa na orla de Intermares",
      situacao: "Implantação iniciada",
      texto: "Em 2025, o mandato propôs uma ciclofaixa na Avenida Oceano Atlântico e mostrou em vídeo como ela funcionaria. Em novembro de 2026, registramos no local o início da implantação pela Prefeitura.",
      marcos: [{ data: "2025", texto: "Proposta apresentada" }, { data: "2026-11", texto: "Prefeitura inicia a implantação" }],
      link: "", linkTexto: "Ver o vídeo da proposta" // cole aqui o link do vídeo
    },
    {
      titulo: "Frente Parlamentar de Empreendedorismo, Turismo e Desenvolvimento Econômico",
      situacao: "Em atividade",
      texto: "Reúne poder público, entidades e setor produtivo para discutir apoio aos pequenos negócios, ao turismo e à geração de emprego e renda. Saulo propôs a Frente e a preside.",
      marcos: [{ data: "2025-04-10", texto: "Lançamento em sessão especial" }, { data: "2026-10-28", texto: "Nova constituição por ato da Presidência" }],
      link: "https://sapl.cabedelo.pb.leg.br/media/sapl/public/materialegislativa/2025/10307/requer._no_184_2025_-_ver._saulo_dantas_-_sessao_especial_frente_parlamentar.pdf", linkTexto: "Ver o requerimento"
    },
    {
      titulo: "Fiscalização das obras da BR-230",
      situacao: "Acompanhamento",
      texto: "O mandato acompanha as obras no trecho de Cabedelo e cobra do DNIT sinalização dos desvios, aviso prévio das intervenções e divulgação do cronograma.",
      marcos: [{ data: "2025-08-14", texto: "Audiência na Câmara sobre os transtornos da obra" }],
      link: "https://sapl.cabedelo.pb.leg.br/media/sapl/public/materialegislativa/2025/10884/ata_da_10a_sessao_especial_-_14-08-2025.pdf", linkTexto: "Ver a ata da audiência"
    }
  ]
};
