/**
 * Todo o texto e todos os dados da proposta moram aqui.
 *
 * Regra que vale para o arquivo inteiro: nada aqui pode ser inventado. Cada
 * número, nome, CRM, telefone e especialidade veio do site atual da clínica e
 * está registrado em content/brief.md com a fonte. Onde a clínica não publica o
 * dado — horário, convênios — o texto pergunta em vez de afirmar.
 */

const WHATSAPP = '5519981089813'

export const site = {
  origin: 'https://joao-conexxio.github.io',
  url: 'https://joao-conexxio.github.io/conexxio-proposta-clinica-vida-campinas/',
  title: 'Clínica Vida Campinas — consultas e exames em Jardim Proença',
  description:
    'Clínica multidisciplinar em Campinas desde 1982. 17 especialidades, 8 exames diagnósticos e agendamento pelo WhatsApp. Av. Dr. Arlindo Joaquim de Lemos, 1333, Jardim Proença.',
  nome: 'Clínica Vida Campinas',
  fundacao: 1982,

  telefone1: '(19) 3305-8030',
  telefone2: '(19) 3305-8031',
  telefone1Href: 'tel:+551933058030',
  telefone2Href: 'tel:+551933058031',
  whatsapp: '(19) 98108-9813',
  whatsappHref: `https://wa.me/${WHATSAPP}`,
  telefoneSchema: '+55-19-3305-8030',
  email: 'contato@clinicavidacampinas.com.br',
  emailHref: 'mailto:contato@clinicavidacampinas.com.br',

  endereco: 'Av. Dr. Arlindo Joaquim de Lemos, 1333',
  bairro: 'Jardim Proença',
  cidade: 'Campinas',
  uf: 'SP',
  mapsHref:
    'https://www.google.com/maps/search/?api=1&query=Av.+Dr.+Arlindo+Joaquim+de+Lemos,+1333,+Jardim+Proen%C3%A7a,+Campinas+SP',
} as const

/** Mensagens pré-preenchidas: quem abre o WhatsApp já chega dizendo o que quer. */
export const zap = {
  geral: `${site.whatsappHref}?text=${encodeURIComponent(
    'Olá! Gostaria de agendar um atendimento na Clínica Vida.',
  )}`,
  consulta: `${site.whatsappHref}?text=${encodeURIComponent(
    'Olá! Gostaria de agendar uma consulta. A especialidade que procuro é:',
  )}`,
  exame: `${site.whatsappHref}?text=${encodeURIComponent(
    'Olá! Gostaria de agendar um exame. O exame pedido foi:',
  )}`,
  consultorio: `${site.whatsappHref}?text=${encodeURIComponent(
    'Olá! Sou profissional de saúde e gostaria de saber as condições de locação de consultório.',
  )}`,
} as const

export const nav = [
  { href: '#especialidades', label: 'Especialidades' },
  { href: '#exames', label: 'Exames' },
  { href: '#equipe', label: 'Corpo clínico' },
  { href: '#clinica', label: 'A clínica' },
  { href: '#chegar', label: 'Como chegar' },
] as const

export const hero = {
  eyebrow: `Jardim Proença, Campinas · desde ${site.fundacao}`,
  h1: 'A consulta e o exame no mesmo endereço.',
  lead:
    'Dezessete especialidades e oito exames diagnósticos numa clínica que atende Campinas há mais de quarenta anos. Você marca pelo WhatsApp e resolve os dois na mesma casa.',
  ctaPrimario: 'Agendar pelo WhatsApp',
  ctaSecundario: 'Ver especialidades',
  nota: 'Atendimento por telefone também: ',
} as const

/** Números do próprio site da clínica. Ver brief.md. */
export const numeros = {
  items: [
    { valor: 3000, texto: '3.000', label: 'consultas por mês', group: true },
    { valor: 1100, texto: '1.100', label: 'exames diagnósticos por mês', group: true },
    { valor: 21, texto: '21', label: 'especialistas no corpo clínico' },
    { valor: 17, texto: '17', label: 'especialidades no mesmo endereço' },
  ],
} as const

