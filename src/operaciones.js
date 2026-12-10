import { Tarea } from "./tarea.js";
// ==========================================
// 1. OPERACIONES CRUD PURAS
// ==========================================
/**
 * Agrega una tarea nueva al final sin modificar la lista original.
 *
 * @param tareas Lista actual de tareas.
 * @param nuevaTarea Instancia de Tarea a agregar.
 * @returns Nueva lista con la tarea incluida.
 */
export const agregarTarea = (tareas, nuevaTarea) => [
    ...tareas,
    nuevaTarea,
];
/**
 * Modifica una tarea buscando por su ID y devuelve una lista nueva.
 *
 * @param tareas Lista actual de tareas.
 * @param id UUID de la tarea a editar.
 * @param cambios Campos a actualizar.
 * @returns Nueva lista con la tarea actualizada.
 */
export const editarTarea = (tareas, id, cambios) => tareas.map((tarea) => (tarea.id === id ? tarea.actualizar(cambios) : tarea));
/**
 * Elimina físicamente (Hard Delete) una tarea según su UUID.
 *
 * @param tareas Lista actual de tareas.
 * @param id UUID de la tarea a eliminar.
 * @returns Nueva lista sin la tarea eliminada.
 */
export const eliminarTarea = (tareas, id) => tareas.filter((tarea) => tarea.id !== id);
// ==========================================
// 2. FILTROS Y BÚSQUEDAS
// ==========================================
/**
 * Filtra las tareas por estado. Si no se indica estado, devuelve una copia de todas.
 *
 * @param tareas Lista de tareas.
 * @param estado Estado deseado (opcional).
 * @returns Arreglo filtrado.
 */
export const filtrarPorEstado = (tareas, estado) => estado ? tareas.filter((t) => t.estado === estado) : [...tareas];
/**
 * Busca tareas cuyo título contenga el texto ingresado.
 *
 * @param tareas Lista de tareas.
 * @param busqueda Texto a buscar.
 * @returns Arreglo con las coincidencias.
 */
export const buscarPorTitulo = (tareas, busqueda) => {
    const texto = busqueda.trim().toLowerCase();
    return tareas.filter((t) => t.titulo.toLowerCase().includes(texto));
};
// ==========================================
// 3. ORDENAMIENTO PURO (Punto 4)
// ==========================================
/**
 * Convierte "DD/MM/AAAA" a milisegundos para poder comparar fechas.
 * Si no tiene fecha (null), devuelve Infinity para enviarla al final.
 */
const fechaAMilisegundos = (fechaStr) => {
    if (!fechaStr)
        return Infinity;
    const [dia, mes, anio] = fechaStr.split("/").map(Number);
    return new Date(anio, mes - 1, dia).getTime();
};
/** Diccionario de comparadores para evitar el uso de switch/if-else */
const COMPARADORES = {
    TITULO: (a, b) => a.titulo.localeCompare(b.titulo, "es", { sensitivity: "base" }),
    VENCIMIENTO: (a, b) => fechaAMilisegundos(a.vencimiento) - fechaAMilisegundos(b.vencimiento),
    CREACION: (a, b) => new Date(a.creacion).getTime() - new Date(b.creacion).getTime(),
    DIFICULTAD: (a, b) => a.dificultad - b.dificultad,
};
/**
 * Devuelve una nueva lista ordenada según el criterio elegido sin mutar la original.
 *
 * @param tareas Lista de tareas.
 * @param criterio Criterio ("TITULO" | "VENCIMIENTO" | "CREACION" | "DIFICULTAD").
 * @returns Nuevo arreglo ordenado.
 */
export const ordenarTareas = (tareas, criterio) => [...tareas].sort(COMPARADORES[criterio]);
// ==========================================
// 4. ESTADÍSTICAS PURAS (Punto 5 ⭐)
// ==========================================
/**
 * Calcula un porcentaje redondeado a 2 decimales evitando dividir por cero.
 */
const calcularPorcentaje = (cantidad, total) => total === 0 ? 0 : Number(((cantidad / total) * 100).toFixed(2));
/**
 * Calcula el total de tareas y la cantidad y porcentaje por cada estado y dificultad.
 *
 * @param tareas Lista de tareas a analizar.
 * @returns Objeto con todas las estadísticas calculadas.
 */
export const obtenerEstadisticas = (tareas) => {
    const total = tareas.length;
    const porEstado = tareas.reduce((acc, t) => ({ ...acc, [t.estado]: acc[t.estado] + 1 }), { PENDING: 0, "IN-PROGRESS": 0, FINISHED: 0, CANCELED: 0 });
    const porDificultad = tareas.reduce((acc, t) => ({ ...acc, [t.dificultad]: acc[t.dificultad] + 1 }), { 1: 0, 2: 0, 3: 0 });
    return {
        total,
        porEstado: {
            PENDING: {
                cantidad: porEstado.PENDING,
                porcentaje: calcularPorcentaje(porEstado.PENDING, total),
            },
            "IN-PROGRESS": {
                cantidad: porEstado["IN-PROGRESS"],
                porcentaje: calcularPorcentaje(porEstado["IN-PROGRESS"], total),
            },
            FINISHED: {
                cantidad: porEstado.FINISHED,
                porcentaje: calcularPorcentaje(porEstado.FINISHED, total),
            },
            CANCELED: {
                cantidad: porEstado.CANCELED,
                porcentaje: calcularPorcentaje(porEstado.CANCELED, total),
            },
        },
        porDificultad: {
            1: {
                cantidad: porDificultad[1],
                porcentaje: calcularPorcentaje(porDificultad[1], total),
            },
            2: {
                cantidad: porDificultad[2],
                porcentaje: calcularPorcentaje(porDificultad[2], total),
            },
            3: {
                cantidad: porDificultad[3],
                porcentaje: calcularPorcentaje(porDificultad[3], total),
            },
        },
    };
};
//# sourceMappingURL=operaciones.js.map