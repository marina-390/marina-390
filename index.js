function showRegister() {
    document.getElementById("login-box").classList.add("hidden");
    document.getElementById("register-box").classList.remove("hidden");
}

function showLogin() {
    document.getElementById("register-box").classList.add("hidden");
    document.getElementById("login-box").classList.remove("hidden");
}


async function hashPassword(password) {
    const encoder = new TextEncoder();
    const data = encoder.encode(password);
    const hashBuffer = await crypto.subtle.digest('SHA-256', data);
    const hashArray = Array.from(new Uint8Array(hashBuffer));
    const hashHex = hashArray.map(b => b.toString(16).padStart(2,'0')).join('');
    return hashHex;    
}


document.getElementById("register-btn").addEventListener("click", async() => {
   const username = document.getElementById("register-username").value;
   const password = document.getElementById("register-password").value;

    if (username && password) {
        const hashedPassword = await hashPassword(password);
        localStorage.setItem(username,hashedPassword);
        alert("Tunnus luotu! Voit kirjautua sisään.");
        showLogin();
    } else {
      alert("Täytä kaikki kentät");
    }
});

function showWelcome(username) {
    document.getElementById("login-box").classList.add("hidden");
    document.getElementById("register-box").classList.add("hidden");
    const welcomeBox = document.getElementById("welcome-box");
    welcomeBox.classList.remove("hidden");
    document.getElementById("welcome-message").textContent = `Tervetuloa, ${username}!`;
}

document.getElementById("login-btn").addEventListener("click", async() => {
    const username = document.getElementById("login-username").value;
    const password = document.getElementById("login-password").value;

    const savedHash = localStorage.getItem(username);

    if (savedHash === null) {
        alert("Käyttäjää ei löydy!");
    } else {
        const hashedPassword = await hashPassword(password);
        if (hashedPassword === savedHash) {
            showWelcome(username);
        } else {
          alert("Väärä salasana");
        }
    }
});

document.getElementById("logout-btn").addEventListener("click", () => {
    document.getElementById("welcome-box").classList.remove("hidden").value;
    document.getElementById("login-box").classList.remove("hidden").value;
});
