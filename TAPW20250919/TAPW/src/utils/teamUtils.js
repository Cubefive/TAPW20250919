import { generateUUIDv4 } from './uuidUtils.js';

export function createTeam(name, playerIds = [], captainId = '') {
  const team = {
    id: generateUUIDv4(),
    name: name.trim(),
    playerIds: Array.isArray(playerIds) ? playerIds : [],
    captainId: captainId || '',
    totalPoints: 0
  };
  console.log('Created team:', JSON.stringify(team, null, 2));
  return team;
}

export function isTeamDuplicate(teams, name) {
  return teams.some(t => t.name.toLowerCase() === name.toLowerCase());
}

export function addPlayerToTeam(team, playerId) {
  if (!team.playerIds.includes(playerId)) {
    team.playerIds.push(playerId);
  }
}

export function removePlayerFromTeam(team, playerId) {
  team.playerIds = team.playerIds.filter(id => id !== playerId);
  if (team.captainId === playerId) {
    team.captainId = '';
  }
}

export function recalcTeamPoints(team, playerDatabase) {
  team.totalPoints = team.playerIds.reduce((total, playerId) => {
    const player = playerDatabase.find(p => p.id === playerId);
    return total + (player ? player.points || 0 : 0);
  }, 0);
}