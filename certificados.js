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
    carga: "160h",
    tags: ["Algoritmos", "Lógica de programação"],
    link: "https://cloudapp.animaeducacao.com.br/validador-documento/?code=9c71fd13467d48c1bad84f64b73753d5",
    arquivo: "assets/certificados/algoritmos-e-programacao-usjt.pdf",
  },
  {
    titulo: "Fundamentos em UX Design e Interação Humano-Computador",
    instituicao: "Universidade São Judas Tadeu",
    carga: "160h",
    tags: ["UX", "IHC"],
    link: "https://cloudapp.animaeducacao.com.br/validador-documento/?code=d6deef279d6444d98303a17f0bfc889e",
    arquivo: "assets/certificados/ihc-ux-usjt.pdf",
  },
  {
    titulo: "Python",
    instituicao: "Santander Open Academy",
    carga: "8h",
    tags: ["Python"],
    arquivo: "assets/certificados/python.pdf",
  },
  {
    titulo: "AI-900: Fundamentos de IA no Azure",
    instituicao: "Fundação Bradesco · Escola Virtual",
    carga: "16h",
    tags: ["Azure", "IA"],
    arquivo: "assets/certificados/ai-900-azure-bradesco.pdf",
  },
  {
    titulo: "Soluções de IA no GitHub",
    instituicao: "Fundação Bradesco · Escola Virtual",
    carga: "15h",
    tags: ["GitHub", "IA"],
    arquivo: "assets/certificados/solucoes-ia-github-bradesco.pdf",
  },
  {
    titulo: "Bootcamp Itaú: Java com Inteligência Artificial (boas-vindas)",
    instituicao: "DIO",
    carga: "1h",
    tags: ["Java", "IA"],
    arquivo: "assets/certificados/bootcamp-itau-java-ia-dio.pdf",
  },
  {
    titulo: "Fundamentos da IA Moderna: Machine Learning, LLMs, IA Generativa e Agentes",
    instituicao: "DIO",
    carga: "2h",
    tags: ["Machine Learning", "LLMs"],
    arquivo: "assets/certificados/fundamentos-ia-moderna-dio.pdf",
  },
  {
    titulo: "Potencializando Seus Estudos e Carreira com IA (Chatbots, Copilotos e Agentes)",
    instituicao: "DIO",
    carga: "2h",
    tags: ["IA"],
    arquivo: "assets/certificados/estudos-carreira-ia-dio.pdf",
  },
  {
    titulo: "Fluência em Inteligência Artificial",
    instituicao: "Fundação Bradesco · Escola Virtual",
    carga: "4h",
    tags: ["IA"],
    arquivo: "assets/certificados/fluencia-ia-bradesco.pdf",
  },
  {
    titulo: "IA na Prática: Como Dados Bem Estruturados Fazem a Diferença",
    instituicao: "Fundação Bradesco · Escola Virtual",
    carga: "2h",
    tags: ["IA", "Dados"],
    arquivo: "assets/certificados/ia-dados-estruturados-bradesco.pdf",
  },
  {
    titulo: "Inteligência Artificial para Pequenas e Médias Empresas",
    instituicao: "Fundação Bradesco · Escola Virtual",
    carga: "4h",
    tags: ["IA"],
    arquivo: "assets/certificados/ia-pmes-bradesco.pdf",
  },
  {
    titulo: "Prompting Responsável: Maximizar a IA no seu Negócio (Microsoft)",
    instituicao: "Santander Open Academy",
    carga: "8h",
    tags: ["IA", "Prompting"],
    arquivo: "assets/certificados/prompting-responsavel-santander.pdf",
  },
  {
    titulo: "Introdução ao Scratch: Linguagem de Programação na Computação Criativa",
    instituicao: "Fundação Bradesco · Escola Virtual",
    carga: "6h",
    tags: ["Lógica de programação"],
    arquivo: "assets/certificados/scratch-bradesco.pdf",
  },
  {
    titulo: "Microsoft Excel 2016: Intermediário",
    instituicao: "Fundação Bradesco · Escola Virtual",
    carga: "20h",
    tags: ["Excel"],
    arquivo: "assets/certificados/excel-2016-intermediario-bradesco.pdf",
  },
  {
    titulo: "Excel na Prática",
    instituicao: "Fundação Bradesco · Escola Virtual",
    carga: "16h",
    tags: ["Excel"],
    arquivo: "assets/certificados/excel-na-pratica-bradesco.pdf",
  },
  {
    titulo: "Excel",
    instituicao: "Santander Open Academy",
    carga: "8h",
    tags: ["Excel"],
    arquivo: "assets/certificados/excel-santander.pdf",
  },
  {
    titulo: "Microsoft Word 2016: Intermediário",
    instituicao: "Fundação Bradesco · Escola Virtual",
    carga: "12h",
    tags: ["Word"],
    arquivo: "assets/certificados/word-2016-intermediario-bradesco.pdf",
  },
  {
    titulo: "English Fundamentals: Boost your Job Search and CV",
    instituicao: "Santander Open Academy",
    carga: "8h",
    tags: ["Inglês"],
    arquivo: "assets/certificados/english-fundamentals-santander.pdf",
  },
  {
    titulo: "Publicidade Digital: Dados, IA e Legalidade",
    instituicao: "Santander Open Academy",
    carga: "8h",
    tags: ["Marketing digital", "IA"],
    arquivo: "assets/certificados/publicidade-digital-santander.pdf",
  },
];

