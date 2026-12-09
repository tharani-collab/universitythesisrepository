// ======================================
// THESISHUB - COMMON SIDEBAR
// ======================================

(function () {

    const token = localStorage.getItem("token");

    let user = {};

    try {

        user = JSON.parse(localStorage.getItem("user")) || {};

    } catch (error) {

        user = {};

    }

    // ======================================
    // USER PROFILE
    // ======================================

    const sidebarName = document.getElementById("sidebarName");
    const sidebarRole = document.getElementById("sidebarRole");
    const sidebarInitial = document.getElementById("sidebarInitial");
    const sidebarAvatar = document.getElementById("sidebarAvatar");

    if (sidebarName) {

        sidebarName.textContent =
            user.name || user.username || "User";

    }

    if (sidebarRole) {

        sidebarRole.textContent =
            user.role || "Research Member";

    }

    if (sidebarInitial) {

        const name = user.name || user.username || "User";

        sidebarInitial.textContent =
            name.charAt(0).toUpperCase();

    }

    // PROFILE IMAGE

    if (sidebarAvatar) {

        const profileImage =
            user.profileImage || user.avatar || user.profilePic;

        if (profileImage) {

            sidebarAvatar.src = profileImage;
            sidebarAvatar.style.display = "block";

            if (sidebarInitial) {
                sidebarInitial.style.display = "none";
            }

        }

    }

    // ======================================
    // ADMIN SECTION
    // ======================================

    const adminSection = document.getElementById("adminSection");

    if (adminSection && user.role) {

        if (user.role.toLowerCase() === "admin") {

            adminSection.style.display = "block";

        }

    }

    // ======================================
    // LOAD DEPARTMENTS
    // ======================================

    const departmentToggle =
        document.getElementById("departmentToggle");

    const departmentList =
        document.getElementById("departmentList");

    async function loadSidebarDepartments() {

        if (!departmentList || !token) {
            return;
        }

        try {

            const response = await fetch(
                "http://localhost:5000/api/departments",
                {
                    headers: {
                        Authorization: "Bearer " + token
                    }
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error("Unable to load departments");
            }

            const departments = data.departments || [];

            departmentList.innerHTML = "";

            if (departments.length === 0) {

                departmentList.innerHTML =
                    "<p class='empty'>No departments available</p>";

                return;

            }

            departments.forEach(department => {

                const link = document.createElement("a");

                link.href = "javascript:void(0)";
                link.className = "department-item";
                link.textContent = department.name;

                link.addEventListener("click", () => {

                    localStorage.setItem(
                        "selectedDepartment",
                        department.name
                    );

                    window.location.href = "department.html";

                });

                departmentList.appendChild(link);

            });

        } catch (error) {

            console.error(
                "Sidebar department error:",
                error
            );

        }

    }

    loadSidebarDepartments();

    // ======================================
    // DEPARTMENT DROPDOWN
    // ======================================

    if (departmentToggle && departmentList) {

        departmentToggle.addEventListener("click", () => {

            departmentList.classList.toggle("show");

            departmentToggle.classList.toggle("active");

        });

    }

    // ======================================
    // LOGOUT
    // ======================================

    window.logout = function () {

        const confirmLogout = confirm(
            "Are you sure you want to logout?"
        );

        if (!confirmLogout) {
            return;
        }

        localStorage.removeItem("token");
        localStorage.removeItem("user");
        localStorage.removeItem("selectedDepartment");

        window.location.href = "login.html";

    };

})();