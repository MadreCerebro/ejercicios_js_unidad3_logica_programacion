// Creación del Array (arreglo) con 5 objetos en los que cada objeto tiene información de cada libro
let biblioteca = [
    {nombre: "Cuentos para niños 2", anio: 2001, resumen: "Contiene 3 cuentos infantiles"},
    {nombre: "Cuentos de terror volumen 4", anio: 2011, resumen: "Cuenta la historia de un pollito desaparecido"},
    {nombre: "Informática para principiantes", anio: 2003, resumen: "Uso básico de la computadora y el acceso a internet"},
    {nombre: "Riego y Cultivo", anio: 2019, resumen: "Enseña técnicas para la buena producción de los cultivos"},
    {nombre: "Impara con me", anio: 2024, resumen: "Enseñanza del idioma Italiano"}
];

let opcion;

// Ciclo para repetir el menú
do {
    opcion = parseInt(prompt(
        "===== MENÚ =====\n" +
        "1. " + biblioteca[0].nombre + "\n" +
        "2. " + biblioteca[1].nombre + "\n" +
        "3. " + biblioteca[2].nombre + "\n" +
        "4. " + biblioteca[3].nombre + "\n" +
        "5. " + biblioteca[4].nombre + "\n" +
        "6. Salir\n" +
        "Seleccione una opción:"
    ));

    // si la variable opción es mayor o igual a 1 y la opción es menor o igual a 5 entonces crear la variable item y que esta sea igual al
    // Array biblioteca en la posición opción menos 1
    if (opcion >= 1 && opcion <= 5) {
        let item = biblioteca[opcion - 1];

// luego mostrar una alerta con los datos, nombre, año y resumen mandando a llamar item.nombre + dar un salto hacia la siguiente linea
// y repetir el mismo procedimiento con el siguiente item que sería item.anio luego dar un salto adicional hacia el resumen que sería item.resumen
        alert(
            "Nombre del libro: " + item.nombre + "\n" +
            "Año de lanzamiento: " + item.anio + "\n" +
            "Resumen básico: " + item.resumen
        );
    }

    // se repetirá el ciclo "Estrictamente hasta que" el usuario ingrese un caracter que sea diferente de 6 

} while (opcion !== 6);

// si el usuario presiona 6 se dará por finalizada la acción
// mostrando un alert como: Programa finalizado
alert("Programa finalizado");