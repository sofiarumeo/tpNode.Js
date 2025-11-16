// estructuras.ts 
//Arreglo (Array) de strings 
// estructuras.ts
// Array con 5 videojuegos favoritos
const juegos: string[] = [
  "Gta5",
  "Barbie",
  "Call of Duty",
  "Asphalt",
  "Fortnite"
];

// Mostrar cada juego en la consola
console.log("Mis 5 videojuegos favoritos:");
juegos.forEach((juego, indice) => {
  console.log(`${indice + 1}. ${juego}`);
});

// Objeto literal (datos del videojuego favorito)
const juegoFavorito = {
  nombre: "Barbie",
  genero: "Aventura, casual, simulación",
  año: 2024,
  desarrollador: "Xaloc Studios y Casual Brothers",
  plataformas: ["PC", "PlayStation4", "Xbox", "Nintendo Switch"],
  multijugador: true
};

// Mostrar propiedades específicas
console.log("\nDatos del juego favorito:");
console.log("Nombre:", juegoFavorito.nombre);
console.log("Género:", juegoFavorito.genero);
console.log("Año:", juegoFavorito.año);
console.log("Desarrollador:", juegoFavorito.desarrollador);
console.log("Plataformas:", juegoFavorito.plataformas.join(", "));
console.log("¿Multijugador?:", juegoFavorito.multijugador ? "Sí" : "No");

// Mostrar el objeto entero como JSON formateado
console.log("\nObjeto completo (JSON):");
console.log(JSON.stringify(juegoFavorito, null, 2));