// ============================================================================
// PAJARERO 🐦🌿 - CONTROLADOR CENTRAL DEL JUEGO
// ============================================================================
// Maneja navegación, exploración, probabilidades de encuentro, mecánica de
// alimentación y confianza, cinemática de captura en 6 pasos y fichas.
// ============================================================================

import { BIRDS_DATA, LOCATIONS_DATA, FOOD_DATA, ECOLOGICAL_NETWORK_DATA } from "./data.js";
import { storage } from "./storage.js";
import { sound, particles, initParticles } from "../media/media.js";

class GameManager {
  constructor() {
    this.currentView = "explore";
    this.activeLocation = LOCATIONS_DATA[0];
    this.currentStep = 1;
    this.totalSteps = 4;
    this.activeEncounterBird = null;
    this.currentTrust = 0;
    this.feedAttemptsInCurrentEncounter = 0;
    this.isCapturing = false;

    // Elementos DOM
    this.dom = {};
  }

  init() {
    this.cacheDom();
    this.setupEventListeners();
    this.loadInitialState();
    this.renderAviary();
    this.renderEcoNetwork();
    this.updateStatsView();

    // Inicializar canvas de partículas
    if (this.dom.particleCanvas) {
      initParticles(this.dom.particleCanvas);
    }

    console.log("[Pajarero] Prototipo inicializado con éxito 🐦🌿");
  }

  cacheDom() {
    this.dom = {
      particleCanvas: document.getElementById("particle-canvas"),
      views: {
        explore: document.getElementById("view-explore"),
        aviary: document.getElementById("view-aviary"),
        ecoNetwork: document.getElementById("view-eco-network"),
        stats: document.getElementById("view-stats")
      },
      navButtons: document.querySelectorAll(".nav-tab-btn"),
      btnSoundToggle: document.getElementById("btn-sound-toggle"),
      soundIcon: document.getElementById("sound-icon"),

      // Vista Explorar
      sceneBgWrapper: document.getElementById("scene-bg-wrapper"),
      sceneBgImg: document.getElementById("scene-bg-img"),
      locationTag: document.getElementById("location-tag"),
      locationTitle: document.getElementById("location-title"),
      locationAlt: document.getElementById("location-alt"),
      btnChangeLocation: document.getElementById("btn-change-location"),
      zoneSelectorModal: document.getElementById("zone-selector-modal"),
      zoneOptionsList: document.getElementById("zone-options-list"),
      btnCloseZoneModal: document.getElementById("btn-close-zone-modal"),

      // Avatar y Controles
      explorerContainer: document.getElementById("explorer-avatar-container"),
      btnWalk: document.getElementById("btn-walk"),
      btnWalkPrev: document.getElementById("btn-walk-prev"),
      btnWalkNext: document.getElementById("btn-walk-next"),
      waypointNodes: document.querySelectorAll(".waypoint-node"),
      waypointLines: document.querySelectorAll(".waypoint-line"),
      encounterAlert: document.getElementById("encounter-alert"),
      btnAcceptEncounter: document.getElementById("btn-accept-encounter"),

      // Modal de Encuentro y Confianza
      encounterModal: document.getElementById("encounter-modal"),
      btnCloseEncounter: document.getElementById("btn-close-encounter"),
      birdActorImg: document.getElementById("bird-actor-img"),
      birdHalo: document.getElementById("bird-radiance-halo"),
      lightOrb: document.getElementById("light-capture-orb"),
      trustFill: document.getElementById("trust-meter-fill"),
      trustText: document.getElementById("trust-meter-text"),
      dialogLead: document.getElementById("dialog-lead"),
      dialogText: document.getElementById("dialog-text"),
      dialogFeedback: document.getElementById("dialog-feedback"),
      foodItemsGrid: document.getElementById("food-items-grid"),

      // Pantalla de Éxito de Captura
      captureSuccessScreen: document.getElementById("capture-success-screen"),
      capturedHeroImg: document.getElementById("captured-hero-img"),
      capturedCommonName: document.getElementById("captured-common-name"),
      capturedSciName: document.getElementById("captured-sci-name"),
      capturedTagline: document.getElementById("captured-tagline"),
      btnViewCapturedFicha: document.getElementById("btn-view-captured-ficha"),
      btnContinueExploring: document.getElementById("btn-continue-exploring"),

      // Ficha Educativa Detallada
      sheetModal: document.getElementById("sheet-modal"),
      btnCloseSheet: document.getElementById("btn-close-sheet"),
      sheetHeroImg: document.getElementById("sheet-hero-img"),
      sheetCommonTitle: document.getElementById("sheet-common-title"),
      sheetSciTitle: document.getElementById("sheet-sci-title"),
      sheetBadgeStatus: document.getElementById("sheet-badge-status"),
      sheetHabitatText: document.getElementById("sheet-habitat-text"),
      sheetFoodText: document.getElementById("sheet-food-text"),
      sheetRoleText: document.getElementById("sheet-role-text"),
      sheetSkillText: document.getElementById("sheet-skill-text"),
      sheetThreatsText: document.getElementById("sheet-threats-text"),
      sheetCuriositiesContainer: document.getElementById("sheet-curiosities-container"),

      // Red Ecológica y Métricas
      aviaryGrid: document.getElementById("aviary-grid"),
      aviaryProgressChip: document.getElementById("aviary-progress-chip"),
      ecoNetworkList: document.getElementById("eco-network-list"),
      statBirdsPercent: document.getElementById("stat-birds-percent"),
      statBirdsCount: document.getElementById("stat-birds-count"),
      statLocationsCount: document.getElementById("stat-locations-count"),
      statStepsCount: document.getElementById("stat-steps-count"),
      statAccuracyPercent: document.getElementById("stat-accuracy-percent"),
      statTimePlayed: document.getElementById("stat-time-played"),
      btnExportReport: document.getElementById("btn-export-report"),
      btnResetData: document.getElementById("btn-reset-data")
    };
  }

