import { generateUUIDv4, isValidUUID, isUUIDUnique } from '../utils/uuidUtils.js';
import { exportToExcel, importFromExcel } from '../utils/excelUtils.js';
import { addEntity, editEntity, deleteEntity, deleteAllEntities, filterEntities } from '../utils/entityManagement.js';
import { createPlayer, isPlayerDuplicate } from '../utils/playerUtils.js';
import { getPlayerDatabase, getTeamDatabase, savePlayerDatabase, saveTeamDatabase } from '../utils/database.js';
import { createTeam } from '../utils/teamUtils.js';

export function addPlayer(playerObj, playerDatabase, teamDatabase) {
  const { firstName, lastName, nickname = '', team = null, isCaptain = false } = playerObj;
  if (!firstName || !lastName) {
    alert('First and Last name are required.');
    return false;
  }

  if (isCaptain && !team) {
    console.warn('Captain must be assigned to a team');
    alert('A captain must be assigned to a team.');
    return false;
  }

  if (team && !teamDatabase.find(t => t.id === team)) {
    console.warn('Invalid team ID:', team);
    alert('Invalid team ID.');
    return false;
  }

  if (isCaptain && team) {
    const teamObj = teamDatabase.find(t => t.id === team);
    if (teamObj && teamObj.captainId) {
      console.warn('Team already has a captain:', teamObj.name);
      alert('The selected team already has a captain.');
      return false;
    }
  }

  const newPlayer = createPlayer(firstName, lastName, nickname, team, isCaptain);
  if (addEntity(playerDatabase, newPlayer, (p) => {
    const [firstName, ...lastNameParts] = p.name.split(' ');
    return isPlayerDuplicate(playerDatabase, firstName || '', lastNameParts.join(' ') || '');
  }, (data) => {
    let newId;
    let attempts = 0;
    const maxAttempts = 10;
    do {
      newId = generateUUIDv4();
      attempts++;
      if (attempts > maxAttempts) {
        console.error('Failed to generate unique UUID after', maxAttempts, 'attempts');
        alert('Failed to generate unique player ID.');
        return null;
      }
    } while (!isUUIDUnique(newId, data));
    return newId;
  })) {
    if (team && isCaptain) {
      const teamObj = teamDatabase.find(t => t.id === team);
      if (teamObj) {
        if (!teamObj.playerIds.includes(newPlayer.id)) {
          teamObj.playerIds.push(newPlayer.id);
        }
        teamObj.captainId = newPlayer.id;
        saveTeamDatabase(teamDatabase);
      }
    }
    savePlayerDatabase(playerDatabase);
    alert(`Player ${firstName} ${lastName} added successfully.`);
    return true;
  }
  return false;
}

export function editPlayer(id, updatedPlayerObj, playerDatabase, teamDatabase) {
  const player = playerDatabase.find(p => p.id === id);
  if (!player) {
    console.warn('Player not found for ID:', id);
    return false;
  }

  if (updatedPlayerObj.isCaptain && !updatedPlayerObj.team) {
    console.warn('Captain must be assigned to a team');
    alert('A captain must be assigned to a team.');
    return false;
  }

  if (updatedPlayerObj.team && !teamDatabase.find(t => t.id === updatedPlayerObj.team)) {
    console.warn('Invalid team ID:', updatedPlayerObj.team);
    alert('Invalid team ID.');
    return false;
  }

  if (updatedPlayerObj.isCaptain && updatedPlayerObj.team) {
    const teamObj = teamDatabase.find(t => t.id === updatedPlayerObj.team);
    if (teamObj && teamObj.captainId && teamObj.captainId !== id) {
      console.warn('Team already has a captain:', teamObj.name);
      alert('The selected team already has a captain.');
      return false;
    }
  }

  if (player.teamId && player.teamId !== updatedPlayerObj.team) {
    const oldTeam = teamDatabase.find(t => t.id === player.teamId);
    if (oldTeam) {
      oldTeam.playerIds = oldTeam.playerIds.filter(pid => pid !== id);
      if (oldTeam.captainId === id) {
        oldTeam.captainId = '';
      }
    }
  }

  if (updatedPlayerObj.team) {
    const teamObj = teamDatabase.find(t => t.id === updatedPlayerObj.team);
    if (teamObj) {
      if (!teamObj.playerIds.includes(id)) {
        teamObj.playerIds.push(id);
      }
      if (updatedPlayerObj.isCaptain) {
        teamObj.captainId = id;
      }
    }
  }

  if (editEntity(playerDatabase, id, updatedPlayerObj)) {
    savePlayerDatabase(playerDatabase);
    saveTeamDatabase(teamDatabase);
    return true;
  }
  return false;
}

