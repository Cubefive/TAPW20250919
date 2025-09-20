import { toggleSection } from './uiUtils.js';
import { addTeam, editTeam, deleteTeam, deleteAllTeams, exportTeams, importTeams, importCheckedInTeams } from './teamLogic.js';
import { addPlayer, editPlayer, deletePlayer, deleteAllPlayers, exportPlayers, importPlayers } from './playerLogic.js';
import { createTeam } from './teamUtils.js';
import { createPlayer } from './playerUtils.js';

export function setupTeamManagementEventHandlers(container, teamDatabase, playerDatabase, { openEditTeamModal, closeEditTeamModal, refreshTeamTable, refreshPlayerSelectDropdown, refreshCaptainSelectDropdown }) {
  const createTeamBtn = container.querySelector('#createTeamBtn');
  const teamSearchInput = container.querySelector('#teamSearchInput');
  const exportTeamsBtn = container.querySelector('#exportTeamsBtn');
  const deleteAllTeamsBtn = container.querySelector('#deleteAllTeamsBtn');
  const importTeamsBtn = container.querySelector('#importTeamsBtn');
  const importCheckedInTeamsBtn = container.querySelector('#importCheckedInTeamsBtn');
  const toggleTeamListBtn = container.querySelector('#toggleTeamListBtn');
  const toggleSectionBtn = container.querySelector('#teamToggleSectionBtn');
  const sectionContent = container.querySelector('#teamSectionContent');
  const teamTable = container.querySelector('#teamTableManagement');
  const teamTableBody = container.querySelector('#teamTableManagement tbody');
  const editTeamModal = container.querySelector('#editTeamModal');
  const saveEditTeamBtn = container.querySelector('#saveEditTeamBtn');
  const cancelEditTeamBtn = container.querySelector('#cancelEditTeamBtn');
  const playerSelect = container.querySelector('#playerSelect');
  const captainSelect = container.querySelector('#captainSelect');
  const clearSearchBtn = container.querySelector('.clear-icon');
  let currentEditingTeamId = null;

  if (toggleSectionBtn && sectionContent) {
    toggleSectionBtn.addEventListener('click', () => {
      toggleSection(container, '#teamSectionContent', '#teamToggleSectionBtn', 'Show Team Management', 'Hide Team Management');
    });
  }

  if (createTeamBtn) {
    createTeamBtn.addEventListener('click', () => {
      const teamNameInput = container.querySelector('#teamNameInput');
      const playerSelect = container.querySelector('#playerSelect');
      const captainSelect = container.querySelector('#captainSelect');
      const name = teamNameInput?.value.trim() || '';
      const playerIds = Array.from(playerSelect?.selectedOptions || []).map(opt => opt.value).filter(id => id);
      const captainId = captainSelect?.value || '';
      if (!name) {
        alert('Team name is required.');
        return;
      }
      if (!captainId) {
        alert('Please select a team captain.');
        return;
      }
      if (!playerIds.includes(captainId)) {
        alert('The captain must be one of the selected team members.');
        return;
      }
      if (addTeam({ name, playerIds, captainId }, teamDatabase, playerDatabase)) {
        if (teamNameInput) teamNameInput.value = '';
        if (playerSelect) Array.from(playerSelect.options).forEach(opt => opt.selected = false);
        if (captainSelect) captainSelect.value = '';
        refreshTeamTable(container, teamDatabase, playerDatabase);
        refreshPlayerSelectDropdown(container, playerDatabase);
        refreshCaptainSelectDropdown(container, playerDatabase);
        document.dispatchEvent(new CustomEvent('playerDatabaseUpdated'));
      }
    });
  }

  if (playerSelect && captainSelect) {
    playerSelect.addEventListener('change', () => {
      refreshCaptainSelectDropdown(container, playerDatabase);
    });
  }

  if (teamSearchInput) {
    teamSearchInput.addEventListener('input', e => {
      const searchTerm = e.target.value.trim();
      const filtered = filterTeams(searchTerm, teamDatabase);
      refreshTeamTable(container, filtered, playerDatabase);
      clearSearchBtn.style.display = searchTerm ? 'block' : 'none';
    });
  }

  if (clearSearchBtn) {
    clearSearchBtn.addEventListener('click', () => {
      teamSearchInput.value = '';
      clearSearchBtn.style.display = 'none';
      refreshTeamTable(container, teamDatabase, playerDatabase);
    });
  }

  if (exportTeamsBtn) {
    exportTeamsBtn.addEventListener('click', () => {
      exportTeams(teamDatabase, playerDatabase);
    });
  }

  if (deleteAllTeamsBtn) {
    deleteAllTeamsBtn.addEventListener('click', () => {
      deleteAllTeams(teamDatabase, playerDatabase);
      refreshTeamTable(container, teamDatabase, playerDatabase);
      refreshPlayerSelectDropdown(container, playerDatabase);
      refreshCaptainSelectDropdown(container, playerDatabase);
      document.dispatchEvent(new CustomEvent('playerDatabaseUpdated'));
    });
  }

  if (importTeamsBtn) {
    importTeamsBtn.addEventListener('click', () => {
      const fileInput = document.createElement('input');
      fileInput.type = 'file';
      fileInput.accept = '.xlsx,.xls';
      fileInput.style.display = 'none';
      fileInput.addEventListener('change', (event) => {
        const file = event.target.files[0];
        if (file) {
          importTeams(file, teamDatabase, playerDatabase, () => {
            refreshTeamTable(container, teamDatabase, playerDatabase);
            refreshPlayerSelectDropdown(container, playerDatabase);
            refreshCaptainSelectDropdown(container, playerDatabase);
            document.dispatchEvent(new CustomEvent('playerDatabaseUpdated'));
            document.dispatchEvent(new CustomEvent('forcePlayerTableRefresh'));
          });
        }
        document.body.removeChild(fileInput);
      });
      document.body.appendChild(fileInput);
      fileInput.click();
    });
  }

  if (importCheckedInTeamsBtn) {
    importCheckedInTeamsBtn.addEventListener('click', () => {
      const fileInput = document.createElement('input');
      fileInput.type = 'file';
      fileInput.accept = '.xlsx,.xls';
      fileInput.style.display = 'none';
      fileInput.addEventListener('change', (event) => {
        const file = event.target.files[0];
        if (file) {
          importCheckedInTeams(file, teamDatabase, playerDatabase, () => {
            refreshTeamTable(container, teamDatabase, playerDatabase);
            refreshPlayerSelectDropdown(container, playerDatabase);
            refreshCaptainSelectDropdown(container, playerDatabase);
            document.dispatchEvent(new CustomEvent('playerDatabaseUpdated'));
            document.dispatchEvent(new CustomEvent('forcePlayerTableRefresh'));
          });
        }
        document.body.removeChild(fileInput);
      });
      document.body.appendChild(fileInput);
      fileInput.click();
    });
  }

  if (toggleTeamListBtn && teamTable) {
    toggleTeamListBtn.addEventListener('click', () => {
      const isHidden = teamTable.style.display === 'none';
      teamTable.style.display = isHidden ? 'table' : 'none';
      toggleTeamListBtn.textContent = isHidden ? 'Hide Team List' : 'Show Team List';
    });
  }

  if (teamTableBody) {
    teamTableBody.addEventListener('click', (e) => {
      if (e.target.classList.contains('edit-team')) {
        currentEditingTeamId = e.target.dataset.id;
        openEditTeamModal(currentEditingTeamId, container, teamDatabase, playerDatabase);
      } else if (e.target.classList.contains('delete-team')) {
        const id = e.target.dataset.id;
        if (confirm('Are you sure you want to delete this team?')) {
          deleteTeam(id, teamDatabase, playerDatabase);
          refreshTeamTable(container, teamDatabase, playerDatabase);
          refreshPlayerSelectDropdown(container, playerDatabase);
          refreshCaptainSelectDropdown(container, playerDatabase);
          document.dispatchEvent(new CustomEvent('playerDatabaseUpdated'));
        }
      }
    });
  }

  if (saveEditTeamBtn) {
    saveEditTeamBtn.addEventListener('click', () => {
      if (!currentEditingTeamId) return;
      const editTeamNameInput = container.querySelector('#editTeamName');
      const editPlayerSelect = container.querySelector('#editPlayerSelect');
      const editCaptainSelect = container.querySelector('#editCaptainSelect');
      const newName = editTeamNameInput?.value.trim() || '';
      const newPlayerIds = Array.from(editPlayerSelect?.selectedOptions || []).map(opt => opt.value).filter(id => id);
      const newCaptainId = editCaptainSelect?.value || '';
      if (!newName) {
        alert('Team Name is required');
        return;
      }
      if (!newCaptainId) {
        alert('Please select a team captain.');
        return;
      }
      if (!newPlayerIds.includes(newCaptainId)) {
        alert('The captain must be one of the selected team members.');
        return;
      }
      const updatedTeam = createTeam(newName, newPlayerIds, newCaptainId);
      if (editTeam(currentEditingTeamId, updatedTeam, teamDatabase, playerDatabase)) {
        closeEditTeamModal(container);
        refreshTeamTable(container, teamDatabase, playerDatabase);
        refreshPlayerSelectDropdown(container, playerDatabase);
        refreshCaptainSelectDropdown(container, playerDatabase);
        document.dispatchEvent(new CustomEvent('playerDatabaseUpdated'));
      }
    });
  }

  if (cancelEditTeamBtn) {
    cancelEditTeamBtn.addEventListener('click', () => {
      closeEditTeamModal(container);
    });
  }

  if (editTeamModal) {
    editTeamModal.addEventListener('click', (e) => {
      if (e.target === editTeamModal) {
        closeEditTeamModal(container);
      }
    });
  }
}

