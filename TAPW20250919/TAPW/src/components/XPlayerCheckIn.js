// src/components/PlayerCheckIn.js

export default function PlayerCheckIn() {
  const container = document.createElement('div');
  container.id = 'playerCheckInSection';
  container.className = 'section';

  container.innerHTML = `
    <button class="toggle-btn">Toggle Player Check-In</button>
    <div class="section-content active">
      <h2>Player Check-In</h2>
      <select id="playerSelect"><option value="">Select Player</option></select>
      <select id="teamSelectCheckIn">
        <option value="">Select Team</option>
      </select>
      <button id="checkInBtn" class="btn">Check In</button>
      <button id="checkInTeamBtn" class="btn">Check In Team</button>
      <button id="exportCheckedInBtn" class="btn">Export Checked-In Players</button>
      <button id="importCheckedInBtn" class="btn">Import Checked-In Players</button>
      <textarea id="customPlayersInput" placeholder="Custom Players (one per line, format: First Last Nickname)"></textarea>
      <p>Checked-in: <span id="checkedInPlayers">0</span> players, <span id="checkedInTeams">0</span> teams</p>
      <p>Prize Pool: $<span id="prizePool">0</span></p>
      <table id="teamTable">
        <thead><tr><th>Team Name</th></tr></thead>
        <tbody></tbody>
      </table>
      <table id="playerTable">
        <thead><tr><th>Name</th><th>Team</th><th>Action</th></tr></thead>
        <tbody></tbody>
      </table>
    </div>
  `;

  const toggleBtn = container.querySelector('.toggle-btn');
  const sectionContent = container.querySelector('.section-content');

  toggleBtn.addEventListener('click', () => {
    const isActive = sectionContent.classList.contains('active');
    if (isActive) {
      sectionContent.classList.remove('active');
      sectionContent.style.display = 'none';
    } else {
      sectionContent.classList.add('active');
      sectionContent.style.display = 'block';
    }
  });

  // Add event listeners for check-in buttons and import/export here as needed
  // Example:
  // container.querySelector('#checkInBtn').addEventListener('click', () => { ... });

  return container;
}