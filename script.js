const exerciseTemplates = {
  15: [
    {
      name: "Calentamiento",
      duration: 3,
      description: "Movilidad ligera y respiración para entrar en calor."
    },
    {
      name: "Fuerza breve",
      duration: 8,
      description: "Sentadillas, flexiones o plancha en rondas cortas."
    },
    {
      name: "Vuelta a la calma",
      duration: 4,
      description: "Estiramientos suaves para cerrar la sesión."
    }
  ],
  30: [
    {
      name: "Calentamiento",
      duration: 5,
      description: "Caminata suave y movilidad general."
    },
    {
      name: "Circuito de fuerza",
      duration: 15,
      description: "Trabaja piernas, pecho y core con intensidad moderada."
    },
    {
      name: "Cardio corto",
      duration: 5,
      description: "Una ronda de salto, bicicleta o trote ligero."
    },
    {
      name: "Estiramientos",
      duration: 5,
      description: "Relaja espalda, piernas y hombros al final."
    }
  ],
  45: [
    {
      name: "Calentamiento",
      duration: 5,
      description: "Movilidad dinámica y activación muscular."
    },
    {
      name: "Fuerza principal",
      duration: 20,
      description: "Serie de ejercicios con descanso breve entre bloques."
    },
    {
      name: "Cardio",
      duration: 10,
      description: "Intervalos de esfuerzo medio para terminar con energía."
    },
    {
      name: "Recuperación",
      duration: 10,
      description: "Estiramientos largos y respiración controlada."
    }
  ],
  60: [
    {
      name: "Calentamiento",
      duration: 8,
      description: "Movilidad, coordinación y activación progresiva."
    },
    {
      name: "Fuerza principal",
      duration: 25,
      description: "Rutina de fuerza con varias estaciones y pausas cortas."
    },
    {
      name: "Cardio",
      duration: 15,
      description: "Trabajo cardiovascular moderado para mantener el ritmo."
    },
    {
      name: "Estiramiento final",
      duration: 12,
      description: "Relajación muscular y buena recuperación."
    }
  ],
  90: [
    {
      name: "Calentamiento",
      duration: 10,
      description: "Movilidad completa y preparación muscular."
    },
    {
      name: "Fuerza principal",
      duration: 35,
      description: "Bloque fuerte con ejercicios para todo el cuerpo."
    },
    {
      name: "Cardio",
      duration: 20,
      description: "Intervalos o carrera continua a ritmo controlado."
    },
    {
      name: "Movilidad",
      duration: 15,
      description: "Trabajo de flexibilidad y estabilidad."
    },
    {
      name: "Recuperación",
      duration: 10,
      description: "Respiración, estiramiento y cierre de la sesión."
    }
  ]
};

const studyTemplates = {
  15: [
    {
      name: "Repaso rápido",
      duration: 4,
      description: "Lee tus apuntes clave y marca lo más importante."
    },
    {
      name: "Práctica corta",
      duration: 7,
      description: "Resuelve un ejercicio o problema sencillo."
    },
    {
      name: "Resumen",
      duration: 4,
      description: "Escribe en una frase lo que aprendiste."
    }
  ],
  30: [
    {
      name: "Comprensión",
      duration: 8,
      description: "Estudia el tema con atención y toma notas breves."
    },
    {
      name: "Práctica",
      duration: 12,
      description: "Aplica lo que aprendiste con ejercicios guiados."
    },
    {
      name: "Revisión",
      duration: 5,
      description: "Vuelve a revisar tus respuestas y corrige errores."
    },
    {
      name: "Autoevaluación",
      duration: 5,
      description: "Haz un mini examen mental para comprobar el avance."
    }
  ],
  45: [
    {
      name: "Lectura inicial",
      duration: 10,
      description: "Lee la teoría o los apuntes principales."
    },
    {
      name: "Ejercicios",
      duration: 15,
      description: "Practica con problemas o ejercicios del tema."
    },
    {
      name: "Organización",
      duration: 10,
      description: "Resume conceptos y crea un esquema claro."
    },
    {
      name: "Repaso final",
      duration: 10,
      description: "Revisa tus notas y aclara dudas pendientes."
    }
  ],
  60: [
    {
      name: "Introducción",
      duration: 10,
      description: "Comprende la idea general del tema."
    },
    {
      name: "Estudio profundo",
      duration: 25,
      description: "Dedica tiempo a entender conceptos y ejemplos."
    },
    {
      name: "Práctica",
      duration: 15,
      description: "Resuelve ejercicios con más profundidad."
    },
    {
      name: "Cierre",
      duration: 10,
      description: "Haz un resumen breve y anota dudas."
    }
  ],
  90: [
    {
      name: "Preparación",
      duration: 10,
      description: "Revisa el contexto y organiza tu material."
    },
    {
      name: "Estudio extendido",
      duration: 30,
      description: "Profundiza en el contenido con enfoque sostenido."
    },
    {
      name: "Práctica extensa",
      duration: 20,
      description: "Ejercicios de mayor dificultad o mayor volumen."
    },
    {
      name: "Revisión",
      duration: 15,
      description: "Corrige, compara y consolida lo aprendido."
    },
    {
      name: "Autoevaluación",
      duration: 15,
      description: "Haz una prueba breve para medir tu progreso."
    }
  ]
};