  setupEventListeners() {
    // Navegación de pestañas inferiores
    this.dom.navButtons.forEach(btn => {
      btn.addEventListener("click", () => {
        const targetView = btn.dataset.view;
        this.switchView(targetView);
        sound.playTap();
      });
    });

    // Control de audio
    this.dom.btnSoundToggle.addEventListener("click", () => {
      const current = storage.getSoundEnabled();
      storage.setSoundEnabled(!current);
      sound.setMuted(current);
      this.updateSoundIcon(!current);
      if (!current) sound.playTap();
    });

    // Desplazamiento y caminata
    this.dom.btnWalk.addEventListener("click", () => this.walkStep(1));
    this.dom.btnWalkNext.addEventListener("click", () => this.walkStep(1));
    this.dom.btnWalkPrev.addEventListener("click", () => this.walkStep(-1));

    // Clics en hitos de recorrido (1, 2, 3, 4)
    this.dom.waypointNodes.forEach(node => {
      node.addEventListener("click", () => {
        const targetStep = parseInt(node.dataset.step, 10);
        this.goToStep(targetStep);
      });
    });

    // Selector de Zonas de Cali
    this.dom.btnChangeLocation.addEventListener("click", () => {
      this.renderZoneOptions();
      this.dom.zoneSelectorModal.classList.add("open");
      sound.playTap();
    });

    this.dom.btnCloseZoneModal.addEventListener("click", () => {
      this.dom.zoneSelectorModal.classList.remove("open");
      sound.playTap();
    });

    // Alerta de encuentro
    this.dom.encounterAlert.addEventListener("click", () => {
      this.openEncounterModal();
    });

    // Modal de encuentro
    this.dom.btnCloseEncounter.addEventListener("click", () => {
      if (this.isCapturing) return;
      this.closeEncounterModal();
      sound.playTap();
    });

    // Pantalla de éxito de captura
    this.dom.btnContinueExploring.addEventListener("click", () => {
      this.dom.captureSuccessScreen.classList.remove("visible");
      this.closeEncounterModal();
      this.switchView("explore");
      sound.playTap();
    });

    this.dom.btnViewCapturedFicha.addEventListener("click", () => {
      this.dom.captureSuccessScreen.classList.remove("visible");
      this.closeEncounterModal();
      if (this.activeEncounterBird) {
        this.openBirdSheet(this.activeEncounterBird);
      }
      sound.playTap();
    });

    // Ficha educativa
    this.dom.btnCloseSheet.addEventListener("click", () => {
      this.dom.sheetModal.classList.remove("open");
      sound.playTap();
    });

    // Acciones de métricas
    this.dom.btnExportReport.addEventListener("click", () => this.exportMetricsReport());
    this.dom.btnResetData.addEventListener("click", () => this.handleResetData());
  }

