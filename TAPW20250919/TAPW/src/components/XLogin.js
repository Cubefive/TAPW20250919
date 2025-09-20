// src/components/Login.js

export default function Login(onLoginSuccess) {
  const container = document.createElement('div');
  container.id = 'loginSection';
  container.className = 'section';
  container.style.display = 'block'; // initially visible

  container.innerHTML = `
    <h1>Login</h1>
    <div class="section-content active">
      <input type="password" id="passwordInput" placeholder="Enter password" />
      <button id="loginBtn" class="btn">Login</button>
      <p id="loginError" style="color: red; display: none; margin-top: 8px;">Incorrect password. Please try again.</p>
    </div>
  `;

  const passwordInput = container.querySelector('#passwordInput');
  const loginBtn = container.querySelector('#loginBtn');
  const loginError = container.querySelector('#loginError');

  loginBtn.addEventListener('click', () => {
    const enteredPassword = passwordInput.value.trim();
    const correctPassword = 'tournament123'; // Match your real password here

    if (enteredPassword === correctPassword) {
      loginError.style.display = 'none';
      container.style.display = 'none';
      if (typeof onLoginSuccess === 'function') {
        onLoginSuccess();
      }
      passwordInput.value = '';
    } else {
      loginError.style.display = 'block';
      passwordInput.value = '';
      passwordInput.focus();
    }
  });

  // Optional: Allow Enter key to submit login
  passwordInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      loginBtn.click();
    }
  });

  return container;
}