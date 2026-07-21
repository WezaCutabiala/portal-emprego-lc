function renderMenu(currentPage) {

    const menu =
        document.getElementById(
            "sidebarMenu"
        );

    if (!menu) return;


    const user =
        getUser();
        alert(user.role);


    if (!user) {

        window.location.href =
            "login.html";

        return;

    }


    menu.innerHTML = "";


    // ======================================
    // MENU DO CANDIDATO
    // ======================================

    if (
        user.role ===
        "CANDIDATE"
    ) {

        menu.innerHTML = `

            <li>

                <a href="candidate-dashboard.html">

                    Dashboard

                </a>

            </li>


            <li>

                <a href="candidate-profile.html">

                    Meu Perfil

                </a>

            </li>


            <li>

                <a href="interviews.html">

                    Entrevistas

                </a>

            </li>


            <li>

                <a href="register.html"
                   id="logoutLink">

                    Terminar Sessão

                </a>

            </li>

        `;

    }


    // ======================================
    // MENU DA EMPRESA
    // ======================================

    else if (
        user.role ===
        "EMPLOYER"
    ) {

        menu.innerHTML = `

            <li>

                <a href="employer-dashboard.html">

                    Dashboard

                </a>

            </li>


            <li>

                <a href="company.html">

                    Minha Empresa

                </a>

            </li>


            <li>

                <a href="employer-search.html">

                    Procurar Candidatos

                </a>

            </li>


            <li>

                <a href="interviews.html">

                    Entrevistas

                </a>

            </li>


            <li>

                <a href="register.html"
                   id="logoutLink">

                    Terminar Sessão

                </a>

            </li>

        `;

    }


    // ======================================
    // ADMIN
    // ======================================

    else if (
        user.role ===
        "ADMIN"
    ) {

        menu.innerHTML = `

            <li>

                <a href="dashboard.html">

                    Dashboard

                </a>

            </li>


            <li>

                <a href="admin-users.html">

                    Utilizadores

                </a>

            </li>


            <li>

                <a href="register.html"
                   id="logoutLink">

                    Terminar Sessão

                </a>

            </li>

        `;

    }


    // ======================================
    // TERMINAR SESSÃO
    // ======================================

    const logoutLink =
        document.getElementById(
            "logoutLink"
        );


if (logoutLink) {

    logoutLink.addEventListener(

        "click",

        function (event) {

            event.preventDefault();

            logout();

        }

    );

}
}