import { savePlayerDatabase } from '../utils/database.js';

export function initMainContent() {
  const container = document.createElement('div');
  container.id = 'mainContent';
  container.className = 'main-content';
  container.style.display = 'block';
  console.log('MainContent created:', container);
  container.innerHTML = `
    <h1>Poker Team Tournament Manager</h1>
    <div class="button-group">
      <button id="openClockBtn" class="btn">Open Clock Window</button>
      <button id="saveTournamentBtn" class="btn">Save Tournament</button>
      <button id="loadTournamentBtn" class="btn">Load Tournament</button>
      <button id="resetPlayersBtn" class="btn">Reset Players to Default</button>
      <button id="startAdminBtn" class="toggle-btn">Start Admin</button>
      <button id="runAdminBtn" class="toggle-btn">Run Admin</button>
      <button id="closeAdminBtn" class="toggle-btn">Close Admin</button>
    </div>
  `;
  const resetPlayersBtn = container.querySelector('#resetPlayersBtn');
  if (resetPlayersBtn) {
    resetPlayersBtn.addEventListener('click', () => {
      console.log('Reset Players to Default button clicked');
      if (confirm('Are you sure you want to reset all players? This will clear the player database but preserve teams.')) {
        savePlayerDatabase([]);
        alert('Player database reset successfully.');
      }
    });
  }
  return container;
}