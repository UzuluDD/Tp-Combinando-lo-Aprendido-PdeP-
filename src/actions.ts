import { Tarea, type EstadoTarea } from "./tarea.js";
import { StorageTareas } from "./storage.js";
import {
    agregarTarea,
    editarTarea,
    eliminarTarea,
    filtrarPorEstado,
    buscarPorTitulo,
    ordenarTareas,
    obtenerEstadisticas,
    type CriterioOrden,
} from "./operaciones.js";
import {
    mostrarMenuFiltro,
    mostrarMenuOrden,
    mostrarListaTareas,
    mostrarDetalleTarea,
    mostrarEstadisticas,
} from "./view.js";
import {
    pausar,
    pedirTexto,
    pedirTextoCrudo,
    pedirTextoObligatorio,
    pedirEstado,
    pedirDificultad,
    pedirVencimiento,
    pedirSeleccionLista,
} from "./prompts.js";

/**
 * Permite ver el detalle de una tarea elegida, editarla o eliminarla (Hard Delete).
 * Evita repetir este flujo en los menús de Ver, Buscar y Ordenar.
 *
 * @param tareas Lista completa actual de tareas.
 * @param listaMostrada Sublista que el usuario está viendo en pantalla.
 * @param storage Instancia de persistencia para guardar cambios.
 * @returns Lista completa actualizada tras posibles ediciones o eliminaciones.
 */
function gestionarDetalleTarea(
    tareas: Tarea[],
    listaMostrada: readonly Tarea[],
    storage: StorageTareas
): Tarea[] {
    if (listaMostrada.length === 0) {
        console.log("\nNo hay tareas para mostrar.");
        pausar();
        return tareas;
    }

    mostrarListaTareas(listaMostrada);
    const indice = pedirSeleccionLista(listaMostrada.length);
    if (indice === -1) return tareas;

    let tareaActual = listaMostrada[indice]!;
    let tareasActualizadas = [...tareas];

    while (true) {
        mostrarDetalleTarea(tareaActual);
        console.log("Opciones: [E] Editar | [D] Eliminar | [0] Volver");
        const accion = pedirTexto().toUpperCase();

        if (accion === "0") {
            return tareasActualizadas;
        }

        if (accion === "E") {
            console.log(`\nEstás editando: ${tareaActual.titulo}`);
            console.log("- Deja en blanco (Enter) para mantener el valor actual.");
            console.log("- Escribe un espacio (' ') para vaciar descripción o vencimiento.\n");

            const nuevaDesc = pedirTextoCrudo("1. Nueva descripción: ");
            const descripcion =
                nuevaDesc === "" ? undefined : nuevaDesc === " " ? "" : nuevaDesc;

            const estado = pedirEstado(true) ?? undefined;
            const dificultad = pedirDificultad(true) ?? undefined;
            const vencimiento = pedirVencimiento(true);

            tareasActualizadas = editarTarea(tareasActualizadas, tareaActual.id, {
                descripcion,
                estado,
                dificultad,
                vencimiento,
            });

            storage.guardar(tareasActualizadas);
            tareaActual = tareasActualizadas.find((t) => t.id === tareaActual.id)!;
            console.log("\n¡Tarea actualizada y guardada!");
            pausar();
        } else if (accion === "D") {
            const confirmacion = pedirTexto(
                `¿Seguro que deseas eliminar "${tareaActual.titulo}"? (S/N): `
            ).toUpperCase();

            if (confirmacion === "S") {
                tareasActualizadas = eliminarTarea(tareasActualizadas, tareaActual.id);
                storage.guardar(tareasActualizadas);
                console.log("\n¡Tarea eliminada permanentemente!");
                pausar();
                return tareasActualizadas;
            }
        } else {
            console.log("Opción inválida.");
        }
    }
}

/**
 * Acción [1]: Filtra tareas por estado y permite inspeccionarlas.
 */
function verTareasAction(tareas: Tarea[], storage: StorageTareas): Tarea[] {
    const mapaFiltros: Record<string, EstadoTarea | undefined> = {
        "1": undefined,
        "2": "PENDING",
        "3": "IN-PROGRESS",
        "4": "FINISHED",
        "5": "CANCELED",
    };

    mostrarMenuFiltro();
    const subOpcion = pedirTexto();

    if (subOpcion === "0") return tareas;
    if (!(subOpcion in mapaFiltros)) {
        console.log("Opción inválida.");
        pausar();
        return tareas;
    }

    const filtradas = filtrarPorEstado(tareas, mapaFiltros[subOpcion]);
    return gestionarDetalleTarea(tareas, filtradas, storage);
}

/**
 * Acción [2]: Busca tareas por coincidencia en el título.
 */
function buscarTareaAction(tareas: Tarea[], storage: StorageTareas): Tarea[] {
    console.log("\nIntroduce el título o palabra clave a buscar:");
    const termino = pedirTexto();
    const resultados = buscarPorTitulo(tareas, termino);

    return gestionarDetalleTarea(tareas, resultados, storage);
}

/**
 * Acción [3]: Solicita los datos de una nueva tarea, la crea con UUID y la persiste.
 */
function agregarTareaAction(tareas: Tarea[], storage: StorageTareas): Tarea[] {
    console.log("\n--- NUEVA TAREA ---");
    const titulo = pedirTextoObligatorio("1. Título (Obligatorio): ");
    const descripcion = pedirTexto("2. Descripción (Opcional): ");
    const estado = pedirEstado(true) ?? "PENDING";
    const dificultad = pedirDificultad(true) ?? 1;
    const vencimiento = pedirVencimiento(false) ?? null;

    const nuevaTarea = new Tarea(titulo, descripcion, estado, vencimiento, dificultad);
    const nuevasTareas = agregarTarea(tareas, nuevaTarea);

    storage.guardar(nuevasTareas);
    console.log(`\n¡Tarea creada con ID: ${nuevaTarea.id}!`);
    pausar();

    return nuevasTareas;
}

/**
 * Acción [4]: Ordena las tareas según el criterio elegido sin alterar el orden en disco.
 */
function ordenarTareasAction(tareas: Tarea[], storage: StorageTareas): Tarea[] {
    const mapaCriterios: Record<string, CriterioOrden> = {
        "1": "TITULO",
        "2": "VENCIMIENTO",
        "3": "CREACION",
        "4": "DIFICULTAD",
    };

    mostrarMenuOrden();
    const opcion = pedirTexto();

    if (opcion === "0") return tareas;
    const criterio = mapaCriterios[opcion];
    if (!criterio) {
        console.log("Opción inválida.");
        pausar();
        return tareas;
    }

    const ordenadas = ordenarTareas(tareas, criterio);
    return gestionarDetalleTarea(tareas, ordenadas, storage);
}

/**
 * Acción [5]: Calcula y muestra las estadísticas del listado actual.
 */
function verEstadisticasAction(tareas: Tarea[]): Tarea[] {
    const stats = obtenerEstadisticas(tareas);
    mostrarEstadisticas(stats);
    pausar();
    return tareas;
}

/** Diccionario principal de acciones del menú */
export const actions: Record<string, (tareas: Tarea[], storage: StorageTareas) => Tarea[]> = {
    "1": verTareasAction,
    "2": buscarTareaAction,
    "3": agregarTareaAction,
    "4": ordenarTareasAction,
    "5": verEstadisticasAction,
};