const alunos = [
  "Alex Farias Bentes",
  "Andrei Silva dos Santos",
  "Angel Luis Rodriguez Vizcaino",
  "Arnaldo William Reis Trindade",
  "Breno Ferreira Ribeiro",
  "Carlos Gabriel Teixeira Nahmias Costa",
  "Cinthia Raquel Ferreira da Costa",
  "Claudio Matheus Mendes Gaia",
  "Daiene Ramires de Oliveira",
  "Daniel Castro Amurim",
  "Daniela Tatiane da Silva e Silva",
  "Emanuel Pinheiro da Cunha",
  "Flavia Tainara Fonseca da Cruz",
  "Gabriel Ferreira de Menezes",
  "Gabriel Ribeiro da Silva",
  "Henrique Paiva Araújo",
  "Hevelyn Oliveira das Chagas",
  "Hyago Juan Melo de Lima",
  "Isaac Aquino Guedes",
  "Jackeline Gonzaga Fioravante",
  "Janssen Josué Colares Braga",
  "Jefferson Costa da Silva",
  "Jhonata Brito Almeida",
  "Joao Victor da Silva Pequeno",
  "Joao Vitor Guterres da Silva",
  "Kawan Silva do Nascimento",
  "Kennedy De Souza Chagas",
  "Kid Andre Barroso de Souza",
  "Leticia de Oliveira Coelho",
  "Lídia Leticia da Silva Reis",
  "Luana Mendonça Tavares",
  "Luana Rodrigues de Lima",
  "Lucas Vitor Conceição da Costa",
  "Luciano Ferreira Soares",
  "Miguel Henrique da Silva Macedo",
  "Pedro Breno Ferreira Mota",
  "Rafael de Almeida Barbosa",
  "Rafael Henrique Da Silva Macedo",
  "Rafael Mateus Viana de Souza",
  "Ricardo Teixeira Santos Filho",
  "Ricardo Victor Batista do Nascimento Cardoso",
  "Ruhan Augusto de Souza Leda",
  "Sara Camilly Cinque Ernesto",
  "Sérgio Gabriel da Fonseca Carivali",
  "Thiago Fernandes Ribeiro",
  "Tiago Barrozo dos Santos",
  "Victor de Franca Assayag",
  "Vitor Vinicius Freire de Souza",
  "Wasney Ribeiro Braga",
  "Wellington Geovani Ferreira Ribeiro",
];
const professores = [
  { nome: "Prof. Jackson Silva", disciplina: "Estrutura de Dados" },
  { nome: "Prof. Érico Borgonove", disciplina: "Programação Web Back-End" },
  { nome: "Profa. Maria Manfredo", disciplina: "Redes de Computadores" },
  { nome: "Prof. Francisco Neto", disciplina: "Projeto de Banco de Dados" },
  { nome: "Profa. Déborah Sisco", disciplina: "Projeto de Sistemas" },
  {
    nome: "Prof. Comunicação e Expressão",
    disciplina: "Comunicação e Expressão",
  },
  {
    nome: "Prof. Metodologia Científica",
    disciplina: "Metodologia Científica",
  },
  {
    nome: "Prof. Matemática Aplicada",
    disciplina: "Matemática Aplicada à Computação",
  },
];
const materias = [
  "Redes de Computadores",
  "Estrutura de Dados",
  "Programação Web Back-End",
  "Projeto de Banco de Dados",
  "Projeto de Sistemas",
  "Comunicação e Expressão",
  "Metodologia Científica",
  "Matemática Aplicada à Computação",
];
const state = {
  role: "aluno",
  user: null,
  boletopago: false,
  avisos: [
    {
      tipo: "Evento",
      txt: "II Jornada de Capacitações UniESBAM — 09 e 10 de junho. Programação de ADS disponível no mural.",
    },
    {
      tipo: "Aula",
      txt: "Dias 08 e 18 de maio não haverá aula da Profa. Déborah Sisco.",
    },
    {
      tipo: "Projeto",
      txt: "Projeto interdisciplinar: acompanhar cronograma e entrega final.",
    },
    {
      tipo: "Prova",
      txt: "Fique atento às avaliações integradoras e institucionais.",
    },
  ],
  recados: [],
};
function $(id) {
  return document.getElementById(id);
}
function loginScreen() {
  app.innerHTML = `<div class="wrap"><section class="hero"><div class="heroInfo"><div class="brand"><img class="brandLogoImg" src="assets/saa-logo.png" alt="Logo SAA"><div class="brandText"><b>SAA</b><br><span>Aprenda do seu jeito com o SAA</span></div></div><h1>Aprenda do seu jeito com o SAA</h1><p>Uma plataforma inteligente com avisos, chat e suporte personalizado para seus estudos.</p><div class="appPills"><span class="badge">Interface moderna</span> <span class="badge warn">🔐 Acesso simples</span> <span class="badge purple">SAAbot tutor</span></div></div><div class="loginBox"><div class="phoneTop"><b>Acesso SAA</b></div><div class="mascotLogin"><img src="assets/saa-mascote.png" alt="Mascote SAAbot"><div><b>Olá! Eu sou o SAAbot.</b><br><small>Olá! Eu sou o SAAbot 👋
Digite seu primeiro nome para começar sua experiência de aprendizagem.</small></div></div><div class="tabs"><button class="tab active" id="tabAluno">Aluno</button><button class="tab" id="tabProf">Professor</button></div><div class="field"><label>Login</label><div class="selectWrap"><input class="input" id="nomeLogin" autocomplete="off" placeholder="Digite seu primeiro nome" /><div class="list" id="nameList"></div></div></div><div class="field"><label>Senha</label><input class="input" id="senha" type="password" placeholder="Digite sua senha" /></div><div id="error" class="error"></div><button class="btn" id="entrar">Entrar no SAA</button><p class="loginHint">Comece digitando seu nome. Seu perfil aparecerá automaticamente.</p></div></section></div>`;
  bindLogin();
}
function bindLogin() {
  const getNames = () =>
    state.role === "aluno" ? alunos : professores.map((p) => p.nome);

  const clearSelection = () => {
    state.user = null;
    nomeLogin.value = "";
    nameList.innerHTML = "";
    nameList.classList.remove("show");
    error.textContent = "";
  };

  const renderSuggestions = () => {
    const termo = nomeLogin.value.trim().toLowerCase();
    state.user = null;
    if (termo.length < 2) {
      nameList.innerHTML = "";
      nameList.classList.remove("show");
      return;
    }
    const matches = getNames()
      .filter((n) => n.toLowerCase().includes(termo))
      .slice(0, 6);
    nameList.innerHTML = matches.length
      ? matches.map((n) => `<button type="button" data-name="${n}">${n}</button>`).join("")
      : `<button type="button" disabled>Nenhum nome encontrado</button>`;
    nameList.classList.add("show");
  };

  tabAluno.onclick = () => {
    state.role = "aluno";
    tabAluno.classList.add("active");
    tabProf.classList.remove("active");
    nomeLogin.placeholder = "Digite seu primeiro nome";
    clearSelection();
  };
  tabProf.onclick = () => {
    state.role = "professor";
    tabProf.classList.add("active");
    tabAluno.classList.remove("active");
    nomeLogin.placeholder = "Digite o nome do professor";
    clearSelection();
  };
  nomeLogin.oninput = renderSuggestions;
  nomeLogin.onfocus = renderSuggestions;
  nameList.onclick = (e) => {
    if (e.target.dataset.name) {
      state.user = e.target.dataset.name;
      nomeLogin.value = state.user;
      nameList.classList.remove("show");
      error.textContent = "";
    }
  };
  entrar.onclick = () => {
    const typed = nomeLogin.value.trim().toLowerCase();
    const exact = getNames().find((n) => n.toLowerCase() === typed);
    if (exact) state.user = exact;
    if (!state.user) {
      error.textContent = "Digite seu nome e selecione quando ele aparecer.";
      return;
    }
    if (senha.value !== "1234") {
      error.textContent = "Senha incorreta. Use a senha padrão 1234.";
      return;
    }
    dashboard();
  };
}
function dashboard() {
  app.innerHTML = `<div class="dash"><aside class="side"><div class="brand"><img class="sideLogoImg" src="assets/saa-logo.png" alt="SAA"><div><h2>SAA</h2><small>${state.role === "aluno" ? "Área do Aluno" : "Área do Professor"}</small></div></div><div class="userCard"><b>${state.user}</b><br><small>${state.role === "professor" ? professores.find((p) => p.nome === state.user)?.disciplina || "Professor" : "Aluno ADS"}</small></div><nav class="nav" id="nav"></nav><button class="btn" onclick="loginScreen()">Sair</button></aside><main class="main"><div class="topbar"><div><h2 id="pageTitle">Início</h2><p id="pageSub">Bem-vindo(a), ${state.user}.</p></div><span class="badge">Apresentação dinâmica</span></div><div id="content"></div></main></div>`;
  const items =
    state.role === "aluno"
      ? [
          "Início",
          "Matérias",
          "Avisos",
          "Boleto",
          "Chatbot",
          "Mensagens",
          "Eventos",
        ]
      : ["Início", "Turma", "Lembretes", "Chatbot", "Mensagens", "Eventos"];
  nav.innerHTML = items
    .map(
      (i, k) =>
        `<button class="${k === 0 ? "active" : ""}" onclick="route('${i}', this)">${i}</button>`,
    )
    .join("");
  route("Início", nav.querySelector("button"));
}
function route(page, btn) {
  document
    .querySelectorAll(".nav button")
    .forEach((b) => b.classList.remove("active"));
  if (btn) btn.classList.add("active");
  pageTitle.textContent = page;
  content.innerHTML = pages[page]();
  bindPage(page);
}
const repCards = () =>
  `<div class="card rep"><div class="avatar">👨‍💼</div><div><h3>Andrei Silva dos Santos</h3><p><b>Representante da turma</b><br>Contato principal para dúvidas, organização da turma e avisos rápidos.</p></div></div><div class="card rep"><div class="avatar">👩‍💼</div><div><h3>Hevelyn Oliveira das Chagas</h3><p><b>Vice-representante</b><br>Apoio à turma, comunicação com professores e acompanhamento dos recados.</p></div></div>`;
