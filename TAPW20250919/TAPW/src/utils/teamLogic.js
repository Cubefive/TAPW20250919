import { generateUUIDv4, isValidUUID, isUUIDUnique } from '../utils/uuidUtils.js';
import { exportToExcel, importFromExcel } from '../utils/excelUtils.js';
import { addEntity, editEntity, deleteEntity, deleteAllEntities, filterEntities } from '../utils/entityManagement.js';
import { createTeam, isTeamDuplicate, recalcTeamPoints } from '../utils/teamUtils.js';
import { getPlayerDatabase, getTeamDatabase, saveTeamDatabase, savePlayerDatabase, updateCaptains } from '../utils/database.js';

const STORAGE_KEY = 'teamDatabase';

export function addTeam(teamObj, teamDatabase, playerDatabase) {
  const { name, playerIds = [], captainId = '' } = teamObj;
  if (!name) {
    alert('Team name is required.');
    return false;
  }

  if (!playerDatabase.find(p => p.id === captainId)) {
    console.warn('Invalid captain ID:', captainId);
    alert('Invalid captain ID.');
    return false;
  }

  const playersInOtherTeams = playerIds.filter(pid => {
    const player = playerDatabase.find(p => p.id === pid);
    return player && player.teamId && player.teamId !== null;
  });
  if (playersInOtherTeams.length > 0) {
    console.warn('Players already in other teams:', playersInOtherTeams);
    alert('One or more players are already in another team.');
    return false;
  }

  const existingCaptainTeam = teamDatabase.find(t => t.captainId === captainId);
  if (existingCaptainTeam) {
    console.warn('Captain already assigned to team:', existingCaptainTeam.name);
    alert('Selected captain is already captain of another team.');
    return false;
  }

  const newTeam = createTeam(name, playerIds, captainId);
  if (addEntity(teamDatabase, newTeam, (t) => isTeamDuplicate(teamDatabase, t.name), (data) => {
    let newId;
    let attempts = 0;
    const maxAttempts = 10;
    do {
      newId = generateUUIDv4();
      attempts++;
      if (attempts > maxAttempts) {
        console.error('Failed to generate unique UUID after', maxAttempts, 'attempts');
        alert('Failed to generate unique team ID.');
        return null;
      }
    } while (!isUUIDUnique(newId, data));
    return newId;
  })) {
    recalcTeamPoints(newTeam, playerDatabase);
    saveTeamDatabase(teamDatabase);
    updateCaptains([newTeam], playerDatabase, teamDatabase);
    alert(`Team ${name} added successfully.`);
    return true;
  }
  return false;
}

export function editTeam(id, updatedTeamObj, teamDatabase, playerDatabase) {
  const existingTeam = teamDatabase.find(t => t.id === id);
  if (!existingTeam) {
    console.warn('Team not found for ID:', id);
    return false;
  }

  if (!playerDatabase.find(p => p.id === updatedTeamObj.captainId)) {
    console.warn('Invalid captain ID:', updatedTeamObj.captainId);
    alert('Invalid captain ID.');
    return false;
  }

  const playersInOtherTeams = updatedTeamObj.playerIds.filter(pid => {
    const player = playerDatabase.find(p => p.id === pid);
    return player && player.teamId && player.teamId !== id && player.teamId !== null;
  });
  if (playersInOtherTeams.length > 0) {
    console.warn('Players already in other teams:', playersInOtherTeams);
    alert('One or more players are already in another team.');
    return false;
  }

  const existingCaptainTeam = teamDatabase.find(t => t.id !== id && t.captainId === updatedTeamObj.captainId);
  if (existingCaptainTeam) {
    console.warn('Captain already assigned to team:', existingCaptainTeam.name);
    alert('Selected captain is already captain of another team.');
    return false;
  }

  updatedTeamObj.playerIds.forEach(pid => {
    const player = playerDatabase.find(p => p.id === pid);
    if (player && player.teamId && player.teamId !== id) {
      const oldTeam = teamDatabase.find(t => t.id === player.teamId);
      if (oldTeam) {
        oldTeam.playerIds = oldTeam.playerIds.filter(p => p !== pid);
        if (oldTeam.captainId === pid) {
          oldTeam.captainId = '';
        }
      }
    }
  });

  if (editEntity(teamDatabase, id, updatedTeamObj)) {
    recalcTeamPoints(updatedTeamObj, playerDatabase);
    saveTeamDatabase(teamDatabase);
    updateCaptains([updatedTeamObj], playerDatabase, teamDatabase);
    return true;
  }
  return false;
}

