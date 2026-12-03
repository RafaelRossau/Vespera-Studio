document.addEventListener("DOMContentLoaded", () => {
    // 1. Menu Mobile
    const menuToggle = document.querySelector(".menu-toggle");
    const mainNav = document.getElementById("main-nav");

    if (menuToggle && mainNav) {
        menuToggle.addEventListener("click", () => {
            const isOpen = mainNav.classList.toggle("open");
            menuToggle.setAttribute("aria-expanded", String(isOpen));
        });
    }

    // 2. Filtro de Jogos (Página jogos.html)
    const filterButtons = document.querySelectorAll(".filter-btn");
    const gameCards = document.querySelectorAll(".game-card");

    if (filterButtons.length > 0 && gameCards.length > 0) {
        filterButtons.forEach((btn) => {
            btn.addEventListener("click", () => {
                filterButtons.forEach((b) => b.classList.remove("active"));
                btn.classList.add("active");

                const category = btn.dataset.filter;

                gameCards.forEach((card) => {
                    if (category === "todos" || card.dataset.category === category) {
                        card.style.display = "block";
                    } else {
                        card.style.display = "none";
                    }
                });
            });
        });
    }

    // 3. Validação do Formulário (Página contato.html)
    const contactForm = document.getElementById("contact-form");
    const feedback = document.getElementById("form-feedback");

    if (contactForm && feedback) {
        contactForm.addEventListener("submit", (event) => {
            event.preventDefault();

            const nome = document.getElementById("nome").value.trim();
            const email = document.getElementById("email").value.trim();
            const emailValido = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

            if (nome.length < 2) {
                feedback.textContent = "Por favor, informe um nome ou nickname válido.";
                feedback.className = "form-feedback error";
                return;
            }

            if (!emailValido) {
                feedback.textContent = "Por favor, insira um endereço de e-mail válido.";
                feedback.className = "form-feedback error";
                return;
            }

            feedback.textContent = `Solicitação recebida, ${nome}! Enviaremos os detalhes para ${email}.`;
            feedback.className = "form-feedback success";
            contactForm.reset();
        });
    }
});