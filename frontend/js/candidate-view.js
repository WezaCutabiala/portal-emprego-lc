checkLogin();

renderMenu("candidate-view.html");
setWelcomeMessage();

const token = getToken();

const params = new URLSearchParams(location.search);

const id = params.get("id");

async function loadCandidate(){

    const response = await fetch(

        `${API_BASE_URL}/candidates/${id}`,

        {

            headers:{

                Authorization:`Bearer ${token}`

            }

        }

    );

    const result = await response.json();

    if(!result.success){

        alert(result.message);

        return;

    }

    const c = result.data;

    candidateProfile.innerHTML = `

        <h2>${c.user.firstName} ${c.user.lastName}</h2>

        <p><b>Email:</b> ${c.user.email}</p>

        <p><b>Telefone:</b> ${c.phone || ""}</p>

        <p><b>Província:</b> ${c.province || ""}</p>

        <p><b>Município:</b> ${c.municipality || ""}</p>

        <p><b>Resumo:</b></p>

        <p>${c.professionalSummary || ""}</p>

    `;

    educationList.innerHTML = "";

    experienceList.innerHTML = "";

    c.educations.forEach(e=>{

        educationList.innerHTML += `

        <div class="education-card">

            <h4>${e.institution}</h4>

            <p>${e.course}</p>

            <p>${e.degree}</p>

        </div>

        `;

    });

    c.experiences.forEach(exp=>{

        experienceList.innerHTML += `

        <div class="education-card">

            <h4>${exp.company}</h4>

            <p>${exp.position}</p>

            <p>${exp.description || ""}</p>

        </div>

        `;

    });

}

loadCandidate();

scheduleInterview.onclick = function(){

    location.href = `schedule-interview.html?candidate=${id}`;

};

const logoutBtn = document.getElementById("logoutBtn");

if(logoutBtn){

    logoutBtn.onclick = logout;

}