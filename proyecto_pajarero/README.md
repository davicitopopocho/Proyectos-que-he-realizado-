# PAJARERO 🐦🌿 - PROTOTIPO DE VIDEOJUEGO MÓVIL
### Exploración, Avistamiento y Red Ecológica de Aves de Cali, Colombia

Prototipo funcional de videojuego móvil inspirado en la exploración y colección al estilo *Pokémon GO*, pero centrado en la **biodiversidad de aves de Cali**, diseñado para validación participativa, educación ambiental y apropiación del territorio.

---

## 📋 1. CARACTERÍSTICAS IMPLEMENTADAS

1. **Diseño Móvil Moderno:**
   - Interfaz táctil adaptada para celulares con soporte de gestos con una sola mano.
   - Paleta tropical de Cali (verde esmeralda, oro silvestre, cian de cielo andino, glassmorphism con desenfoque de fondo).
   - Animaciones fluidas para el avatar caminante, ave posada, saltos alegres y barras de confianza.

2. **3 Escenarios Representativos de Cali:**
   - **Zona 1:** Barrio San Antonio y Colina Histórica (`locations/pirmeracalle.png`).
   - **Zona 2:** Ribera del Río Cali y Bulevar (`locations/segundacalle.png`).
   - **Zona 3:** Bosque de Niebla y Km 18 - Farallones (`locations/terceracalle.png`).
   - Desplazamiento horizontal panorámico y progreso por hitos (1 ➔ 2 ➔ 3 ➔ 4).

3. **3 Especies Biológicas con Probabilidades Específicas:**
   - **Tangara multicolor** (*Chlorochrysa nitidissima*) — Especie endémica y Casi Amenazada (NT). Probabilidad: **35%**. Alimento preferido: Frutas silvestres (Niguito/Miconia).
   - **Gallito de roca andino** (*Rupicola peruvianus*) — Especie emblemática y vulnerable a tráfico. Probabilidad: **20%** (Rara y esquiva). Alimento: Higos de higuerón (Ficus).
   - **Barranquero andino** (*Momotus aequatorialis*) — Especie residente de Preocupación Menor (LC). Probabilidad: **45%**. Alimento: Insectos, orugas y semillas. Habilidad: *"Le gusta quedarse parchado en un lugar durante mucho tiempo"*.

4. **Mecánica de Alimentación y Barra de Confianza ❤️:**
   - Encuentro interactivo con el ave posada.
   - Pregunta pedagógica: *"¿Qué crees que le gusta comer?"*.
   - El alimento correcto aumenta la confianza en tramos hasta el 100%, con animación de corazones, salto y trino real.
   - Si se elige el alimento incorrecto, el ave niega con la cabeza y el sistema ofrece una pista pedagógica sobre su dieta y pico.

5. **Secuencia Cinemática de Captura en 6 Fases (Exactamente según especificación):**
   - **Paso 1:** El explorador extiende su brazo hacia el ave con ademán amigable.
   - **Paso 2:** El ave comienza a brillar con un aura de anillos de luz y destellos de partículas.
   - **Paso 3:** El ave se transforma visualmente en una esfera / orbe resplandeciente de luz viva.
   - **Paso 4:** La esfera de luz se desplaza fluidamente hacia el jugador.
   - **Paso 5:** La esfera entra en el morral/inventario con un efecto de absorción luminosa y destello.
   - **Paso 6:** Se despliega la pantalla de celebración con fanfarria: *"¡Ave registrada! 🐦✨"* con los nombres común y científico.

6. **Inventario "Mi Aviario":**
   - Lista con progreso de colección (`X de 3 Registradas`).
   - Especies capturadas a todo color con medallas UICN.
   - Especies pendientes mostradas en silueta oscura con `???` para despertar curiosidad.

7. **Ficha Biológica Educativa:**
   - Tarjetas segmentadas: Identificación, Hábitat y Altitud, Alimentación, Estado UICN, Rol Ecológico, Habilidad Especial, Amenazas y *"¿Sabías que...?"*.

8. **Red Ecológica Interactiva 🌿:**
   - Visualización de las conexiones tróficas: Ave ➔ Planta hospedera ➔ Recurso ➔ Ecosistema de Cali.
   - Se activan y destacan a medida que el jugador registra cada especie.

