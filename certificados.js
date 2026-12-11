// ============================================================
//  PAINEL DE CERTIFICADOS
//
//  Para adicionar um certificado, copie um bloco { ... } e cole
//  dentro da lista abaixo. Só "titulo" e "instituicao" são
//  obrigatórios; o resto é opcional e some se ficar vazio.
//
//  {
//    titulo:      "Java COMPLETO",              // nome do curso
//    instituicao: "Udemy",                      // quem emitiu
//    data:        "2025",                       // ano ou "mar. 2025"
//    carga:       "40h",                        // carga horária
//    tags:        ["Java", "POO"],              // assuntos (opcional)
//    link:        "https://...",                // página de validação
//    arquivo:     "assets/certificados/java.pdf" // o certificado em si
//  },
//
//  Para usar "arquivo", crie a pasta assets/certificados e
//  coloque lá o PDF ou a imagem do certificado.
// ============================================================

const CERTIFICADOS = [
  {
    titulo: "Especialista em Algoritmos e Programação",
    instituicao: "Universidade São Judas Tadeu",
    data: "jul. 2026",
    carga: "160h",
    tags: ["Algoritmos", "Lógica de programação"],
    link: "https://cloudapp.animaeducacao.com.br/validador-documento/?code=9c71fd13467d48c1bad84f64b73753d5",
    arquivo: "assets/certificados/algoritmos-e-programacao-usjt.pdf",
  },
  {
    titulo: "Fundamentos em UX Design e Interação Humano-Computador",
    instituicao: "Universidade São Judas Tadeu",
    data: "jul. 2026",
    carga: "160h",
    tags: ["UX", "IHC"],
    link: "https://cloudapp.animaeducacao.com.br/validador-documento/?code=d6deef279d6444d98303a17f0bfc889e",
    arquivo: "assets/certificados/ihc-ux-usjt.pdf",
  },
  {
    titulo: "Python",
    instituicao: "Santander Open Academy",
    data: "ago. 2026",
    carga: "8h",
    tags: ["Python"],
    arquivo: "assets/certificados/python.pdf",
  },
  {
    titulo: "AI-900: Fundamentos de IA no Azure",
    instituicao: "Fundação Bradesco · Escola Virtual",
    data: "dez. 2026",
    carga: "16h",
    tags: ["Azure", "IA"],
    arquivo: "assets/certificados/ai-900-azure-bradesco.pdf",
  },
  {
    titulo: "Soluções de IA no GitHub",
    instituicao: "Fundação Bradesco · Escola Virtual",
    data: "dez. 2026",
    carga: "15h",
    tags: ["GitHub", "IA"],
    arquivo: "assets/certificados/solucoes-ia-github-bradesco.pdf",
  },
  {
    titulo: "Bootcamp Itaú: Java com Inteligência Artificial (boas-vindas)",
    instituicao: "DIO · Itaú",
    data: "nov. 2026",
    carga: "1h",
    tags: ["Java", "IA"],
    arquivo: "assets/certificados/bootcamp-itau-java-ia-dio.pdf",
  },
  {
    titulo: "Fundamentos da IA Moderna: Machine Learning, LLMs, IA Generativa e Agentes",
    instituicao: "DIO",
    data: "nov. 2026",
    carga: "2h",
    tags: ["Machine Learning", "LLMs"],
    arquivo: "assets/certificados/fundamentos-ia-moderna-dio.pdf",
  },
  {
    titulo: "Potencializando Seus Estudos e Carreira com IA (Chatbots, Copilotos e Agentes)",
    instituicao: "DIO",
    data: "nov. 2026",
    carga: "2h",
    tags: ["IA"],
    arquivo: "assets/certificados/estudos-carreira-ia-dio.pdf",
  },
  {
    titulo: "Fluência em Inteligência Artificial",
    instituicao: "Fundação Bradesco · Escola Virtual",
    data: "dez. 2026",
    carga: "4h",
    tags: ["IA"],
    arquivo: "assets/certificados/fluencia-ia-bradesco.pdf",
  },
  {
    titulo: "IA na Prática: Como Dados Bem Estruturados Fazem a Diferença",
    instituicao: "Fundação Bradesco · Escola Virtual",
    data: "dez. 2026",
    carga: "2h",
    tags: ["IA", "Dados"],
    arquivo: "assets/certificados/ia-dados-estruturados-bradesco.pdf",
  },
  {
    titulo: "Inteligência Artificial para Pequenas e Médias Empresas",
    instituicao: "Fundação Bradesco · Escola Virtual",
    data: "dez. 2026",
    carga: "4h",
    tags: ["IA"],
    arquivo: "assets/certificados/ia-pmes-bradesco.pdf",
  },
  {
    titulo: "Prompting Responsável: Maximizar a IA no seu Negócio",
    instituicao: "Santander Open Academy · Microsoft e Founderz",
    data: "dez. 2026",
    carga: "8h",
    tags: ["IA", "Prompting"],
    arquivo: "assets/certificados/prompting-responsavel-santander.pdf",
  },
  {
    titulo: "Introdução ao Scratch: Linguagem de Programação na Computação Criativa",
    instituicao: "Fundação Bradesco · Escola Virtual",
    data: "dez. 2026",
    carga: "6h",
    tags: ["Lógica de programação"],
    arquivo: "assets/certificados/scratch-bradesco.pdf",
  },
  {
    titulo: "Microsoft Excel 2016: Intermediário",
    instituicao: "Fundação Bradesco · Escola Virtual",
    data: "dez. 2026",
    carga: "20h",
    tags: ["Excel"],
    arquivo: "assets/certificados/excel-2016-intermediario-bradesco.pdf",
  },
  {
    titulo: "Excel na Prática",
    instituicao: "Fundação Bradesco · Escola Virtual",
    data: "dez. 2026",
    carga: "16h",
    tags: ["Excel"],
    arquivo: "assets/certificados/excel-na-pratica-bradesco.pdf",
  },
  {
    titulo: "Excel",
    instituicao: "Santander Open Academy",
    data: "dez. 2026",
    carga: "8h",
    tags: ["Excel"],
    arquivo: "assets/certificados/excel-santander.pdf",
  },
  {
    titulo: "Microsoft Word 2016: Intermediário",
    instituicao: "Fundação Bradesco · Escola Virtual",
    data: "dez. 2026",
    carga: "12h",
    tags: ["Word"],
    arquivo: "assets/certificados/word-2016-intermediario-bradesco.pdf",
  },
  {
    titulo: "English Fundamentals: Boost your Job Search and CV",
    instituicao: "Santander Open Academy",
    data: "dez. 2026",
    carga: "8h",
    tags: ["Inglês"],
    arquivo: "assets/certificados/english-fundamentals-santander.pdf",
  },
  {
    titulo: "Publicidade Digital: Dados, IA e Legalidade",
    instituicao: "Santander Open Academy",
    data: "dez. 2026",
    carga: "8h",
    tags: ["Marketing digital", "IA"],
    arquivo: "assets/certificados/publicidade-digital-santander.pdf",
  },
];

