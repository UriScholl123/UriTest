function checkLogin() {
  if (document.getElementById("password").value === "123") {
    document.body.style.backgroundColor = "#ffffff";
  }
}


function switchScreen() {
    document.getElementById("bg-box").classList.toggle("rotated");
    document.getElementById("username").classList.toggle("rotated");
    document.getElementById("password").classList.toggle("rotated");
    document.getElementById("login-button").classList.toggle("rotated");
    document.getElementById("create-account").classList.toggle("rotated");

    setTimeout(() => {
        if (document.getElementById("create-account").textContent == "go to create account") {
            document.getElementById("create-account").textContent = "go to login";
            document.getElementById("login-button").textContent = "create account";

        }
        else {
            document.getElementById("create-account").textContent = "go to create account";
            document.getElementById("login-button").textContent = "login";
        }

  }, 500);
}
