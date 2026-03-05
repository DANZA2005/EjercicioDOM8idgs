// Declaración de utilidades y referencias
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
//sjjsjs ola profe OwO cmo esta asjdkalsjdkasjdlkajs 🥔🥔🥔🥔🥔
const formTarea = $('#formTarea');
const inputTitulo = $('#inputTitulo');
const selectTag = $('#selectTag');
const listaTareas = $('#listaTareas');
const filtros = $$('.filters .chip');
const inputBuscar = $('#inputBuscar');
const btnLimpiarBuscar = $('#btnLimpiarBuscar');
const statTotal = $('#statTotal');
const statVisibles = $('#statVisibles');
const statFavs = $('#statFavs');

let contador = 4; // Contador para generar ids únicos
let filtroActivo = 'all'; // Filtro inicial

// Función para construir una tarjeta de tarea
const buildCard = ({ titulo, tag }) => {
  const li = document.createElement('li');
  li.className = 'card';
  li.dataset.id = 't' + contador++;
  li.dataset.tag = tag;
  li.dataset.fav = '0';
  li.innerHTML = `
    <div class="card__head">
      <span class="badge">${tag}</span>
      <div class="actions">
        <button class="icon" type="button" data-action="fav" aria-label="Marcar favorito">☆</button>
        <button class="icon" type="button" data-action="done" aria-label="Marcar completada">✓</button>
        <button class="icon danger" type="button" data-action="del" aria-label="Eliminar">🗑</button>
      </div>
    </div>
    <p class="card__title">${titulo}</p>`;
  return li;
};

// Evento para manejar el envío del formulario de tarea
formTarea.addEventListener('submit', (e) => {
  e.preventDefault();
  const titulo = inputTitulo.value.trim();
  const tag = selectTag.value;
  if (!titulo) return;
  const card = buildCard({ titulo, tag });
  listaTareas.appendChild(card);
  formTarea.reset();
  actualizarStats();
  aplicarFiltros();
});

// Evento para manejar las acciones de las tarjetas de tarea
listaTareas.addEventListener('click', (e) => {
  const btn = e.target.closest('button[data-action]');
  if (!btn) return;
  const card = btn.closest('.card');
  if (!card) return;
  const action = btn.dataset.action;
  if (action === 'fav') dofav(card);
  else if (action === 'done') dodone(card);
  else if (action === 'del') dodel(card);
  actualizarStats();
  aplicarFiltros();
});

// Función para borrar una tarjeta de tarea
function dodel(card) {
  card.remove();
}

// Función para marcar una tarjeta de tarea como favorita
function dofav(card) {
  const fav = card.dataset.fav === '1';
  card.dataset.fav = fav ? '0' : '1';
  card.querySelector('.actions .icon[data-action="fav"]').textContent = fav ? '☆' : '★';
}

// Función para marcar una tarjeta de tarea como completada
function dodone(card) {
  card.classList.toggle('done');
}

// Eventos para manejar los filtros de categoría/favoritos
filtros.forEach(btn => {
  btn.addEventListener('click', () => {
    filtros.forEach(b => b.classList.remove('is-active'));
    btn.classList.add('is-active');
    filtroActivo = btn.dataset.filter;
    aplicarFiltros();
  });
});

// Eventos para manejar la búsqueda
inputBuscar.addEventListener('input', aplicarFiltros);
btnLimpiarBuscar.addEventListener('click', () => {
  inputBuscar.value = '';
  aplicarFiltros();
});

// Función para aplicar los filtros
function aplicarFiltros() {
  const texto = inputBuscar.value.toLowerCase();
  const cards = $$('#listaTareas .card');
  let visibles = 0;

  cards.forEach(card => {
    const titulo = card.querySelector('.card__title').textContent.toLowerCase();
    const tag = card.dataset.tag;
    const fav = card.dataset.fav === '1';

    let visible = true;

    // Filtrar por categoría/favoritos
    if (filtroActivo !== 'all') {
      if (filtroActivo === 'fav') visible = fav;
      else visible = (tag === filtroActivo);
    }

    // Filtrar por texto
    if (texto && !titulo.includes(texto)) {
      visible = false;
    }

    card.style.display = visible ? '' : 'none';
    if (visible) visibles++;
  });

  // Mostrar mensaje vacío si no hay visibles
  $('#emptyState').classList.toggle('is-hidden', visibles > 0);

  // Actualizar estadísticas
  statVisibles.textContent = visibles;
}

// Función para actualizar las estadísticas de tareas
function actualizarStats() {
  const cards = $$('#listaTareas .card');
  const total = cards.length;
  const favs = cards.filter(c => c.dataset.fav === '1').length;

  statTotal.textContent = total;
  statFavs.textContent = favs;
}
