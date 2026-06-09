function cambiarContenido() {
    //accedemod a los elementos del DOM y cambiamos su contenido
    //document.getElementById("texto").innerHTML = "¡El contenido ha sido cambiado!";

    const titulo = document.getElementById("titulo");
    const texto = document.getElementById("texto");
    const footer = document.getElementById("footerTexto");

    //modificamos el contenido de los elementos
    titulo.textContent = "DOM en accion!";
    texto.textContent = "¡El contenido ha sido cambiado!";
    footer.textContent = " Texto Actualizado";
}