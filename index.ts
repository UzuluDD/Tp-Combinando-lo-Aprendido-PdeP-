import { StorageTareas } from "./src/storage.js";
import { actions } from "./src/actions.js";
import { mostrarMenuPrincipal } from "./src/view.js";
import { pedirTexto, pausar } from "./src/prompts.js";

/**
 * Punto de entrada principal de la aplicación.
 * Inicializa el almacenamiento, carga las tareas y ejecuta el ciclo del menú.
 */
function main(): void {
    const storage = new StorageTareas("tareas.json");
    let tareas = storage.cargar();

    console.log(`\n[Sistema] Se han cargado ${tareas.length} tareas desde tareas.json.`);
    console.log("¡Hola Olivia!");

    while (true) {
        mostrarMenuPrincipal();
        const opcion = pedirTexto();

        if (opcion === "0") {
            console.log("\n¡Hasta luego!");
            break;
        }

        const accion = actions[opcion];
        if (accion) {
            tareas = accion(tareas, storage);
        } else {
            console.log("Opción inválida.");
            pausar();
        }
    }
}

main();