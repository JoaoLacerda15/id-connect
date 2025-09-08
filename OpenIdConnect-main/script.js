// Alternância de formulários
const signUpButton = document.getElementById('signUpButton');
const signInButton = document.getElementById('signInButton');
const signInForm = document.getElementById('signIn');
const signUpForm = document.getElementById('signup');

signUpButton.addEventListener('click', function() {
    signInForm.style.display = "none";
    signUpForm.style.display = "block";
});

signInButton.addEventListener('click', function() {
    signInForm.style.display = "block";
    signUpForm.style.display = "none";
});

import { loginWithGoogle } from "./firebaseauth.js";

const googleLoginBtn = document.getElementById("google-Login-btn");

console.log("Botão encontrado:", googleLoginBtn);

googleLoginBtn.addEventListener("click", () => {
    console.log("Botão clicado!"); // debug
    loginWithGoogle()
      .then((userCredential) => {
        console.log("Login bem-sucedido!");
        console.log(userCredential.user);
        alert(`Bem-vindo, ${userCredential.user.displayName}`);
      })
      .catch((error) => {
        console.error("Erro no login:", error);
        alert("Falha no login: " + error.message);
      });
});
