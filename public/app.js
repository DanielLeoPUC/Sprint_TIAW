const BASE_URL = window.location.origin;

async function carregarcategorias() {
  try {
    const respostap = await fetch(`${BASE_URL}/pessoal`);
    const dadosP = await respostap.json();

    const respostac = await fetch(`${BASE_URL}/comercial`);
    const dadosC = await respostac.json();

    const lista_p = document.getElementById("lista-pessoal");
    const lista_c = document.getElementById("lista-comercial");

    let strTextoPessoal = "";
    let strTextoComercial = "";

    dadosP.forEach((pessoal) => {
      strTextoPessoal += `
        <li class="catfinanceira-item">
          <div class="cardcat">
            <h5 class="tituloCat">${pessoal.nome} - Categoria pessoal</h5>
            <p><strong>Descrição:</strong> ${pessoal.descricao}<br>
            <strong>Tipo:</strong> ${pessoal.tipo}<br>
            <strong>Data:</strong> ${pessoal.data}</p>
          </div>
        </li>`;
    });

    dadosC.forEach((comercial) => {
      strTextoComercial += `
        <li class="catfinanceira-item">
          <div class="cardcat">
            <h5 class="tituloCat">${comercial.nome} - Categoria comercial</h5>
            <p><strong>Descrição:</strong> ${comercial.descricao}<br>
            <strong>Tipo:</strong> ${comercial.tipo}<br>
            <strong>Data:</strong> ${comercial.data}</p>
          </div>
        </li>`;
    });

    lista_p.innerHTML = strTextoPessoal;
    lista_c.innerHTML = strTextoComercial;
  } catch (error) {
    console.error("Erro ao buscar categorias financeiras:", error);
  }
}

async function InserirCategoriasPessoal() {
  try {
    let nome = document.getElementById("categoria_pessoal_nome").value.trim();
    let descricao = document
      .getElementById("categoria_pessoal_descricao")
      .value.trim();
    let tipo = document.getElementById("tipo_pessoal").value.trim();
    let data = DataAtualeFormatada();

    if (!nome || !descricao || !tipo) {
      alert("Preencha todos os campos antes de adicionar!");
      return;
    }

    if (await VerificarSeJaExisteCategoria("pessoal", nome)) {
      alert("Já existe uma categoria pessoal com esse nome!");
      return;
    }

    await fetch(`${BASE_URL}/pessoal`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ nome, descricao, tipo, data }),
    });

    alert("Categoria pessoal inserida com sucesso!");
    LimparFormularioPessoal();
    carregarcategorias();
  } catch (e) {
    console.error("Erro ao inserir categoria pessoal:", e);
    alert("Erro ao inserir categoria pessoal!");
  }
}

async function InserirCategoriasComerciais() {
  try {
    let nome = document.getElementById("categoria_comercial_nome").value.trim();
    let descricao = document
      .getElementById("categoria_comercial_descricao")
      .value.trim();
    let tipo = document.getElementById("tipo_comercial").value.trim();
    let data = DataAtualeFormatada();

    if (!nome || !descricao || !tipo) {
      alert("Preencha todos os campos antes de adicionar!");
      return;
    }

    if (await VerificarSeJaExisteCategoria("comercial", nome)) {
      alert("Já existe uma categoria comercial com esse nome!");
      return;
    }

    await fetch(`${BASE_URL}/comercial`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ nome, descricao, tipo, data }),
    });

    alert("Categoria comercial inserida com sucesso!");
    LimparFormularioComercial();
    carregarcategorias();
  } catch (e) {
    console.error("Erro ao inserir categoria comercial:", e);
    alert("Erro ao inserir categoria comercial!");
  }
}

function DataAtualeFormatada() {
  const agora = new Date();
  const opcoesData = { timeZone: "America/Sao_Paulo" };
  const data = agora.toLocaleDateString("pt-BR", opcoesData);
  const hora = agora.toLocaleTimeString("pt-BR", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
    timeZone: "America/Sao_Paulo",
  });
  return `${data} ${hora}`;
}

async function VerificarSeJaExisteCategoria(endpoint, nome) {
  try {
    const resp = await fetch(`${BASE_URL}/${endpoint}`);
    if (!resp.ok) return false;
    const lista = await resp.json();
    if (!Array.isArray(lista)) return false;

    const normalizar = (txt) =>
      txt
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .toLowerCase()
        .trim();

    const nomeNormalizado = normalizar(nome);

    return lista.some(
      (item) =>
        item &&
        typeof item.nome === "string" &&
        normalizar(item.nome) === nomeNormalizado,
    );
  } catch (e) {
    console.error(`[${endpoint}] Erro na verificação:`, e);
    return false;
  }
}

function LimparFormularioPessoal() {
  document.getElementById("categoria_pessoal_nome").value = "";
  document.getElementById("categoria_pessoal_descricao").value = "";
  document.getElementById("tipo_pessoal").value = "Despesa";
}

function LimparFormularioComercial() {
  document.getElementById("categoria_comercial_nome").value = "";
  document.getElementById("categoria_comercial_descricao").value = "";
  document.getElementById("tipo_comercial").value = "Despesa";
}

window.onload = carregarcategorias;
