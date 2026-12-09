const token = localStorage.getItem("token");
let user = JSON.parse(localStorage.getItem("user") || "null");

const API = "http://localhost:5000/api";
const THESIS_API = `${API}/thesis`;
const DEPARTMENT_API = `${API}/departments`;
const PROFILE_API = `${API}/profile`;

const headers = {
    Authorization: `Bearer ${token}`
};

// LOGIN CHECK
if (!token || !user) {
    window.location.href = "login.html";
}

// HELPER: API REQUEST
async function apiRequest(url, options = {}) {
    const response = await fetch(url, {
        ...options,
        headers: {
            ...headers,
            ...(options.headers || {})
        }
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.message || "Something went wrong");
    }

    return data;
}

// PROFILE DISPLAY
function updateProfileDisplay() {
    const name = user.name || "User";
    const email = user.email || "";
    const role = user.role || "Member";
    const photo = user.profilePhoto || "";

    document.getElementById("welcomeMessage").textContent =
        `Welcome back, ${name}!`;

    document.getElementById("userName").textContent = name;
    document.getElementById("userEmail").textContent = email;
    document.getElementById("sidebarName").textContent = name;
    document.getElementById("topName").textContent = name;

    const roleText = role === "Admin" ? "Administrator" : "Research Member";

    document.getElementById("sidebarRole").textContent = roleText;
    document.getElementById("topRole").textContent = roleText;
    document.getElementById("profileRole").textContent = roleText;

    const initial = name.charAt(0).toUpperCase();

    const imageElements = [
        document.getElementById("sidebarAvatar"),
        document.getElementById("topAvatar"),
        document.getElementById("profileAvatar")
    ];

    const initialElements = [
        document.getElementById("sidebarInitial"),
        document.getElementById("topInitial"),
        document.getElementById("profileInitial")
    ];

    imageElements.forEach((image, index) => {
        if (photo) {
            image.src = photo.startsWith("http")
                ? photo
                : `http://localhost:5000${photo}`;

            image.style.display = "flex";
            initialElements[index].style.display = "none";

            image.onerror = () => {
                image.style.display = "none";
                initialElements[index].style.display = "flex";
            };
        } else {
            image.style.display = "none";
            initialElements[index].style.display = "flex";
            initialElements[index].textContent = initial;
        }
    });

    // ADMIN ACCESS
    if (role === "Admin") {
        document.getElementById("adminSection").style.display = "block";
    } else {
        document.getElementById("adminSection").style.display = "none";
    }
}

