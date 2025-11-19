const form = document.getElementById("calculadoraForm");
const mensajeRespuesta = document.querySelector("#respuesta");

let operacionSeleccionada = "";

document.querySelectorAll(".operacion-btn").forEach(boton => {
    boton.addEventListener("click", () => {

        operacionSeleccionada = boton.getAttribute("data-operacion");
    });
});

form.addEventListener("submit", async (event) => {
    event.preventDefault();

    mensajeRespuesta.textContent = "";

    const numero1Input = document.getElementById("numero1");
    const numero2Input = document.getElementById("numero2");

    if (numero1Input.value === "" || numero2Input.value === "") {
        mensajeRespuesta.innerHTML = "Faltan llenar campos";
        return;
    }

    const numero1 = parseFloat(numero1Input.value);
    const numero2 = parseFloat(numero2Input.value);
    let resultado = 0;


    switch (operacionSeleccionada) {
        case "suma":
            resultado = numero1 + numero2;
            break;
        case "resta":
            resultado = numero1 - numero2;
            break;
        case "multiplicacion":
            resultado = numero1 * numero2;
            break;
        case "division":
            if (numero2 === 0) {
                mensajeRespuesta.textContent = "No se puede dividir por cero.";
                return;
            }
            resultado = numero1 / numero2;
            break;
        default:
            mensajeRespuesta.textContent = "Selecciona una operación.";
            return;
    }

    const datos = {
        respuesta: resultado.toString()
    };

    const respuesta = await fetch("/saludo", {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify(datos)
    });
    const json = await respuesta.json();
    mensajeRespuesta.textContent = json.message;

    operacionSeleccionada = "";
});