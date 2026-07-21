
// TABS

const candidateTab =
    document.getElementById("candidateTab");

const employerTab =
    document.getElementById("employerTab");

const candidateForm =
    document.getElementById("candidateForm");

const employerForm =
    document.getElementById("employerForm");


// MENSAGEM

const message =
    document.getElementById("message");


// ABA CANDIDATO

candidateTab.addEventListener(
    "click",
    function () {

        candidateTab.classList.add("active");

        employerTab.classList.remove("active");

        candidateForm.classList.remove("hidden");

        employerForm.classList.add("hidden");

        message.innerHTML = "";

    }
);


// ABA EMPRESA

employerTab.addEventListener(
    "click",
    function () {

        employerTab.classList.add("active");

        candidateTab.classList.remove("active");

        employerForm.classList.remove("hidden");

        candidateForm.classList.add("hidden");

        message.innerHTML = "";

    }
);


// FUNÇÃO DE LOGIN AUTOMÁTICO APÓS O REGISTO

async function loginAfterRegister(email, password, role) {

    const response = await fetch(

        `${API_BASE_URL}/auth/login`,

        {

            method: "POST",

            headers: {

                "Content-Type":
                    "application/json"

            },

            body: JSON.stringify({

                email,

                password

            })

        }

    );


    const result =
        await response.json();


    if (!response.ok || !result.success) {

        throw new Error(

            "Conta criada, mas não foi possível iniciar sessão automaticamente."

        );

    }


    // Guardar os dados da sessão

    localStorage.setItem(

        "token",

        result.data.token

    );


    localStorage.setItem(

        "user",

        JSON.stringify(result.data.user)

    );


    // Redirecionar conforme o role

    if (role === "CANDIDATE") {

        window.location.href =
            "candidate-dashboard.html";

    }

    else if (role === "EMPLOYER") {

        window.location.href =
            "employer-dashboard.html";

    }

}


// FUNÇÃO GENÉRICA DE REGISTO

async function registerUser(data) {

    try {

        const registerResponse =
            await fetch(

                `${API_BASE_URL}/auth/register`,

                {

                    method: "POST",

                    headers: {

                        "Content-Type":
                            "application/json"

                    },

                    body:
                        JSON.stringify(data)

                }

            );


        const registerResult =
            await registerResponse.json();


        if (
            !registerResponse.ok ||
            !registerResult.success
        ) {

            message.className =
                "message error";

            message.textContent =
                registerResult.message ||
                "Erro ao criar conta.";

            return;

        }


        // ==========================
        // LOGIN AUTOMÁTICO
        // ==========================

        const loginResponse =
            await fetch(

                `${API_BASE_URL}/auth/login`,

                {

                    method: "POST",

                    headers: {

                        "Content-Type":
                            "application/json"

                    },

                    body: JSON.stringify({

                        email:
                            data.email,

                        password:
                            data.password

                    })

                }

            );


        const loginResult =
            await loginResponse.json();


        if (
            !loginResponse.ok ||
            !loginResult.success
        ) {

            message.className =
                "message error";

            message.textContent =
                "Conta criada, mas não foi possível iniciar sessão automaticamente.";

            return;

        }


        // ==========================
        // GUARDAR SESSÃO
        // ==========================

        localStorage.setItem(

            "token",

            loginResult.data.token

        );


        localStorage.setItem(

            "user",

            JSON.stringify(
                loginResult.data.user
            )

        );


        // ==========================
        // REDIRECIONAR DASHBOARD
        // ==========================

if (JSON.parse(localStorage.getItem("user"))?.role === "CANDIDATE") {

    window.location.href = "candidate-dashboard.html";
}
else if (JSON.parse(localStorage.getItem("user"))?.role === "EMPLOYER") {

    window.location.href = "employer-dashboard.html";

}



    }

    catch (error) {

        console.error(error);

        message.className =
            "message error";

        message.textContent =
            "Erro de comunicação com o servidor.";

    }

}

// REGISTO DO CANDIDATO

candidateForm.addEventListener(

    "submit",

    async function (event) {

        event.preventDefault();


        const password =
            document.getElementById(
                "candidatePassword"
            ).value;


        const confirmPassword =
            document.getElementById(
                "candidateConfirmPassword"
            ).value;


        if (password !== confirmPassword) {

            message.className =
                "message error";


            message.textContent =
                "As palavras-passe não coincidem.";

            return;

        }


        const data = {

            firstName:
                document.getElementById(
                    "candidateFirstName"
                ).value.trim(),


            lastName:
                document.getElementById(
                    "candidateLastName"
                ).value.trim(),


            email:
                document.getElementById(
                    "candidateEmail"
                ).value.trim(),


            password,

            role:
                "CANDIDATE"

        };


        await registerUser(data);
        await loginAfterRegister(data.email, data.password, data.role);

    }

);


// REGISTO DA EMPRESA

employerForm.addEventListener(

    "submit",

    async function (event) {

        event.preventDefault();


        const password =
            document.getElementById(
                "employerPassword"
            ).value;


        const confirmPassword =
            document.getElementById(
                "employerConfirmPassword"
            ).value;


        if (password !== confirmPassword) {

            message.className =
                "message error";


            message.textContent =
                "As palavras-passe não coincidem.";

            return;

        }


        const data = {

            firstName:
                document.getElementById(
                    "employerFirstName"
                ).value.trim(),


            lastName:
                document.getElementById(
                    "employerLastName"
                ).value.trim(),


            email:
                document.getElementById(
                    "employerEmail"
                ).value.trim(),


            password,

            role:
                "EMPLOYER"

        };


        await registerUser(data);

    }

);