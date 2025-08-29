function cambiarOrden() {
    const contenedor = document.getElementById("contenido");
    if (contenedor.classList.contains("grid")) {
        contenedor.classList.remove("grid");
        contenedor.style.display = "block";
    } else {
        contenedor.classList.add("grid");
        contenedor.style.display = "grid";
    }
}

function cambiarTitulo() {
    document.getElementById("titulo").innerText = "Proyecto: Alas de Sangre";
}

function cambiarColor() {
    let subtitulo = document.getElementById("subtitulo");
    let descripcion = document.getElementById("descripcion");

    if (subtitulo.style.color === "darkred") {
        subtitulo.style.color = "#d6680eff";
        descripcion.style.color = "#333";
    } else {
        subtitulo.style.color = "darkred";
        descripcion.style.color = "darkred";
    }
}

function agregarImagen() {
    const divImg = document.getElementById("imagen");
    if (divImg.innerHTML === "") {
        divImg.innerHTML = '<img src="img/alasdesangre.jpg" alt="Alas de Sangre">';
    }
}
