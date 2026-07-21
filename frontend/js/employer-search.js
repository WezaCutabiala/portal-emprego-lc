checkLogin();

console.log("1");

const token = getToken();

const user = getUser();

const searchButton =
document.getElementById("searchButton");

const candidateList =
document.getElementById("candidateList");

const provinceFilter =
document.getElementById("provinceFilter");

const genderFilter =
document.getElementById("genderFilter");

const availabilityFilter =
document.getElementById("availabilityFilter");

const nameFilter =
document.getElementById("nameFilter");

const emailFilter =
document.getElementById("emailFilter");

const phoneFilter =
document.getElementById("phoneFilter");

const municipalityFilter =
document.getElementById("municipalityFilter");

const courseFilter =
document.getElementById("courseFilter");

const institutionFilter =
document.getElementById("institutionFilter");

renderMenu("employer-search.html");

console.log("2");

setWelcomeMessage();

console.log("3");

async function searchCandidates(){
    console.log("pesquisar clicado");

    const province=

    provinceFilter.value;

    const gender=

    genderFilter.value;

    const availability=

    availabilityFilter.value;

    let url=

`${API_BASE_URL}/candidates/list`;

    const params=[];
    //////////////////////////////////////////////////////////////////////

    if(nameFilter.value){

    params.push(
`name=${encodeURIComponent(nameFilter.value)}`);

}

if(emailFilter.value){

    params.push(
`email=${encodeURIComponent(emailFilter.value)}`);

}

if(phoneFilter.value){

    params.push(
`phone=${encodeURIComponent(phoneFilter.value)}`);

}

if(municipalityFilter.value){

    params.push(
`municipality=${encodeURIComponent(municipalityFilter.value)}`);

}

if(courseFilter.value){

    params.push(
`course=${encodeURIComponent(courseFilter.value)}`);

}

if(institutionFilter.value){

    params.push(
`institution=${encodeURIComponent(institutionFilter.value)}`);

}
/////////////////////////////////////////////////////////////

    if(province)

        params.push(

`province=${encodeURIComponent(province)}`);

    if(gender)

        params.push(

`gender=${gender}`);

    if(availability)

        params.push(

`availability=${availability}`);

    if(params.length){

        url+="?"+params.join("&");

    }

    const response=

    await fetch(url,{

        headers:{

Authorization:`Bearer ${token}`

        }

    });

const result = await response.json();

if (!response.ok || !result.success) {

    alert(result.message);

    return;

}

candidateList.innerHTML = "";

if (!result.data || result.data.length === 0) {

    candidateList.innerHTML = `
        <p>Nenhum candidato encontrado.</p>
    `;

    return;

}

result.data.forEach(candidate => {

    candidateList.innerHTML += `

    <div class="education-card">

        <h3>

            ${candidate.user.firstName}
            ${candidate.user.lastName}

        </h3>

        <p>${candidate.province || ""}</p>

        <p>${candidate.professionalSummary || ""}</p>

        <button onclick="viewCandidate(${candidate.id})">

            Ver Perfil

        </button>

        <button onclick="scheduleInterview(${candidate.id})">

            Marcar Entrevista

        </button>

    </div>

    `;

});
}

function viewCandidate(id){

location.href=

`candidate-view.html?id=${id}`;

}

searchButton.addEventListener(

"click",

searchCandidates

);



function scheduleInterview(id){

    location.href = `schedule-interview.html?candidate=${id}`;

}

const logoutBtn = document.getElementById("logoutBtn");

if(logoutBtn){

    logoutBtn.onclick = logout;

}