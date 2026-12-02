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
    tipos: ["venda", "troca"],
    preco: "R$ 20,00",
    localizacao: "Caucaia/CE",
    descricao: "Em perfeito estado de conservação. Sem qualquer marca de uso",
    imagens: [
      "imagens/Frente_Vagabond_1.jpeg",
      "imagens/costa_vagabond_1.jpeg"
    ],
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
const modalControlesFotoEl = document.getElementById("modal-controles-foto");
const btnFotoAnteriorEl = document.getElementById("btn-foto-anterior");
const btnFotoProximaEl = document.getElementById("btn-foto-proxima");
const modalContadorFotoEl = document.getElementById("modal-contador-foto");
const modalTituloEl = document.getElementById("modal-titulo");
const modalLocalizacaoEl = document.getElementById("modal-localizacao");
const modalDescricaoEl = document.getElementById("modal-descricao");
const modalWhatsappEl = document.getElementById("modal-whatsapp");
const fecharModalBtn = document.getElementById("fechar-modal");

let filtroTipoAtual = "todos";
let filtroCategoriaAtual = "todas";
let termoBuscaAtual = "";

let fotosModalAtual = [];
let indiceFotoModalAtual = 0;
let tituloModalAtual = "";
let toqueInicialX = 0;

function normalizarTipo(valor) {
  if (!valor || typeof valor !== "string") return "";
  const limpo = valor.trim().toLowerCase();
  if (limpo === "doação") return "doacao";
  return limpo;
}

function obterTiposDoItem(item) {
  if (Array.isArray(item.tipos) && item.tipos.length > 0) {
    return item.tipos.map(normalizarTipo).filter(Boolean);
  }
  if (typeof item.tipo === "string" && item.tipo.trim() !== "") {
    return [normalizarTipo(item.tipo)].filter(Boolean);
  }
  return [];
}

function obterListaImagens(item) {
  if (Array.isArray(item.imagens) && item.imagens.length > 0) {
    return item.imagens
      .map((src) => (typeof src === "string" ? src.trim() : ""))
      .filter((src) => src !== "");
  }

  if (typeof item.imagem === "string" && item.imagem.trim() !== "") {
    return [item.imagem.trim()];
  }

  return [IMAGEM_PADRAO];
}

function formatarPreco(preco) {
  if (!preco || typeof preco !== "string") return "";
  const limpo = preco.trim();
  if (!limpo) return "";
  return limpo.toLowerCase().startsWith("r$") ? limpo : `R$ ${limpo}`;
}

function obterEtiquetaTipo(item) {
  const tipos = obterTiposDoItem(item);
  const temVenda = tipos.includes("venda");
  const temTroca = tipos.includes("troca");
  const temDoacao = tipos.includes("doacao");
  const precoFormatado = formatarPreco(item.preco);

  if (temVenda && temTroca) {
    const rotuloVenda = precoFormatado ? `Venda - ${precoFormatado}` : "Venda";
    return { texto: `${rotuloVenda} / Troca`, classe: "venda" };
  }

  if (temVenda) {
    return {
      texto: precoFormatado ? `Venda - ${precoFormatado}` : "Venda",
      classe: "venda"
    };
  }

  if (temTroca) {
    return { texto: "Troca", classe: "troca" };
  }

  if (temDoacao) {
    return { texto: "Doação", classe: "doacao" };
  }

  return { texto: "Disponível", classe: "troca" };
}

function criarLinkWhatsApp(item) {
  const mensagem = `Olá! Vi o item "${item.titulo}" no Acervo Livre e tenho interesse.`;
  return `https://wa.me/${item.whatsapp}?text=${encodeURIComponent(mensagem)}`;
}

function renderizarFotoDoModal() {
  const srcAtual = fotosModalAtual[indiceFotoModalAtual] || IMAGEM_PADRAO;
  modalImgEl.src = srcAtual;
  modalImgEl.alt = `Foto ${indiceFotoModalAtual + 1} de ${fotosModalAtual.length} — ${tituloModalAtual}`;

  if (fotosModalAtual.length > 1) {
    modalControlesFotoEl.hidden = false;
    modalContadorFotoEl.textContent = `${indiceFotoModalAtual + 1} / ${fotosModalAtual.length}`;
  } else {
    modalControlesFotoEl.hidden = true;
  }
}

