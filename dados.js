// ============================================================
//  EDITE ESTE ARQUIVO PARA ATUALIZAR O SITE
//  Nada mais precisa ser mexido. Salve e suba pro GitHub.
// ============================================================

export const perfil = {
  nome: "Emílio Queiroz",
  saudacao: "Olá, eu sou o Emílio",
  titulo1: "Professor de",
  tituloDestaque: "Engenharia",
  titulo2: "e pesquisador",
  resumo:
    "Substitua este texto por 2 ou 3 frases sobre você: sua formação, onde leciona, sua área de pesquisa e o que te move na docência.",
  instituicao: "Universidade / Departamento",
  email: "seu.email@instituicao.br",
  lattes: "http://lattes.cnpq.br/SEU-ID",
  github: "https://github.com/eng-emilioqueiroz",
  linkedin: "",
  cv: "", // ex: "arquivos/cv-emilio.pdf" — deixe vazio para esconder o botão
  foto: "", // ex: "imagens/foto.jpg" — deixe vazio para mostrar o espaço reservado
};

export const sobre = [
  "Parágrafo 1: sua trajetória — graduação, mestrado, doutorado, instituições e anos.",
  "Parágrafo 2: sua atuação hoje — disciplinas, laboratório, grupo de pesquisa, orientações.",
  "Parágrafo 3: interesses de pesquisa e o que você procura em colaborações ou alunos.",
];

export const atuacao = [
  {
    titulo: "Docência",
    texto:
      "Disciplinas de graduação e pós na área de …. Descreva sua abordagem de ensino em uma ou duas frases.",
  },
  {
    titulo: "Pesquisa",
    texto:
      "Linhas de pesquisa em …. Cite temas, métodos ou o laboratório em que atua.",
  },
  {
    titulo: "Extensão e consultoria",
    texto:
      "Projetos com indústria, parecer técnico, formação continuada — o que se aplicar.",
  },
];

// ------------------------------------------------------------
//  DISCIPLINAS
//  "slug" é o que aparece no link: disciplina.html?d=slug
// ------------------------------------------------------------
export const disciplinas = [
  {
    slug: "exemplo-1",
    codigo: "ENG0001",
    nome: "Nome da Disciplina 1",
    nivel: "Graduação",
    periodo: "2026.2",
    cargaHoraria: "60h — 4 créditos",
    horario: "Ter e Qui, 14h00–15h40",
    sala: "Sala 000 — Bloco X",
    resumo:
      "Uma frase dizendo do que a disciplina trata, para o aluno decidir se é a página certa.",
    ementa:
      "Cole aqui a ementa oficial da disciplina, exatamente como consta no projeto pedagógico do curso. Tópico 1; tópico 2; tópico 3; tópico 4.",
    objetivos: [
      "Objetivo de aprendizagem 1.",
      "Objetivo de aprendizagem 2.",
      "Objetivo de aprendizagem 3.",
    ],
    avaliacao:
      "Descreva a forma de avaliação: pesos das provas, trabalhos, listas e critério de aprovação.",
    bibliografiaBasica: [
      "SOBRENOME, Nome. Título do livro. 3. ed. Cidade: Editora, 2020.",
      "SOBRENOME, Nome. Título do livro. Cidade: Editora, 2018.",
    ],
    bibliografiaComplementar: [
      "SOBRENOME, Nome. Título complementar. Cidade: Editora, 2019.",
      "AUTOR, A. Artigo relevante. Revista, v. 10, n. 2, p. 1–20, 2021.",
    ],
    cronograma: [
      {
        n: 1,
        data: "05/08",
        horario: "14h00",
        tema: "Apresentação da disciplina e visão geral do conteúdo",
        pre: [{ rotulo: "Plano de ensino (PDF)", url: "" }],
        aula: [{ rotulo: "Slides aula 1", url: "" }],
        pos: [{ rotulo: "Lista 0", url: "" }],
      },
      {
        n: 2,
        data: "07/08",
        horario: "14h00",
        tema: "Tema da segunda aula",
        pre: [{ rotulo: "Leitura: cap. 1", url: "" }],
        aula: [
          { rotulo: "Slides aula 2", url: "" },
          { rotulo: "Notas de quadro", url: "" },
        ],
        pos: [],
      },
      {
        n: 3,
        data: "12/08",
        horario: "14h00",
        tema: "Tema da terceira aula",
        pre: [],
        aula: [],
        pos: [{ rotulo: "Lista 1", url: "" }],
      },
    ],
  },
  {
    slug: "exemplo-2",
    codigo: "ENG0002",
    nome: "Nome da Disciplina 2",
    nivel: "Graduação",
    periodo: "2026.2",
    cargaHoraria: "60h — 4 créditos",
    horario: "Seg e Qua, 08h00–09h40",
    sala: "Sala 000 — Bloco Y",
    resumo: "Uma frase sobre o que esta disciplina cobre.",
    ementa: "Cole aqui a ementa oficial desta disciplina.",
    objetivos: ["Objetivo 1.", "Objetivo 2."],
    avaliacao: "Duas provas (70%) e trabalho final (30%).",
    bibliografiaBasica: ["SOBRENOME, Nome. Título. Cidade: Editora, 2020."],
    bibliografiaComplementar: [],
    cronograma: [
      {
        n: 1,
        data: "04/08",
        horario: "08h00",
        tema: "Aula inaugural",
        pre: [],
        aula: [{ rotulo: "Slides aula 1", url: "" }],
        pos: [],
      },
    ],
  },
];
