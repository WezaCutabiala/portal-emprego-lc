console.log("schedule-interview.js carregado");
checkLogin();

renderMenu("employer-search.html");

setWelcomeMessage();

const logoutBtn = document.getElementById("logoutBtn");

if(logoutBtn){

    logoutBtn.onclick = logout;

}

const token = getToken();

const params = new URLSearchParams(location.search);

const candidateId = params.get("candidate");

console.log(interviewForm);

interviewForm.addEventListener(

"submit",

async function(e){

e.preventDefault();

const payload={

candidateId:Number(candidateId),

interviewDate:new Date(interviewDate.value).toISOString(),

message:message.value

};

const response=await fetch(

`${API_BASE_URL}/interviews`,

{

method:"POST",

headers:{

"Content-Type":"application/json",

Authorization:`Bearer ${token}`

},

body:JSON.stringify(payload)

}

);

const result=await response.json();

if(result.success){

alert("Entrevista marcada.");

location.href="employer-dashboard.html";

}

else{

alert(result.message);

}

}

);