obtenerNumero()
.then((num) => {
multiplicarPorDos(num);
})
.then((resultado) => {
console.log(resultado);
});
//El segundo .then() recibe undefined 
// porque el primer .then() no retorna la promesa 
// multiplicarPorDos(num). 
// Al no usa return el codigo se rompe y 
// el siguiente .then() no espera el resultado de la función.