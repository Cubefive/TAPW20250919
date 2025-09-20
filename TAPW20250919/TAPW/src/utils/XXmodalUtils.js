export function openEditTeamModal(teamId, container, teamDatabase, playerDatabase) {
  const team = teamDatabase.find(t => t.id === teamId);
  if (!team) {
    console.error('Team not found for ID:', teamId);
    return;
  }
  const modal = container.querySelector('#editTeamModal');
  if (!modal) {
    console.error('Edit team modal not found');
    return;
  }
  const editTeamNameInput = container.querySelector('#editTeamName');
  const editPlayerSelect = container.querySelector('#editPlayerSelect');
  const editCaptainSelect = container.querySelector('#editCaptainSelect');
  if (!editTeamNameInput || !editPlayerSelect || !editCaptainSelect) {
    console.error('Edit team modal elements not found');
    return;
  }
  editTeamNameInput.value = team.name;
  editPlayerSelect.innerHTML = playerDatabase.map(player => 
    `<option value="${player.id}" ${team.playerIds.includes(player.id) ? 'selected' : ''}>${player.name}</option>`
  ).join('');
  editCaptainSelect.innerHTML = `<option value="">Select Captain</option>` + 
    team.playerIds.map(pid => {
      const player = playerDatabase.find(p => p.id === pid);
      return player ? `<option value="${player.id}" ${team.captainId === player.id ? 'selected' : ''}>${player.name}</option>` : '';
    }).join('');
  modal.style.display = 'block';
}

export function closeEditTeamModal(container) {
  const modal = container.querySelector('#editTeamModal');
  if (modal) {
    modal.style.display = 'none';
  }
}

export function openEditPlayerModal(playerId, container, playerDatabase, teamDatabase) {
  const player = playerDatabase.find(p => p.id === playerId);
  if (!player) {
    console.error('Player not found for ID:', playerId);
    return;
  }
  const modal = container.querySelector('#editPlayerModal');
  if (!modal) {
    console.error('Edit player modal not found');
    return;
  }
  const editFirstNameInput = container.querySelector('#editPlayerFirstName');
  const editLastNameInput = container.querySelector('#editPlayerLastName');
  const editNicknameInput = container.querySelector('#editPlayerNickname');
  const editTeamSelect = container.querySelector('#editTeam');
  const editIsCaptainInput = container.querySelector('#editIsCaptain');
  if (!editFirstNameInput || !editLastNameInput || !editNicknameInput || !editTeamSelect || !editIsCaptainInput) {
    console.error('Edit player modal elements not found');
    return;
  }
  const [firstName, ...lastNameParts] = player.name.split(' ');
  editFirstNameInput.value = firstName || '';
  editLastNameInput.value = lastNameParts.join(' ') || '';
  editNicknameInput.value = player.nickname || '';
  editTeamSelect.innerHTML = `<option value="">No Team</option>` + 
    teamDatabase.map(team => 
      `<option value="${team.id}" ${player.teamId === team.id ? 'selected' : ''}>${team.name}</option>`
    ).join('');
  editIsCaptainInput.checked = player.isCaptain || false;
  modal.style.display = 'block';
}

export function closeEditPlayerModal(container) {
  const modal = container.querySelector('#editPlayerModal');
  if (modal) {
    modal.style.display = 'none';
  }
}