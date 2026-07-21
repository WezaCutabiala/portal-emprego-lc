document.addEventListener("DOMContentLoaded", function () {

    checkLogin();

    const user = getUser();

    if (!user) {
        return;
    }

    // Renderizar menu conforme o role
    renderMenu("dashboard.html");

    // Mensagem de boas-vindas
    setWelcomeMessage();

    // Título do dashboard
    const title =
        document.getElementById("dashboardTitle");

    if (!title) {
        return;
    }

    if (user.role === "CANDIDATE") {

        title.textContent =
            "Área do Candidato";

    }

    else if (user.role === "EMPLOYER") {

        title.textContent =
            "Área da Empresa";

    }

    else if (user.role === "ADMIN") {

        title.textContent =
            "Área do Administrador";

    }

});