const exerciseTaskVariations = {
  Calentamiento: [
    { name: "Calentamiento", description: "Movilidad ligera y respiración para entrar en calor." },
    { name: "Entrada en calor", description: "Activa el cuerpo con movilidad y un poco de cardio suave." },
    { name: "Activación dinámica", description: "Prepara articulaciones y músculos con ejercicios controlados." }
  ],
  "Fuerza breve": [
    { name: "Fuerza breve", description: "Sentadillas, flexiones o plancha en rondas cortas." },
    { name: "Circuito de fuerza", description: "Trabaja piernas, pecho y core con intensidad moderada." },
    { name: "Resistencia básica", description: "Ejercicios funcionales con pausas cortas y técnica limpia." }
  ],
  "Vuelta a la calma": [
    { name: "Vuelta a la calma", description: "Estiramientos suaves para cerrar la sesión." },
    { name: "Recuperación suave", description: "Relaja el cuerpo con movimientos lentos y respiración controlada." },
    { name: "Cierre relajado", description: "Finaliza la sesión con estiramientos cortos y cómodos." }
  ],
  "Circuito de fuerza": [
    { name: "Circuito de fuerza", description: "Trabaja piernas, pecho y core con intensidad moderada." },
    { name: "Rutina funcional", description: "Combina fuerza y estabilidad con pausas cortas." },
    { name: "Entrenamiento completo", description: "Un bloque breve pero efectivo para todo el cuerpo." }
  ],
  "Cardio corto": [
    { name: "Cardio corto", description: "Una ronda de salto, bicicleta o trote ligero." },
    { name: "Ritmo ligero", description: "Mantén un esfuerzo moderado para subir un poco la frecuencia cardíaca." },
    { name: "Cardio activo", description: "Haz un bloque corto de movimiento continuo para terminar con energía." }
  ],
  Estiramientos: [
    { name: "Estiramientos", description: "Relaja espalda, piernas y hombros al final." },
    { name: "Flexibilidad breve", description: "Dedica un rato a estirar las zonas más tensas." },
    { name: "Movilidad final", description: "Finaliza con movimientos suaves y controlados." }
  ],
  "Fuerza principal": [
    { name: "Fuerza principal", description: "Serie de ejercicios con descanso breve entre bloques." },
    { name: "Trabajo de fuerza", description: "Dedica tiempo a ejercicios compuestos con buena técnica." },
    { name: "Resistencia muscular", description: "Mantén un esfuerzo constante y controlado." }
  ],
  Cardio: [
    { name: "Cardio", description: "Intervalos de esfuerzo medio para terminar con energía." },
    { name: "Ritmo cardiovascular", description: "Una sesión breve con esfuerzo sostenido." },
    { name: "Cardio continuo", description: "Mantén un ritmo constante sin sobrecargar el cuerpo." }
  ],
  Recuperación: [
    { name: "Recuperación", description: "Estiramientos largos y respiración controlada." },
    { name: "Relajación muscular", description: "Reduce la tensión acumulada con movimientos lentos." },
    { name: "Vuelta a la calma", description: "Cierra la sesión con mayor tranquilidad y respiración." }
  ],
  "Estiramiento final": [
    { name: "Estiramiento final", description: "Relajación muscular y buena recuperación." },
    { name: "Flexibilidad final", description: "Estira y relaja las zonas más trabajadas." },
    { name: "Recuperación post-esfuerzo", description: "Ayuda al cuerpo a bajar de intensidad de forma progresiva." }
  ],
  Movilidad: [
    { name: "Movilidad", description: "Trabajo de flexibilidad y estabilidad." },
    { name: "Movilidad completa", description: "Desarrolla rango de movimiento y control corporal." },
    { name: "Desarrollo de movilidad", description: "Mejora flexibilidad y coordinación en esta parte final." }
  ]
};

