let container = document.getElementById("list");

let user = localStorage.getItem("currentUser");
let role = localStorage.getItem("role");

document.getElementById("welcome").innerText = "Welcome " + user;

function addComplaint() {

    let issue = document.getElementById("issue").value;
    let category = document.getElementById("category").value;

    if (!issue) return alert("Enter issue");

    let data = JSON.parse(localStorage.getItem("complaints")) || [];

    data.push({
        user,
        issue,
        category,
        status: "Pending"
    });

    localStorage.setItem("complaints", JSON.stringify(data));

    document.getElementById("issue").value = "";

    load();
}

function load() {

    let data = JSON.parse(localStorage.getItem("complaints")) || [];

    container.innerHTML = "";

    let userData = data.filter(c => c.user === user);

    if (userData.length === 0) {
        container.innerHTML = "<p>No complaints</p>";
        return;
    }

    userData.forEach((c, index) => {

        let div = document.createElement("div");
        div.className = "item";

        let btn = "";

        if (c.status === "Addressed") {
            btn = `<button onclick="markResolved(${index})">Resolved</button>`;
        }

        div.innerHTML = `
        <h3>${c.issue}</h3>
        <p>${c.category}</p>
        <p>Status: ${c.status}</p>
        ${btn}
        `;

        container.appendChild(div);
    });
}

function markResolved(index) {
    let data = JSON.parse(localStorage.getItem("complaints")) || [];

    let count = -1;

    for (let i = 0; i < data.length; i++) {
        if (data[i].user === user) {
            count++;
            if (count === index) {
                data[i].status = "Resolved";
                break;
            }
        }
    }

    localStorage.setItem("complaints", JSON.stringify(data));
    load();
}

function logout() {
    localStorage.removeItem("currentUser");
    localStorage.removeItem("role");
    window.location.href = "../index.html";
}

load();