let usuarios = {
  juan: "1234",
  maria: "5678",
  admin: "admin123",
};

function login() {
  let usuario = document.getElementById("usuario").value;
  let contrasena = document.getElementById("contrasena").value;
  let resultado = document.getElementById("resultado");

  if (usuario == "" || contrasena == "") {
    resultado.textContent = "Completa todos los campos";
    resultado.style.color = "red";
    return;
  }

  if (usuarios[usuario] == contrasena) {
    resultado.textContent = "¡Bienvenido " + usuario + "!";
    resultado.style.color = "green";
  } else {
    resultado.textContent = "Usuario o contraseña incorrecta";
    resultado.style.color = "red";
  }
}