9. **Base de Datos Local y Métricas de Validación:**
   - Persistencia automática en `localStorage` (no se pierden las capturas al cerrar o apagar).
   - Panel de métricas para investigación: Aves registradas, Zonas exploradas, Pasos, Aciertos/Fallos de alimentación (% de aprendizaje), Tiempo de uso.
   - Exportación de reporte de validación en JSON descargable y botón de reinicio para evaluar a nuevos participantes.

10. **Audio Sintetizado con Web Audio API:**
    - Trinos modulados para cada especie, pasos, sonidos de comida y fanfarria de captura, sin necesidad de archivos MP3 pesados.

---

## 📁 2. ESTRUCTURA DE CARPETAS DEL PROYECTO

```text
proyecto_pajarero/
│
├── index.html                  # Entrada principal SPA y shell móvil
├── manifest.webmanifest        # Manifiesto PWA para instalación en Android
├── sw.js                       # Service Worker para funcionamiento 100% offline
├── capacitor.config.json       # Configuración para empaquetar APK con Capacitor
├── README.md                   # Esta documentación completa
│
├── style/
│   └── style.css               # Estilos móviles, glassmorphism, temas y animaciones
│
├── media/
│   └── media.js                # Motor de audio sintetizado y sistema de partículas Canvas
│
├── includes/
│   ├── data.js                 # Base de datos desacoplada de aves, zonas, comidas y red
│   ├── storage.js              # Persistencia local y métricas de investigación
│   └── game.js                 # Controlador del ciclo de juego, captura y vistas
│
├── img/                        # Fotografías e ilustraciones de aves
│   ├── pajaro1_chlorochrysa_nitidissima.png
│   ├── pajaro_2_rupicola_peruvianus.png
│   └── pajro_3_momotus_aequatorialis.png
│
├── locations/                  # Escenarios de calles y reservas de Cali
│   ├── pirmeracalle.png
│   ├── segundacalle.png
│   └── terceracalle.png
│
└── comida/                     # Recursos alimenticios
    ├── comida_pajro_1.png
    ├── comida_pajaro_2.png
    └── comida_pajaro_3.png
```

---

## 🚀 3. INSTRUCCIONES PARA EJECUTAR EN DESARROLLO

El proyecto es una aplicación web moderna que corre en cualquier servidor HTTP local.

### Opción A: Con Python (Ya disponible en el sistema)
Abre PowerShell o terminal en la carpeta `d:\proyecto_pajarero` y ejecuta:
```bash
py -3 -m http.server 8080
```
Luego abre tu navegador en:
```text
http://localhost:8080/index.html
```

### Opción B: Con Node.js / `http-server` / `live-server` (Si instalas Node)
```bash
npx http-server -p 8080
```

### Opción C: Probar en tu celular en la misma red Wi-Fi
1. Averigua la IP local de tu computador (ejecuta `ipconfig` en PowerShell, ej: `192.168.1.50`).
2. Con el servidor corriendo en el puerto 8080, abre en el navegador de tu celular Android:
   ```text
   http://192.168.1.50:8080/index.html
   ```

---

## 📱 4. INSTRUCCIONES PARA GENERAR EL APK EN ANDROID

Dispones de **dos métodos recomendados**:

### Método 1: Instalación Inmediata como WebAPK / PWA (Sin necesidad de compilar)
Este es el método más rápido para pruebas con usuarios en Cali:
1. Abre la URL del juego en Google Chrome en un celular Android (`http://tu-ip:8080/index.html` o tras subirlo a GitHub Pages / Vercel / Netlify).
2. Toca el menú de tres puntos (⋮) de Chrome.
3. Selecciona **"Instalar aplicación"** o **"Agregar a la pantalla principal"**.
4. Android generará un **WebAPK nativo** en el menú de aplicaciones del celular.
5. Se ejecutará a pantalla completa, con icono de Pajarero, sin barra de direcciones y funcionando offline.

---

### Método 2: Generar APK Nativo con Capacitor y Android Studio

Si requieres entregar un archivo `.apk` instalable firmado:

