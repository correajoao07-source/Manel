document.addEventListener("DOMContentLoaded", () => {
    const cards = document.querySelectorAll(".card");
    const navLinks = document.querySelectorAll(".nav-link");

    // Adiciona interatividade de clique nos cartões da barra lateral
    cards.forEach(card => {
        card.addEventListener("click", () => {
            const infoText = card.getAttribute("data-info");
            alert(infoText);
        });
    });

    // Alterna a classe ativa nos links do menu de navegação ao clicar
    navLinks.forEach(link => {
        link.addEventListener("click", (event) => {
            navLinks.forEach(item => item.classList.remove("active"));
            event.target.classList.add("active");
        });
    });
});
