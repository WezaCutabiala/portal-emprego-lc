function getUser() {

    const user =
        localStorage.getItem("user");

    if (!user) {

        return null;

    }

    try {

        return JSON.parse(user);

    }

    catch (error) {

        console.error(
            "Erro ao ler utilizador:",
            error
        );

        return null;

    }

}


function getToken() {

    return localStorage.getItem(
        "token"
    );

}


function checkLogin() {

    if (!getToken()) {

        location.href =
            "login.html";

    }

}


function logout() {

    localStorage.removeItem(
        "token"
    );

    localStorage.removeItem(
        "user"
    );

    location.href =
        "register.html";

}


function setWelcomeMessage() {

    const user =
        getUser();

    const welcomeMessage =
        document.getElementById(
            "welcomeMessage"
        );

    if (
        !welcomeMessage ||
        !user
    ) {

        return;

    }

    const fullName =
        `${user.firstName} ${user.lastName || ""}`
        .trim();

    welcomeMessage.textContent =
        `Bem-vindo(a), ${fullName}`;

}