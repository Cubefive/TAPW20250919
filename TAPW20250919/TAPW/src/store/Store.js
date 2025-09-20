import Player from '../models/Player.js';
import Team from '../models/Team.js';

class Store {
  constructor() {
    if (Store.instance) {
      return Store.instance;
    }
    this._listeners = new Set();
    this._players = new Map();
    this._teams = new Map();
    Store.instance = this;
  }

  getState() {
    return {
      players: new Map(this._players),
      teams: new Map(this._teams)
    };
  }

  dispatch(action) {
    let hasChanged = false;
    switch (action.type) {
      case 'LOAD_STATE':
        this._loadStateFromPayload(action.payload);
        hasChanged = true;
        break;
      case 'ADD_PLAYER':
        if (action.payload instanceof Player) {
          this._players.set(action.payload.id, action.payload);
          hasChanged = true;
        }
        break;
      case 'UPDATE_PLAYER':
        if (action.payload instanceof Player && this._players.has(action.payload.id)) {
          this._players.set(action.payload.id, action.payload);
          hasChanged = true;
        }
        break;
      case 'REMOVE_PLAYER':
        if (this._players.has(action.payload)) {
          this._players.delete(action.payload);
          for (const team of this._teams.values()) {
            const idx = team.playerIds.indexOf(action.payload);
            if (idx !== -1) {
              team.playerIds.splice(idx, 1);
              team.recalcPoints(this._players);
            }
          }
          hasChanged = true;
        }
        break;
      case 'ADD_TEAM':
        if (action.payload instanceof Team) {
          this._teams.set(action.payload.id, action.payload);
          hasChanged = true;
        }
        break;
      case 'UPDATE_TEAM':
        if (action.payload instanceof Team && this._teams.has(action.payload.id)) {
          this._teams.set(action.payload.id, action.payload);
          hasChanged = true;
        }
        break;
      case 'REMOVE_TEAM':
        if (this._teams.has(action.payload)) {
          this._teams.delete(action.payload);
          for (const player of this._players.values()) {
            if (player.teamId === action.payload) {
              player.teamId = null;
            }
          }
          hasChanged = true;
        }
        break;
      default:
        break;
    }
    if (hasChanged) {
      this._emitChange();
    }
  }

  subscribe(listener) {
    this._listeners.add(listener);
    return () => this._listeners.delete(listener);
  }

  _emitChange() {
    const state = this.getState();
    for (const listener of this._listeners) {
      try {
        listener(state);
      } catch (err) {
        console.error('Listener error:', err);
      }
    }
  }

  _loadStateFromPayload(payload) {
    if (!payload) return;
    if (payload.players) {
      this._players.clear();
      for (const p of payload.players) {
        const player = new Player(p.id, p.name, p.teamId, p.checkedIn, p.points, p.nickname);
        this._players.set(player.id, player);
      }
    }
    if (payload.teams) {
      this._teams.clear();
      for (const t of payload.teams) {
        const team = new Team(t.id, t.name, t.playerIds || [], t.totalPoints || 0);
        this._teams.set(team.id, team);
      }
    }
  }
}

const instance = new Store();
export default instance;