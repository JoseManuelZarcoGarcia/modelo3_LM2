/**
 * 
 */
class Mascota {
    constructor(nombre, fechaNacimiento, ultimaVisita) {
        this.nombre = nombre;
        this.fechaNacimiento = fechaNacimiento;
        this.ultimaVisita = ultimaVisita;
    }

    obtenerEdad() {
        const hoy = new Date();
        let edad =hoy-this.fechaNacimiento;
        edad=new Date(edad);
        return edad.getFullYear()-1970;
    }

    diasDesdeUltimaVisita() {
        const hoy = new Date();
        const diferenciaMs = hoy - this.ultimaVisita;
        return Math.trunc(diferenciaMs / (1000 * 60 * 60 * 24));
    }

    formatearFechaNacimiento() {
		let texto="";
		texto+=this.fechaNacimiento.getDate();
		texto+="/";
		texto+=this.fechaNacimiento.getMonth()+1;
		texto+="/";
		texto+=this.fechaNacimiento.getFullYear();
		return texto
        //o return this.fechaNacimiento.toLocaleDateString('es-ES');
    }
	actualizarRevision(){
		this.ultimaVisita=new Date();
	}
}

let listaMascotas = [];
function agregarMascota(){
	const hoy = new Date();
	const nombre = document.getElementById('nombre').value;
	const nacimiento = new Date(document.getElementById('fechaNacimiento').value);
	const visita = new Date(document.getElementById('ultimaVisita').value);
	// Validación de fecha máxima (No posterior a hoy)
	if(hoy<nacimiento || hoy<visita){
		alert("Error con las fechas introducidas");
	}
	else{
		const nuevaMascota = new Mascota(nombre, nacimiento, visita);
		listaMascotas.push(nuevaMascota);
		escribirLista();
	}
}


function escribirLista() {
    const cuerpo = document.getElementById('tablaCuerpo');
    cuerpo.innerHTML = '';
	

    listaMascotas.forEach((mascota, index) => {
         // 1. Crear la fila (tr)
	    const fila = document.createElement('tr');
	    // 2. Celda Nombre
	    const tdNombre = document.createElement('td');
	    tdNombre.innerText = mascota.nombre;
	    fila.appendChild(tdNombre);
	    // 3. Celda Edad
		const tdEdad = document.createElement('td');
		tdEdad.innerText = mascota.obtenerEdad();
		fila.appendChild(tdEdad);
	    // 4. Celda Días Revisión 
		const tdDias = document.createElement('td');
		tdDias.innerText = mascota.diasDesdeUltimaVisita();
		fila.appendChild(tdDias);
	    // 5. Celda de Acciones 
		const tdAcciones = document.createElement('td');
	    // Botón Renovar
	    const btnRenovar = document.createElement('button');
		btnRenovar.innerText = "Renovar [Rev]";
		btnRenovar.dataset.index = index; // Uso de dataset para identificar la mascota
		btnRenovar.addEventListener('click', function(e){
			listaMascotas[e.target.dataset.index].actualizarRevision();
			escribirLista();
		});
		tdAcciones.appendChild(btnRenovar);
	    // Botón Eliminar
	    const btnEliminar = document.createElement('button');
	    btnEliminar.innerText = "Eliminar [X]";
		btnEliminar.dataset.index = index; // Uso de dataset para identificar la mascota
		btnEliminar.addEventListener('click', function(e){
				listaMascotas.splice(e.target.dataset.index,1);
				escribirLista();
			});
		tdAcciones.appendChild(btnEliminar);
	    fila.appendChild(tdAcciones);
	    // 6. Añadir la fila completa al cuerpo de la tabla
	    cuerpo.appendChild(fila);
    });
}


function filtro(opcion) {
    const cuerpo = document.getElementById('tablaCuerpo');
    cuerpo.innerHTML = '';
    let listaFiltrada = [];
    if (opcion == 0) {
        listaFiltrada = listaMascotas.filter(animal => animal.diasDesdeUltimaVisita() > 365);
    } 
	else  {
        listaFiltrada = listaMascotas.filter(animal => animal.obtenerEdad() < 1);
    }

    listaFiltrada.forEach((mascota) => {
        // 1. Crear la fila (tr)
	    const fila = document.createElement('tr');
	    // 2. Celda Nombre
	    const tdNombre = document.createElement('td');
	    tdNombre.innerText = mascota.nombre;
	    fila.appendChild(tdNombre);
	    // 3. Celda Edad
		const tdEdad = document.createElement('td');
		tdEdad.innerText = mascota.obtenerEdad();
		fila.appendChild(tdEdad);
	    // 4. Celda Días Revisión 
		const tdDias = document.createElement('td');
		tdDias.innerText = mascota.diasDesdeUltimaVisita();
		fila.appendChild(tdDias);
	    // 5. Celda de Acciones 
		const tdAcciones = document.createElement('td');
	    // Botón Renovar
	    const btnRenovar = document.createElement('button');
		btnRenovar.innerText = "Renovar [Rev]";
		btnRenovar.dataset.index = listaMascotas.indexOf(mascota); // Uso de dataset para identificar la mascota
		btnRenovar.addEventListener('click', function(e){
			listaMascotas[e.target.dataset.index].actualizarRevision();
			filtro(opcion);

		});
		tdAcciones.appendChild(btnRenovar);
	    // Botón Eliminar
	    const btnEliminar = document.createElement('button');
	    btnEliminar.innerText = "Eliminar [X]";
		btnEliminar.dataset.index = listaMascotas.indexOf(mascota); // Uso de dataset para identificar la mascota
		btnEliminar.addEventListener('click', function(e){
				listaMascotas.splice(e.target.dataset.index,1);
				filtro(opcion);
			});
		tdAcciones.appendChild(btnEliminar);
	    fila.appendChild(tdAcciones);
	    // 6. Añadir la fila completa al cuerpo de la tabla
	    cuerpo.appendChild(fila);
    });
}