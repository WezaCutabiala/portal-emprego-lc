checkLogin();

renderMenu("interviews.html");

setWelcomeMessage();

const logoutBtn = document.getElementById("logoutBtn");

if(logoutBtn){

    logoutBtn.onclick = logout;

}

const token = getToken();

const user = getUser();

async function loadInterviews(){

    let endpoint="";

    if(user.role==="EMPLOYER"){

        endpoint="/interviews/employer";

    }

    else{

        endpoint="/interviews/candidate";

    }

    const response=await fetch(

        `${API_BASE_URL}${endpoint}`,

        {

            headers:{

                Authorization:`Bearer ${token}`

            }

        }

    );

    const result=await response.json();

    interviewList.innerHTML="";

    result.data.forEach(interview=>{

        let html=`

        <div class="education-card">

        <h3>

        ${new Date(interview.interviewDate).toLocaleString()}

        </h3>

        <p>

        ${interview.message || ""}

        </p>

        <p>

        Estado:

        ${interview.status}

        </p>

        `;

        if(user.role==="CANDIDATE" && interview.status==="PENDING"){

            html+=`

            <button

            onclick="updateInterview(${interview.id},'ACCEPTED')">

            Aceitar

            </button>

            <button

            onclick="updateInterview(${interview.id},'REJECTED')">

            Rejeitar

            </button>

            `;

        }

        html+="</div>";

        interviewList.innerHTML+=html;

    });

}

async function updateInterview(id,status){

    const response=await fetch(

        `${API_BASE_URL}/interviews/${id}`,

        {

            method:"PUT",

            headers:{

                "Content-Type":"application/json",

                Authorization:`Bearer ${token}`

            },

            body:JSON.stringify({

                status

            })

        }

    );

    const result=await response.json();

    if(result.success){

        loadInterviews();

    }

    else{

        alert(result.message);

    }

}

loadInterviews();

