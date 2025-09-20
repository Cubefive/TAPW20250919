import { setupTeamManagementEventHandlers } from '../utils/eventHandlers.js';
import { refreshTeamTable, refreshPlayerSelectDropdown, refreshCaptainSelectDropdown } from './ui/teamUI.js';
import { openEditTeamModal, closeEditTeamModal } from '../utils/modalUtils.js';
import { getTeamDatabase, getPlayerDatabase } from '../utils/database.js';

export function initTeamManagement(store, notificationSystem) {
  console.log('TeamManagement.js loaded');
  const teamContainer = document.createElement('div');
  teamContainer.id = 'teamManagementSection';
  teamContainer.className = 'team-management-section';
  teamContainer.style.display = 'block';
  teamContainer.innerHTML = `
    <button class="toggle-btn" id="teamToggleSectionBtn">Hide Team Management</button>
    <div class="section-content active" id="teamSectionContent" style="display: block;">
      <h2>Team Management</h2>
      <input type="text" id="teamNameInput" placeholder="Team Name" required>
      <label for="playerSelect">Select Team Members:</label>
      <select id="playerSelect" multiple style="width: 100%; max-width: 300px; height: 50px;">
        <option value="">Select Team Members</option>
      </select>
      <label for="captainSelect">Select Team Captain:</label>
      <select id="captainSelect" style="width: 100%; max-width: 300px; margin-top: 8px;">
        <option value="">Select Team Captain</option>
      </select>
      <button id="createTeamBtn" class="btn">Create Team</button>
      <button id="deleteAllTeamsBtn" class="btn">Delete All Teams</button>
      <button id="exportTeamsBtn" class="btn">Export Teams to Excel</button>
      <button id="importTeamsBtn" class="btn">Import Teams from Excel</button>
      <button id="importCheckedInTeamsBtn" class="btn">Import Checked-In Teams</button>
      <div class="search-container" style="position: relative; display: inline-block; width: 100%; max-width: 300px;">
        <span class="search-icon" style="position: absolute; left: 10px; top: 50%; transform: translateY(-50%); color: #666;">🔍</span>
        <input type="text" id="teamSearchInput" placeholder="Search teams..." style="padding-left: 30px; padding-right: 30px; width: 100%; box-sizing: border-box;">
        <span class="clear-icon" style="position: absolute; right: 10px; top: 50%; transform: translateY(-50%); color: #666; cursor: pointer; display: none;">X</span>
      </div>
      <button id="toggleTeamListBtn" class="btn">Toggle Team List</button>
      <table id="teamTableManagement" border="1" style="width:100%; border-collapse: collapse;">
        <thead>
          <tr>
            <th>Team Name</th>
            <th>Players</th>
            <th>Captain</th>
            <th>Total Points</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody></tbody>
      </table>
      <div id="editTeamModal" style="display:none; position: fixed; top:0; left:0; width:100%; height:100%; background: rgba(0,0,0,0.5);">
        <div style="background: white; padding: 20px; margin: 100px auto; width: 300px; position: relative;">
          <h3>Edit Team</h3>
          <input type="text" id="editTeamName" placeholder="Team Name" required>
          <label for="editPlayerSelect">Select Team Members:</label>
          <select id="editPlayerSelect" multiple style="width: 100%; height: 50px;">
            <option value="">Select Team Members</option>
          </select>
          <label for="editCaptainSelect">Select Team Captain:</label>
          <select id="editCaptainSelect" style="width: 100%;">
            <option value="">Select Team Captain</option>
          </select>
          <button id="saveEditTeamBtn" class="btn">Save</button>
          <button id="cancelEditTeamBtn" class="btn">Cancel</button>
        </div>
      </div>
    </div>
  `;
  try {
    const teamDatabase = getTeamDatabase();
    const playerDatabase = getPlayerDatabase();
    refreshTeamTable(teamContainer, teamDatabase, playerDatabase);
    setTimeout(() => {
      refreshPlayerSelectDropdown(teamContainer, playerDatabase);
      refreshCaptainSelectDropdown(teamContainer, playerDatabase);
    }, 100);
    setupTeamManagementEventHandlers(teamContainer, teamDatabase, playerDatabase, {
      openEditTeamModal,
      closeEditTeamModal,
      refreshTeamTable,
      refreshPlayerSelectDropdown,
      refreshCaptainSelectDropdown
    });
    document.addEventListener('playerDatabaseUpdated', () => {
      refreshPlayerSelectDropdown(teamContainer, getPlayerDatabase());
      refreshCaptainSelectDropdown(teamContainer, getPlayerDatabase());
      refreshTeamTable(teamContainer, getTeamDatabase(), getPlayerDatabase());
      document.dispatchEvent(new CustomEvent('forcePlayerTableRefresh'));
    });
  } catch (error) {
    console.error('Error initializing TeamManagement:', error);
  }
  return teamContainer;
}