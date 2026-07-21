document.addEventListener("DOMContentLoaded", async function () {

    checkLogin();

    const token = getToken();
    const user = getUser();

    renderMenu("candidate-profile.html");

    // =====================================================
    // MENSAGEM DE BOAS-VINDAS
    // =====================================================

    const welcomeMessage =
        document.getElementById("welcomeMessage");

    if (welcomeMessage && user.firstName) {

        welcomeMessage.textContent =
            `Bem-vindo, ${user.firstName}`;

    }

    // =====================================================
    // DADOS DO USER
    // =====================================================

    document.getElementById("firstName").value =
        user.firstName || "";

    document.getElementById("lastName").value =
        user.lastName || "";

    document.getElementById("email").value =
        user.email || "";


    // =====================================================
    // CARREGAR PERFIL DO CANDIDATO
    // =====================================================

    try {

        const response = await fetch(
            `${API_BASE_URL}/candidates/profile`,
            {
                method: "GET",
                headers: {
                    Authorization: `Bearer ${token}`
                }
            }
        );

        if (response.ok) {

            const result =
                await response.json();

            if (result.success && result.data) {

                const candidate =
                    result.data;

                document.getElementById("phone").value =
                    candidate.phone || "";

                document.getElementById("gender").value =
                    candidate.gender || "";

                document.getElementById("province").value =
                    candidate.province || "";

                document.getElementById("municipality").value =
                    candidate.municipality || "";

                document.getElementById("address").value =
                    candidate.address || "";

                document.getElementById("professionalSummary").value =
                    candidate.professionalSummary || "";

                document.getElementById("profilePhoto").value =
                    candidate.profilePhoto || "";

                document.getElementById("availability").checked =
                    candidate.availability !== false;

                if (candidate.birthDate) {

                    document.getElementById("birthDate").value =
                        candidate.birthDate.substring(0, 10);

                }

            }

        }

    } catch (error) {

        console.error(
            "Erro ao carregar perfil:",
            error
        );

    }


    // =====================================================
    // GUARDAR PERFIL DO CANDIDATO
    // =====================================================

    document
        .getElementById("profileForm")
        .addEventListener(
            "submit",
            async function (event) {

                event.preventDefault();

                const rawBirthDate =
                    document.getElementById("birthDate").value;

                const candidatePayload = {

                    phone:
                        document.getElementById("phone").value
                        || null,

                    birthDate:
                        rawBirthDate
                            ? new Date(rawBirthDate).toISOString()
                            : null,

                    gender:
                        document.getElementById("gender").value
                        || null,

                    province:
                        document.getElementById("province").value
                        || null,

                    municipality:
                        document.getElementById("municipality").value
                        || null,

                    address:
                        document.getElementById("address").value
                        || null,

                    professionalSummary:
                        document
                            .getElementById("professionalSummary")
                            .value
                        || null,

                    availability:
                        document
                            .getElementById("availability")
                            .checked,

                    profilePhoto:
                        document
                            .getElementById("profilePhoto")
                            .value
                        || null

                };

                try {

                    const response =
                        await fetch(
                            `${API_BASE_URL}/candidates/profile`,
                            {
                                method: "PUT",

                                headers: {
                                    "Content-Type":
                                        "application/json",

                                    Authorization:
                                        `Bearer ${token}`
                                },

                                body:
                                    JSON.stringify(
                                        candidatePayload
                                    )
                            }
                        );

                    const result =
                        await response.json();

                    if (
                        response.ok &&
                        result.success
                    ) {

                        alert(
                            "Perfil atualizado com sucesso!"
                        );

                    } else {

                        alert(
                            result.message
                            ||
                            "Erro ao guardar perfil."
                        );

                    }

                } catch (error) {

                    console.error(error);

                    alert(
                        "Erro ao comunicar com o servidor."
                    );

                }

            }
        );


    // =====================================================
    // FORMAÇÃO ACADÉMICA
    // =====================================================

    document
        .getElementById("educationForm")
        .addEventListener(
            "submit",
            async function (event) {

                event.preventDefault();

                const payload = {

                    institution:
                        document
                            .getElementById("institution")
                            .value,

                    course:
                        document
                            .getElementById("course")
                            .value,

                    degree:
                        document
                            .getElementById("degree")
                            .value,

                    startDate:
                        document
                            .getElementById("startDate")
                            .value
                            ? new Date(
                                document
                                    .getElementById("startDate")
                                    .value
                            ).toISOString()
                            : null,

                    endDate:
                        document
                            .getElementById("endDate")
                            .value
                            ? new Date(
                                document
                                    .getElementById("endDate")
                                    .value
                            ).toISOString()
                            : null,

                    current:
                        document
                            .getElementById("current")
                            .value
                        === "true",

                    description:
                        document
                            .getElementById(
                                "educationDescription"
                            )
                            .value

                };

                const id =
                    document
                        .getElementById(
                            "educationId"
                        )
                        .value;

                let url =
                    `${API_BASE_URL}/educations`;

                let method = "POST";

                if (id) {

                    url =
                        `${API_BASE_URL}/educations/${id}`;

                    method = "PUT";

                }

                try {

                    const response =
                        await fetch(
                            url,
                            {
                                method,

                                headers: {
                                    "Content-Type":
                                        "application/json",

                                    Authorization:
                                        `Bearer ${token}`
                                },

                                body:
                                    JSON.stringify(
                                        payload
                                    )
                            }
                        );

                    const result =
                        await response.json();

                    if (result.success) {

                        alert(
                            id
                                ? "Formação atualizada com sucesso!"
                                : "Formação adicionada com sucesso!"
                        );

                        this.reset();

                        document
                            .getElementById(
                                "educationId"
                            )
                            .value = "";

                        document
                            .getElementById(
                                "educationButton"
                            )
                            .innerText =
                            "Adicionar Formação";

                        loadEducations();

                    } else {

                        alert(result.message);

                    }

                } catch (error) {

                    console.error(error);

                    alert(
                        "Erro ao comunicar com o servidor."
                    );

                }

            }
        );


    // =====================================================
    // CARREGAR FORMAÇÕES
    // =====================================================

    async function loadEducations() {

        const response =
            await fetch(
                `${API_BASE_URL}/educations`,
                {
                    headers: {
                        Authorization:
                            `Bearer ${token}`
                    }
                }
            );

        const result =
            await response.json();

        const educationList =
            document.getElementById(
                "educationList"
            );

        educationList.innerHTML = "";

        if (
            !result.success ||
            !result.data
        ) {

            return;

        }

        result.data.forEach(
            education => {

                educationList.innerHTML += `

                    <div class="education-card">

                        <h4>
                            ${education.institution}
                        </h4>

                        <p>
                            ${education.course}
                        </p>

                        <p>
                            ${education.degree}
                        </p>

                        <button
                            type="button"
                            onclick="editEducation(${education.id})">

                            Editar

                        </button>

                        <button
                            type="button"
                            onclick="deleteEducation(${education.id})">

                            Remover

                        </button>

                    </div>

                `;

            }
        );

    }


    // =====================================================
    // EDITAR FORMAÇÃO
    // =====================================================

    async function editEducation(id) {

        const response =
            await fetch(
                `${API_BASE_URL}/educations`,
                {
                    headers: {
                        Authorization:
                            `Bearer ${token}`
                    }
                }
            );

        const result =
            await response.json();

        const education =
            result.data.find(
                item =>
                    item.id === id
            );

        if (!education) {

            return;

        }

        document
            .getElementById("educationId")
            .value =
            education.id;

        document
            .getElementById("institution")
            .value =
            education.institution;

        document
            .getElementById("course")
            .value =
            education.course;

        document
            .getElementById("degree")
            .value =
            education.degree;

        document
            .getElementById("current")
            .value =
            education.current
                .toString();

        document
            .getElementById("startDate")
            .value =
            education.startDate
                ? education.startDate.substring(0, 10)
                : "";

        document
            .getElementById("endDate")
            .value =
            education.endDate
                ? education.endDate.substring(0, 10)
                : "";

        document
            .getElementById(
                "educationDescription"
            )
            .value =
            education.description || "";

        document
            .getElementById(
                "educationButton"
            )
            .innerText =
            "Atualizar Formação";

        window.scrollTo({

            top: 400,

            behavior: "smooth"

        });

    }


    // =====================================================
    // REMOVER FORMAÇÃO
    // =====================================================

    async function deleteEducation(id) {

        if (
            !confirm(
                "Deseja remover esta formação?"
            )
        ) {

            return;

        }

        const response =
            await fetch(
                `${API_BASE_URL}/educations/${id}`,
                {
                    method: "DELETE",

                    headers: {
                        Authorization:
                            `Bearer ${token}`
                    }
                }
            );

        const result =
            await response.json();

        if (result.success) {

            alert(
                "Formação removida com sucesso!"
            );

            loadEducations();

        } else {

            alert(result.message);

        }

    }


    // =====================================================
    // EXPERIÊNCIA PROFISSIONAL
    // =====================================================

    document
        .getElementById("experienceForm")
        .addEventListener(
            "submit",
            async function (event) {

                event.preventDefault();

                const payload = {

                    company:
                        document
                            .getElementById("company")
                            .value,

                    position:
                        document
                            .getElementById("position")
                            .value,

                    startDate:
                        document
                            .getElementById(
                                "experienceStartDate"
                            )
                            .value
                            ? new Date(
                                document
                                    .getElementById(
                                        "experienceStartDate"
                                    )
                                    .value
                            ).toISOString()
                            : null,

                    endDate:
                        document
                            .getElementById(
                                "experienceEndDate"
                            )
                            .value
                            ? new Date(
                                document
                                    .getElementById(
                                        "experienceEndDate"
                                    )
                                    .value
                            ).toISOString()
                            : null,

                    current: false,

                    description:
                        document
                            .getElementById(
                                "experienceDescription"
                            )
                            .value

                };

                const id =
                    document
                        .getElementById(
                            "experienceId"
                        )
                        .value;

                let url =
                    `${API_BASE_URL}/experiences`;

                let method = "POST";

                if (id) {

                    url =
                        `${API_BASE_URL}/experiences/${id}`;

                    method = "PUT";

                }

                try {

                    const response =
                        await fetch(
                            url,
                            {
                                method,

                                headers: {
                                    "Content-Type":
                                        "application/json",

                                    Authorization:
                                        `Bearer ${token}`
                                },

                                body:
                                    JSON.stringify(
                                        payload
                                    )
                            }
                        );

                    const result =
                        await response.json();

                    if (result.success) {

                        alert(
                            id
                                ? "Experiência atualizada com sucesso!"
                                : "Experiência adicionada com sucesso!"
                        );

                        this.reset();

                        document
                            .getElementById(
                                "experienceId"
                            )
                            .value = "";

                        document
                            .getElementById(
                                "experienceButton"
                            )
                            .innerText =
                            "Adicionar Experiência";

                        loadExperiences();

                    } else {

                        alert(result.message);

                    }

                } catch (error) {

                    console.error(error);

                    alert(
                        "Erro ao comunicar com o servidor."
                    );

                }

            }
        );


    // =====================================================
    // CARREGAR EXPERIÊNCIAS
    // =====================================================

    async function loadExperiences() {

        const response =
            await fetch(
                `${API_BASE_URL}/experiences`,
                {
                    headers: {
                        Authorization:
                            `Bearer ${token}`
                    }
                }
            );

        const result =
            await response.json();

        const experienceList =
            document.getElementById(
                "experienceList"
            );

        experienceList.innerHTML = "";

        if (
            !result.success ||
            !result.data
        ) {

            return;

        }

        result.data.forEach(
            experience => {

                experienceList.innerHTML += `

                    <div class="experience-card">

                        <h4>
                            ${experience.company}
                        </h4>

                        <p>
                            ${experience.position}
                        </p>

                        <p>
                            ${
                                experience.startDate
                                    ? experience.startDate.substring(0, 10)
                                    : ""
                            }

                            -

                            ${
                                experience.endDate
                                    ? experience.endDate.substring(0, 10)
                                    : "Atual"
                            }

                        </p>

                        <p>
                            ${
                                experience.description
                                || ""
                            }
                        </p>

                        <button
                            type="button"
                            onclick="editExperience(${experience.id})">

                            Editar

                        </button>

                        <button
                            type="button"
                            onclick="deleteExperience(${experience.id})">

                            Remover

                        </button>

                    </div>

                `;

            }
        );

    }


    // =====================================================
    // EDITAR EXPERIÊNCIA
    // =====================================================

    async function editExperience(id) {

        const response =
            await fetch(
                `${API_BASE_URL}/experiences`,
                {
                    headers: {
                        Authorization:
                            `Bearer ${token}`
                    }
                }
            );

        const result =
            await response.json();

        const experience =
            result.data.find(
                item =>
                    item.id === id
            );

        if (!experience) {

            return;

        }

        document
            .getElementById(
                "experienceId"
            )
            .value =
            experience.id;

        document
            .getElementById(
                "company"
            )
            .value =
            experience.company;

        document
            .getElementById(
                "position"
            )
            .value =
            experience.position;

        document
            .getElementById(
                "experienceStartDate"
            )
            .value =
            experience.startDate
                ? experience.startDate.substring(0, 10)
                : "";

        document
            .getElementById(
                "experienceEndDate"
            )
            .value =
            experience.endDate
                ? experience.endDate.substring(0, 10)
                : "";

        document
            .getElementById(
                "experienceDescription"
            )
            .value =
            experience.description || "";

        document
            .getElementById(
                "experienceButton"
            )
            .innerText =
            "Atualizar Experiência";

        window.scrollTo({

            top: 800,

            behavior: "smooth"

        });

    }


    // =====================================================
    // REMOVER EXPERIÊNCIA
    // =====================================================

    async function deleteExperience(id) {

        if (
            !confirm(
                "Deseja remover esta experiência?"
            )
        ) {

            return;

        }

        const response =
            await fetch(
                `${API_BASE_URL}/experiences/${id}`,
                {
                    method: "DELETE",

                    headers: {
                        Authorization:
                            `Bearer ${token}`
                    }
                }
            );

        const result =
            await response.json();

        if (result.success) {

            alert(
                "Experiência removida com sucesso!"
            );

            loadExperiences();

        } else {

            alert(result.message);

        }

    }


    // =====================================================
    // DISPONIBILIZAR FUNÇÕES PARA O HTML
    // =====================================================

    window.editEducation =
        editEducation;

    window.deleteEducation =
        deleteEducation;

    window.editExperience =
        editExperience;

    window.deleteExperience =
        deleteExperience;


    // =====================================================
    // CARREGAMENTO INICIAL
    // =====================================================

    loadEducations();

    loadExperiences();

});