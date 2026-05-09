const user = JSON.parse(localStorage.getItem("usuario"));

if (!user) {
    window.location.href = "index.html";
}

document.getElementById("bienvenida").innerText =
"Hola " + user.nombre;

document.getElementById("cuenta").innerText =
user.cuenta;

document.getElementById("saldo").innerText =
user.saldo;

document.getElementById("logout").addEventListener("click", () => {
    localStorage.removeItem("usuario");
    window.location.href = "index.html";
});