export function setupPlayerManagementEventHandlers(container, playerDatabase, teamDatabase, { openEditPlayerModal, closeEditPlayerModal, refreshPlayerTable, refreshTeamSelectDropdown }) {
  const addPlayerBtn = container.querySelector('#addPlayerBtn');
  const editPlayersBtn = container.querySelector('#editPlayerBtn');
  const playerSearchInput = container.querySelector('#playerSearchInput');
  const exportPlayersBtn = container.querySelector('#exportPlayersBtn');
  const deleteAllPlayersBtn = container.querySelector('#deleteAllPlayersBtn');
  const importPlayersBtn = container.querySelector('#importPlayersBtn');
  const togglePlayerListBtn = container.querySelector('#togglePlayerListBtn');
  const toggleSectionBtn = container.querySelector('#playerToggleSectionBtn');
  const sectionContent = container.querySelector('#playerSectionContent');
  const playerDatabaseTable = container.querySelector('#playerDatabaseTable');
  const playerTableBody = container.querySelector('#playerDatabaseTable tbody');
  const editPlayerModal = container.querySelector('#editPlayerModal');
  const saveEditPlayerBtn = container.querySelector('#saveEditPlayerBtn');
  const cancelEditPlayerBtn = container.querySelector('#cancelEditPlayerBtn');
  const clearSearchBtn = container.querySelector('.clear-icon');
  let isEditMode = false;
  let currentEditingPlayerId = null;

  if (toggleSectionBtn && sectionContent) {
    toggleSectionBtn.addEventListener('click', () => {
      toggleSection(container, '#playerSectionContent', '#playerToggleSectionBtn', 'Show Player Management', 'Hide Player Management');
    });
  }

  if (addPlayerBtn) {
    addPlayerBtn.addEventListener('click', () => {
      const firstNameInput = container.querySelector('#playerFirstNameInput');
      const lastNameInput = container.querySelector('#playerLastNameInput');
      const nicknameInput = container.querySelector('#playerNicknameInput');
      const teamSelect = container.querySelector('#teamSelect');
      const isCaptainInput = container.querySelector('#isCaptainInput');
      const firstName = firstNameInput?.value.trim() || '';
      const lastName = lastNameInput?.value.trim() || '';
      const nickname = nicknameInput?.value.trim() || '';
      const team = teamSelect?.value || null;
      const isCaptain = isCaptainInput?.checked || false;
      if (!firstName || !lastName) {
        alert('First and Last name are required.');
        return;
      }
      if (addPlayer({ firstName, lastName, nickname, team, isCaptain }, playerDatabase, teamDatabase)) {
        if (firstNameInput) firstNameInput.value = '';
        if (lastNameInput) lastNameInput.value = '';
        if (nicknameInput) nicknameInput.value = '';
        if (teamSelect) teamSelect.value = '';
        if (isCaptainInput) isCaptainInput.checked = false;
        refreshPlayerTable(container, playerDatabase, teamDatabase);
        refreshTeamSelectDropdown(container, teamDatabase);
        document.dispatchEvent(new CustomEvent('playerDatabaseUpdated'));
      }
    });
  }

  if (editPlayersBtn) {
    editPlayersBtn.addEventListener('click', () => {
      isEditMode = !isEditMode;
      editPlayersBtn.textContent = isEditMode ? 'Exit Edit Mode' : 'Edit Player';
      refreshPlayerTable(container, playerDatabase, teamDatabase);
    });
  }

  if (playerSearchInput && clearSearchBtn) {
    playerSearchInput.addEventListener('input', e => {
      const searchTerm = e.target.value.trim();
      const filtered = filterPlayers(searchTerm, playerDatabase);
      refreshPlayerTable(container, filtered, teamDatabase);
      clearSearchBtn.style.display = searchTerm ? 'block' : 'none';
    });
  }

  if (clearSearchBtn) {
    clearSearchBtn.addEventListener('click', () => {
      playerSearchInput.value = '';
      clearSearchBtn.style.display = 'none';
      refreshPlayerTable(container, playerDatabase, teamDatabase);
    });
  }

  if (exportPlayersBtn) {
    exportPlayersBtn.addEventListener('click', () => {
      exportPlayers(playerDatabase, teamDatabase);
    });
  }

  if (deleteAllPlayersBtn) {
    deleteAllPlayersBtn.addEventListener('click', () => {
      deleteAllPlayers(playerDatabase, teamDatabase);
      refreshPlayerTable(container, playerDatabase, teamDatabase);
      refreshTeamSelectDropdown(container, teamDatabase);
      document.dispatchEvent(new CustomEvent('playerDatabaseUpdated'));
    });
  }

  if (importPlayersBtn) {
    importPlayersBtn.addEventListener('click', () => {
      const fileInput = document.createElement('input');
      fileInput.type = 'file';
      fileInput.accept = '.xlsx,.xls';
      fileInput.style.display = 'none';
      fileInput.addEventListener('change', (event) => {
        const file = event.target.files[0];
        if (file) {
          importPlayers(file, playerDatabase, teamDatabase, () => {
            refreshPlayerTable(container, playerDatabase, teamDatabase);
            refreshTeamSelectDropdown(container, teamDatabase);
            document.dispatchEvent(new CustomEvent('playerDatabaseUpdated'));
          });
        }
        document.body.removeChild(fileInput);
      });
      document.body.appendChild(fileInput);
      fileInput.click();
    });
  }

  if (togglePlayerListBtn && playerDatabaseTable) {
    togglePlayerListBtn.addEventListener('click', () => {
      const isHidden = playerDatabaseTable.style.display === 'none';
      playerDatabaseTable.style.display = isHidden ? 'table' : 'none';
      togglePlayerListBtn.textContent = isHidden ? 'Hide Player List' : 'Show Player List';
    });
  }

  if (playerTableBody) {
    playerTableBody.addEventListener('click', (e) => {
      if (e.target.classList.contains('edit-player')) {
        currentEditingPlayerId = e.target.dataset.id;
        openEditPlayerModal(currentEditingPlayerId, container, playerDatabase, teamDatabase);
      } else if (e.target.classList.contains('delete-player')) {
        const id = e.target.dataset.id;
        if (confirm('Are you sure you want to delete this player?')) {
          console.log(`Attempting to delete player with ID: ${id}`);
          deletePlayer(id, playerDatabase, teamDatabase);
          refreshPlayerTable(container, playerDatabase, teamDatabase);
          refreshTeamSelectDropdown(container, teamDatabase);
          document.dispatchEvent(new CustomEvent('playerDatabaseUpdated'));
        }
      }
    });
  }

  if (saveEditPlayerBtn) {
    saveEditPlayerBtn.addEventListener('click', () => {
      if (!currentEditingPlayerId) return;
      const editFirstNameInput = container.querySelector('#editPlayerFirstName');
      const editLastNameInput = container.querySelector('#editPlayerLastName');
      const editNicknameInput = container.querySelector('#editPlayerNickname');
      const editTeamSelect = container.querySelector('#editTeam');
      const editIsCaptainInput = container.querySelector('#editIsCaptain');
      const newFirstName = editFirstNameInput?.value.trim() || '';
      const newLastName = editLastNameInput?.value.trim() || '';
      const newNickname = editNicknameInput?.value.trim() || '';
      const newTeam = editTeamSelect?.value || null;
      const isCaptain = editIsCaptainInput?.checked || false;
      if (!newFirstName || !newLastName) {
        alert('First Name and Last Name are required');
        return;
      }
      const updatedPlayer = createPlayer(newFirstName, newLastName, newNickname, newTeam, isCaptain);
      if (editPlayer(currentEditingPlayerId, updatedPlayer, playerDatabase, teamDatabase)) {
        closeEditPlayerModal(container);
        refreshPlayerTable(container, playerDatabase, teamDatabase);
        refreshTeamSelectDropdown(container, teamDatabase);
        document.dispatchEvent(new CustomEvent('playerDatabaseUpdated'));
      }
    });
  }

  if (cancelEditPlayerBtn) {
    cancelEditPlayerBtn.addEventListener('click', () => {
      closeEditPlayerModal(container);
    });
  }

  if (editPlayerModal) {
    editPlayerModal.addEventListener('click', (e) => {
      if (e.target === editPlayerModal) {
        closeEditPlayerModal(container);
      }
    });
  }
}

function filterTeams(searchTerm, teamDatabase) {
  if (!searchTerm) return teamDatabase;
  return teamDatabase.filter(team => team.name.toLowerCase().includes(searchTerm.toLowerCase()));
}

function filterPlayers(searchTerm, playerDatabase) {
  if (!searchTerm) return playerDatabase;
  return playerDatabase.filter(player => player.firstName.toLowerCase().includes(searchTerm.toLowerCase()) || player.lastName.toLowerCase().includes(searchTerm.toLowerCase()) || player.nickname.toLowerCase().includes(searchTerm.toLowerCase()));
}