export const caminhos = {
  eyebrow: 'Por onde começar',
  h2: 'O que você precisa marcar?',
  lead:
    'As duas coisas se resolvem pelo mesmo número. Diga o que precisa e a recepção confirma o horário.',
  cards: [
    {
      titulo: 'Consulta com especialista',
      texto:
        'Do clínico geral ao cardiologista. Se não souber a especialidade certa, comece pelo clínico geral — ele encaminha internamente.',
      itens: ['17 especialidades', 'Primeira consulta e retorno', 'Check-up clínico'],
      cta: 'Marcar consulta',
      href: zap.consulta,
    },
    {
      titulo: 'Exame diagnóstico',
      texto:
        'Traga o pedido médico, mesmo que seja de fora. A maior parte do que fazemos é cardiologia diagnóstica e ultrassonografia.',
      itens: ['8 exames', 'Aceitamos pedido de outro médico', 'Laudo por especialista da casa'],
      cta: 'Marcar exame',
      href: zap.exame,
    },
  ],
} as const

export const especialidades = {
  eyebrow: 'Corpo clínico completo',
  h2: 'Dezessete especialidades sob o mesmo teto',
  lead:
    'A lista completa, incluindo as que hoje só aparecem escondidas na página da equipe. Cada uma tem especialista fixo na casa.',
  itens: [
    { nome: 'Cardiologia', desc: 'Consulta, check-up cardiológico e os exames do coração no mesmo lugar.' },
    { nome: 'Clínica Geral', desc: 'A porta de entrada. Avalia, pede exame e encaminha para a especialidade certa.' },
    { nome: 'Pediatria', desc: 'Acompanhamento de crianças e adolescentes, com a especialidade que abriu a clínica.' },
    { nome: 'Ginecologia e Obstetrícia', desc: 'Consulta de rotina, pré-natal e acompanhamento ao longo da gestação.' },
    { nome: 'Endocrinologia', desc: 'Tireoide, diabetes, obesidade e distúrbios hormonais.' },
    { nome: 'Nutrição', desc: 'Plano alimentar individual, incluindo nutrição esportiva.' },
    { nome: 'Ortopedia', desc: 'Dor articular, lesão e acompanhamento pós-cirúrgico.' },
    { nome: 'Dermatologia', desc: 'Avaliação de pele, unhas e cabelo, com exame de lesões.' },
    { nome: 'Gastroenterologia', desc: 'Investigação do aparelho digestivo, do refluxo ao intestino.' },
    { nome: 'Cirurgia Geral e do Aparelho Digestivo', desc: 'Avaliação cirúrgica e coloproctologia.' },
    { nome: 'Cirurgia Vascular', desc: 'Varizes, circulação e avaliação com ultrassom Doppler na própria clínica.' },
    { nome: 'Urologia', desc: 'Trato urinário e saúde do homem, com check-up preventivo.' },
    { nome: 'Otorrinolaringologia', desc: 'Ouvido, nariz e garganta, incluindo quadros de repetição.' },
    { nome: 'Oftalmologia', desc: 'Consulta de rotina e avaliação da visão.' },
    { nome: 'Pneumologia', desc: 'Vias aéreas, tórax e pulmão — prevenção, diagnóstico e tratamento.' },
    { nome: 'Infectologia', desc: 'Vírus, bactérias e infecções que pedem acompanhamento de perto.' },
    { nome: 'Hematologia', desc: 'Sangue e medula: glóbulos, plaquetas e os órgãos que os produzem.' },
  ],
  cta: 'Não achou a sua? Pergunte no WhatsApp',
} as const

export const exames = {
  eyebrow: 'Diagnóstico na própria casa',
  h2: 'Oito exames, seis deles do coração',
  lead:
    'Feitos aqui e laudados por especialista da clínica — a maioria não pede que você vá a outro endereço depois da consulta.',
  grupos: [
    {
      nome: 'Cardiologia',
      itens: [
        { nome: 'Eletrocardiograma', desc: 'O registro elétrico do coração em repouso. Rápido e indolor.' },
        { nome: 'Ecocardiograma', desc: 'Ultrassom que mostra as câmaras, as válvulas e a força de bombeamento.' },
        { nome: 'Ecocardiografia sob estresse físico', desc: 'O mesmo ultrassom, com o coração em esforço.' },
        { nome: 'Ergometria', desc: 'Teste de esteira, para ver como o coração responde ao exercício.' },
        { nome: 'Holter', desc: 'O ritmo cardíaco gravado por 24 horas na sua rotina normal.' },
        { nome: 'M.A.P.A', desc: 'A pressão medida ao longo de um dia inteiro, inclusive dormindo.' },
      ],
    },
    {
      nome: 'Ultrassonografia',
      itens: [
        { nome: 'Ultrassom geral', desc: 'Abdome, tireoide, mamas e demais regiões, conforme o pedido.' },
        { nome: 'Ultrassom Doppler', desc: 'A imagem somada ao fluxo do sangue nos vasos.' },
      ],
    },
  ],
  nota: 'Traga o pedido médico. Se for de outro profissional, também vale.',
  cta: 'Agendar um exame',
} as const

