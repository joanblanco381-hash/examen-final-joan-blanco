document.addEventListener('DOMContentLoaded', function() {
    const tabla = document.getElementById('tabla-sugerencias');
    const datos = localStorage.getItem('sugerencias');
    
    let listaSugerencias = [];
    if (datos !== null) {
        listaSugerencias = JSON.parse(datos);
    }

    if (tabla) {
        if (listaSugerencias.length === 0) {
            tabla.innerHTML = '<tr><td colspan="3" style="text-align: center;">No hay sugerencias registradas.</td></tr>';
        } else {
            tabla.innerHTML = '';

            listaSugerencias.forEach(function(item) {
                const fila = document.createElement('tr');
                fila.innerHTML = `
                    <td>${item.nombre}</td>
                    <td>${item.email}</td>
                    <td>${item.sugerencia}</td>
                `;
                tabla.appendChild(fila);
            });
        }
    }
});