  loadInitialState() {
    const profile = storage.state;
    const initialLocation = LOCATIONS_DATA.find(loc => loc.id === profile.activeLocationId) || LOCATIONS_DATA[0];
    this.setLocation(initialLocation);
    this.updateSoundIcon(storage.getSoundEnabled());
    sound.setMuted(!storage.getSoundEnabled());
  }

  updateSoundIcon(enabled) {
    if (this.dom.soundIcon) {
      this.dom.soundIcon.textContent = enabled ? "🔊" : "🔇";
    }
  }

  // --- GESTIÓN DE VISTAS SPA ---
  switchView(viewName) {
    this.currentView = viewName;

    // Actualizar botones de navegación
    this.dom.navButtons.forEach(btn => {
      btn.classList.toggle("active", btn.dataset.view === viewName);
    });

    // Mostrar sección correspondiente
    Object.entries(this.dom.views).forEach(([key, viewElem]) => {
      if (viewElem) {
        viewElem.classList.toggle("active", key === viewName);
      }
    });

    if (viewName === "aviary") {
      this.renderAviary();
    } else if (viewName === "ecoNetwork") {
      this.renderEcoNetwork();
    } else if (viewName === "stats") {
      this.updateStatsView();
    }
  }

  // --- ZONAS Y ESCENARIOS DE CALI ---
  setLocation(location) {
    this.activeLocation = location;
    storage.recordLocationVisit(location.id);

    // Actualizar UI de ubicación
    if (this.dom.sceneBgImg) {
      this.dom.sceneBgImg.src = location.image;
    }
    if (this.dom.locationTag) {
      this.dom.locationTag.innerHTML = `<span>📍</span> ${location.zoneType}`;
    }
    if (this.dom.locationTitle) {
      this.dom.locationTitle.textContent = location.name;
    }
    if (this.dom.locationAlt) {
      this.dom.locationAlt.textContent = `Altitud: ${location.altitude}`;
    }

    this.currentStep = 1;
    this.updateWaypointsUI();
  }

  renderZoneOptions() {
    if (!this.dom.zoneOptionsList) return;
    this.dom.zoneOptionsList.innerHTML = "";

    LOCATIONS_DATA.forEach(loc => {
      const isCurrent = loc.id === this.activeLocation.id;
      const isVisited = storage.state.visitedLocationIds.includes(loc.id);

      const item = document.createElement("div");
      item.className = `zone-card-option ${isCurrent ? "active" : ""}`;
      item.innerHTML = `
        <img src="${loc.image}" class="zone-thumb-img" alt="${loc.name}">
        <div class="zone-card-info" style="flex: 1;">
          <div style="font-family: var(--font-display); font-size: 0.95rem; font-weight: 800; color: #fff;">
            ${loc.name} ${isVisited ? "✓" : ""}
          </div>
          <div style="font-size: 0.75rem; color: var(--primary-light);">${loc.altitude} • ${loc.zoneType}</div>
          <div style="font-size: 0.72rem; color: var(--text-muted);">${loc.tagline}</div>
        </div>
      `;

      item.addEventListener("click", () => {
        this.setLocation(loc);
        this.dom.zoneSelectorModal.classList.remove("open");
        sound.playTap();
      });

      this.dom.zoneOptionsList.appendChild(item);
    });
  }

