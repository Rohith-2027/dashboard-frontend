const API_URL = "https://dashboard-function-834615194108.asia-south1.run.app";

let globalData = [];

// ✅ KEEP ONLY LATEST DUPLICATES
function removeDuplicatesKeepLatest(data) {
    const map = new Map();

    data.forEach(event => {
        const key = event.url || event.title;

        if (!map.has(key)) {
            map.set(key, event);
        } else {
            const existing = map.get(key);

            const existingTime = new Date(existing.time);
            const newTime = new Date(event.time);

            if (newTime > existingTime) {
                map.set(key, event);
            }
        }
    });

    return Array.from(map.values());
}

async function loadData() {
    showLoading();
    showHighlightsLoading();

    try {
        const res = await fetch(API_URL);
        const data = await res.json();

        // ✅ REMOVE DUPLICATES (KEEP LATEST)
        globalData = removeDuplicatesKeepLatest(data);

        renderDashboard(globalData);
        renderHighlights(globalData);
    } catch (error) {
        console.error("Error loading data:", error);
    }
}

function showLoading() {
    const container = document.getElementById("events");
    if (container) {
        container.innerHTML = `<p class="loading">⏳ Loading events...</p>`;
    }
}

function showHighlightsLoading() {
    const container = document.getElementById("highlights");
    if (container) {
        container.innerHTML = `<p class="loading">⏳ Loading events...</p>`;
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

        div.style.cursor = "pointer";
        div.onclick = () => {
            if (event.url) {
                window.open(event.url, "_blank");
            }
        };

        const timestamp = new Date(event.time).toLocaleString();

        div.innerHTML = `
            <h3>${event.title}</h3>
            <div class="card-field">
                <span class="card-label">📍 Location</span>
                <span class="card-value">${event.location}</span>
            </div>
            <div class="card-field">
                <span class="card-label">⚠️ Risk Level</span>
                <span class="risk-badge">${event.level}</span>
            </div>
            <div class="card-field">
                <span class="card-label">🕐 Timestamp</span>
                <span class="card-value">${timestamp}</span>
            </div>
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

        div.style.cursor = "pointer";
        div.onclick = () => {
            if (event.url) {
                window.open(event.url, "_blank");
            }
        };

        const timestamp = new Date(event.time).toLocaleString();

        div.innerHTML = `
            <h3>${event.title}</h3>
            <div class="card-field">
                <span class="card-label">📍 Location</span>
                <span class="card-value">${event.location}</span>
            </div>
            <div class="card-field">
                <span class="card-label">⚠️ Risk Level</span>
                <span class="risk-badge">${event.level}</span>
            </div>
            <div class="card-field">
                <span class="card-label">🕐 Timestamp</span>
                <span class="card-value">${timestamp}</span>
            </div>
        `;

        container.appendChild(div);
    });
}

loadData();
setInterval(loadData, 900000);