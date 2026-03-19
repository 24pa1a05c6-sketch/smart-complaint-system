let container = document.getElementById("adminList");

function loadAdmin() {

    let data = JSON.parse(localStorage.getItem("complaints")) || [];

    container.innerHTML = "";

    if (data.length === 0) {
        container.innerHTML = "<p>No complaints</p>";
        return;
    }

    data.forEach((c, index) => {

        let div = document.createElement("div");
        div.className = "item";

        let btn = "";

        if (c.status === "Pending") {
            btn = `<button onclick="update(${index}, 'In Progress')">Start</button>`;
        } else if (c.status === "In Progress") {
            btn = `<button onclick="update(${index}, 'Addressed')">Address</button>`;
        }

        div.innerHTML = `
        <h3>${c.issue}</h3>
        <p>User: ${c.user}</p>
        <p>${c.category}</p>
        <p>Status: ${c.status}</p>
        ${btn}
        `;

        container.appendChild(div);
    });
}

function update(index, status) {
    let data = JSON.parse(localStorage.getItem("complaints")) || [];
    data[index].status = status;
    localStorage.setItem("complaints", JSON.stringify(data));
    loadAdmin();
}

function logout() {
    localStorage.removeItem("currentUser");
    localStorage.removeItem("role");
    window.location.href = "../index.html";
}

loadAdmin();