export const clinica = {
  eyebrow: `Desde ${site.fundacao}`,
  h2: 'Mais de quarenta anos no mesmo bairro',
  paragrafos: [
    'A Clínica Vida abriu em 1982, fundada pela **Dra. Maria Lydia Reverberi**, pediatra, e pelo **Dr. Carlos Armando Reverberi**, cardiologista. Os dois seguem atendendo aqui.',
    'A sede atual foi construída pela própria clínica, pensada desde a planta para conforto e acessibilidade, e equipada para que consulta e exame aconteçam no mesmo endereço.',
    'Hoje são cerca de **3.000 consultas e 1.100 exames por mês** — número que só se sustenta com equipe fixa e agenda que anda.',
  ],
  marcos: [
    { ano: '1982', texto: 'Abertura, por uma pediatra e um cardiologista.' },
    { ano: 'Sede própria', texto: 'Prédio construído pela clínica, acessível em todos os ambientes.' },
    { ano: 'Hoje', texto: '21 especialistas, 17 especialidades e diagnóstico próprio.' },
  ],
} as const

export const equipe = {
  eyebrow: 'Quem atende',
  h2: 'O corpo clínico, com registro',
  lead:
    'Vinte e um profissionais fixos. O registro profissional de cada um está aqui para você conferir antes de marcar.',
  itens: [
    { nome: 'Carlos Armando Reverberi', esp: 'Cardiologia', reg: 'CRM 43949', tag: 'Fundador' },
    { nome: 'Maria Lydia Reverberi', esp: 'Pediatria', reg: 'CRM 45557', tag: 'Fundadora' },
    { nome: 'Marcella de Lucca', esp: 'Cardiologia', reg: 'CRM 99201' },
    { nome: 'Mariana de Paula Ferreira', esp: 'Clínica Geral e Cardiologia', reg: 'CRM 129349' },
    { nome: 'Sandro Vilela', esp: 'Ecografia e Cardiologia', reg: '' },
    { nome: 'Patrícia Kluge', esp: 'Radiologia e Ecografia', reg: 'CRM 97164' },
    { nome: 'John Denis P. Antunes', esp: 'Clínica Médica e Check-up', reg: 'CRM 62291' },
    { nome: 'Bruna Lorenzato', esp: 'Clínica Geral e Geriatria', reg: 'CRM 158596' },
    { nome: 'Maria Fernanda Scudeler', esp: 'Infectologia e Clínica Geral', reg: 'CRM 110202' },
    { nome: 'Márcia Piva', esp: 'Endocrinologia', reg: 'CRM 77159' },
    { nome: 'Jeferson de Oliveira Juabre', esp: 'Ginecologia', reg: 'CRM 74655' },
    { nome: 'Margareth de Oliveira Pereira', esp: 'Dermatologia', reg: 'CRM 141070' },
    { nome: 'Renato Takano Silveira', esp: 'Ortopedia', reg: 'CRM 177134' },
    { nome: 'Viviane Arruda', esp: 'Cirurgia Vascular', reg: 'CRM 125423 · RQE 34910' },
    { nome: 'Bruno Brianezi', esp: 'Gastroenterologia e Cirurgia Geral', reg: '' },
    { nome: 'Sandro Nunes', esp: 'Cirurgia Geral, Aparelho Digestivo e Coloproctologia', reg: 'CRM 93782' },
    { nome: 'Margaret Mancini Diotto', esp: 'Otorrinolaringologia', reg: 'CRM 49119' },
    { nome: 'Celso Ricardo Neves Mendes', esp: 'Oftalmologia', reg: 'CRM 43168' },
    { nome: 'Marcos Edigar de Almeida', esp: 'Urologia', reg: 'CRM 149089' },
    { nome: 'Maria Fernanda Kawabata', esp: 'Nutrição Esportiva e Personal Diet', reg: 'CRN 32725' },
    { nome: 'Roberta Telles Conejo', esp: 'Nutrição', reg: 'CRN 00819/s' },
  ],
} as const

export const chegar = {
  eyebrow: 'Como chegar',
  h2: 'Jardim Proença, Campinas',
  lead:
    'Uma sede só, construída pela clínica. Consulta e exame acontecem no mesmo prédio, sem deslocamento entre um e outro.',
  blocos: [
    { label: 'Endereço', linhas: [site.endereco, `${site.bairro} — ${site.cidade}, ${site.uf}`] },
    { label: 'Telefones', linhas: [site.telefone1, site.telefone2] },
    { label: 'WhatsApp', linhas: [site.whatsapp] },
    { label: 'E-mail', linhas: [site.email] },
  ],
  acessibilidade:
    'Todos os ambientes são acessíveis — foi requisito de projeto quando a sede foi construída.',
  cta: 'Abrir no Google Maps',
} as const

