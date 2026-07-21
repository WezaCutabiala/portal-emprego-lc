async function login(email, password) {

    try {

        const response = await fetch(`${API_BASE_URL}/auth/login`, {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                email,
                password
            })

        });

        const result = await response.json();

        if (!result.success) {

            alert(result.message);

            return;

        }

        localStorage.setItem(
            "token",
            result.data.token
        );

        localStorage.setItem(
            "user",
            JSON.stringify(result.data.user)
        );

        if (result.data.user.role === "CANDIDATE") {

    window.location.href = "candidate-dashboard.html";

}
else if (result.data.user.role === "EMPLOYER") {

    window.location.href = "employer-dashboard.html";

}
else {

    window.location.href = "admin-dashboard.html";

}

    }

    catch (error) {

        alert("Erro ao ligar ao servidor.");

        console.error(error);

    }

}