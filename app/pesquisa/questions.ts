/* =========================================================
   PESQUISA DE LEAD VDE ENAP
   origem: 'base'  = mesma pergunta/opções da pesquisa Concursos (Tribunais 26/07
                     e Black Concursos), que já mostraram poder de prever compra
           'nova'  = sugestão nova, específica do ENAP
   A chave enviada pro endpoint é o próprio texto da pergunta (igual às planilhas antigas).
   show: só mostra a pergunta se a função devolver true.
   ========================================================= */

export type Answers = Record<string, string>

export type Question = {
  id: string
  origem: 'base' | 'nova'
  q: string
  hint?: string
  opts: string[]
  show?: (a: Answers) => boolean
}

export const QUESTIONS: Question[] = [
  {
    id: 'carreira',
    origem: 'nova',
    q: 'Qual carreira da advocacia pública é o seu foco?',
    opts: [
      'Advogado da União',
      'Procurador da Fazenda Nacional',
      'Procurador Federal',
      'Procurador do Banco Central',
      'Quero prestar todas',
      'Procuradoria do meu estado ou município',
      'Ainda estou decidindo',
    ],
  },
  {
    id: 'formacao',
    origem: 'base',
    q: 'Você é formado em Direito?',
    opts: [
      'Sim, já sou bacharel',
      'Estou cursando Direito',
      'Sou formado em outra área',
      'Ainda não tenho ensino superior',
    ],
  },
  {
    id: 'oab',
    origem: 'nova',
    q: 'E a OAB?',
    show: (a) => a.formacao === 'Sim, já sou bacharel' || a.formacao === 'Estou cursando Direito',
    opts: [
      'Já sou aprovado na OAB',
      'Vou fazer ou refazer a prova',
      'Ainda não chegou a minha hora',
    ],
  },
  {
    id: 'idade',
    origem: 'base',
    q: 'Qual a sua idade?',
    opts: ['18-24 anos', '25-29 anos', '30-34 anos', '35-39 anos', '40-44 anos', '45-49 anos', '50 anos ou +'],
  },
  {
    id: 'vde',
    origem: 'base',
    q: 'Como é a sua relação com o VDE hoje?',
    opts: [
      'Já sou ou já fui aluno do VDE',
      'Acompanho o VDE, mas nunca comprei',
      'Cheguei por indicação de alguém',
      'Conheci o VDE agora',
    ],
  },
  {
    id: 'situacao',
    origem: 'base',
    q: 'Como está sua situação hoje?',
    opts: [
      'Trabalho de carteira assinada (CLT)',
      'Advogo ou sou autônomo',
      'Já sou servidor e quero um cargo melhor',
      'Recém-formado, decidindo o próximo passo',
      'Desempregado ou só estudando',
    ],
  },
  {
    id: 'tempo',
    origem: 'base',
    q: 'Quanto tempo você consegue dedicar aos estudos por dia?',
    opts: ['Menos de 2h (concilio com trabalho)', 'De 2h a 4h', 'De 4h a 6h', 'Mais de 6h / tempo integral'],
  },
  {
    id: 'preparacao',
    origem: 'base',
    q: 'Como está sua preparação hoje?',
    opts: [
      'Ainda não comecei, quero começar do zero',
      'Já estudo por conta própria, sem método',
      'Já estudo com cursinho/material, mas quero melhorar',
      'Já fiz prova de concurso antes',
    ],
  },
  {
    id: 'historico',
    origem: 'nova',
    q: 'Você já fez alguma prova de carreira jurídica?',
    opts: [
      'Fiz o ENAM e fui habilitado',
      'Fiz o ENAM e não passei',
      'Já fiz outro concurso jurídico (AGU, PGE, MP, Defensoria...)',
      'Nunca fiz, o ENAP vai ser a primeira',
    ],
  },
  {
    id: 'materia',
    origem: 'nova',
    q: 'Qual das 7 áreas do ENAP mais te preocupa?',
    opts: [
      'Direito Constitucional',
      'Direito Administrativo',
      'Teoria Geral do Direito, Políticas Públicas e Formação Humanística',
      'Direitos Humanos',
      'Direito Processual Civil',
      'Direito Civil',
      'Direito Digital',
    ],
  },
  {
    id: 'intencao',
    origem: 'base',
    q: 'Quando as turmas do VDE ENAP abrirem, você pretende garantir a sua vaga?',
    opts: ['Sim!', 'Talvez', 'Não'],
  },
]

/** Pergunta aberta opcional no fim (nova) */
export const OPEN_QUESTION = 'O que você mais quer descobrir na aula ao vivo?'