export function deletePlayer(id, playerDatabase, teamDatabase) {
  const player = playerDatabase.find(p => p.id === id);
  if (!player) {
    console.warn(`Player not found for ID: ${id}`);
    return false;
  }
  if (player.isCaptain) {
    const team = teamDatabase.find(t => t.captainId === id);
    if (team) {
      console.log(`Clearing captainId and removing player ${id} from team ${team.name}`);
      team.captainId = '';
      team.playerIds = team.playerIds.filter(pid => pid !== id);
      saveTeamDatabase(teamDatabase);
    }
  }
  if (player.teamId) {
    const team = teamDatabase.find(t => t.id === player.teamId);
    if (team) {
      console.log(`Removing player ${id} from team ${team.name}`);
      team.playerIds = team.playerIds.filter(pid => pid !== id);
      saveTeamDatabase(teamDatabase);
    }
  }
  if (deleteEntity(playerDatabase, id)) {
    console.log(`Successfully deleted player with ID: ${id}`);
    savePlayerDatabase(playerDatabase);
    return true;
  }
  console.warn(`Failed to delete player with ID: ${id}`);
  return false;
}

export function deleteAllPlayers(playerDatabase, teamDatabase) {
  teamDatabase.forEach(team => {
    team.captainId = '';
    team.playerIds = [];
  });
  saveTeamDatabase(teamDatabase);
  if (deleteAllEntities(playerDatabase)) {
    savePlayerDatabase(playerDatabase);
    return true;
  }
  return false;
}

export function filterPlayers(searchTerm, playerDatabase) {
  return filterEntities(playerDatabase, searchTerm, ['name', 'nickname', 'teamId']);
}

export function exportPlayers(playerDatabase, teamDatabase) {
  exportToExcel(playerDatabase, p => ({
    id: p.id,
    name: p.name,
    nickname: p.nickname || '',
    team: p.teamId ? teamDatabase.find(t => t.id === p.teamId)?.name || 'No Team' : 'No Team',
    isCaptain: p.isCaptain ? 'Yes' : 'No'
  }), 'players', 'Players');
}

export function importPlayers(file, playerDatabase, teamDatabase, callback) {
  importFromExcel(file, (row, id) => {
    const firstName = row['First Name'] || row['first name'] || (row['name'] ? row['name'].split(' ')[0] : '') || '';
    const lastName = row['Last Name'] || row['last name'] || (row['name'] ? row['name'].split(' ').slice(1).join(' ') : '') || '';
    const nickname = (row['Nickname'] || row['nickname'] || '').toString();
    const team = (row['Team'] || row['team'] || '').toString();
    const isCaptain = row['isCaptain']?.toString().toLowerCase() === 'yes' || false;
    if (!firstName || !lastName) return null;
    let validTeamId = team && teamDatabase.find(t => t.name === team)?.id || null;

    if (team && !validTeamId) {
      const newTeam = createTeam(team, [], isCaptain ? id : '');
      validTeamId = newTeam.id;
      teamDatabase.push(newTeam);
      saveTeamDatabase(teamDatabase);
    }

    if (isCaptain && validTeamId) {
      const teamObj = teamDatabase.find(t => t.id === validTeamId);
      if (teamObj && teamObj.captainId && teamObj.captainId !== id) {
        console.warn(`Team ${teamObj.name} already has a captain: ${teamObj.captainId}`);
        return createPlayer(firstName, lastName, nickname, validTeamId, false);
      }
    }

    return createPlayer(firstName, lastName, nickname, validTeamId, isCaptain);
  }, (importedData) => {
    playerDatabase.push(...importedData);
    importedData.forEach(player => {
      if (player.teamId) {
        const team = teamDatabase.find(t => t.id === player.teamId);
        if (team) {
          if (!team.playerIds.includes(player.id)) {
            team.playerIds.push(player.id);
          }
          if (player.isCaptain) {
            team.captainId = player.id;
          }
        }
      }
    });
    savePlayerDatabase(playerDatabase);
    saveTeamDatabase(teamDatabase);
    callback();
  }, 'playerDatabase');
}