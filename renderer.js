let vehiculos = [];
let editando = -1;

const codigo = document.getElementById("codigo");
const marca = document.getElementById("marca");
const modelo = document.getElementById("modelo");
const anio = document.getElementById("anio");
const precio = document.getElementById("precio");

const guardar = document.getElementById("guardar");
const tablaVehiculos = document.getElementById("tablaVehiculos");

guardar.addEventListener("click", () => {

    if (
        codigo.value === "" ||
        marca.value === "" ||
        modelo.value === "" ||
        anio.value === "" ||
        precio.value === ""
    ) {
        alert("Todos los campos son obligatorios");
        return;
    }

    if (Number(anio.value) < 2000) {
        alert("El año debe ser mayor o igual a 2000");
        return;
    }

    if (Number(precio.value) <= 0) {
        alert("El precio debe ser mayor que cero");
        return;
    }

    const vehiculo = {
        codigo: codigo.value,
        marca: marca.value,
        modelo: modelo.value,
        anio: anio.value,
        precio: Number(precio.value)
    };

    if (editando === -1) {
        vehiculos.push(vehiculo);
    } else {
        vehiculos[editando] = vehiculo;
        editando = -1;
        guardar.textContent = "Guardar Vehículo";
    }

    limpiar();
    mostrarVehiculos();
});

function mostrarVehiculos() {

    tablaVehiculos.innerHTML = "";

    vehiculos.forEach((vehiculo, index) => {

        tablaVehiculos.innerHTML += `
        <tr>
            <td>${vehiculo.codigo}</td>
            <td>${vehiculo.marca}</td>
            <td>${vehiculo.modelo}</td>
            <td>${vehiculo.anio}</td>
            <td>${vehiculo.precio}</td>
            <td>
                <button onclick="editarVehiculo(${index})">Editar</button>
                <button onclick="eliminarVehiculo(${index})">Eliminar</button>
            </td>
        </tr>`;
    });

    actualizarResumen();
}

function editarVehiculo(index) {

    codigo.value = vehiculos[index].codigo;
    marca.value = vehiculos[index].marca;
    modelo.value = vehiculos[index].modelo;
    anio.value = vehiculos[index].anio;
    precio.value = vehiculos[index].precio;

    editando = index;

    guardar.textContent = "Actualizar Vehículo";
}

function eliminarVehiculo(index) {

    vehiculos.splice(index, 1);

    mostrarVehiculos();
}

function actualizarResumen() {

    document.getElementById("totalVehiculos").textContent =
        vehiculos.length;

    let total = vehiculos.reduce((acum, vehiculo) => {
        return acum + vehiculo.precio;
    }, 0);

    document.getElementById("valorInventario").textContent =
        `L. ${total.toFixed(2)}`;
}

function limpiar() {

    codigo.value = "";
    marca.value = "";
    modelo.value = "";
    anio.value = "";
    precio.value = "";
}