const studyTaskVariations = {
  "Repaso rápido": [
    { name: "Repaso rápido", description: "Lee tus apuntes clave y marca lo más importante." },
    { name: "Revisión breve", description: "Recuerda los conceptos más relevantes en pocos minutos." },
    { name: "Repaso guiado", description: "Haz una pasada rápida por tus notas y resalta ideas clave." }
  ],
  "Práctica corta": [
    { name: "Práctica corta", description: "Resuelve un ejercicio o problema sencillo." },
    { name: "Ejercicio breve", description: "Aplica lo que aprendiste con un ejercicio simple." },
    { name: "Aplicación rápida", description: "Pon en práctica una idea con un problema corto." }
  ],
  Resumen: [
    { name: "Resumen", description: "Escribe en una frase lo que aprendiste." },
    { name: "Síntesis", description: "Resume los puntos centrales con tus propias palabras." },
    { name: "Conclusión corta", description: "Cierra el bloque con un resumen claro y breve." }
  ],
  Comprensión: [
    { name: "Comprensión", description: "Estudia el tema con atención y toma notas breves." },
    { name: "Lectura comprensiva", description: "Lee con calma y subraya lo esencial." },
    { name: "Análisis inicial", description: "Comprende la idea general antes de practicar." }
  ],
  Práctica: [
    { name: "Práctica", description: "Aplica lo que aprendiste con ejercicios guiados." },
    { name: "Ejercicios guiados", description: "Resuelve problemas con una guía sencilla." },
    { name: "Aplicación práctica", description: "Usa el contenido aprendido en ejercicios concretos." }
  ],
  Revisión: [
    { name: "Revisión", description: "Vuelve a revisar tus respuestas y corrige errores." },
    { name: "Corrección", description: "Comprueba lo aprendido y corrige fallos." },
    { name: "Revisión final", description: "Asegura que entendiste todo antes de cerrar." }
  ],
  "Autoevaluación": [
    { name: "Autoevaluación", description: "Haz un mini examen mental para comprobar el avance." },
    { name: "Test breve", description: "Comprueba tu nivel con preguntas cortas." },
    { name: "Verificación rápida", description: "Haz una prueba rápida para medir lo aprendido." }
  ],
  "Lectura inicial": [
    { name: "Lectura inicial", description: "Lee la teoría o los apuntes principales." },
    { name: "Lectura guiada", description: "Estudia la base del tema con atención." },
    { name: "Introducción al tema", description: "Comprende la teoría antes de pasar a ejercicios." }
  ],
  Ejercicios: [
    { name: "Ejercicios", description: "Practica con problemas o ejercicios del tema." },
    { name: "Práctica activa", description: "Resuelve ejercicios con enfoque y concentración." },
    { name: "Ejercitación", description: "Repite la aplicación del contenido varias veces." }
  ],
  Organización: [
    { name: "Organización", description: "Resume conceptos y crea un esquema claro." },
    { name: "Mapa mental", description: "Organiza ideas con un esquema visual sencillo." },
    { name: "Estructura del estudio", description: "Ordena los conceptos para estudiar mejor." }
  ],
  "Repaso final": [
    { name: "Repaso final", description: "Revisa tus notas y aclara dudas pendientes." },
    { name: "Cierre de estudio", description: "Dedica tiempo a resolver dudas y consolidar." },
    { name: "Resumen de cierre", description: "Revisa lo aprendido antes de terminar." }
  ],
  Introducción: [
    { name: "Introducción", description: "Comprende la idea general del tema." },
    { name: "Contexto inicial", description: "Entiende el propósito del tema desde el inicio." },
    { name: "Visión general", description: "Haz una lectura inicial para captar la idea principal." }
  ],
  "Estudio profundo": [
    { name: "Estudio profundo", description: "Dedica tiempo a entender conceptos y ejemplos." },
    { name: "Profundización", description: "Comprende con más detalle los puntos principales." },
    { name: "Análisis detallado", description: "Explora el tema con más atención y ejemplos." }
  ],
  Cierre: [
    { name: "Cierre", description: "Haz un resumen breve y anota dudas." },
    { name: "Resumen final", description: "Anota lo más importante y deja preguntas pendientes." },
    { name: "Cierre reflexivo", description: "Reflexiona sobre lo aprendido y ordena tus dudas." }
  ],
  Preparación: [
    { name: "Preparación", description: "Revisa el contexto y organiza tu material." },
    { name: "Organización inicial", description: "Prepara el material y ordena tus recursos." },
    { name: "Contexto previo", description: "Comprende el objetivo antes de empezar a estudiar." }
  ],
  "Estudio extendido": [
    { name: "Estudio extendido", description: "Profundiza en el contenido con enfoque sostenido." },
    { name: "Trabajo prolongado", description: "Mantén el enfoque durante un bloque más largo." },
    { name: "Profundización extensa", description: "Estudia el tema con mayor profundidad y foco." }
  ],
  "Práctica extensa": [
    { name: "Práctica extensa", description: "Ejercicios de mayor dificultad o mayor volumen." },
    { name: "Ejercicios largos", description: "Practica una cantidad mayor para consolidar el tema." },
    { name: "Aplicación amplia", description: "Realiza una práctica más completa del contenido." }
  ],
  "Revisión": [
    { name: "Revisión", description: "Corrige, compara y consolida lo aprendido." },
    { name: "Verificación", description: "Comprueba tus respuestas y fija conceptos." },
    { name: "Consolidación", description: "Refuerza lo aprendido con una revisión final." }
  ]
};

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js').catch(err => {
      console.error('Error al registrar Service Worker:', err);
    });
  });
}

