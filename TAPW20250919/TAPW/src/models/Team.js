import { v4 as uuidv4 } from 'https://jspm.dev/uuid';

export default class Team {
  constructor(id = null, name = '', playerIds = [], totalPoints = 0) {
    this.id = id || uuidv4();
    this.name = name;
    this.playerIds = Array.isArray(playerIds) ? playerIds : [];
    this.totalPoints = totalPoints;
  }

  addPlayer(playerId) {
    if (!this.playerIds.includes(playerId)) {
      this.playerIds.push(playerId);
    }
  }

  removePlayer(playerId) {
    const idx = this.playerIds.indexOf(playerId);
    if (idx !== -1) {
      this.playerIds.splice(idx, 1);
    }
  }

  recalcPoints(playersMap) {
    // playersMap is Map<playerId, Player>
    this.totalPoints = this.playerIds.reduce((sum, pid) => {
      const player = playersMap.get(pid);
      return sum + (player ? player.points : 0);
    }, 0);
  }
}
