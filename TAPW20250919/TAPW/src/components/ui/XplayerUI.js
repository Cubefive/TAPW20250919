import { updateDropdown, renderTable } from '../utils/uiUtils.js';

export function refreshPlayerTable(container, playerDatabase, teamDatabase) {
  const renderRow = (player, showId) => {
    const teamName = player.teamId ? teamDatabase.find(t => t.id === player.teamId)?.name || 'No Team' : 'No Team';
    return `
      <tr>
        <td>${player.name ? player.name.split(' ')[0] : ''}</td>
        <td>${player.name ? player.name.split(' ').slice(1).join(' ') : ''}</td>
        <td>${player.nickname || ''}</td>
        <td>${teamName}</td>
        <td>${player.isCaptain ? 'Captain' : ''}</td>
        <td>
          <button class="edit-player btn" data-id="${player.id}">Edit</button>
          <button class="delete-player btn" data-id="${player.id}">Delete</button>
        </td>
      </tr>
    `;
  };
  renderTable(container, playerDatabase, ['name', 'nickname', 'teamId', 'isCaptain'], renderRow, false);
  console.log('Player table rendered:', container.querySelector('#playerDatabaseTable tbody')?.outerHTML);
}

export function refreshTeamSelectDropdown(container, teamDatabase) {
  if (!teamDatabase || !Array.isArray(teamDatabase)) {
    console.warn('Team database not available or invalid');
    return;
  }
  const teamOptions = teamDatabase.map(t => ({ value: t.id, label: t.name }));
  updateDropdown(container, '#teamSelect', teamOptions, 'Select Team');
  updateDropdown(container, '#editTeam', teamOptions, 'Select Team');
}