let deferredPrompt;
const installBtn = document.getElementById("installBtn");

window.addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault();
  deferredPrompt = e;
});

if(installBtn) {
  installBtn.addEventListener('click', async () => {
    if (deferredPrompt) {
      deferredPrompt.prompt();
      const { outcome } = await deferredPrompt.userChoice;
      if (outcome === 'accepted') {
        installBtn.style.display = 'none';
      }
      deferredPrompt = null;
    } else {
      alert("Tu navegador ya ha instalado la aplicación, o debes instalarla manualmente desde el menú de opciones de tu navegador (ej. 'Añadir a la pantalla de inicio').");
    }
  });
}

const form = document.getElementById("routine-form");
const typeSelect = document.getElementById("typeSelect");
const timeSelect = document.getElementById("timeSelect");
const resultTitle = document.getElementById("resultTitle");
const tasksList = document.getElementById("tasksList");
const summary = document.getElementById("summary");
const loadedTitle = document.getElementById("loadedTitle");
const loadedTasksList = document.getElementById("loadedTasksList");
const loadedSummary = document.getElementById("loadedSummary");
const randomizeBtn = document.getElementById("randomizeBtn");
const saveFavoriteBtn = document.getElementById("saveFavoriteBtn");
const clearFavoritesBtn = document.getElementById("clearFavoritesBtn");
const favoritesEmpty = document.getElementById("favoritesEmpty");
const favoritesList = document.getElementById("favoritesList");
const themeToggle = document.getElementById("themeToggle");
const storageKey = "routineFavorites";
const themeKey = "routineTheme";

let favorites = loadFavorites();
let currentRoutine = null;

function loadTheme() {
  const savedTheme = localStorage.getItem(themeKey);
  if (savedTheme === "dark") {
    document.body.classList.add("dark-mode");
    themeToggle.textContent = "☀️ Modo claro";
  } else {
    document.body.classList.remove("dark-mode");
    themeToggle.textContent = "🌙 Modo oscuro";
  }
}

function toggleTheme() {
  const isDark = document.body.classList.toggle("dark-mode");
  localStorage.setItem(themeKey, isDark ? "dark" : "light");
  themeToggle.textContent = isDark ? "☀️ Modo claro" : "🌙 Modo oscuro";
}

function loadFavorites() {
  try {
    const stored = localStorage.getItem(storageKey);
    return stored ? JSON.parse(stored) : [];
  } catch (error) {
    console.warn("No se pudieron cargar los favoritos.", error);
    return [];
  }
}

function saveFavoritesToStorage() {
  localStorage.setItem(storageKey, JSON.stringify(favorites));
}

function getTemplate(type, timeAvailable) {
  const availableMinutes = Number(timeAvailable);
  const options = [15, 30, 45, 60, 90];
  const selected = options.find((option) => option >= availableMinutes) || options[options.length - 1];

  return type === "ejercicio" ? exerciseTemplates[selected] : studyTemplates[selected];
}