  // --- DESPLAZAMIENTO Y CAMINATA ---
  walkStep(direction = 1) {
    let nextStep = this.currentStep + direction;
    if (nextStep < 1) nextStep = 1;
    if (nextStep > this.totalSteps) nextStep = 1; // Ciclo continuo

    this.goToStep(nextStep);
  }

  goToStep(stepNumber) {
    this.currentStep = stepNumber;
    storage.recordWalkStep(1);
    sound.playStep();

    // Animación de caminar en el avatar
    if (this.dom.explorerContainer) {
      this.dom.explorerContainer.classList.add("walking");
      setTimeout(() => {
        this.dom.explorerContainer.classList.remove("walking");
      }, 500);

      // Posición horizontal del avatar según el paso (35% a 65%)
      const avatarOffsets = [35, 45, 55, 65];
      const targetPercent = avatarOffsets[stepNumber - 1] || 45;
      this.dom.explorerContainer.style.left = `${targetPercent}%`;
    }

    // Desplazamiento panorámico del fondo de la calle
    if (this.dom.sceneBgWrapper) {
      const panOffsets = [0, -30, -60, -90];
      const panX = panOffsets[stepNumber - 1] || 0;
      this.dom.sceneBgWrapper.style.transform = `translateX(${panX}px)`;
    }

    this.updateWaypointsUI();
    this.checkForBirdEncounter();
  }

  updateWaypointsUI() {
    this.dom.waypointNodes.forEach(node => {
      const step = parseInt(node.dataset.step, 10);
      node.classList.toggle("active", step === this.currentStep);
      node.classList.toggle("passed", step < this.currentStep);
    });

    this.dom.waypointLines.forEach((line, index) => {
      line.classList.toggle("active", index < this.currentStep - 1);
    });
  }

  // --- GENERACIÓN PROBABILÍSTICA DE ENCUENTROS ---
  checkForBirdEncounter() {
    // 65% probabilidad de evento en cada paso
    if (Math.random() > 0.65) return;

    // Seleccionar ave según su probabilidad biológica:
    // Barranquero: 45%, Tangara: 35%, Gallito de roca: 20%
    const rand = Math.random();
    let selectedBird = BIRDS_DATA[2]; // Barranquero por defecto

    if (rand < 0.20) {
      selectedBird = BIRDS_DATA[1]; // Gallito de roca (20% - Especie rara)
    } else if (rand < 0.55) {
      selectedBird = BIRDS_DATA[0]; // Tangara multicolor (35% - Especie especial)
    } else {
      selectedBird = BIRDS_DATA[2]; // Barranquero andino (45% - Especie residente)
    }

    this.triggerEncounterAlert(selectedBird);
  }

  triggerEncounterAlert(bird) {
    this.activeEncounterBird = bird;
    storage.recordEncounter();
    storage.recordBirdDiscovered(bird.id);

    // Sonido característico del ave al aparecer
    sound.playChirp(bird.id);

    // Alerta visual en el escenario
    this.dom.encounterAlert.classList.add("visible");

    // Pequeño retardo para auto-abrir si el jugador no toca la alerta en 1.5s
    clearTimeout(this._alertTimeout);
    this._alertTimeout = setTimeout(() => {
      if (this.dom.encounterAlert.classList.contains("visible")) {
        this.openEncounterModal();
      }
    }, 2000);
  }