const avisoHtml = () =>
  state.avisos
    .map(
      (a) =>
        `<div class="notice"><span class="badge warn">${a.tipo}</span><div><strong>${a.txt}</strong><small>Disponível para alunos e professores.</small></div></div>`,
    )
    .join("");
const pages = {
  Início: () =>
    `<div class="cards"><div class="card"><h3>Olá, ${state.user.split(" ")[0]}!</h3><p>Seu painel foi aberto com seu próprio nome. Use as opções ao lado para demonstrar o app.</p></div><div class="card"><h3>Próximos avisos</h3>${avisoHtml()}</div><div class="card"><h3>Destaques da turma</h3>${repCards()}</div></div>`,
  Matérias: () =>
    `<div class="cards">${materias.map((m) => `<div class="card subject ${["Redes de Computadores", "Estrutura de Dados", "Programação Web Back-End"].includes(m) ? "mainSub" : ""}"><h3>${m}</h3><p>${descMateria(m)}</p><button class="tab active" onclick="askBot('Crie uma aula de ${m}')">Pedir aula ao chatbot</button></div>`).join("")}</div>`,
  Avisos: () =>
    `<div class="card"><h3>Mural acadêmico</h3>${avisoHtml()}</div><br>${repCards()}`,
  Boleto: () =>
    `<div class="card"><h3>Mensalidade</h3><div class="pay"><div><p>Vencimento todo dia <b>05</b>.</p><p class="payStatus ${state.boletopago ? "paid" : "unpaid"}">Status: ${state.boletopago ? "Pago" : "Pendente"}</p></div><button class="btn smallBtn" id="togglePay">${state.boletopago ? "Marcar como pendente" : "Marcar como pago"}</button></div></div><div class="card"><h3>Alertas financeiros</h3><p>O boleto aparece somente para aluno. Professor não visualiza esta área.</p></div>`,
  Chatbot: () => chatPage(),
  Mensagens: () =>
    state.role === "aluno"
      ? `<div class="card"><h3>Enviar mensagem ao professor</h3><div class="miniForm"><select class="input" id="destino">${professores.map((p) => `<option>${p.nome}</option>`).join("")}</select><input class="input" id="assunto" placeholder="Assunto"/><textarea class="input" id="textoMsg" placeholder="Digite sua mensagem"></textarea><button class="btn smallBtn" id="sendMsg">Enviar</button></div></div><div class="card"><h3>Suas mensagens</h3><div id="listaMsg">${renderMsgs()}</div></div>`
      : `<div class="card"><h3>Mensagens recebidas</h3><p>Você visualiza somente as mensagens enviadas para o seu perfil de professor.</p><div id="listaMsg">${renderMsgs()}</div></div>`,
  Eventos: () =>
    `<div class="card"><h3>II Jornada de Capacitações UniESBAM</h3><p>Evento acadêmico com programação para ADS nos dias 09 e 10 de junho.</p></div><div class="imageGrid"><img class="eventImg" src="assets/jornada-programacao.jpeg"><img class="eventImg" src="assets/jornada-ads.jpeg"><img class="eventImg" src="assets/jornada-lotes.jpeg"><img class="eventImg" src="assets/redes-manfredo.jpeg"></div>`,
  Turma: () =>
    `<div class="cards">${repCards()}<div class="card"><h3>Alunos cadastrados</h3><div class="tableWrap"><table class="table"><tbody>${alunos.map((a, i) => `<tr><td>${i + 1}</td><td>${a}</td></tr>`).join("")}</tbody></table></div></div></div>`,
  Lembretes: () =>
    `<div class="card"><h3>Cadastrar lembrete</h3><div class="miniForm"><select class="input" id="alvo"><option>Toda a turma</option>${alunos.map((a) => `<option>${a}</option>`).join("")}</select><input class="input" id="tipoLembrete" placeholder="Tipo: prova, trabalho, projeto..."/><textarea class="input" id="txtLembrete" placeholder="Digite o lembrete"></textarea><button class="btn smallBtn" id="addAviso">Publicar</button></div></div><div class="card"><h3>Lembretes publicados</h3><div id="muralProf">${avisoHtml()}</div></div>`,
};
function bindPage(page) {
  if (page === "Boleto")
    togglePay.onclick = () => {
      state.boletopago = !state.boletopago;
      route("Boleto", document.querySelector(".nav button.active"));
    };
  if (page === "Chatbot") bindChat();
  if (page === "Mensagens" && state.role === "aluno")
    sendMsg.onclick = () => {
      state.recados.unshift({
        de: state.user,
        para: destino.value,
        assunto: assunto.value || "Sem assunto",
        txt:
          textoMsg.value || "Mensagem de teste enviada durante a apresentação.",
      });
      listaMsg.innerHTML = renderMsgs();
      textoMsg.value = "";
      assunto.value = "";
    };
  if (page === "Lembretes")
    addAviso.onclick = () => {
      state.avisos.unshift({
        tipo: tipoLembrete.value || "Lembrete",
        txt: `${txtLembrete.value || "Novo lembrete acadêmico."} — Para: ${alvo.value}`,
      });
      muralProf.innerHTML = avisoHtml();
      txtLembrete.value = "";
    };
}
function chatPage() {
  return `<div class="card"><h3>SAAbot acadêmico</h3><div class="chat" id="chat"><div class="msg bot">Olá! Eu sou o SAAbot. Pergunte sobre redes, estrutura de dados, backend, provas, boletos, projetos, livros ou vídeos.</div></div><div class="chatForm"><input class="input" id="chatInput" placeholder="Ex: explique pilha e fila"/><button class="btn smallBtn" id="chatBtn">Perguntar</button></div><p><button class="tab" onclick="askBot('Explique pilha e fila')">Pilha e fila</button> <button class="tab" onclick="askBot('Quando vence o boleto?')">Boleto</button> <button class="tab" onclick="askBot('Tem evento na faculdade?')">Evento</button> <button class="tab" onclick="askBot('Crie uma aula de redes')">Aula de redes</button></p></div>`;
}
function bindChat() {
  chatBtn.onclick = () => askBot(chatInput.value);
  chatInput.onkeydown = (e) => {
    if (e.key === "Enter") askBot(chatInput.value);
  };
}
function askBot(q) {
  const chatEl = $("chat");
  if (!chatEl) {
    route(
      "Chatbot",
      [...document.querySelectorAll(".nav button")].find(
        (b) => b.textContent === "Chatbot",
      ),
    );
    setTimeout(() => askBot(q), 50);
    return;
  }
  if (!q.trim()) return;
  chatEl.innerHTML += `<div class="msg me">${q}</div>`;
  chatInput.value = "";
  setTimeout(() => {
    chatEl.innerHTML += `<div class="msg bot">${botAnswer(q)}</div>`;
    chatEl.scrollTop = chatEl.scrollHeight;
  }, 350);
  chatEl.scrollTop = chatEl.scrollHeight;
}
function botAnswer(q) {
  q = q.toLowerCase();
  if (q.includes("pilha") || q.includes("fila"))
    return "<b>Pilha</b> usa LIFO: o último que entra é o primeiro que sai. <b>Fila</b> usa FIFO: o primeiro que entra é o primeiro que sai. Exemplo: pilha de pratos e fila de banco. Vídeo sugerido: Estruturas de Dados - Pilhas e Filas. Livro: Estruturas de Dados e Algoritmos em C.";
  if (q.includes("boleto") || q.includes("mensalidade"))
    return "A mensalidade vence todo dia <b>05</b>. Na área do aluno você pode marcar o boleto como pago ou pendente.";
  if (q.includes("evento") || q.includes("jornada"))
    return "Temos a <b>II Jornada de Capacitações UniESBAM</b>, dias 09 e 10 de junho, com programação de ADS e capacitações práticas.";
  if (q.includes("redes") || q.includes("osi"))
    return "Aula rápida de Redes: o modelo OSI organiza a comunicação em camadas. Foque em Física, Enlace e Rede; depois estude TCP/IP, IP, máscara, sub-redes, DNS, ARP e ICMP.";
  if (q.includes("backend") || q.includes("node"))
    return "Backend: estude Node.js, Express, Sequelize, MySQL, MVC, CRUD, status HTTP e bcrypt. Exemplo: create() cadastra, findAll() lista, update() altera e destroy() remove.";
  if (q.includes("estrutura") || q.includes("dados"))
    return "Estrutura de Dados organiza informações para resolver problemas. Foque em vetor, lista, pilha, fila, árvore, grafo, busca, ordenação e Big-O.";
  if (q.includes("livro"))
    return "Sugestões: Redes de Computadores de Tanenbaum; Algoritmos de Cormen; Estruturas de Dados em C; Node.js Design Patterns para backend.";
  if (q.includes("vídeo") || q.includes("video"))
    return "Sugestão de busca no YouTube: “modelo OSI explicado”, “pilha e fila em C”, “CRUD Node Express Sequelize” e “sub-redes passo a passo”.";
  if (q.includes("débora") || q.includes("debora"))
    return "Lembrete da Profa. Déborah: dias <b>08 e 18 de maio</b> não haverá aula.";
  return "Entendi sua dúvida. Para a apresentação, eu responderia assim: primeiro explico o conceito, depois dou um exemplo prático e finalizo indicando material de estudo. Você pode perguntar sobre prova, trabalho, redes, backend, estrutura de dados ou evento.";
}
function renderMsgs() {
  const visiveis = state.recados.filter((m) => {
    if (state.role === "aluno") return m.de === state.user || m.para === state.user;
    return m.para === state.user || m.de === state.user;
  });
  return visiveis.length
    ? visiveis
        .map(
          (m) =>
            `<div class="notice"><span class="badge">${m.assunto}</span><div><strong>De: ${m.de} → Para: ${m.para}</strong><p>${m.txt}</p></div></div>`,
        )
        .join("")
    : state.role === "aluno"
      ? "<p>Nenhuma mensagem sua enviada ainda. As mensagens dos colegas não aparecem aqui.</p>"
      : "<p>Nenhuma mensagem recebida para este professor ainda.</p>";
}
function descMateria(m) {
  return (
    {
      "Redes de Computadores":
        "Modelo OSI, TCP/IP, endereçamento, sub-redes, protocolos e diagnóstico.",
      "Estrutura de Dados":
        "Listas, pilhas, filas, árvores, grafos, busca, ordenação e Big-O.",
      "Programação Web Back-End":
        "Node.js, Express, Sequelize, MySQL, MVC, CRUD e segurança.",
      "Projeto de Sistemas":
        "Lean Inception, documentação, arquitetura, prototipação, MVP e validação.",
      "Projeto de Banco de Dados":
        "MER, modelo relacional, SQL, chaves, normalização e consultas.",
      "Comunicação e Expressão":
        "Leitura, escrita acadêmica, interpretação e apresentação oral.",
      "Metodologia Científica":
        "Pesquisa, normas, artigo, referências e estrutura científica.",
      "Matemática Aplicada à Computação":
        "Lógica, conjuntos, matrizes, probabilidade e análise matemática.",
    }[m] || "Conteúdo acadêmico cadastrado."
  );
}
loginScreen();
