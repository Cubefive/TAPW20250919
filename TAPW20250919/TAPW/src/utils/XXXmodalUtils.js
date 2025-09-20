import { isValidUUID } from './uuidUtils.js';
import { updateDropdown } from '../utils/uiUtils.js';

export function openEditTeamModal(id, container, teamDatabase, playerDatabase) {
  if (!isValidUUID(id)) {
    console.warn('Invalid team ID:', id);
    alert('Invalid team ID');
    return;
  }
  const team = teamDatabase.find(t => t.id === id);
  if (!team) {
    console.warn('Team not found for ID:', id);
    alert('Team not found');
    return;
  }
  const editTeamNameInput = container.querySelector('#editTeamName');
  const editPlayerSelect = container.querySelector('#editPlayerSelect');
  const editCaptainSelect = container.querySelector('#editCaptainSelect');
  editTeamNameInput.value = team.name;
  updateDropdown(container, '#editPlayerSelect', playerDatabase.map(p => ({
    value: p.id,
    label: p.isCaptain ? `${p.name} (Captain)` : p.name
  })), 'Select Team Members');
  playerDatabase.forEach(p => {
    const option = editPlayerSelect.querySelector(`option[value="${p.id}"]`);
    if (option && team.playerIds.includes(p.id)) {
      option.selected = true;
    }
  });
  updateDropdown(container, '#editCaptainSelect', team.playerIds.map(pid => {
    const player = playerDatabase.find(p => p.id === pid);
    return player ? { value: player.id, label: player.name } : null;
  }).filter(p => p !== null), 'Select Team Captain');
  if (team.captainId) {
    editCaptainSelect.value = team.captainId;
  }
  const editTeamModal = container.querySelector('#editTeamModal');
  if (editTeamModal) {
    editTeamModal.style.display = 'block';
  }
}

export function closeEditTeamModal(container) {
  const editTeamModal = container.querySelector('#editTeamModal');
  if (editTeamModal) {
    editTeamModal.style.display = 'none';
  }
}

export function openEditPlayerModal(id, container, playerDatabase, teamDatabase) {
  if (!isValidUUID(id)) {
    console.warn('Invalid player ID:', id);
    alert('Invalid player ID');
    return;
  }
  const player = playerDatabase.find(p => p.id === id);
  if (!player) {
    console.warn('Player not found for ID:', id);
    alert('Player not found');
    return;
  }
  const editFirstNameInput = container.querySelector('#editPlayerFirstName');
  const editLastNameInput = container.querySelector('#editPlayerLastName');
  const editNicknameInput = container.querySelector('#editPlayerNickname');
  const editTeamSelect = container.querySelector('#editTeam');
  const editIsCaptainInput = container.querySelector('#editIsCaptain');
  editFirstNameInput.value = player.name.split(' ')[0] || '';
  editLastNameInput.value = player.name.split(' ').slice(1).join(' ') || '';
  editNicknameInput.value = player.nickname || '';
  editTeamSelect.value = player.teamId || '';
  editIsCaptainInput.checked = player.isCaptain || false;
  editTeamSelect.disabled = player.isCaptain;
  const teamOptions = teamDatabase.map(t => ({ value: t.id, label: t.name }));
  updateDropdown(container, '#editTeam', teamOptions, 'Select Team');
  const editPlayerModal = container.querySelector('#editPlayerModal');
  if (editPlayerModal) {
    editPlayerModal.style.display = 'block';
  }
}

export function closeEditPlayerModal(container) {
  const editPlayerModal = container.querySelector('#editPlayerModal');
  if (editPlayerModal) {
    editPlayerModal.style.display = 'none';
  }
}