// ------------------------------------------------------------
// Daqui para baixo é a montagem dos cartões na tela.
// ------------------------------------------------------------
(function montarCertificados() {
  const grid = document.getElementById("cert-grid");
  if (!grid) return;

  if (CERTIFICADOS.length === 0) {
    grid.innerHTML = `<p class="cert-vazio">Em breve: estou cursando e publico os certificados aqui conforme concluo.</p>`;
    // Lembrete que só aparece para mim, rodando o site na minha máquina.
    if (location.hostname === "localhost" || location.protocol === "file:") {
      grid.innerHTML += `<p class="cert-dica">Para adicionar: edite a lista <code>CERTIFICADOS</code> no arquivo <code>certificados.js</code>.</p>`;
    }
    return;
  }

  // textContent (em vez de innerHTML) evita que um texto com < ou >
  // quebre a página ou injete HTML indesejado.
  const texto = (tag, classe, valor) => {
    const el = document.createElement(tag);
    if (classe) el.className = classe;
    el.textContent = valor;
    return el;
  };

  for (const cert of CERTIFICADOS) {
    const card = document.createElement("article");
    card.className = "cert-card";

    card.append(texto("h4", null, cert.titulo));
    card.append(texto("p", "cert-org", cert.instituicao));

    const meta = [cert.data, cert.carga].filter(Boolean).join(" · ");
    if (meta) card.append(texto("p", "cert-meta", meta));

    if (Array.isArray(cert.tags) && cert.tags.length) {
      const tags = document.createElement("ul");
      tags.className = "tags cert-tags";
      for (const t of cert.tags) tags.append(texto("li", null, t));
      card.append(tags);
    }

    const links = document.createElement("div");
    links.className = "cert-links";
    if (cert.arquivo) {
      const a = document.createElement("a");
      a.href = cert.arquivo;
      a.target = "_blank";
      a.rel = "noopener";
      a.textContent = "Ver certificado";
      links.append(a);
    }
    if (cert.link) {
      const a = document.createElement("a");
      a.href = cert.link;
      a.target = "_blank";
      a.rel = "noopener";
      a.textContent = "Validar";
      links.append(a);
    }
    if (links.children.length) card.append(links);

    grid.append(card);
  }
})();
