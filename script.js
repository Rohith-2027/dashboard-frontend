const API_URL = "https://dashboard-function-834615194108.asia-south1.run.app";

let globalData = [];

async function loadData() {
    showLoading();

    const res = await fetch(API_URL);
    const data = await res.json();

    globalData = data;

    renderDashboard(data);
    renderHighlights(data);
}

function showLoading() {
    const container = document.getElementById("events");
    if (container) {
        container.innerHTML = `<p class="loading">Loading data...</p>`;
    }
}

function filterData(level) {
    if (level === "ALL") {
        renderDashboard(globalData);
    } else {
        const filtered = globalData.filter(e => e.level === level);
        renderDashboard(filtered);
    }
}

function renderDashboard(data) {
    const container = document.getElementById("events");
    if (!container) return;

    container.innerHTML = "";

    data.forEach(event => {
        const div = document.createElement("div");
        div.className = "card " + event.level.toLowerCase();

        div.innerHTML = `
            <h3>${event.title}</h3>
            <p>${event.location}</p>
            <p><b>${event.level}</b></p>
            <p>${new Date(event.time).toLocaleString()}</p>
        `;

        container.appendChild(div);
    });
}

function renderHighlights(data) {
    const container = document.getElementById("highlights");
    if (!container) return;

    const top = data.slice(0, 3);

    container.innerHTML = "";

    top.forEach(event => {
        const div = document.createElement("div");
        div.className = "card high";

        div.innerHTML = `
            <h3>${event.title}</h3>
            <p>${event.location}</p>
        `;

        container.appendChild(div);
    });
}

loadData();
setInterval(loadData, 900000);