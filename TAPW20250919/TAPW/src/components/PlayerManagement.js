import { setupPlayerManagementEventHandlers } from '../utils/eventHandlers.js';
import { refreshPlayerTable, refreshTeamSelectDropdown } from './ui/playerUI.js';
import { openEditPlayerModal, closeEditPlayerModal } from '../utils/modalUtils.js';
import { getPlayerDatabase, getTeamDatabase } from '../utils/database.js';

export function initPlayerManagement(store, notificationSystem) {
  console.log('PlayerManagement.js loaded');
  const container = document.createElement('div');
  container.id = 'playerManagementSection';
  container.className = 'player-management-section';
  container.style.display = 'block';
  container.innerHTML = `
    <button class="toggle-btn" id="playerToggleSectionBtn">Hide Player Management</button>
    <div class="section-content active" id="playerSectionContent" style="display: block;">
      <h2>Player Management</h2>
      <input type="text" id="playerFirstNameInput" placeholder="First Name" required>
      <input type="text" id="playerLastNameInput" placeholder="Last Name" required>
      <input type="text" id="playerNicknameInput" placeholder="Nickname">
      <select id="teamSelect" style="width: 100%; max-width: 300px; margin-top: 8px;">
        <option value="">Select Team</option>
      </select>
      <button id="addPlayerBtn" class="btn">Add Player</button>
      <button id="deleteAllPlayersBtn" class="btn">Delete All Players</button>
      <button id="exportPlayersBtn" class="btn">Export Players to Excel</button>
      <button id="importPlayersBtn" class="btn">Import Players from Excel</button>
      <div class="search-container" style="position: relative; display: inline-block; width: 100%; max-width: 300px;">
        <span class="search-icon" style="position: absolute; left: 10px; top: 50%; transform: translateY(-50%); color: #666;">🔍</span>
        <input type="text" id="playerSearchInput" placeholder="Search players..." style="padding-left: 30px; padding-right: 30px; width: 100%; box-sizing: border-box;">
        <span class="clear-icon" style="position: absolute; right: 10px; top: 50%; transform: translateY(-50%); color: #666; cursor: pointer; display: none;">X</span>
      </div>
      <button id="togglePlayerListBtn" class="btn">Toggle Player List</button>
      <table id="playerDatabaseTable" border="1" style="width:100%; border-collapse: collapse;">
        <thead>
          <tr>
            <th>First Name</th>
            <th>Last Name</th>
            <th>Nickname</th>
            <th>Team</th>
            <th>Captain</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody></tbody>
      </table>
      <div id="editPlayerModal" style="display:none; position: fixed; top:0; left:0; width:100%; height:100%; background: rgba(0,0,0,0.5);">
        <div style="background: white; padding: 20px; margin: 100px auto; width: 300px; position: relative;">
          <h3>Edit Player</h3>
          <input type="text" id="editPlayerFirstName" placeholder="First Name" required>
          <input type="text" id="editPlayerLastName" placeholder="Last Name" required>
          <input type="text" id="editPlayerNickname" placeholder="Nickname">
          <select id="editTeam" style="width: 100%;">
            <option value="">Select Team</option>
          </select>
          <button id="saveEditPlayerBtn" class="btn">Save</button>
          <button id="cancelEditPlayerBtn" class="btn">Cancel</button>
        </div>
      </div>
    </div>
  `;
  try {
    const playerDatabase = getPlayerDatabase();
    const teamDatabase = getTeamDatabase();
    refreshPlayerTable(container, playerDatabase, teamDatabase);
    setTimeout(() => {
      refreshTeamSelectDropdown(container, teamDatabase);
    }, 100);
    setupPlayerManagementEventHandlers(container, playerDatabase, teamDatabase, {
      openEditPlayerModal,
      closeEditPlayerModal,
      refreshPlayerTable,
      refreshTeamSelectDropdown
    });
    document.addEventListener('teamDatabaseUpdated', () => {
      refreshPlayerTable(container, getPlayerDatabase(), getTeamDatabase());
      refreshTeamSelectDropdown(container, getTeamDatabase());
    });
  } catch (error) {
    console.error('Error initializing PlayerManagement:', error);
  }
  return container;
}