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


    dadosP.forEach((p) => {
      strTextoPessoal += `
        <li class="catfinanceira-item">
          <div class="cardcat"
               data-id="${p.id}"
               data-nome="${p.nome}"
               data-descricao="${p.descricao}"
               data-tipo="${p.tipo}"
               data-data="${p.data}">
            
            <h5 class="tituloCat">${p.nome} - Categoria pessoal</h5>
            <p>
              <strong>Descrição:</strong> ${p.descricao}<br>
              <strong>Grupo:</strong> ${p.tipo}<br>
              <strong>Data:</strong> ${p.data}
            </p>

           <button onclick="ExcluirCatP(this)">Excluir</button>
           <button  onclick="AlterarCatP(this)">Alterar</button>


          </div>
        </li>`;
    });


    dadosC.forEach((c) => {
      strTextoComercial += `
        <li class="catfinanceira-item">
          <div class="cardcat"
               data-id="${c.id}"
               data-nome="${c.nome}"
               data-descricao="${c.descricao}"
               data-tipo="${c.tipo}"
               data-data="${c.data}">
            
            <h5 class="tituloCat">${c.nome} - Categoria comercial</h5>
            <p>
              <strong>Descrição:</strong> ${c.descricao}<br>
              <strong>Grupo:</strong> ${c.tipo}<br>
              <strong>Data:</strong> ${c.data}
            </p>

          <button onclick="ExcluirCatC(this)">Excluir</button>
          <button onclick="AlterarCatC(this)">Alterar</button>

          </div>
        </li>`;
    });

    lista_p.innerHTML = strTextoPessoal;
    lista_c.innerHTML = strTextoComercial;

  } catch (error) {
    console.error("Erro ao buscar categorias:", error);
  }
}


async function InserirCategoriasPessoal() {
  try {
    let nome = document.getElementById("categoria_pessoal_nome").value.trim();
    let descricao = document.getElementById("categoria_pessoal_descricao").value.trim();
    let tipo = document.getElementById("tipo_pessoal").value.trim();
    let data = DataAtualeFormatada();

    if (!nome || !descricao || !tipo) {
      alert("Preencha todos os campos!");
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

    alert("Categoria pessoal inserida!");
    LimparFormularioPessoal();
    carregarcategorias();

  } catch (e) {
    console.error("Erro ao inserir categoria pessoal:", e);
    alert("Erro ao inserir!");
  }
}


async function InserirCategoriasComerciais() {
  try {
    let nome = document.getElementById("categoria_comercial_nome").value.trim();
    let descricao = document.getElementById("categoria_comercial_descricao").value.trim();
    let tipo = document.getElementById("tipo_comercial").value.trim();
    let data = DataAtualeFormatada();

    if (!nome || !descricao || !tipo) {
      alert("Preencha todos os campos!");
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

    alert("Categoria comercial inserida!");
    LimparFormularioComercial();
    carregarcategorias();

  } catch (e) {
    console.error("Erro ao inserir categoria comercial:", e);
    alert("Erro ao inserir!");
  }
}

async function AtualizarCatP() {
  let id = document.getElementById("categoria_pessoal_id").value;
  let nome = document.getElementById("categoria_pessoal_nome").value.trim();
  let descricao = document.getElementById("categoria_pessoal_descricao").value.trim();
  let tipo = document.getElementById("tipo_pessoal").value.trim();

  await fetch(`${BASE_URL}/pessoal/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ nome, descricao, tipo, data: DataAtualeFormatada() }),
  });

  alert("Categoria pessoal atualizada!");
  carregarcategorias();
}

function AlterarCatP(botao) {
  const card = botao.closest(".cardcat");
  if (!card) return;

  abrirModalEdicao(
    card.dataset.id,
    card.dataset.nome,
    card.dataset.descricao,
    card.dataset.tipo,
    "pessoal"
  );
}

function AlterarCatC(botao) {
  const card = botao.closest(".cardcat");
  if (!card) return;

  abrirModalEdicao(
    card.dataset.id,
    card.dataset.nome,
    card.dataset.descricao,
    card.dataset.tipo,
    "comercial"
  );
}

async function SalvarAlteracao() {
  const id = document.getElementById("editar_id").value;
  const nome = document.getElementById("editar_nome").value.trim();
  const descricao = document.getElementById("editar_descricao").value.trim();
  const tipo = document.getElementById("editar_tipo").value.trim();

  await fetch(`${BASE_URL}/${window.endpointPUT}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      nome,
      descricao,
      tipo,
      data: DataAtualeFormatada(),
    }),
  });

  bootstrap.Modal.getInstance(document.getElementById("modalEditar")).hide();
  carregarcategorias();
}

async function SalvarAlteracao() {
  const id = document.getElementById("editar_id").value;

  const nome = document.getElementById("editar_nome").value.trim();
  const descricao = document.getElementById("editar_descricao").value.trim();

 
  const card = document.querySelector(`.cardcat[data-id='${id}']`);
  const tipo = card.dataset.tipo; 

  await fetch(`${BASE_URL}/${window.endpointPUT}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      nome,
      descricao,
      tipo, 
      data: DataAtualeFormatada()
    }),
  });

  bootstrap.Modal.getInstance(document.getElementById("modalEditar")).hide();
  carregarcategorias();
}



async function ExcluirCatP(botao) {
  const card = botao.closest(".cardcat");
  const id = card.dataset.id;

  if (!confirm("Deseja excluir?")) return;

  await fetch(`${BASE_URL}/pessoal/${id}`, { method: "DELETE" });
  carregarcategorias();
}

async function ExcluirCatC(botao) {
  const card = botao.closest(".cardcat");
  const id = card.dataset.id;

  if (!confirm("Deseja excluir?")) return;

  await fetch(`${BASE_URL}/comercial/${id}`, { method: "DELETE" });
  carregarcategorias();
}

function DataAtualeFormatada() {
  const agora = new Date();
  return agora.toLocaleDateString("pt-BR") +
         " " +
         agora.toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" });
}

async function VerificarSeJaExisteCategoria(endpoint, nome) {
  try {
    
    const resp = await fetch(`${BASE_URL}/${endpoint}`);
    const lista = await resp.json();


    const normalizar = (txt) =>
      txt.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();

    const nomeNormalizado = normalizar(nome);

    return lista.some(
      (item) => normalizar(item.nome) === nomeNormalizado
    );

  } catch (e) {
    console.error("Erro ao verificar categoria:", e);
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


function abrirModalEdicao(id, nome, descricao, tipo, endpoint) {
  document.getElementById("editar_id").value = id;
  document.getElementById("editar_nome").value = nome;
  document.getElementById("editar_descricao").value = descricao;
  document.getElementById("editar_tipo").value = tipo;

  window.endpointPUT = endpoint;

  new bootstrap.Modal(document.getElementById("modalEditar")).show();
}


window.onload = carregarcategorias;
