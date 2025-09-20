import { updateDropdown, renderTable } from '../utils/uiUtils.js';

export function refreshTeamTable(container, teamDatabase, playerDatabase) {
  const renderRow = (team, showId) => {
    const captain = team.captainId ? playerDatabase.find(p => p.id === team.captainId) : null;
    return `
      <tr>
        <td>${team.name || ''}</td>
        <td>${team.playerIds.map(pid => playerDatabase.find(p => p.id === pid)?.name || 'Unknown').join(', ')}</td>
        <td>${captain ? captain.name : 'None'}</td>
        <td>${team.totalPoints || 0}</td>
        <td>
          <button class="edit-team btn" data-id="${team.id}">Edit</button>
          <button class="delete-team btn" data-id="${team.id}">Delete</button>
        </td>
      </tr>
    `;
  };
  renderTable(container, teamDatabase, ['name', 'playerIds', 'captainId', 'totalPoints'], renderRow, false);
}

export function refreshPlayerSelectDropdown(container, playerDatabase) {
  if (!playerDatabase || !Array.isArray(playerDatabase)) {
    console.warn('Player database not available or invalid');
    return;
  }
  const players = playerDatabase.map(p => {
    if (!p || !p.id || !p.name) {
      console.warn('Invalid player object:', p);
      return null;
    }
    return { value: p.id, label: p.isCaptain ? `${p.name} (Captain)` : p.name };
  }).filter(p => p !== null);
  updateDropdown(container, '#playerSelect', players, 'Select Team Members');
  updateDropdown(container, '#editPlayerSelect', players, 'Select Team Members');
}

export function refreshCaptainSelectDropdown(container, playerDatabase) {
  if (!playerDatabase || !Array.isArray(playerDatabase)) {
    console.warn('Player database not available or invalid');
    return;
  }
  const players = playerDatabase.map(p => {
    if (!p || !p.id || !p.name) {
      console.warn('Invalid player object for captain:', p);
      return null;
    }
    return { value: p.id, label: p.name };
  }).filter(p => p !== null);
  updateDropdown(container, '#captainSelect', players, 'Select Team Captain');
  updateDropdown(container, '#editCaptainSelect', players, 'Select Team Captain');
}