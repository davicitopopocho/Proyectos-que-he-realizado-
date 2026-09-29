// ============================================================================
// PAJARERO 🐦🌿 - MOTOR DE ALMACENAMIENTO LOCAL Y MÉTRICAS DE INVESTIGACIÓN
// ============================================================================
// Garantiza la persistencia de datos (aves capturadas, confianza, lugares)
// aunque el usuario cierre la app o reinicie el dispositivo.
// Incluye métricas para la validación investigativa del prototipo.
// ============================================================================

const STORAGE_KEY = "pajarero_player_state_v1";

const DEFAULT_STATE = {
  version: "1.0.0",
  playerName: "Explorador Pajarero",
  activeLocationId: "cali_1",
  currentStepIndex: 1,
  capturedBirds: {}, // { birdId: { capturedAt: timestamp, trustFinal: 100, feedAttempts: number } }
  discoveredBirdIds: [], // Aves vistas al menos una vez
  visitedLocationIds: ["cali_1"],
  stats: {
    totalWalkSteps: 0,
    totalEncounters: 0,
    correctFeeds: 0,
    wrongFeeds: 0,
    firstPlayTime: null,
    totalPlayTimeSeconds: 0,
    lastSaved: null
  },
  soundEnabled: true
};

export class StorageService {
  constructor() {
    this.state = this.load();
    this.startPlayTimer();
  }

  load() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) {
        const fresh = JSON.parse(JSON.stringify(DEFAULT_STATE));
        fresh.stats.firstPlayTime = Date.now();
        fresh.stats.lastSaved = Date.now();
        this.saveState(fresh);
        return fresh;
      }
      const parsed = JSON.parse(raw);
      // Merge with default state to prevent undefined errors if schema updates
      return {
        ...DEFAULT_STATE,
        ...parsed,
        stats: {
          ...DEFAULT_STATE.stats,
          ...(parsed.stats || {})
        }
      };
    } catch (e) {
      console.warn("[Pajarero Storage] Error al cargar localStorage, usando estado en memoria:", e);
      return JSON.parse(JSON.stringify(DEFAULT_STATE));
    }
  }

  saveState(stateToSave = null) {
    try {
      const state = stateToSave || this.state;
      state.stats.lastSaved = Date.now();
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      console.error("[Pajarero Storage] Error al guardar en localStorage:", e);
    }
  }

  startPlayTimer() {
    // Increment accumulated play time every 10 seconds
    setInterval(() => {
      if (this.state && this.state.stats) {
        this.state.stats.totalPlayTimeSeconds += 10;
        this.saveState();
      }
    }, 10000);
  }

  // --- MÉTODOS DE PROGRESO DEL JUGADOR ---

  isBirdCaptured(birdId) {
    return !!this.state.capturedBirds[birdId];
  }

  getCapturedCount() {
    return Object.keys(this.state.capturedBirds).length;
  }

  getCapturedBirds() {
    return this.state.capturedBirds;
  }

  recordBirdDiscovered(birdId) {
    if (!this.state.discoveredBirdIds.includes(birdId)) {
      this.state.discoveredBirdIds.push(birdId);
      this.saveState();
    }
  }

  recordBirdCaptured(birdId, attemptsCount = 1) {
    this.state.capturedBirds[birdId] = {
      capturedAt: Date.now(),
      trustFinal: 100,
      feedAttempts: attemptsCount
    };
    this.recordBirdDiscovered(birdId);
    this.saveState();
  }

  recordLocationVisit(locationId) {
    if (!this.state.visitedLocationIds.includes(locationId)) {
      this.state.visitedLocationIds.push(locationId);
    }
    this.state.activeLocationId = locationId;
    this.saveState();
  }

  recordWalkStep(steps = 1) {
    this.state.stats.totalWalkSteps += steps;
    this.saveState();
  }

  recordEncounter() {
    this.state.stats.totalEncounters += 1;
    this.saveState();
  }

  recordFeedAttempt(isCorrect) {
    if (isCorrect) {
      this.state.stats.correctFeeds += 1;
    } else {
      this.state.stats.wrongFeeds += 1;
    }
    this.saveState();
  }

  getSoundEnabled() {
    return this.state.soundEnabled !== false;
  }

  setSoundEnabled(val) {
    this.state.soundEnabled = !!val;
    this.saveState();
  }

  // --- REPORTE DE EVALUACIÓN PARA INVESTIGACIÓN PARTICIPATIVA ---
  getEvaluationMetrics(totalBirdsCount = 3, totalLocationsCount = 3) {
    const captured = this.getCapturedCount();
    const discovered = this.state.discoveredBirdIds.length;
    const visited = this.state.visitedLocationIds.length;
    const totalFeeds = this.state.stats.correctFeeds + this.state.stats.wrongFeeds;
    const accuracy = totalFeeds > 0 ? Math.round((this.state.stats.correctFeeds / totalFeeds) * 100) : 0;
    const minutesPlayed = Math.round(this.state.stats.totalPlayTimeSeconds / 60);

    return {
      captured,
      totalBirdsCount,
      birdsPercent: Math.round((captured / totalBirdsCount) * 100),
      discovered,
      visited,
      totalLocationsCount,
      locationsPercent: Math.round((visited / totalLocationsCount) * 100),
      totalWalkSteps: this.state.stats.totalWalkSteps,
      totalEncounters: this.state.stats.totalEncounters,
      correctFeeds: this.state.stats.correctFeeds,
      wrongFeeds: this.state.stats.wrongFeeds,
      accuracyPercent: accuracy,
      minutesPlayed,
      rawCaptured: this.state.capturedBirds
    };
  }

  // Reiniciar datos (útil para pruebas de validación con nuevos usuarios)
  resetAll() {
    localStorage.removeItem(STORAGE_KEY);
    this.state = JSON.parse(JSON.stringify(DEFAULT_STATE));
    this.state.stats.firstPlayTime = Date.now();
    this.state.stats.lastSaved = Date.now();
    this.saveState();
  }
}

export const storage = new StorageService();
