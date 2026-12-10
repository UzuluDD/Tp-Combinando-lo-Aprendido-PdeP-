import { Tarea } from "./tarea.js";
import { type EstadisticasTareas } from "./operaciones.js";

/**
 * Muestra el menú principal de opciones.
 */
export function mostrarMenuPrincipal(): void {
    console.log("\n==================================");
    console.log("         GESTOR DE TAREAS         ");
    console.log("==================================");
    console.log("[1] Ver Mis Tareas");
    console.log("[2] Buscar una Tarea");
    console.log("[3] Agregar una Tarea");
    console.log("[4] Ordenar Tareas");
    console.log("[5] Ver Estadísticas");
    console.log("[0] Salir");
}

/**
 * Muestra el submenú para filtrar tareas por estado.
 */
export function mostrarMenuFiltro(): void {
    console.log("\n¿Qué tareas deseas ver?");
    console.log("[1] Todas");
    console.log("[2] Pendientes");
    console.log("[3] En curso");
    console.log("[4] Terminadas");
    console.log("[5] Canceladas");
    console.log("[0] Volver");
}

/**
 * Muestra el submenú con los criterios de ordenamiento disponibles.
 */
export function mostrarMenuOrden(): void {
    console.log("\n¿Por qué atributo deseas ordenar?");
    console.log("[1] Título (A - Z)");
    console.log("[2] Fecha de Vencimiento");
    console.log("[3] Fecha de Creación");
    console.log("[4] Dificultad");
    console.log("[0] Volver");
}

/**
 * Imprime un listado numerado de tareas con su estado y dificultad.
 *
 * @param tareas Lista de tareas a mostrar.
 */
export function mostrarListaTareas(tareas: readonly Tarea[]): void {
    console.log("\n--- LISTADO DE TAREAS ---");
    tareas.forEach((t, idx) => {
        const venc = t.vencimiento ? ` | Vence: ${t.vencimiento}` : "";
        console.log(`[${idx + 1}] ${t.titulo} (${t.estado}) - ${t.obtenerDificultadVisual()}${venc}`);
    });
}

/**
 * Imprime todos los atributos detallados de una tarea, incluyendo su UUID.
 *
 * @param tarea Instancia de Tarea a detallar.
 */
export function mostrarDetalleTarea(tarea: Tarea): void {
    console.log("\n==================================");
    console.log(`Título:       ${tarea.titulo}`);
    console.log(`ID (UUID):    ${tarea.id}`);
    console.log(`Descripción:  ${tarea.descripcion || "(Sin descripción)"}`);
    console.log(`Estado:       ${tarea.estado}`);
    console.log(`Dificultad:   ${tarea.obtenerDificultadVisual()}`);
    console.log(`Vencimiento:  ${tarea.vencimiento ?? "Sin vencimiento"}`);
    console.log(`Creación:     ${tarea.creacion}`);
    if (tarea.ultimaedicion) {
        console.log(`Últ. Edición: ${tarea.ultimaedicion}`);
    }
    console.log("==================================\n");
}

/**
 * Imprime el reporte de estadísticas (totales y porcentajes).
 *
 * @param stats Objeto con las métricas calculadas.
 */
export function mostrarEstadisticas(stats: EstadisticasTareas): void {
    console.log("\n==================================");
    console.log("      ESTADÍSTICAS DE TAREAS      ");
    console.log("==================================");
    console.log(`Total de tareas registradas: ${stats.total}\n`);

    console.log("--- Por Estado ---");
    console.log(`• Pendientes:  ${stats.porEstado.PENDING.cantidad} (${stats.porEstado.PENDING.porcentaje}%)`);
    console.log(`• En curso:    ${stats.porEstado["IN-PROGRESS"].cantidad} (${stats.porEstado["IN-PROGRESS"].porcentaje}%)`);
    console.log(`• Terminadas:  ${stats.porEstado.FINISHED.cantidad} (${stats.porEstado.FINISHED.porcentaje}%)`);
    console.log(`• Canceladas:  ${stats.porEstado.CANCELED.cantidad} (${stats.porEstado.CANCELED.porcentaje}%)\n`);

    console.log("--- Por Dificultad ---");
    console.log(`• Fácil (⭐):      ${stats.porDificultad[1].cantidad} (${stats.porDificultad[1].porcentaje}%)`);
    console.log(`• Medio (⭐⭐):    ${stats.porDificultad[2].cantidad} (${stats.porDificultad[2].porcentaje}%)`);
    console.log(`• Difícil (⭐⭐⭐): ${stats.porDificultad[3].cantidad} (${stats.porDificultad[3].porcentaje}%)`);
    console.log("==================================");
}