  openEncounterModal() {
    clearTimeout(this._alertTimeout);
    this.dom.encounterAlert.classList.remove("visible");

    if (!this.activeEncounterBird) return;

    const bird = this.activeEncounterBird;
    this.currentTrust = 15; // Confianza inicial base
    this.feedAttemptsInCurrentEncounter = 0;
    this.isCapturing = false;

    // Configurar elementos del modal
    this.dom.birdActorImg.src = bird.image;
    this.dom.birdActorImg.className = "bird-actor-img";
    this.dom.birdActorImg.style.display = "block";
    this.dom.birdActorImg.style.transform = "scale(1)";
    this.dom.birdActorImg.style.opacity = "1";
    this.dom.birdHalo.classList.remove("glowing");
    this.dom.lightOrb.style.display = "none";

    this.updateTrustUI();

    this.dom.dialogLead.textContent = `¡Avistamiento en ${this.activeLocation.name}!`;
    this.dom.dialogText.textContent = `¡Has encontrado un ave! ¿Qué crees que le gusta comer?`;
    this.dom.dialogFeedback.textContent = bird.foodHint;

    this.renderFoodDrawer();

    this.dom.encounterModal.classList.add("open");
  }

  closeEncounterModal() {
    this.dom.encounterModal.classList.remove("open");
    this.activeEncounterBird = null;
    this.isCapturing = false;
  }

  renderFoodDrawer() {
    this.dom.foodItemsGrid.innerHTML = "";

    FOOD_DATA.forEach(food => {
      const btn = document.createElement("button");
      btn.className = "food-card-btn";
      btn.innerHTML = `
        <img src="${food.image}" class="food-thumb" alt="${food.name}">
        <span class="food-label">${food.name}</span>
      `;

      btn.addEventListener("click", () => {
        if (this.isCapturing) return;
        this.handleFeedAttempt(food);
      });

      this.dom.foodItemsGrid.appendChild(btn);
    });
  }

  updateTrustUI() {
    this.dom.trustFill.style.width = `${this.currentTrust}%`;
    this.dom.trustText.textContent = `${this.currentTrust}%`;
  }

  // --- MECÁNICA DE ALIMENTACIÓN Y CONFIANZA ---
  handleFeedAttempt(food) {
    if (!this.activeEncounterBird) return;
    this.feedAttemptsInCurrentEncounter += 1;

    const bird = this.activeEncounterBird;
    const isCorrect = food.id === bird.foodId;

    storage.recordFeedAttempt(isCorrect);

    if (isCorrect) {
      // Alimento correcto: aumenta confianza ❤️
      this.currentTrust = Math.min(100, this.currentTrust + 35);
      this.updateTrustUI();

      sound.playFeedSuccess();
      sound.playChirp(bird.id);

      // Partículas de corazón
      const rect = this.dom.birdActorImg.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      if (particles) particles.addHeartBurst(cx, cy, 15);

      // Reacción alegre del ave
      this.dom.birdActorImg.classList.remove("tilt-reject");
      this.dom.birdActorImg.classList.add("bounce");
      setTimeout(() => this.dom.birdActorImg.classList.remove("bounce"), 600);

      this.dom.dialogText.textContent = `¡Parece que le gusta! ❤️`;
      this.dom.dialogFeedback.textContent = `Has acertado: ${bird.commonName} consume con gusto este alimento.`;

      // Comprobar si alcanza el 100% para iniciar la captura
      if (this.currentTrust >= 100) {
        setTimeout(() => {
          this.executeCaptureSequence();
        }, 800);
      }
    } else {
      // Alimento incorrecto
      sound.playFeedFail();

      this.dom.birdActorImg.classList.remove("bounce");
      this.dom.birdActorImg.classList.add("tilt-reject");
      setTimeout(() => this.dom.birdActorImg.classList.remove("tilt-reject"), 500);

      this.dom.dialogText.textContent = `No parece muy interesada... ❌`;
      this.dom.dialogFeedback.textContent = food.wrongHint;
    }
  }

