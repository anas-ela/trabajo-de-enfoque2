const landing = document.getElementById('landing');
const formDiv = document.getElementById('formulario');
const listDiv = document.getElementById('lista');
const form = document.getElementById('appointmentForm');
const tabla = document.getElementById('cuerpoTabla');
const error = document.getElementById('error');

function goHome() {
  formDiv.classList.add('hidden');
  listDiv.classList.add('hidden');
  landing.classList.remove('hidden');
}

function showForm() {
  landing.classList.add('hidden');
  listDiv.classList.add('hidden');
  formDiv.classList.remove('hidden');
}

function showList() {
  landing.classList.add('hidden');
  formDiv.classList.add('hidden');
  listDiv.classList.remove('hidden');
  cargarCitas();
}

form.addEventListener('submit', e => {
  e.preventDefault();
  error.textContent = '';

  const nombre = document.getElementById('nombre').value.trim();
  const apellidos = document.getElementById('apellidos').value.trim();
  const telefono = document.getElementById('telefono').value.trim();
  const fecha = document.getElementById('fecha').value;
  const hora = document.getElementById('hora').value;
  const obs = document.getElementById('obs').value.trim();

  if (!nombre || !apellidos || !telefono || !fecha || !hora) {
    error.textContent = 'Todos los campos son obligatorios.';
    return;
  }

  if (isNaN(telefono)) {
    error.textContent = 'El teléfono debe ser un número.';
    return;
  }

  const cita = { nombre, apellidos, telefono, fecha, hora, obs };
  const citas = JSON.parse(localStorage.getItem('citas')) || [];
  citas.push(cita);
  localStorage.setItem('citas', JSON.stringify(citas));

  form.reset();
  alert('Cita guardada correctamente.');
  goHome();
});

function cargarCitas() {
  const citas = JSON.parse(localStorage.getItem('citas')) || [];
  tabla.innerHTML = '';

  if (citas.length === 0) {
    tabla.innerHTML = '<tr><td colspan="7" style="text-align:center;">dato vacío</td></tr>';
    return;
  }

  citas.forEach((cita, i) => {
    const fila = tabla.insertRow();
    fila.insertCell(0).textContent = cita.nombre;
    fila.insertCell(1).textContent = cita.apellidos;
    fila.insertCell(2).textContent = cita.telefono;
    fila.insertCell(3).textContent = cita.fecha;
    fila.insertCell(4).textContent = cita.hora;
    fila.insertCell(5).textContent = cita.obs;

    const btn = document.createElement('button');
    btn.textContent = 'Eliminar';
    btn.classList.add('delete-btn');
    btn.onclick = () => eliminarCita(i);
    fila.insertCell(6).appendChild(btn);
  });
}

function eliminarCita(indice) {
  const citas = JSON.parse(localStorage.getItem('citas')) || [];
  citas.splice(indice, 1);
  localStorage.setItem('citas', JSON.stringify(citas));
  cargarCitas();
}

goHome();
