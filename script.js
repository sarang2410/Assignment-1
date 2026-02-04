// get elements
const form = document.getElementById("loginForm");
const errorMsg = document.getElementById("errorMsg");
const usernameInput = document.getElementById("username");
const passwordInput = document.getElementById("password");

// form submit event
form.addEventListener("submit", function (e) {
    e.preventDefault();

    const username = usernameInput.value.trim();
    const password = passwordInput.value.trim();

    // validation
    if (username === "" || password === "") {
        errorMsg.textContent = "All fields are required!";
        errorMsg.style.display = "block";
        return;
    }

    // demo login check
    if (username === "admin" && password === "12345") {
        errorMsg.style.display = "none";
        alert("Login successful!");
        // window.location.href = "dashboard.html"; // optional redirect
    } else {
        errorMsg.textContent = "Invalid username or password!";
        errorMsg.style.display = "block";
    }
});
