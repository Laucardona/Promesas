function saludar(nombre) {
   return new Promise((resolve, reject) => {
      setTimeout(() => {
         if (nombre === "Laura") {
            resolve("Hola Laura, bienvenida");
         } else {
            reject("No te conozco");
         }
      }, 2000);
   });
}

saludar("Pedro")
.then((mensaje) => {
   console.log(mensaje);
})
.catch((error) => {
   console.error(error);
});
