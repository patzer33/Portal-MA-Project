// main.js - comportamentos da página inicial

// Abrir e fechar o menu no celular
const menuToggle = document.querySelector(".menu-toggle");
const nav = document.querySelector("nav");

menuToggle.addEventListener("click", () => {
  nav.classList.toggle("aberto");
});

// Carregar os números do JSON e mostrar na tela
fetch("data/numeros.json")
  .then(resposta => resposta.json())
  .then(numeros => {
    const container = document.getElementById("lista-numeros");

    numeros.forEach(item => {
      container.innerHTML += `
        <div class="numero-item">
          <span class="valor">${item.valor}</span>
          <span>${item.descricao}</span>
        </div>
      `;
    });
  });
