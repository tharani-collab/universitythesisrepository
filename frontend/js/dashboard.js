const token = localStorage.getItem("token");
const user = JSON.parse(localStorage.getItem("user") || "null");

const API_URL = "http://localhost:5000/api/thesis";

// LOGIN CHECK
if (!token || !user) {
    window.location.href = "login.html";
} else {

    const name = user.name || "User";
    const email = user.email || "";

    document.getElementById("welcomeMessage").textContent =
        `Welcome back, ${name}!`;

    document.getElementById("userName").textContent = name;

    document.getElementById("userEmail").textContent = email;

    document.getElementById("sidebarName").textContent = name;

    document.getElementById("topName").textContent = name;

    const initial = name.charAt(0).toUpperCase();

    document.getElementById("sidebarAvatar").textContent = initial;
    document.getElementById("topAvatar").textContent = initial;
    document.getElementById("profileAvatar").textContent = initial;
}


// LOAD DASHBOARD STATISTICS
async function loadDashboardData() {

    try {

        const response = await fetch(API_URL);
        const data = await response.json();

        if (!response.ok) {
            throw new Error("Unable to load dashboard data");
        }

        const theses = data.theses || [];

        // TOTAL THESES
        document.getElementById("totalTheses").textContent =
            theses.length;

        // TOTAL DEPARTMENTS
        const departments = new Set(
            theses.map(thesis => thesis.department).filter(Boolean)
        );

        document.getElementById("totalDepartments").textContent =
            departments.size;

        // LATEST YEAR
        const years = theses
            .map(thesis => Number(thesis.year))
            .filter(year => Number.isFinite(year));

        document.getElementById("latestYear").textContent =
            years.length ? Math.max(...years) : "--";

        // RECENT THESES
        displayRecentTheses(theses.slice(0, 4));

    } catch (error) {

        document.getElementById("totalTheses").textContent = "--";
        document.getElementById("totalDepartments").textContent = "--";
        document.getElementById("latestYear").textContent = "--";

        document.getElementById("recentTheses").innerHTML =
            `<p class="loading">Unable to load recent research.</p>`;

        console.error(error);

    }

}


// DISPLAY RECENT THESES
function displayRecentTheses(theses) {

    const container = document.getElementById("recentTheses");

    container.innerHTML = "";

    if (!theses.length) {

        container.innerHTML =
            `<p class="loading">No research papers available yet.</p>`;

        return;

    }

    theses.forEach(thesis => {

        const item = document.createElement("div");
        item.className = "recent-item";

        const info = document.createElement("div");

        const title = document.createElement("h3");
        title.textContent = thesis.title;

        const description = document.createElement("p");

        description.textContent =
            `${thesis.author} | ${thesis.department} | ${thesis.year}`;

        info.append(title, description);

        const link = document.createElement("a");

        link.href =
            `thesis-details.html?id=${encodeURIComponent(thesis._id)}`;

        link.textContent = "View Details →";

        item.append(info, link);

        container.appendChild(item);

    });

}


// LOGOUT
function logout() {

    localStorage.removeItem("token");
    localStorage.removeItem("user");

    window.location.href = "login.html";

}


// INITIALIZE
loadDashboardData();