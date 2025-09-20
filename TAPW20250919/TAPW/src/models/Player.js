import { generateUUIDv4 } from '../utils/uuidUtils.js';

export default class Player {
  constructor(id = null, name = '', teamId = null, checkedIn = false, points = 0, nickname = '') {
    this.id = id || generateUUIDv4();
    this.name = name;
    this.teamId = teamId;
    this.checkedIn = checkedIn;
    this.points = points;
    this.nickname = nickname;
  }
  toggleCheckIn() {
    this.checkedIn = !this.checkedIn;
  }
  updatePoints(newPoints) {
    if (typeof newPoints === 'number' && !isNaN(newPoints)) {
      this.points = newPoints;
    }
  }
}