// LOAD DASHBOARD STATISTICS
async function loadDashboardData() {
    try {
        const data = await apiRequest(THESIS_API);
        const theses = data.theses || [];

        document.getElementById("totalTheses").textContent =
            theses.length;

        const departments = new Set(
            theses.map(thesis => thesis.department).filter(Boolean)
        );

        document.getElementById("totalDepartments").textContent =
            departments.size;

        const years = theses
            .map(thesis => Number(thesis.year))
            .filter(year => Number.isFinite(year));

        document.getElementById("latestYear").textContent =
            years.length ? Math.max(...years) : "--";

        displayRecentTheses(theses.slice(0, 4));

    } catch (error) {
        document.getElementById("totalTheses").textContent = "--";
        document.getElementById("totalDepartments").textContent = "--";
        document.getElementById("latestYear").textContent = "--";

        document.getElementById("recentTheses").innerHTML =
            `<p class="loading">${error.message}</p>`;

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

// LOAD DEPARTMENTS
async function loadDepartments() {
    const list = document.getElementById("departmentList");

    try {
        const data = await apiRequest(DEPARTMENT_API);
        const departments = data.departments || [];

        list.innerHTML = "";

        if (!departments.length) {
            list.innerHTML =
                `<p class="loading">No departments available.</p>`;
            return;
        }

        departments.forEach(department => {
            const button = document.createElement("button");
            button.className = "department-item";

            const icon = document.createElement("i");
            icon.className = "fas fa-circle";

            button.append(icon, document.createTextNode(department.name));

            button.addEventListener("click", () => {
                localStorage.setItem("selectedDepartment", department.name);
                window.location.href = "repository.html";
            });

            list.appendChild(button);
        });

    } catch (error) {
        list.innerHTML =
            `<p class="loading">Unable to load departments.</p>`;

        console.error("Department error:", error);
    }
}

// DEPARTMENT DROPDOWN
document.getElementById("departmentToggle")
    .addEventListener("click", () => {

        document.getElementById("departmentList")
            .classList.toggle("show");

        document.getElementById("departmentToggle")
            .classList.toggle("open");
    });

// ADMIN MODAL
const departmentModal = document.getElementById("departmentModal");

document.getElementById("manageDepartmentsBtn")
    .addEventListener("click", () => {

        departmentModal.classList.add("show");
        loadAdminDepartments();
    });

document.getElementById("closeDepartmentModal")
    .addEventListener("click", () => {

        departmentModal.classList.remove("show");
    });

departmentModal.addEventListener("click", event => {
    if (event.target === departmentModal) {
        departmentModal.classList.remove("show");
    }
});

// LOAD ADMIN DEPARTMENT LIST
async function loadAdminDepartments() {
    const container = document.getElementById("adminDepartmentList");

    try {
        const data = await apiRequest(DEPARTMENT_API);
        const departments = data.departments || [];

        container.innerHTML = "";

        departments.forEach(department => {
            const item = document.createElement("div");
            item.className = "admin-department-item";

            const name = document.createElement("span");
            name.textContent = department.name;

            const deleteButton = document.createElement("button");
            deleteButton.className = "delete-department-btn";
            deleteButton.innerHTML =
                `<i class="fas fa-trash"></i> Delete`;

            deleteButton.addEventListener("click", () => {
                deleteDepartment(department._id);
            });

            item.append(name, deleteButton);
            container.appendChild(item);
        });

        if (!departments.length) {
            container.innerHTML =
                `<p class="loading">No departments added yet.</p>`;
        }

    } catch (error) {
        container.innerHTML =
            `<p class="loading">${error.message}</p>`;
    }
}

// ADD DEPARTMENT
document.getElementById("addDepartmentBtn")
    .addEventListener("click", async () => {

        const input = document.getElementById("newDepartmentName");
        const message = document.getElementById("departmentMessage");

        const name = input.value.trim();

        if (!name) {
            message.textContent = "Enter a department name.";
            return;
        }

        try {
            await apiRequest(DEPARTMENT_API, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({ name })
            });

            message.textContent = "Department added successfully!";
            input.value = "";

            await loadDepartments();
            await loadAdminDepartments();
            await loadDashboardData();

        } catch (error) {
            message.textContent = error.message;
        }
    });

// DELETE DEPARTMENT
async function deleteDepartment(id) {
    if (!confirm("Are you sure you want to delete this department?")) {
        return;
    }

    try {
        await apiRequest(`${DEPARTMENT_API}/${id}`, {
            method: "DELETE"
        });

        document.getElementById("departmentMessage").textContent =
            "Department deleted successfully!";

        await loadDepartments();
        await loadAdminDepartments();
        await loadDashboardData();

    } catch (error) {
        document.getElementById("departmentMessage").textContent =
            error.message;
    }
}

// PROFILE PHOTO CHANGE
const photoInput = document.getElementById("profilePhotoInput");

document.getElementById("changePhotoBtn")
    .addEventListener("click", () => {
        photoInput.click();
    });

photoInput.addEventListener("change", async () => {
    const file = photoInput.files[0];

    if (!file) return;

    if (file.size > 2 * 1024 * 1024) {
        showProfileMessage("Image must be smaller than 2 MB.");
        photoInput.value = "";
        return;
    }

    const formData = new FormData();
    formData.append("photo", file);

    try {
        const response = await fetch(`${PROFILE_API}/photo`, {
            method: "PUT",
            headers,
            body: formData
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || "Upload failed");
        }

        user.profilePhoto = data.profilePhoto;
        localStorage.setItem("user", JSON.stringify(user));

        updateProfileDisplay();
        showProfileMessage("Profile photo updated successfully!");

    } catch (error) {
        showProfileMessage(error.message);
    }

    photoInput.value = "";
});

// REMOVE PROFILE PHOTO
document.getElementById("removePhotoBtn")
    .addEventListener("click", async () => {

        if (!user.profilePhoto) {
            showProfileMessage("No profile photo to remove.");
            return;
        }

        if (!confirm("Remove your profile photo?")) return;

        try {
            await apiRequest(`${PROFILE_API}/photo`, {
                method: "DELETE"
            });

            user.profilePhoto = "";
            localStorage.setItem("user", JSON.stringify(user));

            updateProfileDisplay();
            showProfileMessage("Profile photo removed.");

        } catch (error) {
            showProfileMessage(error.message);
        }
    });

// PROFILE MESSAGE
function showProfileMessage(message) {
    document.getElementById("profileMessage").textContent = message;
}

// LOGOUT
function logout() {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    localStorage.removeItem("selectedDepartment");

    window.location.href = "login.html";
}

// INITIALIZE
if (token && user) {
    updateProfileDisplay();
    loadDashboardData();
    loadDepartments();
}