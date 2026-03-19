let isLogin = true;

let username = document.getElementById("username");
let password = document.getElementById("password");
let btn = document.getElementById("authBtn");
let switchText = document.getElementById("switch");

btn.addEventListener("click", handleAuth);
switchText.addEventListener("click", toggle);

function toggle() {
    isLogin = !isLogin;

    switchText.innerText =
        isLogin ? "Don't have account? Sign up" : "Already have account? Login";

    username.value = "";
    password.value = "";
}

function handleAuth() {

    let user = username.value.trim();
    let pass = password.value.trim();

    if (!user || !pass) return alert("Enter all fields");

    // ADMIN LOGIN
    if (user === "admin" && pass === "admin123") {
        localStorage.setItem("role", "admin");
        window.location.href = "../admin.html";
        return;
    }

    let users = JSON.parse(localStorage.getItem("users")) || [];

    if (isLogin) {
        let found = users.find(u => u.user === user && u.pass === pass);

        if (found) {
            localStorage.setItem("currentUser", user);
            localStorage.setItem("role", "student");
            window.location.href = "../dashboard.html";
        } else {
            alert("Invalid login");
        }
    } else {
        if (users.find(u => u.user === user)) {
            alert("User already exists");
            return;
        }

        users.push({ user, pass });
        localStorage.setItem("users", JSON.stringify(users));

        alert("Signup successful! Now login");

        isLogin = true;
        toggle();
    }
}