let listaUsuarios = [];
let contenidoJSON= [];


function agregarUsuario() {
    let usuario = {
        identificador: document.getElementById("identificador").value,
        esVip: document.getElementById("esVip").checked,
        nombre: document.getElementById("nombre").value,
        email: document.getElementById("email").value,
        ciudad: document.getElementById("ciudad").value
    };
    listaUsuarios.push(usuario);

    contenidoJSON = JSON.stringify(listaUsuarios, null, 2);

        alert(contenidoJSON);

    document.getElementById("registroForm").reset();

    document.getElementById("resultados").textContent = contenidoJSON;
}

function descargarJSON() {
    alert("Descargando archivo JSON");

    let enlace = document.createElement("a");
    enlace.href = 'data:application/json;charset=utf-8,' + encodeURIComponent(contenidoJSON);
    enlace.download = "usuarios.json";
    enlace.click();
}