function buildRoutine(type, timeAvailable) {
  const template = getTemplate(type, timeAvailable);
  const variants = type === "ejercicio" ? exerciseTaskVariations : studyTaskVariations;
  const plan = template.map((task) => {
    const options = variants[task.name] || [{ name: task.name, description: task.description }];
    const chosen = options[Math.floor(Math.random() * options.length)];

    return {
      ...task,
      ...chosen,
      duration: task.duration
    };
  });

  for (let index = plan.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [plan[index], plan[swapIndex]] = [plan[swapIndex], plan[index]];
  }

  return plan;
}

function renderRoutine(type, timeAvailable) {
  const plan = buildRoutine(type, timeAvailable);
  const total = plan.reduce((sum, task) => sum + task.duration, 0);
  const title = type === "ejercicio" ? "Rutina de ejercicio realista" : "Plan de estudio realista";

  currentRoutine = {
    id: `${type}-${timeAvailable}-${Date.now()}`,
    type,
    timeAvailable,
    title,
    tasks: plan
  };

  resultTitle.textContent = `${title} · ${timeAvailable} minutos`;
  tasksList.innerHTML = "";

  plan.forEach((task) => {
    const item = document.createElement("li");
    item.innerHTML = `<strong>${task.name}</strong> · ${task.duration} min<br>${task.description}`;
    tasksList.appendChild(item);
  });

  summary.textContent = `Secuencia realista con un total de ${total} minutos.`;
}

function renderSavedRoutine(routine) {
  const total = routine.tasks.reduce((sum, task) => sum + task.duration, 0);

  loadedTitle.textContent = `${routine.title} · ${routine.timeAvailable} minutos`;
  loadedTasksList.innerHTML = "";

  routine.tasks.forEach((task) => {
    const item = document.createElement("li");
    item.innerHTML = `<strong>${task.name}</strong> · ${task.duration} min<br>${task.description}`;
    loadedTasksList.appendChild(item);
  });

  loadedSummary.textContent = `Rutina guardada con un total de ${total} minutos.`;
}

function renderFavorites() {
  favoritesEmpty.style.display = favorites.length === 0 ? "block" : "none";
  favoritesList.innerHTML = "";

  favorites.forEach((favorite) => {
    const item = document.createElement("li");
    item.className = "favorite-item";
    const preview = favorite.tasks.slice(0, 2).map((task) => task.name).join(" · ");

    item.innerHTML = `
      <div class="favorite-content">
        <strong>${favorite.title}</strong>
        <span>${favorite.timeAvailable} min · ${favorite.type === "ejercicio" ? "Ejercicio" : "Estudio"}</span>
        <p>${preview}</p>
      </div>
      <div class="favorite-actions">
        <button type="button" data-action="load" data-id="${favorite.id}">Cargar</button>
        <button type="button" data-action="remove" data-id="${favorite.id}">Eliminar</button>
      </div>
    `;

    favoritesList.appendChild(item);
  });
}

function saveCurrentRoutine() {
  if (!currentRoutine) return;

  const favorite = {
    id: `${currentRoutine.type}-${currentRoutine.timeAvailable}-${Date.now().toString(36)}`,
    type: currentRoutine.type,
    timeAvailable: currentRoutine.timeAvailable,
    title: currentRoutine.title,
    tasks: currentRoutine.tasks
  };

  favorites = [favorite, ...favorites].slice(0, 8);
  saveFavoritesToStorage();
  renderFavorites();
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  renderRoutine(typeSelect.value, timeSelect.value);
});

randomizeBtn.addEventListener("click", () => {
  renderRoutine(typeSelect.value, timeSelect.value);
});

saveFavoriteBtn.addEventListener("click", saveCurrentRoutine);

themeToggle.addEventListener("click", toggleTheme);

clearFavoritesBtn.addEventListener("click", () => {
  favorites = [];
  saveFavoritesToStorage();
  renderFavorites();
});

favoritesList.addEventListener("click", (event) => {
  const button = event.target.closest("button[data-action]");
  if (!button) return;

  const id = button.getAttribute("data-id");
  const action = button.getAttribute("data-action");

  if (action === "load") {
    const favorite = favorites.find((item) => item.id === id);
    if (favorite) {
      typeSelect.value = favorite.type;
      timeSelect.value = favorite.timeAvailable;
      renderSavedRoutine(favorite);
    }
  }

  if (action === "remove") {
    favorites = favorites.filter((item) => item.id !== id);
    saveFavoritesToStorage();
    renderFavorites();
  }
});