  // --- SECUENCIA DE CAPTURA EN 6 PASOS (REQUERIMIENTO OBLIGATORIO) ---
  executeCaptureSequence() {
    this.isCapturing = true;
    const bird = this.activeEncounterBird;

    // Paso 1: El personaje extiende el brazo hacia el ave
    this.dom.dialogLead.textContent = "CONFIANZA TOTAL ALCANZADA ❤️✨";
    this.dom.dialogText.textContent = "Extiendes suavemente tu brazo hacia el ave...";
    this.dom.dialogFeedback.textContent = "El ave reconoce tu respeto y se acerca con serenidad.";

    if (this.dom.explorerContainer) {
      this.dom.explorerContainer.classList.add("arm-reaching");
    }

    // Paso 2: Tras 800ms, el ave comienza a brillar con un aura luminosa
    setTimeout(() => {
      this.dom.dialogText.textContent = "El ave emite un resplandor mágico de la naturaleza...";
      this.dom.birdHalo.classList.add("glowing");
      sound.playGlow();

      const rect = this.dom.birdActorImg.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      if (particles) particles.addGlowAura(cx, cy, 40);

      // Paso 3: Tras 900ms, el ave se transforma visualmente en una esfera de luz
      setTimeout(() => {
        this.dom.dialogText.textContent = "¡Se transforma en un orbe vivo de energía pura!";
        sound.playOrbWhoosh();

        this.dom.birdActorImg.style.transition = "transform 0.6s ease, opacity 0.6s ease";
        this.dom.birdActorImg.style.transform = "scale(0.1)";
        this.dom.birdActorImg.style.opacity = "0";

        // Mostrar orbe en el centro del ave
        const orb = this.dom.lightOrb;
        orb.style.display = "block";
        orb.style.left = `${cx - 30}px`;
        orb.style.top = `${cy - 30}px`;
        orb.style.transition = "all 1s cubic-bezier(0.25, 1, 0.5, 1)";

        // Paso 4: La esfera de luz se desplaza hacia el jugador
        setTimeout(() => {
          this.dom.dialogText.textContent = "La esfera de luz viaja hacia tu morral de explorador...";

          // Destino: hacia la parte inferior (donde está el inventario / jugador)
          const targetX = window.innerWidth / 2 - 30;
          const targetY = window.innerHeight - 120;

          orb.style.left = `${targetX}px`;
          orb.style.top = `${targetY}px`;
          orb.style.transform = "scale(0.8)";

          // Paso 5: La esfera entra en el inventario / morral con destello
          setTimeout(() => {
            orb.style.transform = "scale(0)";
            orb.style.opacity = "0";

            if (particles) particles.addGlowAura(targetX + 30, targetY + 30, 25);

            // Guardar en persistencia local inmediatamente
            storage.recordBirdCaptured(bird.id, this.feedAttemptsInCurrentEncounter);

            // Paso 6: Mostrar pantalla triunfal: "¡Ave registrada! 🐦✨"
            setTimeout(() => {
              this.showCaptureSuccessScreen(bird);
            }, 400);

          }, 1000); // Fin Paso 5

        }, 500); // Fin Paso 4

      }, 1000); // Fin Paso 3

    }, 800); // Fin Paso 2
  }

  showCaptureSuccessScreen(bird) {
    sound.playCaptureVictory();

    this.dom.capturedHeroImg.src = bird.image;
    this.dom.capturedCommonName.textContent = bird.commonName;
    this.dom.capturedSciName.textContent = bird.scientificName;
    this.dom.capturedTagline.textContent = `Especie registrada exitosamente en Mi Aviario de Cali. Has aprendido sobre su alimentación y hábitat.`;

    this.dom.captureSuccessScreen.classList.add("visible");

    // Confeti festivo
    if (particles) {
      particles.addConfettiBurst(window.innerWidth / 2, window.innerHeight / 2, 60);
    }

    if (this.dom.explorerContainer) {
      this.dom.explorerContainer.classList.remove("arm-reaching");
    }
  }

