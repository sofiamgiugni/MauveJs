
function saludarUsuario(nombre) {
  alert("Bienvenidx " + nombre + ", gracias por visitar Mauve Store") ;
}


function validarEdad() {
  const edad = prompt("Ingresá tu edad");

  if (edad === null || edad === "" || edad <= 0) {
    alert("La edad que ingresaste no es válida. Por favor, intentá nuevamente.");
  } else if (edad >= 18) {
    alert("Sos mayor de edad");
  } else {
    alert("Sos menor de edad");
  }
}


function mostrarMenu() {
    const opcion = prompt(
      "Elegí una opción:\n" +
      "1 - Saludar usuario\n" +
      "2 - Ver números del 1 al 5\n" +
      "3 - Validar edad\n" +
      "4 - Cargar palabras (while)\n" +
      "5 - Salir"
    );

  switch (opcion) {
    case "1":
      const nombre = prompt("Ingresá tu nombre:");
      saludarUsuario(nombre);
      mostrarMenu();
      break;

    case "2":
      const quiereVerNumeros = confirm("¿Querés ver los números del 1 al 5?");
      if (quiereVerNumeros) {
        for (let i = 1; i <= 5; i++) {
          console.log("Número: " + i);
        }
        alert("Fijate en la consola");
      } else {
        alert("Bueno, no pasa nada");
      }
      mostrarMenu();
      break;

    case "3":
      validarEdad();
      mostrarMenu();
      break;

    case "4":
      let palabras = [];
      let palabra = "";
      while (palabra !== "fin") {
        palabra = prompt("Ingresá una palabra (o 'fin' para terminar):");
        if (palabra !== "fin") {
          palabras.push(palabra);
          alert("Se agregó: " + palabra);
        }
      }
      alert("Carga finalizada");
      mostrarMenu();
      break;

    case "5":
      alert("Gracias por usar Mauve Store :)");
      break;

    default:
      alert("Opción no válida");
      break;
  }
  
}

mostrarMenu();
