// Tabela tag-função (hipótese de trabalho, autoria da equipa — NÃO é a tabela oficial do Drive).
// Cada família liga-se a tags por dimensão; cada função tem nível 1 (Agora), 2 (Próximo) ou 3 (Desafio).
export const FAMILIES = [
 {
  "id": "produto",
  "name": "Produto & Estratégia",
  "tags": {
   "personality": [
    "Clever",
    "Logic",
    "Objective"
   ],
   "power": [
    "Strategizer",
    "Planner",
    "Analyzer"
   ],
   "character": [
    "Responsibility",
    "Discipline",
    "Persistence"
   ]
  }
 },
 {
  "id": "design",
  "name": "Design & Criatividade",
  "tags": {
   "personality": [
    "Imaginative",
    "Intuitive",
    "Sensitive"
   ],
   "power": [
    "Creator",
    "Illustrator",
    "Innovator"
   ],
   "character": [
    "Freedom",
    "Sincerity",
    "Maturity"
   ]
  }
 },
 {
  "id": "pessoas",
  "name": "Pessoas & Cultura",
  "tags": {
   "personality": [
    "People oriented",
    "Sensitive",
    "Wise"
   ],
   "power": [
    "Advisor",
    "Communicator",
    "Moderator"
   ],
   "character": [
    "Compassion",
    "Solidarity",
    "Tolerance"
   ]
  }
 },
 {
  "id": "operacoes",
  "name": "Liderança & Operações",
  "tags": {
   "personality": [
    "Confident",
    "Practical",
    "Competitive"
   ],
   "power": [
    "Leader",
    "Organizer",
    "Planner"
   ],
   "character": [
    "Responsibility",
    "Discipline",
    "Persistence"
   ]
  }
 },
 {
  "id": "dados",
  "name": "Dados & Tecnologia",
  "tags": {
   "personality": [
    "Logic",
    "Objective",
    "Intelligent"
   ],
   "power": [
    "Analyzer",
    "Investigator",
    "Solver"
   ],
   "character": [
    "Persistence",
    "Integrity",
    "Discipline"
   ]
  }
 },
 {
  "id": "marca",
  "name": "Comunicação & Marca",
  "tags": {
   "personality": [
    "Extroverted",
    "Humorous",
    "Passionate"
   ],
   "power": [
    "Communicator",
    "Writer",
    "Entertainer"
   ],
   "character": [
    "Generosity",
    "Freedom",
    "Collaboration"
   ]
  }
 },
 {
  "id": "vendas",
  "name": "Vendas & Parcerias",
  "tags": {
   "personality": [
    "Persuasive",
    "Confident",
    "Competitive"
   ],
   "power": [
    "Connector",
    "Influencer",
    "Achiever"
   ],
   "character": [
    "Collaboration",
    "Courage",
    "Persistence"
   ]
  }
 },
 {
  "id": "inovacao",
  "name": "Inovação & Empreendedorismo",
  "tags": {
   "personality": [
    "Curious",
    "Optimistic",
    "Adaptable"
   ],
   "power": [
    "Entrepreneur",
    "Explorer",
    "Innovator"
   ],
   "character": [
    "Courage",
    "Freedom",
    "Persistence"
   ]
  }
 },
 {
  "id": "impacto",
  "name": "Formação & Impacto Social",
  "tags": {
   "personality": [
    "People oriented",
    "Optimistic",
    "Wise"
   ],
   "power": [
    "Learner",
    "Encourager",
    "Advisor"
   ],
   "character": [
    "Altruism",
    "Generosity",
    "Humility"
   ]
  }
 }
];
export const ROLES = [
 {
  "id": "produto-1",
  "family": "produto",
  "title": "Planeador",
  "level": 1
 },
 {
  "id": "produto-2",
  "family": "produto",
  "title": "Product Manager",
  "level": 2
 },
 {
  "id": "produto-3",
  "family": "produto",
  "title": "Head of Product",
  "level": 3
 },
 {
  "id": "design-1",
  "family": "design",
  "title": "Designer Júnior",
  "level": 1
 },
 {
  "id": "design-2",
  "family": "design",
  "title": "Designer de Produto",
  "level": 2
 },
 {
  "id": "design-3",
  "family": "design",
  "title": "Diretor Criativo",
  "level": 3
 },
 {
  "id": "pessoas-1",
  "family": "pessoas",
  "title": "Recrutador",
  "level": 1
 },
 {
  "id": "pessoas-2",
  "family": "pessoas",
  "title": "People Partner",
  "level": 2
 },
 {
  "id": "pessoas-3",
  "family": "pessoas",
  "title": "Diretor de Pessoas",
  "level": 3
 },
 {
  "id": "operacoes-1",
  "family": "operacoes",
  "title": "Coordenador de Equipa",
  "level": 1
 },
 {
  "id": "operacoes-2",
  "family": "operacoes",
  "title": "Gestor de Operações",
  "level": 2
 },
 {
  "id": "operacoes-3",
  "family": "operacoes",
  "title": "Diretor-Geral",
  "level": 3
 },
 {
  "id": "dados-1",
  "family": "dados",
  "title": "Analista de Dados",
  "level": 1
 },
 {
  "id": "dados-2",
  "family": "dados",
  "title": "Engenheiro de Software",
  "level": 2
 },
 {
  "id": "dados-3",
  "family": "dados",
  "title": "Arquiteto de Dados",
  "level": 3
 },
 {
  "id": "marca-1",
  "family": "marca",
  "title": "Assistente de Comunicação",
  "level": 1
 },
 {
  "id": "marca-2",
  "family": "marca",
  "title": "Gestor de Marca",
  "level": 2
 },
 {
  "id": "marca-3",
  "family": "marca",
  "title": "Diretor de Marca",
  "level": 3
 },
 {
  "id": "vendas-1",
  "family": "vendas",
  "title": "Account Executive",
  "level": 1
 },
 {
  "id": "vendas-2",
  "family": "vendas",
  "title": "Key Account Manager",
  "level": 2
 },
 {
  "id": "vendas-3",
  "family": "vendas",
  "title": "Diretor Comercial",
  "level": 3
 },
 {
  "id": "inovacao-1",
  "family": "inovacao",
  "title": "Associado de Inovação",
  "level": 1
 },
 {
  "id": "inovacao-2",
  "family": "inovacao",
  "title": "Gestor de Novos Negócios",
  "level": 2
 },
 {
  "id": "inovacao-3",
  "family": "inovacao",
  "title": "Fundador",
  "level": 3
 },
 {
  "id": "impacto-1",
  "family": "impacto",
  "title": "Facilitador",
  "level": 1
 },
 {
  "id": "impacto-2",
  "family": "impacto",
  "title": "Formador / Coach",
  "level": 2
 },
 {
  "id": "impacto-3",
  "family": "impacto",
  "title": "Diretor de Impacto",
  "level": 3
 }
];