export const consultorio = {
  eyebrow: 'Para profissionais de saúde',
  h2: 'Alugue um consultório na Vida',
  texto:
    'Há salas disponíveis para locação, com a estrutura de diagnóstico e a recepção da clínica já funcionando. Fale com a administração para conhecer as condições.',
  cta: 'Falar com a administração',
} as const

export const faq = {
  eyebrow: 'Antes de marcar',
  h2: 'Perguntas que a recepção mais ouve',
  items: [
    {
      q: 'Preciso de pedido médico para fazer um exame?',
      answer: [
        'Sim. Todo exame diagnóstico depende de um pedido médico, e ele **não precisa ser de um médico da clínica** — pedido de fora vale igual.',
        'Se você ainda não tem o pedido, marque primeiro uma consulta com o clínico geral ou com o especialista da área.',
      ],
      schemaAnswer:
        'Sim. Exames diagnósticos exigem pedido médico, que pode ter sido emitido por qualquer médico, inclusive de fora da clínica. Sem pedido, marque antes uma consulta.',
    },
    {
      q: 'Vocês atendem meu convênio?',
      answer: [
        'Depende da especialidade e do plano. Mande uma mensagem no WhatsApp com o nome do convênio e o que você precisa marcar, que a recepção confirma na hora.',
      ],
      schemaAnswer:
        'A cobertura varia por especialidade e por plano. Confirme com a recepção pelo WhatsApp (19) 98108-9813 informando o convênio e o atendimento desejado.',
    },
    {
      q: 'Não sei qual especialista procurar. O que faço?',
      answer: [
        'Comece pelo **clínico geral**. Ele avalia o quadro, pede os exames necessários e encaminha para a especialidade certa dentro da própria clínica.',
      ],
      schemaAnswer:
        'Marque uma consulta com clínica geral. O clínico avalia, solicita exames e encaminha internamente para a especialidade adequada.',
    },
    {
      q: 'Dá para fazer a consulta e o exame no mesmo dia?',
      answer: [
        'Em boa parte dos casos, sim, porque os exames são feitos aqui. Depende da agenda do dia e do preparo que o exame exige — alguns pedem jejum ou suspensão de medicação.',
        'Pergunte no WhatsApp antes de vir e a recepção já organiza os dois horários.',
      ],
      schemaAnswer:
        'Frequentemente sim, já que os exames são realizados na própria clínica. Depende da disponibilidade de agenda e do preparo exigido pelo exame.',
    },
    {
      q: 'Como funciona o Holter e o M.A.P.A?',
      answer: [
        'Nos dois casos você vem à clínica, sai com um aparelho pequeno preso ao corpo e segue a rotina normal. O Holter grava o ritmo do coração por 24 horas; o M.A.P.A mede a pressão ao longo do mesmo período, inclusive durante o sono.',
        'No dia seguinte você devolve o aparelho e o laudo é feito por cardiologista da casa.',
      ],
      schemaAnswer:
        'Você recebe um aparelho portátil e mantém a rotina normal por 24 horas. O Holter registra o ritmo cardíaco e o M.A.P.A mede a pressão arterial, inclusive durante o sono. O aparelho é devolvido no dia seguinte e o laudo é feito por cardiologista da clínica.',
    },
    {
      q: 'A clínica é acessível para cadeirante?',
      answer: [
        'É. A sede foi construída pela própria clínica e a acessibilidade dos ambientes entrou como requisito desde a planta.',
      ],
      schemaAnswer:
        'Sim. A sede foi construída pela clínica com acessibilidade em todos os ambientes.',
    },
  ],
} as const

export const ctaFinal = {
  eyebrow: 'Agendamento',
  h2: 'Mande uma mensagem e a recepção confirma o horário',
  lead:
    'Diga a especialidade ou o exame do pedido. Se preferir telefone, os dois números atendem no horário comercial.',
  cta: 'Abrir o WhatsApp',
} as const

export const footer = {
  nome: site.nome,
  direitos: 'Todos os direitos reservados.',
  endereco: `${site.endereco} · ${site.bairro} · ${site.cidade}/${site.uf}`,
  aviso:
    'As informações desta página têm caráter informativo e não substituem consulta, diagnóstico ou tratamento médico.',
  assinatura: 'Proposta · Conexxio',
} as const
