import Player from '../models/Player.js';
import Team from '../models/Team.js';
import BlindLevel from '../models/BlindLevel.js';
import TournamentState from '../models/TournamentState.js';
import SeatingAssignment from '../models/SeatingAssignment.js';

class Store {
  constructor() {
    if (Store.instance) {
      return Store.instance;
    }
    this._listeners = new Set();

    // State
    this._players = new Map();
    this._teams = new Map();
    this._blindLevels = [];
    this._tournamentState = new TournamentState();
    this._seatingAssignments = new Map();

    Store.instance = this;
  }

  getState() {
    return {
      players: new Map(this._players),
      teams: new Map(this._teams),
      blindLevels: [...this._blindLevels],
      tournamentState: this._tournamentState,
      seatingAssignments: new Map(this._seatingAssignments)
    };
  }

  // Dispatch actions to mutate state
  dispatch(action) {
    let hasChanged = false;

    switch (action.type) {
      case 'LOAD_STATE':
        this._loadStateFromPayload(action.payload);
        hasChanged = true;
        break;

      // Player actions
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
          // Also remove player from any team membership
          for (const team of this._teams.values()) {
            const idx = team.playerIds.indexOf(action.payload);
            if (idx !== -1) {
              team.playerIds.splice(idx, 1);
              team.recalcPoints(this._players);
            }
          }
          // Also unassign from seating
          for (const seating of this._seatingAssignments.values()) {
            seating.unassignPlayer(action.payload);
          }
          hasChanged = true;
        }
        break;

      // Team actions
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
          // Remove teamId from players
          for (const player of this._players.values()) {
            if (player.teamId === action.payload) {
              player.teamId = null;
            }
          }
          hasChanged = true;
        }
        break;

      // Blind levels
      case 'SET_BLIND_LEVELS':
        if (Array.isArray(action.payload)) {
          this._blindLevels = action.payload;
          hasChanged = true;
        }
        break;
      case 'ADD_BLIND_LEVEL':
        if (action.payload instanceof BlindLevel) {
          this._blindLevels.push(action.payload);
          hasChanged = true;
        }
        break;
      case 'UPDATE_BLIND_LEVEL':
        if (action.payload instanceof BlindLevel) {
          const idx = this._blindLevels.findIndex(bl => bl.levelNumber === action.payload.levelNumber);
          if (idx !== -1) {
            this._blindLevels[idx] = action.payload;
            hasChanged = true;
          }
        }
        break;
      case 'REMOVE_BLIND_LEVEL':
        if (typeof action.payload === 'number') {
          this._blindLevels = this._blindLevels.filter(bl => bl.levelNumber !== action.payload);
          // Recalculate level numbers after removal
          this._blindLevels.forEach((bl, idx) => { bl.levelNumber = idx + 1; });
          hasChanged = true;
        }
        break;

      // Tournament state
      case 'SET_TOURNAMENT_STATE':
        if (action.payload instanceof TournamentState) {
          this._tournamentState = action.payload;
          hasChanged = true;
        }
        break;
      case 'UPDATE_TOURNAMENT_STATE':
        if (typeof action.payload === 'object') {
          Object.assign(this._tournamentState, action.payload);
          hasChanged = true;
        }
        break;

      // Seating assignments
      case 'SET_SEATING_ASSIGNMENTS':
        if (action.payload instanceof Map) {
          this._seatingAssignments = action.payload;
          hasChanged = true;
        }
        break;
      case 'UPDATE_SEATING_ASSIGNMENT':
        if (action.payload instanceof SeatingAssignment) {
          this._seatingAssignments.set(action.payload.tableId, action.payload);
          hasChanged = true;
        }
        break;
      case 'REMOVE_SEATING_ASSIGNMENT':
        if (this._seatingAssignments.has(action.payload)) {
          this._seatingAssignments.delete(action.payload);
          hasChanged = true;
        }
        break;

      default:
        // Unknown action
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
        // Ignore listener errors
        // Could log if needed
      }
    }
  }

  _loadStateFromPayload(payload) {
    if (!payload) return;

    // Load players
    if (payload.players) {
      this._players.clear();
      for (const p of payload.players) {
        const player = new Player(p.id, p.name, p.teamId, p.checkedIn, p.points);
        this._players.set(player.id, player);
      }
    }

    // Load teams
    if (payload.teams) {
      this._teams.clear();
      for (const t of payload.teams) {
        const team = new Team(t.id, t.name, t.playerIds || [], t.totalPoints || 0);
        this._teams.set(team.id, team);
      }
    }

    // Load blindLevels
    if (payload.blindLevels) {
      this._blindLevels = payload.blindLevels.map(bl => new BlindLevel(bl.levelNumber, bl.smallBlind, bl.bigBlind, bl.durationSeconds));
    }

    // Load tournamentState
    if (payload.tournamentState) {
      const ts = payload.tournamentState;
      this._tournamentState = new TournamentState(ts.currentLevel, ts.elapsedTimeSeconds, ts.isRunning, null);
    }

    // Load seatingAssignments
    if (payload.seatingAssignments) {
      this._seatingAssignments.clear();
      for (const sa of payload.seatingAssignments) {
        const seatMap = new Map(Object.entries(sa.seatAssignments || {}).map(([k, v]) => [parseInt(k, 10), v]));
        const seatingAssignment = new SeatingAssignment(sa.tableId, seatMap);
        this._seatingAssignments.set(sa.tableId, seatingAssignment);
      }
    }
  }
}

const instance = new Store();
export default instance;
