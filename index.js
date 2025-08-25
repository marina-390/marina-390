function showRegister() {
    document.getElementById("login-box").classList.add("hidden");
    document.getElementById("register-box").classList.remove("hidden");
}

function showLogin() {
    document.getElementById("register-box").classList.add("hidden");
    document.getElementById("login-box").classList.remove("hidden");
}

document.getElementById("register-btn").addEventListener("click", () => {
    const username = document.getElementById("register-username").value;
    const password = document.getElementById("register-password").value;

    if (username && password) {
        localStorage.setItem(username,password);
        alert("Tunnus luotu! Voit kirjautua sisään.");
        showLogin();
    } else {
        alert("Täytä kaikki kentät");
    }
});

document.getElementById("login-btn").addEventListener("click", () => {
    const username = document.getElementById("login-username").value;
    const password = document.getElementById("login-password").value;

    const savedPassword = localStorage.getItem(username);

    if (savedPassword === null) {
        alert("Käyttäjää ei löydy!");
    } else if (savedPassword === password) {
        alert("Kirjautuminen onnistui! Tervetuloa, " + username);
    }else {
        alert("Väärä salasana");
    }
});