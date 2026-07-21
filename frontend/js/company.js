checkLogin();

renderMenu("company.html");

setWelcomeMessage();

const token = getToken();

async function loadCompany() {

    const response = await fetch(

        `${API_BASE_URL}/company`,

        {

            headers: {

                Authorization: `Bearer ${token}`

            }

        }

    );

    const result = await response.json();

    if (!result.data) return;

    const company = result.data;

    document.getElementById("name").value =
        company.name || "";

    document.getElementById("nif").value =
        company.nif || "";

    document.getElementById("email").value =
        company.email || "";

    document.getElementById("phone").value =
        company.phone || "";

    document.getElementById("website").value =
        company.website || "";

    document.getElementById("province").value =
        company.province || "";

    document.getElementById("municipality").value =
        company.municipality || "";

    document.getElementById("address").value =
        company.address || "";

    document.getElementById("description").value =
        company.description || "";

}


document
    .getElementById("companyForm")
    .addEventListener(

        "submit",

        async function(e) {

            e.preventDefault();

            const payload = {

                name:
                    document.getElementById("name").value,

                nif:
                    document.getElementById("nif").value || null,

                email:
                    document.getElementById("email").value || null,

                phone:
                    document.getElementById("phone").value || null,

                website:
                    document.getElementById("website").value || null,

                province:
                    document.getElementById("province").value || null,

                municipality:
                    document.getElementById("municipality").value || null,

                address:
                    document.getElementById("address").value || null,

                description:
                    document.getElementById("description").value || null

            };

            console.log("PAYLOAD ENVIADO:", payload);

            const response = await fetch(

                `${API_BASE_URL}/company`,

                {

                    method: "PUT",

                    headers: {

                        "Content-Type":
                            "application/json",

                        Authorization:
                            `Bearer ${token}`

                    },

                    body:
                        JSON.stringify(payload)

                }

            );

            const result =
                await response.json();

            if (result.success) {

                alert(
                    "Empresa guardada com sucesso."
                );

            }

            else {

                alert(result.message);

            }

        }

    );


loadCompany();