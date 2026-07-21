checkLogin();

renderMenu("candidate-dashboard.html");

setWelcomeMessage();

const logoutBtn = document.getElementById("logoutBtn");

if (logoutBtn) {

    logoutBtn.onclick = logout;

}