document.addEventListener("DOMContentLoaded", () => {
  // 1. PERSISTENCIA DE ACCESIBILIDAD (Tamaño de fuente y Alto contraste)
  const savedFontSize = localStorage.getItem("cem_font_size");
  const savedContrast = localStorage.getItem("cem_high_contrast");

  if (savedFontSize) {
    document.documentElement.style.setProperty("--base-font-size", savedFontSize + "px");
  }
  if (savedContrast === "true") {
    document.body.classList.add("high-contrast");
    const btnContrast = document.getElementById("btn-contrast");
    if (btnContrast) btnContrast.setAttribute("aria-pressed", "true");
  }

  // 2. BOTONES DESPLEGABLES GENÉRICOS (aria-expanded + aria-controls)
  document.querySelectorAll("[aria-controls]").forEach((trigger) => {
    trigger.addEventListener("click", () => {
      const targetId = trigger.getAttribute("aria-controls");
      const targetEl = document.getElementById(targetId);
      if (!targetEl) return;

      const isExpanded = trigger.getAttribute("aria-expanded") === "true";
      trigger.setAttribute("aria-expanded", String(!isExpanded));
      targetEl.hidden = isExpanded;
    });
  });

  // 3. LÓGICA PANTALLA 1: EN RUTA (index.html)
  const destinoSelect = document.getElementById("destino-select");
  const destinoTexto = document.getElementById("destino-texto");
  const btnDictar = document.getElementById("btn-dictar");
  const estadoDictado = document.getElementById("estado-dictado");

  if (destinoSelect && destinoTexto) {
    destinoSelect.addEventListener("change", () => {
      destinoTexto.textContent = destinoSelect.value;
    });
  }

  if (btnDictar && destinoSelect) {
    btnDictar.addEventListener("click", () => {
      estadoDictado.textContent = "Escuchando voz (simulación)...";
      setTimeout(() => {
        destinoSelect.value = "Hospital Central";
        if (destinoTexto) destinoTexto.textContent = "Hospital Central";
        estadoDictado.textContent = "Destino detectado por voz: Hospital Central.";
      }, 800);
    });
  }

  // Botón principal: Iniciar ruta con estado Procesando y Confirmada
  const btnIniciarRuta = document.getElementById("btn-iniciar-ruta");
  const estadoReservaValor = document.getElementById("estado-reserva-valor");

  if (btnIniciarRuta) {
    btnIniciarRuta.addEventListener("click", () => {
      btnIniciarRuta.disabled = true;
      btnIniciarRuta.textContent = "Procesando…";
      if (estadoReservaValor) estadoReservaValor.textContent = "Procesando solicitud de viaje…";

      setTimeout(() => {
        btnIniciarRuta.textContent = "Confirmada";
        if (estadoReservaValor) estadoReservaValor.textContent = "Viaje en curso · Reserva confirmada";
      }, 1000);
    });
  }

  // Selección de rutas manuales
  document.querySelectorAll(".btn-elegir-manual").forEach((btn) => {
    btn.addEventListener("click", () => {
      const nombreRuta = btn.getAttribute("data-ruta");
      const rutaNombreEl = document.getElementById("ruta-nombre");
      if (rutaNombreEl) rutaNombreEl.textContent = nombreRuta + " (Manual)";
      if (btnIniciarRuta) {
        btnIniciarRuta.disabled = false;
        btnIniciarRuta.textContent = "Iniciar ruta";
      }
    });
  });

  // Controles IA en Bloque A (Aceptar, Descartar, Deshacer)
  const btnAceptarIaRuta = document.getElementById("btn-aceptar-ia-ruta");
  const btnDescartarIaRuta = document.getElementById("btn-descartar-ia-ruta");
  const btnDeshacerIaRuta = document.getElementById("btn-deshacer-ia-ruta");
  const feedbackIaRuta = document.getElementById("feedback-ia-ruta");

  if (btnAceptarIaRuta && btnDescartarIaRuta && btnDeshacerIaRuta) {
    btnAceptarIaRuta.addEventListener("click", () => {
      feedbackIaRuta.textContent = "Sugerencia aceptada. Ruta fijada.";
      btnDeshacerIaRuta.hidden = false;
    });
    btnDescartarIaRuta.addEventListener("click", () => {
      feedbackIaRuta.textContent = "Sugerencia descartada. Puedes elegir una opción manual abajo.";
      btnDeshacerIaRuta.hidden = false;
    });
    btnDeshacerIaRuta.addEventListener("click", () => {
      feedbackIaRuta.textContent = "Acción deshecha.";
      btnDeshacerIaRuta.hidden = true;
    });
  }

  // Bloque B: Alerta en trayecto
  const btnAceptarAlt = document.getElementById("btn-aceptar-alt");
  const btnModificarRuta = document.getElementById("btn-modificar-ruta");
  const btnMantenerRuta = document.getElementById("btn-mantener-ruta");
  const btnDeshacerAlerta = document.getElementById("btn-deshacer-alerta");
  const estadoAlerta = document.getElementById("estado-alerta");

  if (btnAceptarAlt && btnMantenerRuta && btnDeshacerAlerta) {
    btnAceptarAlt.addEventListener("click", () => {
      estadoAlerta.textContent = "Alternativa aceptada: desvío por Metro L2 activo.";
      btnDeshacerAlerta.hidden = false;
    });
    btnModificarRuta.addEventListener("click", () => {
      estadoAlerta.textContent = "Selecciona una de las opciones manuales arriba para modificar.";
      btnDeshacerAlerta.hidden = false;
    });
    btnMantenerRuta.addEventListener("click", () => {
      estadoAlerta.textContent = "Mantienes tu ruta original (retraso estimado de 10 min).";
      btnDeshacerAlerta.hidden = false;
    });
    btnDeshacerAlerta.addEventListener("click", () => {
      estadoAlerta.textContent = "Cambio en alerta deshecho.";
      btnDeshacerAlerta.hidden = true;
    });
  }

  // 4. LÓGICA PANTALLA 2: ACCESIBLE (accesible.html)
  const btnFontDec = document.getElementById("btn-font-dec");
  const btnFontInc = document.getElementById("btn-font-inc");
  const btnContrast = document.getElementById("btn-contrast");
  const btnReadAloud = document.getElementById("btn-read-aloud");
  const estadoA11y = document.getElementById("estado-a11y");

  function cambiarFuente(delta) {
    const actual = parseInt(getComputedStyle(document.documentElement).getPropertyValue("--base-font-size"), 10) || 16;
    const nuevo = Math.min(22, Math.max(14, actual + delta));
    document.documentElement.style.setProperty("--base-font-size", nuevo + "px");
    localStorage.setItem("cem_font_size", String(nuevo));
    if (estadoA11y) estadoA11y.textContent = `Tamaño de texto ajustado a ${nuevo}px.`;
  }

  if (btnFontDec) btnFontDec.addEventListener("click", () => cambiarFuente(-2));
  if (btnFontInc) btnFontInc.addEventListener("click", () => cambiarFuente(2));

  if (btnContrast) {
    btnContrast.addEventListener("click", () => {
      const activo = document.body.classList.toggle("high-contrast");
      btnContrast.setAttribute("aria-pressed", String(activo));
      localStorage.setItem("cem_high_contrast", String(activo));
      if (estadoA11y) estadoA11y.textContent = activo ? "Alto contraste activado." : "Alto contraste desactivado.";
    });
  }

  if (btnReadAloud) {
    btnReadAloud.addEventListener("click", () => {
      if ("speechSynthesis" in window) {
        window.speechSynthesis.cancel();
        const texto = document.getElementById("contenido-principal").innerText;
        const lectura = new SpeechSynthesisUtterance(texto.slice(0, 300));
        lectura.lang = "es-ES";
        window.speechSynthesis.speak(lectura);
        estadoA11y.textContent = "Leyendo resumen en voz alta...";
      } else {
        estadoA11y.textContent = "Simulación de lectura en voz alta activada.";
      }
    });
  }

  // Filtrado de tabla de estaciones
  const filtrosAcc = ["filtro-sin-escaleras", "filtro-ascensor", "filtro-asientos"];
  const tablaEstaciones = document.getElementById("tabla-estaciones");

  function filtrarTablaEstaciones() {
    if (!tablaEstaciones) return;
    const reqSinEscaleras = document.getElementById("filtro-sin-escaleras").checked;
    const reqAscensor = document.getElementById("filtro-ascensor").checked;
    const reqAsientos = document.getElementById("filtro-asientos").checked;

    const filas = tablaEstaciones.querySelectorAll("tbody tr");
    filas.forEach((fila) => {
      const okEscaleras = !reqSinEscaleras || fila.dataset.sinEscaleras === "true";
      const okAscensor = !reqAscensor || fila.dataset.ascensor === "true";
      const okAsientos = !reqAsientos || fila.dataset.asientos === "true";
      fila.hidden = !(okEscaleras && okAscensor && okAsientos);
    });
  }

  filtrosAcc.forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.addEventListener("change", filtrarTablaEstaciones);
  });

  // Asistente IA en Accesible
  const btnNoSirve = document.getElementById("btn-no-sirve");
  const btnDeshacerAsistente = document.getElementById("btn-deshacer-asistente");
  const btnEscucharAsistente = document.getElementById("btn-escuchar-asistente");
  const feedbackAsistente = document.getElementById("feedback-asistente");

  if (btnNoSirve && btnDeshacerAsistente) {
    btnNoSirve.addEventListener("click", () => {
      feedbackAsistente.textContent = "Resumen descartado. Mostrando datos técnicos directos.";
      btnDeshacerAsistente.hidden = false;
    });
    btnDeshacerAsistente.addEventListener("click", () => {
      feedbackAsistente.textContent = "Resumen restaurado.";
      btnDeshacerAsistente.hidden = true;
    });
  }

  if (btnEscucharAsistente) {
    btnEscucharAsistente.addEventListener("click", () => {
      const texto = document.getElementById("texto-asistente").innerText;
      if ("speechSynthesis" in window) {
        window.speechSynthesis.cancel();
        const msg = new SpeechSynthesisUtterance(texto);
        msg.lang = "es-ES";
        window.speechSynthesis.speak(msg);
      }
      feedbackAsistente.textContent = "Reproduciendo explicación en audio (simulación).";
    });
  }

  // Validación Paso 1 de 3
  const formAccesible = document.getElementById("form-accesible");
  if (formAccesible) {
    formAccesible.addEventListener("submit", (e) => {
      e.preventDefault();
      const origen = document.getElementById("origen-acc").value.trim();
      const destino = document.getElementById("destino-acc").value.trim();
      const errorBox = document.getElementById("error-validacion-acc");
      const resultadoBox = document.getElementById("resultado-paso1");

      if (!origen || !destino) {
        errorBox.textContent = "Por favor, completa tanto el origen como el destino para continuar.";
        errorBox.hidden = false;
        resultadoBox.textContent = "";
      } else {
        errorBox.hidden = true;
        resultadoBox.textContent = `Validación correcta: viaje accesible de ${origen} a ${destino}. Listo para el Paso 2.`;
      }
    });
  }

  // 5. LÓGICA PANTALLA 3: ALTERNATIVAS Y PRIVACIDAD (alternativas.html)
  const btnUbicacion = document.getElementById("btn-ubicacion");
  const estadoUbicacion = document.getElementById("estado-ubicacion");
  let ubicacionActiva = false;

  if (btnUbicacion && estadoUbicacion) {
    btnUbicacion.addEventListener("click", () => {
      ubicacionActiva = !ubicacionActiva;
      estadoUbicacion.textContent = ubicacionActiva
        ? "Ubicación: compartida solo para esta sesión"
        : "Ubicación: apagada";
      btnUbicacion.textContent = ubicacionActiva ? "Apagar ubicación" : "Compartir solo ahora";
    });
  }

  // Recalcular sugerencia IA al editar criterios
  const criterioPrecio = document.getElementById("criterio-precio");
  const criterioEsfuerzo = document.getElementById("criterio-esfuerzo");
  const criterioSeguridad = document.getElementById("criterio-seguridad");
  const textoSugerenciaAlt = document.getElementById("texto-sugerencia-alt");

  function recalcularSugerenciaAlt() {
    if (!criterioPrecio || !textoSugerenciaAlt) return;
    if (criterioPrecio.value === "bajo") {
      textoSugerenciaAlt.innerHTML = "Recomendamos <strong>Ruta B: Bus Económico</strong> porque prioriza el menor costo ($0.80) dentro de tus parámetros.";
      document.getElementById("opt-ruta-b").checked = true;
    } else if (criterioSeguridad.value === "alta") {
      textoSugerenciaAlt.innerHTML = "Recomendamos <strong>Ruta A: Metro Directo</strong> porque cumple con calles muy iluminadas y bajo esfuerzo.";
      document.getElementById("opt-ruta-a").checked = true;
    } else {
      textoSugerenciaAlt.innerHTML = "Recomendamos <strong>Ruta C: Bus + Bici Pública</strong> por ser la más rápida (25 min) con ciclovía vigilada.";
      document.getElementById("opt-ruta-c").checked = true;
    }
  }

  [criterioPrecio, criterioEsfuerzo, criterioSeguridad].forEach((sel) => {
    if (sel) sel.addEventListener("change", recalcularSugerenciaAlt);
  });

  // Controles IA en Alternativas (Aceptar, Descartar, Deshacer, Editar criterios)
  const btnAceptarAltIa = document.getElementById("btn-aceptar-alt-ia");
  const btnDescartarAltIa = document.getElementById("btn-descartar-alt-ia");
  const btnDeshacerAltIa = document.getElementById("btn-deshacer-alt-ia");
  const btnEditarCriterios = document.getElementById("btn-editar-criterios");
  const feedbackAltIa = document.getElementById("feedback-alt-ia");

  if (btnAceptarAltIa && btnDescartarAltIa && btnDeshacerAltIa) {
    btnAceptarAltIa.addEventListener("click", () => {
      feedbackAltIa.textContent = "Sugerencia confirmada en la tabla comparativa.";
      btnDeshacerAltIa.hidden = false;
    });
    btnDescartarAltIa.addEventListener("click", () => {
      feedbackAltIa.textContent = "Sugerencia descartada. Selecciona cualquier fila manualmente.";
      btnDeshacerAltIa.hidden = false;
    });
    btnDeshacerAltIa.addEventListener("click", () => {
      feedbackAltIa.textContent = "Sugerencia restaurada.";
      btnDeshacerAltIa.hidden = true;
    });
  }

  if (btnEditarCriterios && criterioPrecio) {
    btnEditarCriterios.addEventListener("click", () => {
      criterioPrecio.focus();
    });
  }

  const btnConfirmarComparativa = document.getElementById("btn-confirmar-comparativa");
  const resultadoComparativa = document.getElementById("resultado-comparativa");

  if (btnConfirmarComparativa) {
    btnConfirmarComparativa.addEventListener("click", () => {
      const elegida = document.querySelector('input[name="ruta-elegida"]:checked');
      if (elegida) {
        resultadoComparativa.textContent = `Has elegido: ${elegida.value}. Listo para iniciar sin compartir datos adicionales.`;
      }
    });
  }
});
