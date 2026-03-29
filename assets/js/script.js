const apiURL = "https://mindicador.cl/api/";
const btnBuscar = document.querySelector("#btn-buscar");
const resultado = document.querySelector("#resultado");
let myChart = null;

async function getMonedas(moneda) {
    try {
        const res = await fetch(apiURL + moneda);
        const data = await res.json();
        return data;
    } catch (e) {
        resultado.innerHTML = `Error: ${e.message}`;
    }
}

function calcularConversion(monto, valor) {
    return (monto / valor).toFixed(2);
}

function renderGrafico(datos) {
    const ultimosDiez = datos.serie.slice(0, 10).reverse();
    const labels = ultimosDiez.map(d => d.fecha.split('T')[0]);
    const values = ultimosDiez.map(d => d.valor);

    const ctx = document.getElementById('myChart');
    
    if (myChart) {
        myChart.destroy();
    }

    myChart = new Chart(ctx, {
        type: 'line',
        data: {
            labels: labels,
            datasets: [{
                label: 'Historial últimos 10 días',
                data: values,
                borderColor: 'red',
                tension: 0.1
            }]
        }
    });
}

btnBuscar.addEventListener("click", async () => {
    const monto = document.querySelector("#monto").value;
    const monedaSeleccionada = document.querySelector("#moneda").value;

    if (!monto || !monedaSeleccionada) {
        alert("Por favor ingrese el monto y seleccione una moneda");
        return;
    }

    const data = await getMonedas(monedaSeleccionada);
    
    if (data) {
        const valorMoneda = data.serie[0].valor;
        const total = calcularConversion(monto, valorMoneda);
        resultado.innerHTML = `Resultado: $${total}`;
        renderGrafico(data);
    }
});