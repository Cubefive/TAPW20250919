import { Player } from '../models/Player.js';

export function createPlayer(firstName, lastName, nickname = '', team = null, checkedIn = false, points = 0) {
  const name = `${firstName} ${lastName}`.trim();
  return new Player(null, name, team, checkedIn, points);
}

export function toggleCheckIn(player) {
  player.checkedIn = !player.checkedIn;
}

export function updatePoints(player, newPoints) {
  if (typeof newPoints === 'number' && !isNaN(newPoints)) {
    player.points = newPoints;
  }
}

export function isPlayerDuplicate(data, firstName, lastName) {
  const fullName = `${firstName.toLowerCase()} ${lastName.toLowerCase()}`;
  return data.some(p => `${p.name.toLowerCase()}` === fullName);
}