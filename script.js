/*

* =========================================================
* MUZAN KIBUTSUJI — SISTEMA DE TEMA
* Modo claro / oscuro
* =========================================================
  */

(function () {
"use strict";


const html = document.documentElement;
const temaBtn = document.getElementById("temaBtn");
const iconoTema = document.getElementById("iconoTema");

if (!temaBtn || !iconoTema) {
    return;
}

const STORAGE_KEY = "muzan-theme";

/*
 * Detectar preferencia del sistema
 */
function obtenerTemaSistema() {
    return window.matchMedia &&
        window.matchMedia("(prefers-color-scheme: light)").matches
        ? "light"
        : "dark";
}

/*
 * Obtener tema guardado
 */
function obtenerTema() {
    const guardado = localStorage.getItem(STORAGE_KEY);

    if (guardado === "light" || guardado === "dark") {
        return guardado;
    }

    return obtenerTemaSistema();
}

/*
 * Aplicar tema
 */
function aplicarTema(tema, guardar = true) {
    html.setAttribute("data-theme", tema);

    if (guardar) {
        localStorage.setItem(STORAGE_KEY, tema);
    }

    if (tema === "light") {
        iconoTema.textContent = "☀️";

        temaBtn.setAttribute(
            "aria-label",
            "Cambiar a modo oscuro"
        );

        temaBtn.setAttribute(
            "title",
            "Cambiar a modo oscuro"
        );
    } else {
        iconoTema.textContent = "🌙";

        temaBtn.setAttribute(
            "aria-label",
            "Cambiar a modo claro"
        );

        temaBtn.setAttribute(
            "title",
            "Cambiar a modo claro"
        );
    }
}

/*
 * Inicializar
 */
aplicarTema(obtenerTema(), false);

/*
 * Cambiar tema
 */
temaBtn.addEventListener("click", function () {
    const temaActual = html.getAttribute("data-theme");
    const nuevoTema = temaActual === "dark"
        ? "light"
        : "dark";

    aplicarTema(nuevoTema);
});

/*
 * Actualizar automáticamente si el usuario
 * no ha elegido manualmente un tema.
 */
if (window.matchMedia) {
    const mediaQuery = window.matchMedia(
        "(prefers-color-scheme: light)"
    );

    mediaQuery.addEventListener("change", function (evento) {
        const temaGuardado = localStorage.getItem(STORAGE_KEY);

        if (!temaGuardado) {
            aplicarTema(
                evento.matches ? "light" : "dark",
                false
            );
        }
    });
}


})();
