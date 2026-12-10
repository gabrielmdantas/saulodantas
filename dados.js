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
  atualizadoEm: "2026-12-07",
  fatoAbertura: "Vereador mais atuante e produtivo de Cabedelo em 2025, segundo levantamento do SAPL.",

  /* ---------- Provas (faixa de números logo abaixo da abertura) ----------
     Use só números que tenham fonte. "fonte" vira um link. */
  provas: [
    { numero: "1º", texto: "lugar no ranking de atuação parlamentar de Cabedelo em 2025", fonte: "https://politicadaparaiba.com.br/2025/12/03/saulo-dantas-e-o-vereador-mais-atuante-de-cabedelo-em-2025-aponta-sapl/", fonteTexto: "Ver a reportagem" },
    { numero: "161", texto: "proposições em 2025, o maior número entre os vereadores da cidade", fonte: "https://sapl.cabedelo.pb.leg.br/materia/pesquisar-materia?ano=2025&autoria__autor=68", fonteTexto: "Ver no SAPL" },
    { numero: "53", texto: "projetos do mandato que já viraram lei", fonte: "#leis", fonteTexto: "Ver as leis" },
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
    "Sou Saulo Dantas (Saulo Gabriel Monteiro Dantas), vereador de Cabedelo (PB) pelo Solidariedade, no mandato 2025–2028. Resido em Cabedelo desde que nasci e hoje moro em Ponta de Campina. Comecei a empreender aos 18 anos. Sou advogado formado pela Universidade Federal da Paraíba (UFPB) e pós-graduado em Direito Ambiental pela Fundação Getúlio Vargas (FGV).",
    "Antes de chegar à Câmara, fui secretário adjunto de Cultura e, depois, de Transporte de Cabedelo. Nesse período, vi de perto como uma demanda que faz parte da rotina de um bairro pode demorar a chegar a quem tem condições de resolvê-la. Foi para encurtar essa distância que entrei na política. Em 2023, realizei a primeira **Ouvidoria Popular** no Mercado Público de Cabedelo. Já na Câmara, essa iniciativa se tornou o **Saulo no Seu Bairro**, que leva o gabinete às comunidades para ouvir os moradores, encaminhar pedidos e acompanhar as respostas.",
    "Em 2024, aos 25 anos, fui eleito o vereador mais jovem de Cabedelo. Em 2025, liderei a produção legislativa da Câmara, com **161 proposições**, entre projetos de lei e requerimentos, segundo o SAPL. Em 2026, a convite do prefeito, me licenciei do mandato para assumir a Secretaria de Meio Ambiente de Cabedelo, de janeiro a junho, e depois voltei à Câmara. Para mim, o trabalho continua depois que o pedido é protocolado. É preciso cobrar uma resposta e voltar ao morador para dizer o que avançou e o que ainda falta resolver."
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
     Conferido no SAPL em 06/12/2026: 53 leis de autoria de Saulo Dantas (30 em 2025, 23 em 2026), 7 com veto parcial.
     situacao: "lei" | "lei-veto-parcial" | "vetado" | "tramitando"  */
  projetos: [
    { numero: "", titulo: "Campanha Permanente de Combate ao Racismo", situacao: "lei", lei: "Lei 2.745/2026", link: "https://sapl.cabedelo.pb.leg.br/media/sapl/public/normajuridica/2026/4366/lei_no_2.745_2026_-_ver._saulo_dantas_-_campanha_permanente_combate_ao_racismo.pdf" },
    { numero: "", titulo: "Semana de Incentivo à Doação de Cabelos para Pessoas em Tratamento de Câncer", situacao: "lei", lei: "Lei 2.739/2026", link: "https://sapl.cabedelo.pb.leg.br/media/sapl/public/normajuridica/2026/4350/lei_no_2.739_2026_-_ver._saulo_dantas_-_semana_incentivo_doacao_cabelos_pessoas_carentes_cancer.pdf" },
    { numero: "PL 148/2026", titulo: "Campanha Orla Segura para Mulheres", situacao: "lei", lei: "Lei 2.727/2026", link: "https://sapl.cabedelo.pb.leg.br/media/sapl/public/normajuridica/2026/4338/lei_no_2.727_2026_-_ver._saulo_dantas_-_campanha_orla_segura_para_mulheres.pdf" },
    { numero: "", titulo: "Semana da Criatividade e Inovação", situacao: "lei", lei: "Lei 2.722/2026", link: "https://sapl.cabedelo.pb.leg.br/media/sapl/public/normajuridica/2026/4333/lei_no_2.722_2026_-_ver._saulo_dantas_-_semana_criatividade_e_inovacao.pdf" },
    { numero: "", titulo: "Campanha Permanente de Combate ao Racismo nas Escolas", situacao: "lei", lei: "Lei 2.721/2026", link: "https://sapl.cabedelo.pb.leg.br/media/sapl/public/normajuridica/2026/4332/lei_no_2.721_2026_-_ver._saulo_dantas_-_campanha_combate_racismo_escolas.pdf" },
    { numero: "", titulo: "Dia D de Combate à Sífilis", situacao: "lei", lei: "Lei 2.720/2026", link: "https://sapl.cabedelo.pb.leg.br/media/sapl/public/normajuridica/2026/4331/lei_no_2.720_2026_-_ver._saulo_dantas_-_dia_d_combate_a_sifilis.pdf" },
    { numero: "", titulo: "Dia Municipal de Combate à Poluição dos Oceanos e Limpeza das Praias", situacao: "lei", lei: "Lei 2.719/2026", link: "https://sapl.cabedelo.pb.leg.br/media/sapl/public/normajuridica/2026/4330/lei_no_2.719_2026_-_ver._saulo_dantas_-_dia_combate_poluicao_oceanos_e_praias.pdf" },
    { numero: "PLs 14/2025 e 28/2025", titulo: "Campanha Março Vermelho", situacao: "lei", lei: "Lei 2.714/2026", link: "https://sapl.cabedelo.pb.leg.br/media/sapl/public/normajuridica/2026/4319/lei_no_2.714_2026_-_ver._saulo_dantas_-_campanha_marco_vermelho.pdf" },
    { numero: "PL 306/2025", titulo: "Campanha Maturidade Saudável 50+", situacao: "lei", lei: "Lei 2.655/2026", link: "https://sapl.cabedelo.pb.leg.br/media/sapl/public/normajuridica/2026/4225/lei_no_2.655_2026_-_do_ver._saulo_dantas_-_campanha_maturidade_saudavel_50.pdf" },
    { numero: "PL 309/2025", titulo: "Campanha de Acessibilidade e Inclusão de Pessoas com Deficiência", situacao: "lei", lei: "Lei 2.654/2026", link: "https://sapl.cabedelo.pb.leg.br/media/sapl/public/normajuridica/2026/4234/lei_no_2.654_2026_-_do_ver._saulo_dantas_-_campanha_acessibilidade_e_inclusao_pessoas_deficiencia.pdf" },
    { numero: "PL 308/2025", titulo: "Campanha do Dia Nacional da Alimentação na Escola", situacao: "lei", lei: "Lei 2.653/2026", link: "https://sapl.cabedelo.pb.leg.br/media/sapl/public/normajuridica/2026/4233/lei_no_2.653_2026_-_do_ver._saulo_dantas_-_campanha_dia_alimentacao_na_escola.pdf" },
    { numero: "PL 310/2025", titulo: "Campanha do Dia do Servidor Público", situacao: "lei", lei: "Lei 2.648/2026", link: "https://sapl.cabedelo.pb.leg.br/media/sapl/public/normajuridica/2026/4228/lei_no_2.648_2026_-_do_ver._saulo_dantas_-_campanha_educativa_dia_servidor_publico.pdf" },
    { numero: "PL 304/2025", titulo: "Campanha Leitor do Futuro", situacao: "lei", lei: "Lei 2.647/2026", link: "https://sapl.cabedelo.pb.leg.br/media/sapl/public/normajuridica/2026/4227/lei_no_2.647_2026_-_do_ver._saulo_dantas_-_campanha_leitor_do_futuro.pdf" },
    { numero: "PL 305/2025", titulo: "Campanha de Apoio às Famílias de Crianças Atípicas", situacao: "lei", lei: "Lei 2.646/2026", link: "https://sapl.cabedelo.pb.leg.br/media/sapl/public/normajuridica/2026/4226/lei_no_2.646_2026_-_do_ver._saulo_dantas_-_campanha_apoio_familias_criancas_atipicas.pdf" },
    { numero: "PL 303/2025", titulo: "Campanha sobre a Qualidade da Água dos Reservatórios das Escolas e Creches", situacao: "lei", lei: "Lei 2.645/2026", link: "https://sapl.cabedelo.pb.leg.br/media/sapl/public/normajuridica/2026/4240/lei_no_2.645_2026_-_do_ver._saulo_dantas_-_campanha_conscientizaco_qualidade_da_agua_reservatorios_escolas.pdf" },
    { numero: "PL 307/2025", titulo: "Campanha de Saúde Mental para Pais e Cuidadores de Pessoas com Deficiência", situacao: "lei", lei: "Lei 2.644/2026", link: "https://sapl.cabedelo.pb.leg.br/media/sapl/public/normajuridica/2026/4239/lei_no_2.644_2026_-_do_ver._saulo_dantas_-_campanha_saude_metal_prevencao_ao_suicidio.pdf" },
    { numero: "PL 302/2025", titulo: "Campanha de Promoção da Arte Urbana do Grafite", situacao: "lei", lei: "Lei 2.643/2026", link: "https://sapl.cabedelo.pb.leg.br/media/sapl/public/normajuridica/2026/4238/lei_no_2.643_2026_-_do_ver._saulo_dantas_-_institui_a_campanha_de_promocao_da_arte_do_grafite.pdf" },
    { numero: "PL 262/2025", titulo: "Campanha Permanente de Combate à Drogadição", situacao: "lei-veto-parcial", lei: "Lei 2.634/2026", link: "https://sapl.cabedelo.pb.leg.br/media/sapl/public/normajuridica/2026/4216/lei_no_2.634_2026_-_do_ver._saulo_dantas_-_campanha_permanente_de_conscientizacao_e_combate_a_drogatizacao-_veto_parcial__tramitacao.pdf" },
    { numero: "PL 270/2025", titulo: "Selo Cliente Seguro", situacao: "lei-veto-parcial", lei: "Lei 2.618/2026", link: "https://sapl.cabedelo.pb.leg.br/media/sapl/public/normajuridica/2026/4196/lei_no_2.618_2026_-_do_ver._saulo_dantas_-_institui_o_selo_cliente_seguro_-_veto_parcial.pdf" },
    { numero: "PL 269/2025", titulo: "Campanha Colo de Mãe", situacao: "lei-veto-parcial", lei: "Lei 2.617/2026", link: "https://sapl.cabedelo.pb.leg.br/media/sapl/public/normajuridica/2026/4195/lei_no_2.617_2026_-_do_ver._saulo_dantas_-_institui_a_campanha_colo_de_mae_-_veto_parcial.pdf" },
    { numero: "PL 255/2025", titulo: "Placas informativas sobre a cobrança de couvert artístico", situacao: "lei", lei: "Lei 2.609/2026", link: "https://sapl.cabedelo.pb.leg.br/media/sapl/public/normajuridica/2026/4189/lei_no_2.609_2026_-_do_ver._saulo_dantas_-_obrigatoriedade_de_afixacao_de_placas_informativas_cobranca_de_couvert_artistico.pdf" },
    { numero: "PL 209/2025", titulo: "Paraciclos em estabelecimentos comerciais", situacao: "lei", lei: "Lei 2.606/2026", link: "https://sapl.cabedelo.pb.leg.br/media/sapl/public/normajuridica/2026/4186/lei_no_2.606_2026_-_do_ver._saulo_dantas_-__obrigatoriedade_de_instalacao_de_paraciclos_em_estabelecimentos_comerciais.pdf" },
    { numero: "PL 247/2025", titulo: "Adesivos de garantia nas bombas de combustível", situacao: "lei", lei: "Lei 2.603/2026", link: "https://sapl.cabedelo.pb.leg.br/media/sapl/public/normajuridica/2026/4183/lei_no_2.603_2026_-_do_ver._saulo_dantas_-_obrigatoriedade_de_fixacao_de_adesivos_bombas_medidoras_de_combustiveis.pdf" },
    { numero: "PL 225/2025", titulo: "Semana do Turismo e Hotelaria", situacao: "lei-veto-parcial", lei: "Lei 2.602/2025", link: "https://sapl.cabedelo.pb.leg.br/media/sapl/public/normajuridica/2025/4182/lei_no_2.602_2025_-_do_ver._saulo_dantas_-_institui_a_semana_municipal_do_turismo_e_hotelaria_veto_parcial_em_tramitacao.pdf" },
    { numero: "PL 234/2025", titulo: "Semana de Conscientização sobre Reciclagem", situacao: "lei-veto-parcial", lei: "Lei 2.600/2025", link: "https://sapl.cabedelo.pb.leg.br/media/sapl/public/normajuridica/2025/4180/lei_no_2.600_2025-_do_ver._saulo_dantas_-_institui_a_semana_municipal_de_conscientizacao_sobre_reciclagem_veto_parcial_em_tramitacao.pdf" },
    { numero: "PL 235/2025", titulo: "Divulgação da Autorização Eletrônica de Doação de Órgãos", situacao: "lei-veto-parcial", lei: "Lei 2.599/2025", link: "https://sapl.cabedelo.pb.leg.br/media/sapl/public/normajuridica/2025/4179/lei_no_2.599_2025_-_do_ver._saulo_dantas_-_divulgacao_da_autorizacao_eletronica_de_doacao_de_orgaos_veto_parcial_em_tramitacao.pdf" },
    { numero: "PL 226/2025", titulo: "Selo de Inovação e Modernização Empresarial", situacao: "lei", lei: "Lei 2.597/2025", link: "https://sapl.cabedelo.pb.leg.br/media/sapl/public/normajuridica/2025/4177/lei_no_2.597_2025_-_do_ver._saulo_dantas_-_institui_o_selo_de_inovacao_e_modernizacao_empresarial_no_municipio.pdf" },
    { numero: "PL 227/2025", titulo: "Selo Verde", situacao: "lei", lei: "Lei 2.596/2025", link: "https://sapl.cabedelo.pb.leg.br/media/sapl/public/normajuridica/2025/4176/lei_no_2.596_2025-_ver._saulo_dantas_-_institui_o_selo_verde.pdf" },
    { numero: "", titulo: "Semana de Combate ao Sub-Registro Civil e Acesso à Documentação Básica", situacao: "lei", lei: "Lei 2.595/2025", link: "https://sapl.cabedelo.pb.leg.br/media/sapl/public/normajuridica/2025/4175/lei_no_2.595_2025_-_do_ver._saulo_dantas_-_institui_no_calendario_oficial_de_eventos_a_semana_municipal_de_mobilizacao_e_combate_erradicacao_sub-registro_civil.pdf" },
    { numero: "PL 224/2025", titulo: "Campanha Gesto Não Verbal em Três Etapas, contra a violência contra a mulher", situacao: "lei", lei: "Lei 2.594/2025", link: "https://sapl.cabedelo.pb.leg.br/media/sapl/public/normajuridica/2025/4174/lei_no_2.594_2025_-_do_ver._saulo_dantas_-_institui_a_campanha_gesto_nao_verbal_em_tres_etapas.pdf" },
    { numero: "PL 248/2025", titulo: "Campanha de Prevenção ao Câncer de Pele", situacao: "lei", lei: "Lei 2.592/2025", link: "https://sapl.cabedelo.pb.leg.br/media/sapl/public/normajuridica/2025/4172/lei_no_2.592_2025-_do_ver._saulo_dantas_-_institui_a_campanha_municipal_de_conscientizacao_e_prevencao_ao_cancer_de_pele.pdf" },
    { numero: "", titulo: "Campanha de Capacitação em Primeiros Socorros na Orla", situacao: "lei-veto-parcial", lei: "Lei 2.588/2025", link: "https://sapl.cabedelo.pb.leg.br/media/sapl/public/normajuridica/2025/4142/lei_no_2.588_-_ver._saulo_dantas_-_campanha_incentivo_capacitacao_primeiros_socorros_orla_veto_parcial.pdf" },
    { numero: "PL 217/2025", titulo: "Dia do Influenciador Digital", situacao: "lei", lei: "Lei 2.581/2025", link: "https://sapl.cabedelo.pb.leg.br/media/sapl/public/normajuridica/2025/4135/lei_no_2.581_-_ver._saulo_dantas_-_dia_influenciador_digital.pdf" },
    { numero: "PL 210/2025", titulo: "Vagas para pessoas com fibromialgia em estacionamentos privados", situacao: "lei", lei: "Lei 2.577/2025", link: "https://sapl.cabedelo.pb.leg.br/media/sapl/public/normajuridica/2025/4131/lei_no_2.577_-_ver._saulo_dantas_-_reserva_vagas_pessoas_fibromialgia_estacionamentos_privados.pdf" },
    { numero: "PL 198/2025", titulo: "Reconhecimento do parto humanizado", situacao: "lei", lei: "Lei 2.567/2025", link: "https://sapl.cabedelo.pb.leg.br/media/sapl/public/normajuridica/2025/4120/lei_no_2.567_2025-_ver._saulo_dantas_-_reconhece_parto_humanizado.pdf" },
    { numero: "PL 204/2025", titulo: "Dia de Combate ao Abuso, à Violência e à Adultização de Crianças e Adolescentes", situacao: "lei", lei: "Lei 2.565/2025", link: "https://sapl.cabedelo.pb.leg.br/media/sapl/public/normajuridica/2025/4118/lei_no_2.565_2025-ver._saulo_dantas_-_dia_combate_abuso_violencia_adultizacao_criancas.pdf" },
    { numero: "PL 199/2025", titulo: "Semana do Conselheiro Tutelar", situacao: "lei", lei: "Lei 2.564/2025", link: "https://sapl.cabedelo.pb.leg.br/media/sapl/public/normajuridica/2025/4117/lei_no_2.564_2025-_ver._saulo_dantas-_semana_conselheiro_tutelar.pdf" },
    { numero: "PL 147/2025", titulo: "Semana de Luta da População em Situação de Rua", situacao: "lei", lei: "Lei 2.561/2025", link: "https://sapl.cabedelo.pb.leg.br/media/sapl/public/normajuridica/2025/4110/lei_no_2.561_2025-_semana_municipal_de_luta_da_populacao_em_situacao_de_rua.pdf" },
    { numero: "PL 174/2025", titulo: "Igreja Matriz Sagrado Coração de Jesus como Patrimônio Histórico e Religioso", situacao: "lei", lei: "Lei 2.554/2025", link: "https://sapl.cabedelo.pb.leg.br/media/sapl/public/normajuridica/2025/4107/lei_no_2.554_2025-_patrimonio_historico_e_religioso_igreja_sagrado_coracao_de_jesus.pdf" },
    { numero: "PL 178/2025", titulo: "Campanha Cidade Limpa", situacao: "lei", lei: "Lei 2.548/2025", link: "https://sapl.cabedelo.pb.leg.br/media/sapl/public/normajuridica/2025/4101/lei_no_2.548_2025-_campanha_cidade_limpa.pdf" },
    { numero: "PL 161/2025", titulo: "Programa de Estágio-Visita Vereador Acadêmico", situacao: "lei", lei: "Lei 2.545/2025", link: "https://sapl.cabedelo.pb.leg.br/media/sapl/public/normajuridica/2025/4098/lei_no_2.545_2025-_programa_estagio-visita_vereador_academico.pdf" },
    { numero: "PL 115/2025", titulo: "Campanha sobre os Perigos do Tabagismo", situacao: "lei", lei: "Lei 2.535/2025", link: "https://sapl.cabedelo.pb.leg.br/media/sapl/public/normajuridica/2025/4072/lei_no_2.535_2025-_campanha_conscientizacao_perigos_tabagismo.pdf" },
    { numero: "PL 118/2025", titulo: "Campanha de Promoção da Economia Criativa", situacao: "lei", lei: "Lei 2.531/2025", link: "https://sapl.cabedelo.pb.leg.br/media/sapl/public/normajuridica/2025/4063/lei_no_2.531_2025-_campanha_promocao_economia_criativa.pdf" },
    { numero: "PL 116/2025", titulo: "Campanha de Incentivo ao Empreendedorismo Jovem", situacao: "lei", lei: "Lei 2.526/2025", link: "https://sapl.cabedelo.pb.leg.br/media/sapl/public/normajuridica/2025/4061/lei_no_2.526_2025-_campanha_incentivo_empreendedorismo_jovem.pdf" },
    { numero: "PL 112/2025", titulo: "Homenagem Estudante Exemplar e Professor Exemplar", situacao: "lei", lei: "Lei 2.516/2025", link: "https://sapl.cabedelo.pb.leg.br/media/sapl/public/normajuridica/2025/4049/lei_no_2.516_2025-_homenagem_estudante_e_professor_exemplar.pdf" },
    { numero: "PL 54/2025", titulo: "Dia Municipal do Direito à Alimentação", situacao: "lei", lei: "Lei 2.486/2025", link: "https://sapl.cabedelo.pb.leg.br/media/sapl/public/normajuridica/2025/4015/lei_no_2.486_2025-_dia_do_direito_a_alimentacao.pdf" },
    { numero: "PL 20/2025", titulo: "Campanha Cultura nas Praças", situacao: "lei", lei: "Lei 2.463/2025", link: "https://sapl.cabedelo.pb.leg.br/media/sapl/public/normajuridica/2025/3982/lei_no_2.463_2025-_campanha_cultural_nas_pracas.pdf" },
    { numero: "PL 33/2025", titulo: "Campanha de Divulgação dos Direitos das Gestantes, Parturientes e Puérperas", situacao: "lei", lei: "Lei 2.462/2025", link: "https://sapl.cabedelo.pb.leg.br/media/sapl/public/normajuridica/2025/3981/lei_no_2.462_2025-_campanha_divulgacao_direitos_gestantes_parturientes_e_puerperas.pdf" },
    { numero: "PL 32/2025", titulo: "Semana do Sorriso", situacao: "lei", lei: "Lei 2.461/2025", link: "https://sapl.cabedelo.pb.leg.br/media/sapl/public/normajuridica/2025/3980/lei_no_2.461_2025-_campanha_semana_do_sorriso.pdf" },
    { numero: "PL 30/2025", titulo: "Não Deixe Seu Pet no Carro", situacao: "lei", lei: "Lei 2.460/2025", link: "https://sapl.cabedelo.pb.leg.br/media/sapl/public/normajuridica/2025/3979/lei_no_2.460_2025-_campanha_nao_deixe_seu_pet_no_carro.pdf" },
    { numero: "PL 29/2025", titulo: "Alerta no Carro: Seu Filho Depende de Você", situacao: "lei", lei: "Lei 2.459/2025", link: "https://sapl.cabedelo.pb.leg.br/media/sapl/public/normajuridica/2025/3978/lei_no_2.459_2025-_campanha_alerta_no_carro_-_seu_filho_depende_de_voce.pdf" },
    { numero: "PL 19/2025", titulo: "Dia da Proclamação do Evangelho", situacao: "lei", lei: "Lei 2.447/2025", link: "https://sapl.cabedelo.pb.leg.br/media/sapl/public/normajuridica/2025/3965/lei_no_2.447_2025_-_dia_da_proclamacao_do_evangelho.pdf" },
    { numero: "PL 18/2025", titulo: "Semana Municipal dos Aposentados", situacao: "lei", lei: "Lei 2.446/2025", link: "https://sapl.cabedelo.pb.leg.br/media/sapl/public/normajuridica/2025/3964/lei_no_2.446_2025_-_semana_municipal_dos_aposentados.pdf" }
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

  /* ---------- Perguntas frequentes ----------
     Aparecem antes do formulário de demanda e também viram dados estruturados (FAQPage)
     para o Google, gerados pelo gerar.js. Edite aqui e rode node gerar.js.  */
  perguntas: [
    { pergunta: "Quem é Saulo Dantas?", resposta: "Saulo Gabriel Monteiro Dantas é vereador de Cabedelo (PB) pelo Solidariedade, no mandato 2025–2028. É advogado formado pela UFPB, pós-graduado em Direito Ambiental pela FGV e empreendedor. Foi eleito em 2024, aos 25 anos, o vereador mais jovem de Cabedelo." },
    { pergunta: "Quais cargos Saulo Dantas já ocupou?", resposta: "Foi secretário adjunto de Cultura e, depois, de Transporte de Cabedelo. De janeiro a junho de 2026, licenciou-se do mandato para ser secretário de Meio Ambiente de Cabedelo e depois voltou à Câmara." },
    { pergunta: "Saulo Dantas foi candidato nas eleições de 2026?", resposta: "Não. O vereador Saulo Dantas, de Cabedelo, não disputou nenhuma eleição em 2026. O Saulo Dantas que concorreu a deputado federal pelo PT em 2026 é outra pessoa." },
    { pergunta: "O que é o Saulo no Seu Bairro?", resposta: "É o gabinete do vereador funcionando dentro das comunidades de Cabedelo, com escuta e registro de demandas, atendimento de saúde e orientação jurídica. O programa se chamava Gabinete Itinerante e já fez mais de 400 atendimentos." },
    { pergunta: "Como enviar um pedido ao gabinete?", resposta: "Pelo formulário \"Seu bairro precisa de algo?\" neste site ou pelo WhatsApp do gabinete. Cada pedido é acompanhado até a resposta." }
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
