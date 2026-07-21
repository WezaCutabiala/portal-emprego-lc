checkLogin();

renderMenu("admin-dashboard.html");

setWelcomeMessage();

const token = getToken();

async function loadDashboard(){

    const response = await fetch(

        `${API_BASE_URL}/admin/dashboard`,

        {

            headers:{

                Authorization:`Bearer ${token}`

            }

        }

    );

    const result = await response.json();

    totalCandidates.innerHTML = result.data.candidates;

    totalCompanies.innerHTML = result.data.companies;

    totalInterviews.innerHTML = result.data.interviews;

    candidateTable.innerHTML = "";

    employerTable.innerHTML = "";

    result.data.candidateList.forEach(c=>{

        candidateTable.innerHTML += `

        <tr>

        <td>${c.user.firstName}</td>

        <td>${c.user.email}</td>

        <td>

        <button onclick="removeCandidate(${c.user.id})">

        Remover

        </button>

        </td>

        </tr>

        `;

    });

    result.data.employerList.forEach(e=>{

        employerTable.innerHTML += `

        <tr>

        <td>${e.firstName}</td>

        <td>${e.email}</td>

        <td>

        <button onclick="removeEmployer(${e.id})">

        Remover

        </button>

        </td>

        </tr>

        `;

    });

}

async function removeCandidate(id){

    if(!confirm("Remover candidato?")) return;

    await fetch(

        `${API_BASE_URL}/admin/candidate/${id}`,

        {

            method:"DELETE",

            headers:{

                Authorization:`Bearer ${token}`

            }

        }

    );

    loadDashboard();

}

async function removeEmployer(id){

    if(!confirm("Remover empregador?")) return;

    await fetch(

        `${API_BASE_URL}/admin/employer/${id}`,

        {

            method:"DELETE",

            headers:{

                Authorization:`Bearer ${token}`

            }

        }

    );

    loadDashboard();

}

loadDashboard();