// ------------------------------------------------------------
// Daqui para baixo é a montagem da lista na tela.
//
// Os certificados são agrupados por instituição. Os grupos aparecem
// em ordem de total de horas (do maior para o menor) e, dentro de
// cada grupo, os cursos seguem a ordem da lista acima.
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
  const criar = (tag, classe, valor) => {
    const el = document.createElement(tag);
    if (classe) el.className = classe;
    if (valor != null) el.textContent = valor;
    return el;
  };

  const link = (classe, href, valor) => {
    const a = criar("a", classe, valor);
    a.href = href;
    a.target = "_blank";
    a.rel = "noopener";
    return a;
  };

  // "16h" -> 16. Se a carga estiver vazia ou fora do padrão, conta 0.
  const horas = (cert) => parseInt(cert.carga, 10) || 0;

  // Map guarda a ordem de inserção: cada instituição aparece
  // uma vez, com a lista dos seus cursos.
  const grupos = new Map();
  for (const cert of CERTIFICADOS) {
    if (!grupos.has(cert.instituicao)) grupos.set(cert.instituicao, []);
    grupos.get(cert.instituicao).push(cert);
  }

  const totalHoras = (lista) => lista.reduce((soma, c) => soma + horas(c), 0);
  const ordenados = [...grupos].sort((a, b) => totalHoras(b[1]) - totalHoras(a[1]));

  for (const [instituicao, lista] of ordenados) {
    const grupo = criar("section", "cert-grupo");

    const topo = criar("header", "cert-grupo-topo");
    topo.append(criar("h3", null, instituicao));
    const qtd = lista.length === 1 ? "1 curso" : `${lista.length} cursos`;
    topo.append(criar("span", "cert-grupo-total", `${qtd} · ${totalHoras(lista)}h`));
    grupo.append(topo);

    // Um cartão por curso. A instituição já está no topo do grupo,
    // então o cartão só tem o nome, as horas e os links.
    const ul = criar("ul", "cert-lista");
    for (const cert of lista) {
      const li = criar("li", "cert-card");
      li.append(criar("h4", null, cert.titulo));

      const rodape = criar("div", "cert-rodape");
      rodape.append(criar("span", "cert-horas", cert.carga || ""));
      const links = criar("div", "cert-links");
      if (cert.arquivo) links.append(link(null, cert.arquivo, "Ver certificado"));
      if (cert.link) links.append(link(null, cert.link, "Validar"));
      rodape.append(links);
      li.append(rodape);

      ul.append(li);
    }
    grupo.append(ul);
    grid.append(grupo);
  }
})();