export function deleteTeam(id, teamDatabase, playerDatabase) {
  const team = teamDatabase.find(t => t.id === id);
  if (team) {
    playerDatabase.forEach(player => {
      if (player.teamId === id) {
        console.log(`Clearing teamId and isCaptain for player ${player.name}`);
        player.teamId = null;
        player.isCaptain = false;
      }
    });
    savePlayerDatabase(playerDatabase);
  }
  if (deleteEntity(teamDatabase, id)) {
    console.log(`Deleted team with ID: ${id}`);
    saveTeamDatabase(teamDatabase);
    return true;
  }
  return false;
}

export function deleteAllTeams(teamDatabase, playerDatabase) {
  playerDatabase.forEach(player => {
    player.teamId = null;
    player.isCaptain = false;
  });
  savePlayerDatabase(playerDatabase);
  if (deleteAllEntities(teamDatabase)) {
    saveTeamDatabase(teamDatabase);
    return true;
  }
  return false;
}

export function filterTeams(searchTerm, teamDatabase) {
  return filterEntities(teamDatabase, searchTerm, ['name']);
}

export function exportTeams(teamDatabase, playerDatabase) {
  exportToExcel(teamDatabase, t => ({
    ID: t.id,
    name: t.name,
    players: t.playerIds.map(pid => playerDatabase.find(p => p.id === pid)?.name || 'Unknown').join(', '),
    captain: t.captainId ? (playerDatabase.find(p => p.id === t.captainId)?.name || 'Unknown') : 'None',
    totalPoints: t.totalPoints
  }), 'teams', 'Teams');
}

export function importTeams(file, teamDatabase, playerDatabase, callback) {
  importFromExcel(file, (row, id) => {
    const name = (row['name'] || '').toString();
    const playerIds = (row['players'] || '').toString().split(',').map(id => id.trim()).filter(id => id);
    const captainId = (row['captain'] || '').toString().trim();
    if (!name) return null;
    const validPlayerIds = playerIds.filter(id => playerDatabase.some(p => p.id === id && !p.teamId));
    const validCaptainId = captainId && playerDatabase.some(p => p.id === captainId && !p.teamId && validPlayerIds.includes(captainId)) && !teamDatabase.some(t => t.captainId === captainId) ? captainId : '';
    if (!validCaptainId) return null;
    if (validPlayerIds.length !== playerIds.length) return null;
    return createTeam(name, validPlayerIds, validCaptainId);
  }, (importedData) => {
    teamDatabase.push(...importedData);
    teamDatabase.forEach(team => recalcTeamPoints(team, playerDatabase));
    saveTeamDatabase(teamDatabase);
    updateCaptains(importedData, playerDatabase, teamDatabase);
    callback();
  }, STORAGE_KEY);
}

export function importCheckedInTeams(file, teamDatabase, playerDatabase, callback) {
  importFromExcel(file, (row, id) => {
    const name = (row['name'] || '').toString();
    const playerIds = (row['players'] || '').toString().split(',').map(id => id.trim()).filter(id => id);
    const captainId = (row['captain'] || '').toString().trim();
    if (!name) return null;
    const validPlayerIds = playerIds.filter(id => {
      const player = playerDatabase.find(p => p.id === id);
      return player && player.checkedIn && !p.teamId;
    });
    const validCaptainId = captainId && playerDatabase.some(p => p.id === captainId && p.checkedIn && !p.teamId && validPlayerIds.includes(captainId)) && !teamDatabase.some(t => t.captainId === captainId) ? captainId : '';
    if (validPlayerIds.length !== playerIds.length) return null;
    if (!validCaptainId) return null;
    return createTeam(name, validPlayerIds, validCaptainId);
  }, (importedData) => {
    teamDatabase.push(...importedData);
    teamDatabase.forEach(team => recalcTeamPoints(team, playerDatabase));
    saveTeamDatabase(teamDatabase);
    updateCaptains(importedData, playerDatabase, teamDatabase);
    callback();
  }, STORAGE_KEY);
}