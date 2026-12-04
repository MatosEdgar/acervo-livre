const IMAGEM_PADRAO =
  "https://via.placeholder.com/200x280?text=Sem+Capa";

const itens = [
  {
    titulo: "Vagabond - volume do 1 ao 7",
    categoria: "Mangá",
    tipos: ["venda", "troca"],
    preco: "70,00",
    localizacao: "Marechal Rondon (Jurema)",
    descricao: "Todos estão sem qualquer marca de uso, em estado de novo.",
    imagens: [
      "imagens/vagabond01.jpeg",
      "imagens/vagabond02.jpeg",
      "imagens/vagabond03.jpeg",
      "imagens/vagabond04.jpeg"
    ],
    whatsapp: "85988465875",
    disponivel: true
  },
  {
    titulo: "Os Senhores dos Anéis",
    categoria: "Livro",
    tipos: ["venda", "troca"], 
    preco: "40,00",
    localizacao: "Caucaia - Jurema",
    descricao: "Livro perfeitamente conservado. Sem marcas de uso. Apenas com algumas páginas amareladas pelo tempo",
    imagens: [
      "imagens/osdn01.jpeg",
      "imagens/osdn02.jpeg",
      "imagens/osdn03.jpeg"
    ],
    whatsapp: "85981919856",
    disponivel: true
  },
  {
    titulo: "Star Wars Clássicos 1 - Capa Dura",
    categoria: "Livro",
    tipos: ["venda", "troca"],
    preco: "10,00",
    localizacao: "Caucaia/CE",
    descricao: "Em ótimo estado de conservação.",
    imagens: [
      "imagens/star01.jpeg",
      "imagens/star02.jpeg",
      "imagens/star03.jpeg"
    ],
    whatsapp: "85981919856",
    disponivel: true
  },
  {
    titulo: "The Grinch",
    categoria: "Livro",
    tipos: "doacao",
    preco: "",
    localizacao: "Benfica - Jurema",
    descricao: "Em perfeito estado.",
    imagens: [
      "imagens/debora01.jpeg",
      "imagens/debora02.jpeg",
      "imagens/debora03.jpeg"
    ],
    whatsapp: "5585981919856",
    disponivel: true
  },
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
const modalCompartilharBtn = document.getElementById("modal-compartilhar");
const fecharModalBtn = document.getElementById("fechar-modal");

let filtroTipoAtual = "todos";
let filtroCategoriaAtual = "todas";
let termoBuscaAtual = "";

let fotosModalAtual = [];
let indiceFotoModalAtual = 0;
let tituloModalAtual = "";
let itemModalAtual = null;
let toqueInicialX = 0;

function itemEstaDisponivel(item) {
  return item.disponivel !== false;
}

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

function normalizarTelefoneWhatsApp(telefone) {
  if (!telefone) return "";
  const digitos = String(telefone).replace(/\D/g, "");
  if (!digitos) return "";
  if (digitos.startsWith("55") && digitos.length >= 12) {
    return digitos;
  }
  return `55${digitos}`;
}

function criarLinkWhatsApp(item) {
  const numeroFormatado = normalizarTelefoneWhatsApp(item.whatsapp);
  const mensagem = `Olá! Vi o item "${item.titulo}" no Acervo Livre e tenho interesse.`;
  return `https://wa.me/${numeroFormatado}?text=${encodeURIComponent(mensagem)}`;
}

async function compartilharItem(item, botaoEl) {
  if (!item || !botaoEl) return;
  const etiqueta = obterEtiquetaTipo(item);
  const textoCompartilhar = `Confira "${item.titulo}" (${etiqueta.texto}) em ${item.localizacao} no Acervo Livre: ${window.location.href}`;

  if (navigator.share) {
    try {
      await navigator.share({
        title: `${item.titulo} — Acervo Livre`,
        text: textoCompartilhar,
        url: window.location.href
      });
      return;
    } catch (erro) {
      if (erro && erro.name === "AbortError") {
        return;
      }
    }
  }

  try {
    await navigator.clipboard.writeText(textoCompartilhar);
    const textoOriginal = botaoEl.textContent;
    botaoEl.textContent = "Link copiado!";
    setTimeout(() => {
      botaoEl.textContent = textoOriginal;
    }, 1800);
  } catch {
    window.prompt("Copie o texto para compartilhar:", textoCompartilhar);
  }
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
  itemModalAtual = item;
  fotosModalAtual = fotos.length > 0 ? fotos.slice() : [IMAGEM_PADRAO];
  indiceFotoModalAtual = 0;
  tituloModalAtual = item.titulo;

  modalTituloEl.textContent = item.titulo;
  modalLocalizacaoEl.textContent = item.localizacao;
  modalDescricaoEl.textContent = item.descricao;
  modalWhatsappEl.href = criarLinkWhatsApp(item);
  modalCompartilharBtn.textContent = "Compartilhar";

  renderizarFotoDoModal();
  modalImagemEl.hidden = false;
  document.body.classList.add("modal-aberto");
}

function fecharModalItem() {
  modalImagemEl.hidden = true;
  modalImgEl.src = "";
  fotosModalAtual = [];
  indiceFotoModalAtual = 0;
  itemModalAtual = null;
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
      <div class="acoes-card">
        <a href="${linkZap}" target="_blank" rel="noopener noreferrer" class="btn-whatsapp">
          Tenho interesse (WhatsApp)
        </a>
        <button type="button" class="btn-compartilhar">
          Compartilhar
        </button>
      </div>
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

  const btnCompartilhar = card.querySelector(".btn-compartilhar");
  btnCompartilhar.addEventListener("click", () => {
    compartilharItem(item, btnCompartilhar);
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
  if (!itemEstaDisponivel(item)) {
    return false;
  }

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

modalCompartilharBtn.addEventListener("click", () => {
  compartilharItem(itemModalAtual, modalCompartilharBtn);
});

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