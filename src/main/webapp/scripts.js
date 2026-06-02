/**
 * 
 */
const cuerpoTabla = document.getElementById("cuerpoTabla");
document.getElementById("btnGuardar").addEventListener("click", guardarIncidencia);
const listaIncidencias = [];


class Incidencia {
    constructor(tipoDeDispositivo, fechaDelFallo, descripcionDelProblema, codigoDeLaLala) {
        this.tipoDeDispositivo = tipoDeDispositivo;
        this.fechaDelFallo = fechaDelFallo;
        this.descripcionDelProblema = descripcionDelProblema;
        this.codigoDeLaLala = codigoDeLaLala;
        this.tecnicoAsignado = "Sin asignar";
        this.estado = "Abierta";
    }
	
	crearId(){
		
	}
}

function guardarIncidencia(){
	const tipoDeDispositivo = document.getElementById('tipoDeDispositivo').value;
	const descripcionDelProblema = document.getElementById('descripcionDelProblema').value;
	const fechaDelFallo = new Date (document.getElementById('fechaDelFallo').value);
	const codigoDeLaLala = document.getElementById('codigoDeLaLala').value;
	
	const nuevaIncidencia = new Incidencia(tipoDeDispositivo, fechaDelFallo, descripcionDelProblema, codigoDeLaLala)
	listaIncidencias.push(nuevaIncidencia);
	escribirTabla();
}

function escribirTabla(listaIncidencias ){
	//const cuerpoTabla = document.getElementById("cuerpoTabla");
	cuerpoTabla.innerHTML = '';
	
	listaIncidencias.forEach()
	
	
	/**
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
	 */
}