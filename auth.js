function login() {
    let email = email.value;
    let pass = password.value;

    auth.signInWithEmailAndPassword(email, pass)
    .then(() => location = "dashboard.html")
    .catch(e => alert(e.message));
}

function signup() {
    let email = prompt("Enter email:");
    let pass = prompt("Enter password:");

    auth.createUserWithEmailAndPassword(email, pass)
    .then(() => alert("Account created!"))
    .catch(e => alert(e.message));
}

function logout() {
    auth.signOut().then(() => location="index.html");
}
