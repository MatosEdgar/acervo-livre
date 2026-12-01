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
  }
];

const listaItensEl = document.getElementById("lista-itens");
const botoesFiltro = document.querySelectorAll(".filtros button");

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

function renderizarItens(filtro = "todos") {
  listaItensEl.innerHTML = "";

  const itensFiltrados = itens.filter((item) => {
    if (filtro === "todos") return true;
    return item.tipo === filtro;
  });

  if (itensFiltrados.length === 0) {
    listaItensEl.innerHTML = "<p>Nenhum item encontrado nessa categoria no momento.</p>";
    return;
  }

  itensFiltrados.forEach((item) => {
    const etiqueta = obterEtiquetaTipo(item);
    const linkZap = criarLinkWhatsApp(item);

    const card = document.createElement("article");
    card.className = "card";

    card.innerHTML = `
      <img src="${item.imagem}" alt="Capa de ${item.titulo}">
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

    listaItensEl.appendChild(card);
  });
}

botoesFiltro.forEach((botao) => {
  botao.addEventListener("click", () => {
    const filtroSelecionado = botao.dataset.filtro;
    renderizarItens(filtroSelecionado);
  });
});

renderizarItens("todos");