const marcas = [
["Scania", "SCANIA"],
["Volvo", "VOLVO"],
["Mercedes-Benz", "MB"],
["MAN", "MAN"],
["DAF", "DAF"],
["Iveco", "IVECO"],
["Renault Trucks", "RENAULT"],
["Volkswagen", "VW"],
["Ford Trucks", "FORD"],
["Hino", "HINO"],
["Isuzu", "ISUZU"],
["Mitsubishi Fuso", "FUSO"],
["International", "INT"],
["Peterbilt", "PETERBILT"],
["Kenworth", "KENWORTH"],
["Mack", "MACK"]
];

const produtos = [
"Bicos Injetores",
"Common Rail",
"Bombas Injetoras",
"Bombas de Alta Pressão",
"Unidades Injetoras",
"Turbinas",
"Sensores Diesel",
"Válvulas Reguladoras",
"Filtros Diesel",
"Peças de Motor"
];

const listaMarcas = document.getElementById("lista-marcas");
const listaProdutos = document.getElementById("lista-produtos");

listaMarcas.innerHTML = "";
listaProdutos.innerHTML = "";

marcas.forEach(function(item) {
    const card = document.createElement("div");
    card.className = "card";

    const dominios = {
        "Scania": "scania.com",
        "Volvo": "volvotrucks.com",
        "Mercedes-Benz": "mercedes-benz-trucks.com",
        "MAN": "man.eu",
        "DAF": "daf.com",
        "Iveco": "iveco.com",
        "Renault Trucks": "renault-trucks.com",
        "Volkswagen": "vw.com",
        "Ford Trucks": "ford.com",
        "Hino": "hino-global.com",
        "Isuzu": "isuzu.co.jp",
        "Mitsubishi Fuso": "mitsubishi-fuso.com",
        "International": "international.com",
        "Peterbilt": "peterbilt.com",
        "Kenworth": "kenworth.com",
        "Mack": "macktrucks.com"
    };

    const img = document.createElement("img");

  const logosLocais = {
    "Scania": "Logos_/scania.png",
    "Hino": "Logos_/hino.png",
    "Isuzu": "Logos_/isuzu.png",
    "Iveco": "Logos_/iveco.png"
};

if (logosLocais[item[0]]) {
    img.src = logosLocais[item[0]];
} else {
    img.src = "https://www.google.com/s2/favicons?domain=" + dominios[item[0]] + "&sz=128";
}

    img.alt = "Logo " + item[0];

    img.style.width = "75px";
    img.style.height = "75px";
    img.style.objectFit = "contain";

    img.onerror = function() {
        img.style.display = "none";
    };

    const nome = document.createElement("h3");
    nome.textContent = item[0];

    card.appendChild(img);
    card.appendChild(nome);

    listaMarcas.appendChild(card);
});

produtos.forEach(function(produto) {
const card = document.createElement("div");
card.className = "card";

const nome = document.createElement("h3");
nome.textContent = produto;

card.appendChild(nome);
listaProdutos.appendChild(card);

});
const pesquisa = document.getElementById("pesquisa");

pesquisa.addEventListener("input", function () {
    const termo = pesquisa.value.toLowerCase();

    document.querySelectorAll("#lista-produtos .card").forEach(card => {
        const nome = card.textContent.toLowerCase();

        card.style.display = nome.includes(termo) ? "" : "none";
    });
});
const detalhes = {
  "Bicos Injetores": [
    { foto: "bicos.png/bico1.png", nome: "Não sei ", desc: "Descrição do bico 1." },
    { foto: "bicos.png/bico2.png", nome: "Unidade Scania", desc: "Descrição do bico 2." },
    { foto: "bicos.png/bico3.png", nome: "Unidade C7", desc: "Descrição do bico." },
  ],
  "Common Rail": [
    { foto: "rail1.jpg", nome: "Nome 1", desc: "Descrição 1." }
  ],
  "Bombas Injetoras": [],
  "Bombas de Alta Pressão": [],
  "Unidades Injetoras": [],
  "Turbinas": [
    { foto: "turbina1.jpg", nome: "Nome da turbina 1", desc: "Descrição da turbina 1." }
  ],
  "Sensores Diesel": [],
  "Válvulas Reguladoras": [],
  "Filtros Diesel": [],
  "Peças de Motor": []
};

const modal = document.getElementById('modal');
const modalTitulo = document.getElementById('modal-titulo');
const modalItens = document.getElementById('modal-itens');

listaProdutos.addEventListener('click', function (e) {
  const card = e.target.closest('.card');
  if (!card) return;

  const produto = card.textContent.trim();
  const itens = detalhes[produto] || [];

  modalTitulo.textContent = produto;
  modalItens.innerHTML = itens.length
    ? itens.map(i => `
        <div class="bico">
          <img src="${i.foto}" alt="${i.nome}">
          <h3>${i.nome}</h3>
          <p>${i.desc}</p>
        </div>`).join('')
    : '<p>Em breve, fale com a gente pelo WhatsApp.</p>';

  modal.style.display = 'block';
});

document.getElementById('fechar').onclick = function () {
  modal.style.display = 'none';
};
modal.onclick = function (e) {
  if (e.target === modal) modal.style.display = 'none';
};