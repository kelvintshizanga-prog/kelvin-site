function enter() {
  alert("Bienvenue dans le royaume de Mec Bien 💫 !");
}
const button = document.querySelector('button');

button.addEventListener('mouseenter', () => {
  button.style.boxShadow = '0 0 20px #ff0000';
});

button.addEventListener('mouseleave', () => {
  button.style.boxShadow = 'none';
});
// Inscription
const signupForm = document.getElementById('signupForm');
const loginForm = document.getElementById('loginForm');
const message = document.getElementById('message');

signupForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const username = document.getElementById('username').value;
  const password = document.getElementById('password').value;

  // Sauvegarde dans localStorage
  localStorage.setItem('user_' + username, password);
  message.textContent = "Compte créé avec succès 💫 !";
  signupForm.reset();
});

// Connexion
loginForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const username = document.getElementById('loginUsername').value;
  const password = document.getElementById('loginPassword').value;

  const storedPassword = localStorage.getItem('user_' + username);

  if(storedPassword && storedPassword === password){
    message.textContent = `Bienvenue ${username} 💫 !`;
    loginForm.reset();
  } else {
    message.textContent = "Nom d'utilisateur ou mot de passe incorrect 😅";
  }
});