const IMAGEM_PADRAO =
  "https://via.placeholder.com/200x280?text=Sem+Capa";

const itens = [
  {
    titulo: "Naruto - Volume 1",
    categoria: "Mangá",
    tipo: "venda",
    preco: "R$ 20,00",
    localizacao: "Centro - Caucaia/CE",
    descricao: "Em ótimo estado, sem páginas rasgadas.",
    imagem: "https://via.placeholder.com/200x280?text=Naruto+Vol+1",
    whatsapp: "5585999999999"
  },
  {
    titulo: "Dom Casmurro",
    categoria: "Livro",
    tipo: "troca",
    preco: "",
    localizacao: "Aldeota - Fortaleza/CE",
    descricao: "Troco por ficção científica ou suspense.",
    imagem: "https://via.placeholder.com/200x280?text=Dom+Casmurro",
    whatsapp: "5585999999999"
  },
  {
    titulo: "Batman: Ano Um",
    categoria: "HQ",
    tipo: "doacao",
    preco: "",
    localizacao: "Parangaba - Fortaleza/CE",
    descricao: "Doação para quem curte quadrinhos clássicos.",
    imagem: "https://via.placeholder.com/200x280?text=Batman+Ano+Um",
    whatsapp: "5585999999999"
  },
  {
    titulo: "Vagabond - volume 1",
    categoria: "Mangá",
    tipo: "venda",
    preco: "R$ 20,00",
    localizacao: "Caucaia/CE",
    descricao: "Em perfeito estado de conservação. Sem qualquer marca de uso",
    imagem: "imagens/Frente_Vagabond_1.jpeg",
    whatsapp: "5585981919856"
  },
  {
    titulo: "Os Senhores dos Anéis",
    categoria: "Livro",
    tipo: "troca",
    preco: "",
    localizacao: "Caucaia - Jurema",
    descricao: "Livro perfeitamente conservado. Sem marcas de uso.",
    imagem: "imagens/osdosaneis.jpeg",
    whatsapp: "5585981919856"
  },
  {
    titulo: "Dragon Ball",
    categoria: "Mangá",
    tipo: "venda",
    preco: "15,00",
    localizacao: "Floriano Peixoto",
    descricao: "Em ótimo estado de conservação.",
    imagem: "imagens/goku.jpg",
    whatsapp: "5585988465875"
  }
];

const listaItensEl = document.getElementById("lista-itens");
const botoesFiltro = document.querySelectorAll(".filtros button");
const campoBusca = document.getElementById("campo-busca");
const filtroCategoria = document.getElementById("filtro-categoria");
const btnLimparFiltros = document.getElementById("btn-limpar-filtros");
const contadorItensEl = document.getElementById("contador-itens");

const modalImagemEl = document.getElementById("modal-imagem");
const modalImgEl = document.getElementById("modal-img");
const modalTituloEl = document.getElementById("modal-titulo");
const modalLocalizacaoEl = document.getElementById("modal-localizacao");
const modalDescricaoEl = document.getElementById("modal-descricao");
const modalWhatsappEl = document.getElementById("modal-whatsapp");
const fecharModalBtn = document.getElementById("fechar-modal");

let filtroTipoAtual = "todos";
let filtroCategoriaAtual = "todas";
let termoBuscaAtual = "";

function obterEtiquetaTipo(item) {
  if (item.tipo === "venda") {
    return { texto: `Venda - ${item.preco}`, classe: "venda" };
  }
  if (item.tipo === "troca") {
    return { texto: "Troca", classe: "troca" };
  }
  return { texto: "Doação", classe: "doacao" };
}

function criarLinkWhatsApp(item) {
  const mensagem = `Olá! Vi o item "${item.titulo}" no Acervo Livre e tenho interesse.`;
  return `https://wa.me/${item.whatsapp}?text=${encodeURIComponent(mensagem)}`;
}

function abrirModalItem(item, srcAtual) {
  modalImgEl.src = srcAtual;
  modalImgEl.alt = `Capa ampliada de ${item.titulo}`;
  modalTituloEl.textContent = item.titulo;
  modalLocalizacaoEl.textContent = item.localizacao;
  modalDescricaoEl.textContent = item.descricao;
  modalWhatsappEl.href = criarLinkWhatsApp(item);
  modalImagemEl.hidden = false;
}

function fecharModalItem() {
  modalImagemEl.hidden = true;
  modalImgEl.src = "";
}

