import App from './components/App.js';

const app = new App({}, {}); // Ersätt med dina store och notificationSystem
const container = document.getElementById('appContainer');
app.initLogin(container);