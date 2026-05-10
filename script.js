let productos = ["Laptop", "Mouse", "Teclado", "Monitor"];
let ventas = [15, 40, 25, 10];

const canvas = document.getElementById('graficoVentas');

const grafico = new Chart(canvas, {
    type: 'pie',
    data: {
        labels: productos,
        datasets: [{
            label: 'Ventas',
            data: ventas,
            backgroundColor: [
                '#ff6384',
                '#36a2eb',
                '#ffce56',
                '#4bc0c0',
                '#9966ff',
                '#ff9f40',
                '#8dd17e',
                '#c45850',
                '#6f42c1',
                '#20c997'
            ],
            borderColor: '#ffffff',
            borderWidth: 3,
            hoverOffset: 18
        }]
    },

    options: {
        responsive: true,
        plugins: {
            legend: {
                position: 'top'
            }
        }
    },
});

const formulario = document.getElementById("formVentas");

formulario.addEventListener("submit", function(e){

    e.preventDefault();

    let producto = document.getElementById("producto").value;
    let venta = document.getElementById("ventas").value;

    productos.push(producto);
    ventas.push(venta);

    grafico.update();

    formulario.reset();
});