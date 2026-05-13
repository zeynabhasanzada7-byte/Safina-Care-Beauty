function register() {
    let username = document.getElementById("new-username").value;
    let email = document.getElementById("email").value;
    let password = document.getElementById("new-password").value;
    let message = document.getElementById("signup-message");

    if (username === "" || email === "" || password === "") {
        message.innerText = "Please fill all fields!";
        message.style.color = "red";
        return;
    }

   
    if (password.length < 8) {
        message.innerText = "Password must be at least 8 characters!";
        message.style.color = "red";
        return;
    }

    let user = {
        username: username,
        email: email,
        password: password
    };

    localStorage.setItem("user", JSON.stringify(user));

    message.innerText = "Account created successfully!";
    message.style.color = "green";

    setTimeout(() => {
        window.location.href = "Login.html";
    }, 1500);
}



function Login() {
    let username = document.getElementById("username").value;
    let password = document.getElementById("password").value;
    let message = document.getElementById("login-message");

    let savedUser = JSON.parse(localStorage.getItem("user"));

    if (!savedUser) {
        message.innerText = "No account found! Please sign up.";
        message.style.color = "red";
        return;
    }

    if (username === savedUser.username && password === savedUser.password) {
        message.innerText = "Login successful!";
        message.style.color = "green";

        setTimeout(() => {
            window.location.href = "index.html";
        }, 1000);
    } else {
        message.innerText = "Wrong username or password!";
        message.style.color = "red";
    }
}