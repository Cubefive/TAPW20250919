import { loadData, saveData } from './storage.js';

const PLAYER_STORAGE_KEY = 'playerDatabase';
const TEAM_STORAGE_KEY = 'teamDatabase';

export function getPlayerDatabase() {
  const playerDatabase = loadData(PLAYER_STORAGE_KEY) || [];
  console.log('Loaded playerDatabase:', JSON.stringify(playerDatabase, null, 2));
  playerDatabase.forEach(player => {
    if (!player.hasOwnProperty('teamId')) {
      player.teamId = null;
    }
    if (!player.hasOwnProperty('isCaptain')) {
      player.isCaptain = false;
    }
  });
  return playerDatabase;
}

export function getTeamDatabase() {
  const teamDatabase = loadData(TEAM_STORAGE_KEY) || [];
  console.log('Loaded teamDatabase:', JSON.stringify(teamDatabase, null, 2));
  return teamDatabase;
}

export function savePlayerDatabase(playerDatabase) {
  console.log('Saving playerDatabase:', JSON.stringify(playerDatabase, null, 2));
  const validatedPlayers = validatePlayers(playerDatabase);
  saveData(PLAYER_STORAGE_KEY, validatedPlayers);
  console.log('Saved playerDatabase:', JSON.stringify(validatedPlayers, null, 2));
}

export function saveTeamDatabase(teamDatabase) {
  console.log('Saving teamDatabase:', JSON.stringify(teamDatabase, null, 2));
  const validatedTeams = validateTeams(teamDatabase);
  saveData(TEAM_STORAGE_KEY, validatedTeams);
  console.log('Saved teamDatabase:', JSON.stringify(validatedTeams, null, 2));
}

export function updateCaptains(teams, playerDatabase, teamDatabase) {
  console.log('Starting updateCaptains with teams:', JSON.stringify(teams, null, 2));
  playerDatabase.forEach(player => {
    const team = teams.find(t => t.playerIds.includes(player.id)) || teamDatabase.find(t => t.playerIds.includes(player.id));
    if (team) {
      console.log(`Setting for player ${player.name}: teamId=${team.id}, isCaptain=${player.id === team.captainId}`);
      player.teamId = team.id;
      player.isCaptain = player.id === team.captainId;
    } else {
      console.log(`Clearing for player ${player.name}`);
      player.teamId = null;
      player.isCaptain = false;
    }
  });
  console.log('Updated playerDatabase:', JSON.stringify(playerDatabase, null, 2));
  savePlayerDatabase(playerDatabase);
}

function validatePlayers(players) {
  console.log('Validating players:', JSON.stringify(players, null, 2));
  const teams = getTeamDatabase();
  console.log('Teams during validation:', JSON.stringify(teams, null, 2));
  const validatedPlayers = [...players];
  return validatedPlayers;
}

function validateTeams(teams) {
  console.log('Validating teams:', JSON.stringify(teams, null, 2));
  const players = getPlayerDatabase();
  const validatedTeams = [...teams];

  validatedTeams.forEach(team => {
    if (team.captainId && !players.find(p => p.id === team.captainId)) {
      console.warn(`Team ${team.name} has invalid captainId: ${team.captainId}`);
      team.captainId = '';
    }
    if (team.captainId && !team.playerIds.includes(team.captainId)) {
      console.warn(`Team ${team.name} captainId ${team.captainId} is not in playerIds`);
      team.captainId = '';
    }
    team.playerIds = team.playerIds.filter(playerId => {
      if (!players.find(p => p.id === playerId)) {
        console.warn(`Team ${team.name} has invalid playerId: ${playerId}`);
        return false;
      }
      return true;
    });
  });

  return validatedTeams;
}