loadTheme();
renderRoutine(typeSelect.value, timeSelect.value);
renderFavorites();

const chatForm = document.getElementById("chatForm");
const chatInput = document.getElementById("chatInput");
const chatMessages = document.getElementById("chatMessages");

let chatHistory = [];

function appendMessage(role, content) {
  const msgDiv = document.createElement("div");
  msgDiv.className = `message ${role === "user" ? "user" : "ai"}`;
  msgDiv.textContent = content;
  chatMessages.appendChild(msgDiv);
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

function appendRoutineMessage(role, routine) {
  const msgDiv = document.createElement("div");
  msgDiv.className = `message ai routine-message`;
  
  const title = document.createElement("h3");
  title.textContent = `${routine.title} · ${routine.timeAvailable} min`;
  msgDiv.appendChild(title);
  
  const list = document.createElement("ul");
  let totalDuration = 0;
  routine.tasks.forEach(task => {
    const item = document.createElement("li");
    item.innerHTML = `<strong>${task.name}</strong> · ${task.duration} min<br>${task.description}`;
    list.appendChild(item);
    totalDuration += Number(task.duration);
  });
  msgDiv.appendChild(list);
  
  const summary = document.createElement("p");
  summary.className = "routine-summary";
  summary.textContent = `Total calculado: ${totalDuration} minutos.`;
  msgDiv.appendChild(summary);

  const saveBtn = document.createElement("button");
  saveBtn.type = "button";
  saveBtn.textContent = "Guardar en favoritos";
  saveBtn.className = "save-ai-routine-btn";
  saveBtn.onclick = () => {
    const favorite = {
      id: `${routine.type || 'ejercicio'}-${routine.timeAvailable}-${Date.now().toString(36)}`,
      type: routine.type || 'ejercicio',
      timeAvailable: routine.timeAvailable,
      title: routine.title,
      tasks: routine.tasks
    };
    favorites = [favorite, ...favorites].slice(0, 8);
    saveFavoritesToStorage();
    renderFavorites();
    saveBtn.textContent = "¡Guardada!";
    saveBtn.disabled = true;
  };
  msgDiv.appendChild(saveBtn);

  chatMessages.appendChild(msgDiv);
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

chatForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  const text = chatInput.value.trim();
  if (!text) return;

  appendMessage("user", text);
  chatHistory.push({ role: "user", content: text });
  chatInput.value = "";

  const loadingMsg = document.createElement("div");
  loadingMsg.className = "message ai";
  loadingMsg.textContent = "Pensando...";
  chatMessages.appendChild(loadingMsg);
  chatMessages.scrollTop = chatMessages.scrollHeight;

  try {
    const response = await fetch("/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ messages: chatHistory, currentRoutine })
    });

    chatMessages.removeChild(loadingMsg);
    
    const data = await response.json();
    if (data.error) {
      const errorMessage = data.error.message || "Error devuelto por la API.";
      appendMessage("ai", `❌ Error de OpenRouter: ${errorMessage}`);
    } else if (data.choices && data.choices.length > 0) {
      const aiResponse = data.choices[0].message.content;
      
      const jsonMatch = aiResponse.match(/```(?:json)?\n([\s\S]*?)\n```/);
      let parsedRoutine = null;
      
      if (jsonMatch) {
        try {
          parsedRoutine = JSON.parse(jsonMatch[1]);
        } catch (e) {
          console.warn("No se pudo parsear el JSON de la IA", e);
        }
      }

      if (parsedRoutine && parsedRoutine.tasks) {
        const textResponse = aiResponse.replace(/```(?:json)?\n[\s\S]*?\n```/, '').trim();
        if (textResponse) {
          appendMessage("ai", textResponse);
        }
        appendRoutineMessage("ai", parsedRoutine);
      } else {
        appendMessage("ai", aiResponse);
      }

      chatHistory.push({ role: "assistant", content: aiResponse });
    } else {
      appendMessage("ai", "Lo siento, no pude obtener una respuesta de la IA.");
    }
  } catch (error) {
    chatMessages.removeChild(loadingMsg);
    console.error("Chat error:", error);
    appendMessage("ai", "Error de conexión con el servidor. Asegúrate de que el servidor Node.js esté ejecutándose.");
  }
});
