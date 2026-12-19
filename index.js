const formName = document.querySelector("#name");
const formEmail = document.querySelector("#email");
const formPassword = document.querySelector("#password");
const formRepeatPassword = document.querySelector("#repeat-password");
const button = document.querySelector("#button-sub");
const contenedorError = document.getElementById("error");

// Validación en tiempo real del password
const passwordRules = document.querySelector("#password-rules");
const reglas = [
  { elemento: document.querySelector("#rule-length"), regex: /.{8,}/ },
  { elemento: document.querySelector("#rule-number"), regex: /\d/ },
  { elemento: document.querySelector("#rule-upper"), regex: /[A-Z]/ },
];

formPassword.addEventListener("input", () => {
  const password = formPassword.value;

  // Mostrar las reglas solo cuando el usuario empieza a escribir
  passwordRules.classList.toggle("visible", password.length > 0);

  reglas.forEach(({ elemento, regex }) => {
    elemento.classList.toggle("valid", regex.test(password));
  });
});

button.addEventListener("click", (e) => {
  e.preventDefault();
  contenedorError.innerHTML = "";

  verifName(formName.value);
  verifPass(formPassword.value);
  verifEmail(formEmail.value);
});

function verifName(name) {
  // trim() evita que un nombre con solo espacios cuente como válido
  if (name.trim() === "") {
    const avisoName = document.createElement("div");
    avisoName.textContent = "El nombre no puede estar vacío";
    contenedorError.append(avisoName);
  }
}

function verifPass(password) {
  const passwordValidation = /^(?=.*[A-Z])(?=.*\d).{8,}$/;

  if (
    passwordValidation.test(password) &&
    password === formRepeatPassword.value
  ) {
    return console.log("todo crore");
  } else {
    const aviso = document.createElement("div");
    aviso.textContent = "Tu contraseña no es válida";
    contenedorError.append(aviso);
    return;
  }
}

function verifEmail(email) {
  const emailValidation = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (emailValidation.test(email)) {
    return console.log("correcto email");
  } else {
    const avisoEmail = document.createElement("div");
    avisoEmail.textContent = "Tu Email no es valido";
    contenedorError.append(avisoEmail);
  }
}