function criarCardItem(item) {
  const etiqueta = obterEtiquetaTipo(item);
  const linkZap = criarLinkWhatsApp(item);

  const card = document.createElement("article");
  card.className = "card";

  const srcImagem = item.imagem && item.imagem.trim() !== ""
    ? item.imagem.trim()
    : IMAGEM_PADRAO;

  card.innerHTML = `
    <img src="${srcImagem}" alt="Capa de ${item.titulo}" loading="lazy">
    <div class="card-conteudo">
      <span class="badge ${etiqueta.classe}">${etiqueta.texto}</span>
      <span class="categoria">${item.categoria}</span>
      <h3>${item.titulo}</h3>
      <p class="localizacao">${item.localizacao}</p>
      <p class="descricao">${item.descricao}</p>
      <a href="${linkZap}" target="_blank" rel="noopener noreferrer" class="btn-whatsapp">
        Tenho interesse (WhatsApp)
      </a>
    </div>
  `;

  const imgEl = card.querySelector("img");
  imgEl.addEventListener("error", () => {
    if (imgEl.src !== IMAGEM_PADRAO) {
      imgEl.src = IMAGEM_PADRAO;
    }
  });

  imgEl.addEventListener("click", () => {
    abrirModalItem(item, imgEl.currentSrc || imgEl.src);
  });

  return card;
}

function destacarBotaoAtivo(tipoSelecionado) {
  botoesFiltro.forEach((botao) => {
    if (botao.dataset.filtro === tipoSelecionado) {
      botao.classList.add("ativo");
    } else {
      botao.classList.remove("ativo");
    }
  });
}

function atualizarVisibilidadeBotaoLimpar() {
  const temFiltroAtivo =
    filtroTipoAtual !== "todos" ||
    filtroCategoriaAtual !== "todas" ||
    termoBuscaAtual.trim() !== "";

  btnLimparFiltros.hidden = !temFiltroAtivo;
}

function atualizarContador(quantidade) {
  if (quantidade === 1) {
    contadorItensEl.textContent = "Mostrando 1 item disponível";
  } else {
    contadorItensEl.textContent = `Mostrando ${quantidade} itens disponíveis`;
  }
}

function itemCorrespondeAosFiltros(item) {
  const bateTipo = filtroTipoAtual === "todos" || item.tipo === filtroTipoAtual;
  const bateCategoria =
    filtroCategoriaAtual === "todas" || item.categoria === filtroCategoriaAtual;

  const textoBusca = termoBuscaAtual.trim().toLowerCase();
  if (!textoBusca) {
    return bateTipo && bateCategoria;
  }

  const conteudoItem = [
    item.titulo,
    item.categoria,
    item.localizacao,
    item.descricao
  ]
    .join(" ")
    .toLowerCase();

  const bateBusca = conteudoItem.includes(textoBusca);
  return bateTipo && bateCategoria && bateBusca;
}

function renderizarItens() {
  listaItensEl.innerHTML = "";
  atualizarVisibilidadeBotaoLimpar();

  const itensFiltrados = itens
    .slice()
    .reverse()
    .filter(itemCorrespondeAosFiltros);

  atualizarContador(itensFiltrados.length);

  if (itensFiltrados.length === 0) {
    listaItensEl.innerHTML = "<p>Nenhum item encontrado com esses filtros.</p>";
    return;
  }

  itensFiltrados.forEach((item) => {
    const card = criarCardItem(item);
    listaItensEl.appendChild(card);
  });
}

function limparTodosFiltros() {
  filtroTipoAtual = "todos";
  filtroCategoriaAtual = "todas";
  termoBuscaAtual = "";
  campoBusca.value = "";
  filtroCategoria.value = "todas";
  destacarBotaoAtivo(filtroTipoAtual);
  renderizarItens();
}

botoesFiltro.forEach((botao) => {
  botao.addEventListener("click", () => {
    filtroTipoAtual = botao.dataset.filtro;
    destacarBotaoAtivo(filtroTipoAtual);
    renderizarItens();
  });
});

campoBusca.addEventListener("input", (evento) => {
  termoBuscaAtual = evento.target.value;
  renderizarItens();
});

filtroCategoria.addEventListener("change", (evento) => {
  filtroCategoriaAtual = evento.target.value;
  renderizarItens();
});

btnLimparFiltros.addEventListener("click", limparTodosFiltros);

fecharModalBtn.addEventListener("click", fecharModalItem);

modalImagemEl.addEventListener("click", (evento) => {
  if (evento.target === modalImagemEl) {
    fecharModalItem();
  }
});

document.addEventListener("keydown", (evento) => {
  if (evento.key === "Escape" && !modalImagemEl.hidden) {
    fecharModalItem();
  }
});

destacarBotaoAtivo(filtroTipoAtual);
renderizarItens();