  // --- INVENTARIO "MI AVIARIO" ---
  renderAviary() {
    if (!this.dom.aviaryGrid) return;
    this.dom.aviaryGrid.innerHTML = "";

    const capturedCount = storage.getCapturedCount();
    const totalBirds = BIRDS_DATA.length;
    const percent = Math.round((capturedCount / totalBirds) * 100);

    if (this.dom.aviaryProgressChip) {
      this.dom.aviaryProgressChip.innerHTML = `<span>🐦</span> ${capturedCount} de ${totalBirds} Registradas (${percent}%)`;
    }

    BIRDS_DATA.forEach(bird => {
      const isCaptured = storage.isBirdCaptured(bird.id);
      const card = document.createElement("div");
      card.className = `aviary-card ${isCaptured ? "unlocked" : "locked"}`;

      const statusBadge = `
        <span class="aviary-badge-status" style="background: ${bird.conservationStatus.color}22; color: ${bird.conservationStatus.color}; border: 1px solid ${bird.conservationStatus.color};">
          ${isCaptured ? bird.conservationStatus.code + " • " + bird.conservationStatus.name : "Desconocido"}
        </span>
      `;

      card.innerHTML = `
        <div class="aviary-card-thumb">
          <img src="${bird.image}" alt="${bird.commonName}">
        </div>
        <div class="aviary-card-body">
          ${statusBadge}
          <div class="aviary-card-name">${isCaptured ? bird.commonName : "???"}</div>
          <div class="aviary-card-sci">${isCaptured ? bird.scientificName : "Especie no descubierta"}</div>
          <div class="aviary-card-meta">
            ${isCaptured ? "📍 " + bird.rarity : "Explora los senderos de Cali para encontrarla"}
          </div>
        </div>
        ${isCaptured ? '<div style="color: var(--primary-light); font-size: 1.2rem;">➔</div>' : ''}
      `;

      if (isCaptured) {
        card.addEventListener("click", () => {
          this.openBirdSheet(bird);
          sound.playTap();
        });
      }

      this.dom.aviaryGrid.appendChild(card);
    });
  }

  // --- FICHA BIOLÓGICA INDIVIDUAL ---
  openBirdSheet(bird) {
    this.dom.sheetHeroImg.src = bird.image;
    this.dom.sheetCommonTitle.textContent = bird.commonName;
    this.dom.sheetSciTitle.textContent = bird.scientificName;

    this.dom.sheetBadgeStatus.style.background = `${bird.conservationStatus.color}25`;
    this.dom.sheetBadgeStatus.style.color = bird.conservationStatus.color;
    this.dom.sheetBadgeStatus.style.borderColor = bird.conservationStatus.color;
    this.dom.sheetBadgeStatus.textContent = `Estado UICN: ${bird.conservationStatus.code} (${bird.conservationStatus.name})`;

    this.dom.sheetHabitatText.textContent = bird.habitat;
    this.dom.sheetFoodText.textContent = `${bird.foodName}. ${bird.foodHint}`;
    this.dom.sheetRoleText.textContent = bird.ecosystemRole;
    this.dom.sheetSkillText.textContent = bird.specialSkill;
    this.dom.sheetThreatsText.textContent = bird.threats;

    // Curiosidades
    this.dom.sheetCuriositiesContainer.innerHTML = "";
    bird.curiosidades.forEach(item => {
      const p = document.createElement("div");
      p.className = "curiosity-bullet";
      p.innerHTML = `<span>✨</span> <div>${item}</div>`;
      this.dom.sheetCuriositiesContainer.appendChild(p);
    });

    this.dom.sheetModal.classList.add("open");
  }

