const libroForm = document.getElementById('Libro');
const cuerpoTabla = document.getElementById('cuerpo-tabla');
const inputBusqueda = document.getElementById('buscar-titulo');
const filtroGenero = document.getElementById('filtro-genero');


let libros = JSON.parse(localStorage.getItem('libros')) || [];

function actualizarTodo() {
    localStorage.setItem('libros', JSON.stringify(libros));
    mostrarLibros();
}

function mostrarLibros() {

    if (!cuerpoTabla) return;
let texto = "";
if (inputBusqueda){
    texto = inputBusqueda.value.toLowerCase();
}
let generoSelec = "todos";
if (filtroGenero){
    generoSelec = filtroGenero.value;
}

    cuerpoTabla.innerHTML = ''; 

    const filtrados = libros.filter(function(l) {
        const porTitulo = l.Titulo.toLowerCase().includes(texto);
        const porGenero = generoSelec === 'todos' || l.Genero === generoSelec;
        return porTitulo && porGenero;
    });

    filtrados.forEach(libro => {
        const fila = document.createElement('tr');
        fila.innerHTML = `
            '<td>'+libro.Titulo+'</td>'+
            '<td>'+libro.Autor+'</td>'+
            '<td>'+libro.Año+'</td>'+
            '<td>'+libro.Genero+'</td>'+
            <td>
                '<button onclick="eliminarLibro('+libro.id+')" class="btn-eliminar">Borrar</button>
            '</td>'
            `;
        
        cuerpoTabla.appendChild(fila);
    });
}

if (libroForm) {
    libroForm.addEventListener('submit', (e) => {
        e.preventDefault(); 

    
        const AñoActual = new Date().getFullYear();
        const valorAño = document.getElementById('Año').value;

        if (valorAño < 1000 || valorAño > AñoActual) {
            alert("El año debe estar entre 1000 y " + AñoActual);
            return;
        }

        const nuevoLibro = {
            id: Date.now(),
            Titulo: document.getElementById('Titulo').value,
            Autor: document.getElementById('Autor').value,
            Año: valorAño,
            Genero: document.getElementById('Genero').value
        };

        libros.push(nuevoLibro);
        actualizarTodo();
        libroForm.reset(); 
    });
}

window.eliminarLibro = function(id) {
    if (confirm("¿Seguro que quieres eliminar este libro?")) {
        libros = libros.filter(l => l.id !== id);
        actualizarTodo();
    }
};


if (inputBusqueda) inputBusqueda.addEventListener('input', mostrarLibros);
if (filtroGenero) filtroGenero.addEventListener('change', mostrarLibros);

window.onload = mostrarLibros;