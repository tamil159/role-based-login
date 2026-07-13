// ===============================
// Role Based Login
// ===============================

const loginForm = document.getElementById("loginForm");

if (loginForm) {

    loginForm.addEventListener("submit", function (e) {

        e.preventDefault();

        const role = document.getElementById("role").value;
        const username = document.getElementById("username").value.trim();
        const password = document.getElementById("password").value.trim();

        if (role === "") {

            alert("Please select your role.");
            return;

        }

        if (username === "" || password === "") {

            alert("Please enter username and password.");
            return;

        }

        // Admin
        if (
            role === "admin" &&
            username === "admin" &&
            password === "admin123"
        ) {

            localStorage.setItem("role", "admin");

            window.location.href = "admin-dashboard.html";

        }

        // User
        else if (
            role === "user" &&
            username === "user" &&
            password === "user123"
        ) {

            localStorage.setItem("role", "user");

            window.location.href = "user-dashboard.html";

        }

        // Vendor
        else if (
            role === "vendor" &&
            username === "vendor" &&
            password === "vendor123"
        ) {

            localStorage.setItem("role", "vendor");

            window.location.href = "vendor-dashboard.html";

        }

        else {

            alert("Invalid Login Credentials");

        }

    });

}

// ===============================
// Logout
// ===============================

const logoutBtn = document.getElementById("logoutBtn");

if (logoutBtn) {

    logoutBtn.addEventListener("click", () => {

        localStorage.removeItem("role");

        window.location.href = "login.html";

    });

}

// ===============================
// Dashboard Protection
// ===============================

const role = localStorage.getItem("role");

const page = window.location.pathname;

if (page.includes("admin-dashboard.html")) {

    if (role !== "admin") {

        window.location.href = "login.html";

    }

}

if (page.includes("user-dashboard.html")) {

    if (role !== "user") {

        window.location.href = "login.html";

    }

}

if (page.includes("vendor-dashboard.html")) {

    if (role !== "vendor") {

        window.location.href = "login.html";

    }

}