1. **Requisitos previos en el computador:**
   - Node.js (versión 18 o superior): [nodejs.org](https://nodejs.org)
   - Android Studio: [developer.android.com/studio](https://developer.android.com/studio)

2. **Inicializar Capacitor en el proyecto:**
   En la raíz del proyecto (`d:\proyecto_pajarero`), ejecuta:
   ```bash
   npm init -y
   npm install @capacitor/core @capacitor/cli @capacitor/android
   npx cap init Pajarero com.pajarero.cali --web-dir .
   ```

3. **Añadir la plataforma Android:**
   ```bash
   npx cap add android
   npx cap sync
   ```

4. **Abrir en Android Studio y compilar APK:**
   ```bash
   npx cap open android
   ```
   En Android Studio:
   - Ve a **Build > Build Bundle(s) / APK(s) > Build APK(s)**.
   - El archivo APK resultante se generará en:
     `android/app/build/outputs/apk/debug/app-debug.apk`.
   - Puedes copiar este archivo directamente a cualquier teléfono Android e instalarlo.

---

## 🛠️ 5. GUÍA PARA OTROS DESARROLLADORES

El proyecto está diseñado siguiendo una arquitectura de datos desacoplada en `includes/data.js`. Cualquier desarrollador puede ampliarlo sin tocar la lógica del juego:

### ¿Cómo agregar una nueva ave?
Abre `includes/data.js` y añade un nuevo objeto al arreglo `BIRDS_DATA`:
```javascript
{
  id: "mi_nueva_ave",
  commonName: "Nombre Común",
  scientificName: "Nombre Científico",
  image: "img/nueva_ave.png",
  habitat: "Descripción del hábitat en Cali...",
  foodId: "frutas", // ID de uno de los alimentos en FOOD_DATA
  foodName: "Nombre del alimento preferido",
  foodHint: "Pista pedagógica para el jugador",
  difficulty: "Intermedia",
  rarity: "Especie Residente",
  probability: 0.25, // Probabilidad relativa de aparición
  conservationStatus: {
    code: "LC",
    name: "Preocupación Menor",
    color: "#10b981",
    description: "Detalle del estado UICN..."
  },
  ecosystemRole: "Rol ecológico en Cali...",
  specialSkill: "Habilidad característica...",
  threats: "Amenazas principales...",
  curiosidades: [
    "Dato curioso 1",
    "Dato curioso 2"
  ],
  audioPreset: { baseFreq: 1200, modFreq: 12, trillCount: 3, pitchDrop: false }
}
```

### ¿Cómo agregar un nuevo escenario o calle de Cali?
Abre `includes/data.js` y añade un nuevo objeto en `LOCATIONS_DATA`:
```javascript
{
  id: "cali_4",
  name: "Cerro de las Tres Cruces",
  tagline: "Sendero ecológico y vegetación xerofítica",
  image: "locations/cuartacalle.png",
  altitude: "1.450 msnm",
  zoneType: "Cerros Tutelares",
  description: "Descripción de la zona...",
  birdIds: ["barranquero_andino", "tangara_multicolor"]
}
```

### ¿Cómo modificar los alimentos y la confianza?
1. En `includes/data.js`, puedes modificar los alimentos en `FOOD_DATA` o asociar cada ave a un `foodId`.
2. En `includes/game.js`, en el método `handleFeedAttempt()`:
   - Para cambiar el incremento de confianza por alimento acertado, edita la línea:
     `this.currentTrust = Math.min(100, this.currentTrust + 35);` (por defecto sube +35% por acierto).

---

## 📊 6. MEDICIÓN Y VALIDACIÓN INVESTIGATIVA

Para el componente de validación participativa del proyecto, el juego registra automáticamente:
- **Tasa de acierto de alimentación:** Permite evaluar si los participantes aprenden a identificar la dieta de cada especie.
- **Especies descubiertas vs registradas:** Refleja la efectividad de la mecánica de confianza.
- **Zonas visitadas y tiempo de exploración.**

El facilitador o investigador puede ir a la pestaña **Métricas (📊)** y presionar **"Descargar Reporte de Validación (JSON)"** para almacenar los datos de cada sesión de prueba. Para el siguiente participante, basta con presionar **"Reiniciar Datos"**.

---

*Proyecto Pajarero — Biodiversidad, Educación y Territorio en Cali, Colombia.*