  // --- RED ECOLÓGICA 🌿 ---
  renderEcoNetwork() {
    if (!this.dom.ecoNetworkList) return;
    this.dom.ecoNetworkList.innerHTML = "";

    ECOLOGICAL_NETWORK_DATA.forEach(chain => {
      const isCaptured = storage.isBirdCaptured(chain.birdId);

      const card = document.createElement("div");
      card.className = "network-chain-card";
      card.style.borderColor = isCaptured ? "var(--primary)" : "var(--border-glass)";

      let stepsHtml = "";
      chain.nodes.forEach((node, idx) => {
        stepsHtml += `
          <div class="network-flow-step ${isCaptured ? "highlight" : ""}">
            <div class="flow-icon">${node.icon}</div>
            <div class="flow-info">
              <div class="flow-title">${node.title}</div>
              <div class="flow-sub">${node.subtitle}</div>
            </div>
            ${isCaptured ? '<span style="color: var(--primary-light); font-size: 0.8rem; font-weight: bold;">Activo</span>' : ''}
          </div>
        `;
        if (idx < chain.nodes.length - 1) {
          stepsHtml += `<div class="flow-arrow-down">↓</div>`;
        }
      });

      card.innerHTML = `
        <div class="network-chain-header">
          <div class="network-bird-tag">
            <span>🐦</span> ${chain.birdName}
          </div>
          <span style="font-size: 0.72rem; font-weight: 800; color: ${isCaptured ? "var(--primary-light)" : "var(--text-muted)"}">
            ${isCaptured ? "DESBLOQUEADA" : "BLOQUEADA"}
          </span>
        </div>

        <div class="network-flow-nodes">
          ${stepsHtml}
        </div>

        <div class="network-narrative">
          <strong>Relación Ecológica:</strong> ${chain.narrative}
        </div>
      `;

      this.dom.ecoNetworkList.appendChild(card);
    });
  }

  // --- MÉTRICAS DE EVALUACIÓN E INVESTIGACIÓN ---
  updateStatsView() {
    const metrics = storage.getEvaluationMetrics(BIRDS_DATA.length, LOCATIONS_DATA.length);

    if (this.dom.statBirdsPercent) this.dom.statBirdsPercent.textContent = `${metrics.birdsPercent}%`;
    if (this.dom.statBirdsCount) this.dom.statBirdsCount.textContent = `${metrics.captured} / ${metrics.totalBirdsCount}`;
    if (this.dom.statLocationsCount) this.dom.statLocationsCount.textContent = `${metrics.visited} / ${metrics.totalLocationsCount}`;
    if (this.dom.statStepsCount) this.dom.statStepsCount.textContent = `${metrics.totalWalkSteps}`;
    if (this.dom.statAccuracyPercent) this.dom.statAccuracyPercent.textContent = `${metrics.accuracyPercent}%`;
    if (this.dom.statTimePlayed) this.dom.statTimePlayed.textContent = `${metrics.minutesPlayed} min`;
  }

  exportMetricsReport() {
    sound.playTap();
    const metrics = storage.getEvaluationMetrics(BIRDS_DATA.length, LOCATIONS_DATA.length);
    const reportData = {
      proyecto: "Pajarero - Biodiversidad de Cali",
      fechaReporte: new Date().toISOString(),
      participante: storage.state.playerName,
      metricasValidacion: metrics,
      historialAves: storage.getCapturedBirds()
    };

    const blob = new Blob([JSON.stringify(reportData, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `pajarero_evaluacion_${Date.now()}.json`;
    a.click();
    URL.revokeObjectURL(url);
  }

  handleResetData() {
    sound.playTap();
    if (confirm("¿Deseas reiniciar todos los datos y capturas para iniciar una nueva sesión de validación?")) {
      storage.resetAll();
      this.setLocation(LOCATIONS_DATA[0]);
      this.renderAviary();
      this.renderEcoNetwork();
      this.updateStatsView();
      alert("¡Datos reiniciados con éxito! Puedes comenzar una nueva sesión.");
    }
  }
}

// Iniciar cuando el DOM esté listo
document.addEventListener("DOMContentLoaded", () => {
  const game = new GameManager();
  game.init();
  window.__PAJARERO_GAME__ = game;
});