modalImgEl.addEventListener("error", () => {
  if (modalImgEl.src !== IMAGEM_PADRAO) {
    fotosModalAtual[indiceFotoModalAtual] = IMAGEM_PADRAO;
    modalImgEl.src = IMAGEM_PADRAO;
  }
});

function abrirModalItem(item, fotos) {
  fotosModalAtual = fotos.length > 0 ? fotos.slice() : [IMAGEM_PADRAO];
  indiceFotoModalAtual = 0;
  tituloModalAtual = item.titulo;

  modalTituloEl.textContent = item.titulo;
  modalLocalizacaoEl.textContent = item.localizacao;
  modalDescricaoEl.textContent = item.descricao;
  modalWhatsappEl.href = criarLinkWhatsApp(item);

  renderizarFotoDoModal();
  modalImagemEl.hidden = false;
  document.body.classList.add("modal-aberto");
}

function fecharModalItem() {
  modalImagemEl.hidden = true;
  modalImgEl.src = "";
  fotosModalAtual = [];
  indiceFotoModalAtual = 0;
  document.body.classList.remove("modal-aberto");
}

function mostrarFotoAnterior() {
  if (fotosModalAtual.length <= 1) return;
  indiceFotoModalAtual =
    (indiceFotoModalAtual - 1 + fotosModalAtual.length) % fotosModalAtual.length;
  renderizarFotoDoModal();
}

function mostrarProximaFoto() {
  if (fotosModalAtual.length <= 1) return;
  indiceFotoModalAtual = (indiceFotoModalAtual + 1) % fotosModalAtual.length;
  renderizarFotoDoModal();
}

function criarCardItem(item) {
  const etiqueta = obterEtiquetaTipo(item);
  const linkZap = criarLinkWhatsApp(item);
  const fotos = obterListaImagens(item);
  const primeiraFoto = fotos[0] || IMAGEM_PADRAO;

  const card = document.createElement("article");
  card.className = "card";

  const seloFotos =
    fotos.length > 1
      ? `<span class="badge-fotos">${fotos.length} fotos</span>`
      : "";

  card.innerHTML = `
    <div class="card-midia">
      <img src="${primeiraFoto}" alt="Capa de ${item.titulo}" loading="lazy">
      ${seloFotos}
    </div>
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
    abrirModalItem(item, fotos);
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
  const tiposDoItem = obterTiposDoItem(item);
  const bateTipo =
    filtroTipoAtual === "todos" || tiposDoItem.includes(filtroTipoAtual);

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

btnFotoAnteriorEl.addEventListener("click", mostrarFotoAnterior);
btnFotoProximaEl.addEventListener("click", mostrarProximaFoto);
fecharModalBtn.addEventListener("click", fecharModalItem);

modalImagemEl.addEventListener("click", (evento) => {
  if (evento.target === modalImagemEl) {
    fecharModalItem();
  }
});

document.addEventListener("keydown", (evento) => {
  if (modalImagemEl.hidden) return;
  if (evento.key === "Escape") {
    fecharModalItem();
  } else if (evento.key === "ArrowLeft") {
    mostrarFotoAnterior();
  } else if (evento.key === "ArrowRight") {
    mostrarProximaFoto();
  }
});

modalImgEl.addEventListener("touchstart", (evento) => {
  if (evento.touches.length === 1) {
    toqueInicialX = evento.touches[0].clientX;
  }
}, { passive: true });

modalImgEl.addEventListener("touchend", (evento) => {
  if (fotosModalAtual.length <= 1 || evento.changedTouches.length === 0) return;
  const toqueFinalX = evento.changedTouches[0].clientX;
  const diferencaX = toqueFinalX - toqueInicialX;

  if (Math.abs(diferencaX) > 45) {
    if (diferencaX < 0) {
      mostrarProximaFoto();
    } else {
      mostrarFotoAnterior();
    }
  }
}, { passive: true });

destacarBotaoAtivo(filtroTipoAtual);
renderizarItens();