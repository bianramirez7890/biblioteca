const BOOKS = [
  {
    id: 1,
    title: "Heir to the Empire",
    author: "Timothy Zahn",
    year: 1991,
    category: "novel",
    cover: "descarga (1).jpg",
    characters: ["Luke Skywalker", "Leia Organa", "Grand Admiral Thrawn"],
    copies: 3,
    description: "Primera novela de la trilogía original del Universo Expandido que revitalizó la saga en los 90s."
  },
  {
    id: 2,
    title: "Thrawn",
    author: "Timothy Zahn",
    year: 2017,
    category: "novel",
    cover: "descarga.jpg",
    characters: ["Thrawn", "Eli Vanto"],
    copies: 2,
    description: "Biografía ficcionalizada del estratega Chiss, Thrawn."
  },
  {
    id: 3,
    title: "Star Wars: Light of the Jedi (The High Republic)",
    author: "Charles Soule",
    year: 2021,
    category: "novel",
    cover: "Star Wars Light of the Jedi (The High Republic).jpg",
    characters: ["Stellan Gios", "Keeve Trennis"],
    copies: 4,
    description: "Inicio de la era 'The High Republic'."
  },
  {
    id: 4,
    title: "Star Wars: Vader - Dark Visions",
    author: "Dennis Hopeless",
    year: 2021,
    category: "comic",
    cover: "descarga (2).jpg",
    characters: ["Darth Vader"],
    copies: 1,
    description: "Historias cortas centradas en Darth Vader."
  },
  {
    id: 5,
    title: "The Art of Star Wars: The Force Awakens",
    author: "Phil Szostak",
    year: 2015,
    category: "guide",
    cover: "descarga (3).jpg",
    characters: ["Rey", "Kylo Ren"],
    copies: 2,
    description: "Guía visual de producción con arte conceptual."
  },
  {
    id: 6,
    title: "Star Wars Encyclopedia",
    author: "Stephen J. Sansweet",
    year: 2012,
    category: "guide",
    cover: "descarga (4).jpg",
    characters: ["varios"],
    copies: 5,
    description: "Enciclopedia con entradas sobre personajes, naves y localizaciones."
  },
  {
    id: 7,
    title: "Star Wars Adventures",
    author: "IDW Publishing",
    year: 2017,
    category: "comic",
    cover: "descarga (5).jpg",
    characters: ["varios"],
    copies: 3,
    description: "Colección de cómics con historias para todos los públicos."
  },
  {
    id: 8,
    title: "From a Certain Point of View",
    author: "Various",
    year: 2017,
    category: "fan",
    cover: "descarga (6).jpg",
    characters: ["varios"],
    copies: 2,
    description: "Antología con relatos de distintos autores que amplían escenas del Episodio IV."
  },
  {
    id: 9,
    title: "Star Wars: Bloodline",
    author: "Claudia Gray",
    year: 2016,
    category: "novel",
    cover: "descarga (7).jpg",
    characters: ["Leia Organa"],
    copies: 2,
    description: "Novela centrada en Leia Organa y política de la Nueva República."
  },
  {
    id: 10,
    title: "Star Wars Visual Dictionary",
    author: "Rian Johnson",
    year: 2019,
    category: "guide",
    cover: "descarga (8).jpg",
    characters: ["varios"],
    copies: 3,
    description: "Guía visual con despieces y detalles de equipamiento."
  }
];

let state = {
  books: BOOKS.slice(),
  query: '',
  category: 'all',
  sort: 'default'
};

const STORAGE_KEY = 'starlibrary_reservas';

const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => Array.from(document.querySelectorAll(sel));
const saveReservations = (arr) => localStorage.setItem(STORAGE_KEY, JSON.stringify(arr || []));
const loadReservations = () => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch(e){ return [] }
};
const updateCartCount = () => {
  const reservas = loadReservations();
  $('#cartCount').textContent = reservas.length;
};

function renderCatalog(list){
  const grid = $('#catalogGrid');
  grid.innerHTML = '';
  if(!list.length){
    grid.innerHTML = '<p class="muted">No se encontraron recursos con esos criterios.</p>';
    return;
  }

  list.forEach(book=>{
    const card = document.createElement('article');
    card.className = 'card';
    card.innerHTML = `
      <div class="cover">
        <img src="${book.cover}" alt="${escapeHtml(book.title)}" />
      </div>
      <div class="meta">
        <h4>${escapeHtml(book.title)}</h4>
        <p class="muted small">Por ${escapeHtml(book.author)} · ${book.year}</p>
        <p class="muted small">${escapeHtml(book.description.substring(0,120))}...</p>
        <div class="tags" style="margin-top:.6rem">
          <span class="tag">${book.category}</span>
          <span class="tag">Copias: ${book.copies}</span>
        </div>
        <div style="margin-top:.7rem" class="actions">
          <button class="btn-ghost" data-id="${book.id}" data-action="details">Detalles</button>
          <button class="btn-cta" data-id="${book.id}" data-action="reserve" ${book.copies <= 0 ? 'disabled' : ''}>Reservar</button>
        </div>
      </div>
    `;
    grid.appendChild(card);
  });
}

function escapeHtml(s){ return String(s).replace(/[&<>"']/g, (m)=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m])); }

function filterAndRender(){
  const q = state.query.trim().toLowerCase();
  let list = state.books.filter(b => {
    if(state.category !== 'all' && b.category !== state.category) return false;
    if(!q) return true;
    if(b.title.toLowerCase().includes(q)) return true;
    if(b.author.toLowerCase().includes(q)) return true;
    if(b.characters.join(' ').toLowerCase().includes(q)) return true;
    return false;
  });

  switch(state.sort){
    case 'title-asc': list.sort((a,b)=>a.title.localeCompare(b.title)); break;
    case 'title-desc': list.sort((a,b)=>b.title.localeCompare(a.title)); break;
    case 'year-asc': list.sort((a,b)=>a.year - b.year); break;
    case 'year-desc': list.sort((a,b)=>b.year - a.year); break;
    default: break;
  }

  renderCatalog(list);
}

function setupUI(){
  $('#searchInput').addEventListener('input', (e)=>{
    state.query = e.target.value;
    filterAndRender();
  });

  $('#categoryFilter').addEventListener('change', (e)=>{
    state.category = e.target.value;
    filterAndRender();
  });

  $('#sortSelect').addEventListener('change', (e)=>{
    state.sort = e.target.value;
    filterAndRender();
  });

  $('#catalogGrid').addEventListener('click', (e)=>{
    const actionBtn = e.target.closest('button[data-action]');
    if(!actionBtn) return;
    const id = Number(actionBtn.dataset.id);
    const action = actionBtn.dataset.action;
    const book = state.books.find(b=>b.id===id);
    if(!book) return;
    if(action === 'details') openModal(book);
    if(action === 'reserve') reserveBook(book);
  });

  $('#modalClose').addEventListener('click', closeModal);
  $('#modal').addEventListener('click', (e) => {
    if(e.target === $('#modal')) closeModal();
  });

  $('#cartBtn').addEventListener('click', showReservations);
  $('#openReservations').addEventListener('click', showReservations);

  document.getElementById('menuToggle').addEventListener('click', ()=>{
    const nav = document.getElementById('mainNav');
    nav.classList.toggle('open');
  });

  updateCartCount();
  filterAndRender();
}

function openModal(book){
  const modal = $('#modal');
  const body = $('#modalBody');
  body.innerHTML = `
    <div style="display:flex; gap:1rem; align-items:flex-start; flex-wrap:wrap">
      <div style="flex:0 0 180px;">
        <img src="${book.cover}" alt="${escapeHtml(book.title)}" style="width:180px; height:260px; object-fit:cover; border-radius:8px"/>
      </div>
      <div style="flex:1; min-width:220px;">
        <h3>${escapeHtml(book.title)}</h3>
        <p class="muted">Por ${escapeHtml(book.author)} · ${book.year}</p>
        <p style="margin-top:.6rem">${escapeHtml(book.description)}</p>
        <p style="margin-top:.6rem"><strong>Personajes:</strong> ${escapeHtml(book.characters.join(', '))}</p>
        <div class="reserve-row">
          <button class="btn-cta" id="modalReserve" ${book.copies<=0 ? 'disabled' : ''}>Reservar</button>
          <button class="btn-ghost" id="modalCloseBtn">Cerrar</button>
          <div style="margin-left:auto;color:var(--muted)">Copias disponibles: <strong id="copiesCount">${book.copies}</strong></div>
        </div>
      </div>
    </div>
  `;
  $('#modalReserve').addEventListener('click', ()=> {
    reserveBook(book);
    closeModal();
  });
  $('#modalCloseBtn').addEventListener('click', closeModal);

  modal.classList.remove('hidden');
  modal.setAttribute('aria-hidden','false');
}

function closeModal(){
  $('#modal').classList.add('hidden');
  $('#modal').setAttribute('aria-hidden','true');
}

function reserveBook(book){
  const reservas = loadReservations();

  const exists = reservas.find(r => r.id === book.id);
  if(exists){
    alert('Ya reservaste este recurso.');
    return;
  }

  const bIndex = state.books.findIndex(b => b.id === book.id);
  if(bIndex === -1) return alert('Recurso no encontrado.');

  if(state.books[bIndex].copies <= 0) return alert('No hay copias disponibles.');

  state.books[bIndex].copies -= 1;

  reservas.push({
    id: book.id,
    title: book.title,
    reservedAt: new Date().toISOString()
  });
  saveReservations(reservas);
  updateCartCount();
  filterAndRender();
  alert(`Reserva realizada: "${book.title}" (revisa Mis reservas).`);
}

function showReservations(){
  const reservas = loadReservations();
  const modal = $('#modal');
  const body = $('#modalBody');
  if(!reservas.length){
    body.innerHTML = `
      <h3>Mis reservas</h3>
      <p class="muted">Aún no tenés reservas.</p>
      <div style="margin-top:1rem"><button class="btn-ghost" id="closeEmpty">Cerrar</button></div>
    `;
    $('#closeEmpty').addEventListener('click', closeModal);
    modal.classList.remove('hidden'); modal.setAttribute('aria-hidden','false'); return;
  }

  body.innerHTML = `
    <h3>Mis reservas (${reservas.length})</h3>
    <ul style="margin-top:1rem; list-style:none; padding:0;">
      ${reservas.map(r=>`<li style="padding:.6rem 0; border-bottom:1px dashed rgba(255,255,255,0.03)"><strong>${escapeHtml(r.title)}</strong><br><small class="muted">Reservado: ${new Date(r.reservedAt).toLocaleString()}</small> <button data-id="${r.id}" class="btn-ghost btn-cancel" style="margin-left:1rem">Cancelar</button></li>`).join('')}
    </ul>
    <div style="margin-top:1rem; display:flex; gap:.6rem">
      <button class="btn-ghost" id="closeRes">Cerrar</button>
      <button class="btn-cta" id="clearAll">Eliminar todas</button>
    </div>
  `;
  modal.classList.remove('hidden'); modal.setAttribute('aria-hidden','false');

  $$('.btn-cancel').forEach(btn=>{
    btn.addEventListener('click', (e)=>{
      const id = Number(btn.dataset.id);
      cancelReservation(id);
      showReservations();
    });
  });

  $('#closeRes').addEventListener('click', closeModal);
  $('#clearAll').addEventListener('click', ()=>{
    if(confirm('¿Eliminar todas las reservas?')){
      clearAllReservations();
      closeModal();
    }
  });
}

function cancelReservation(bookId){
  let reservas = loadReservations();
  reservas = reservas.filter(r=> r.id !== bookId);
  saveReservations(reservas);

  const idx = state.books.findIndex(b=>b.id===bookId);
  if(idx !== -1){ state.books[idx].copies += 1; }

  updateCartCount();
  filterAndRender();
}

function clearAllReservations(){
  const reservas = loadReservations();
  reservas.forEach(r=>{
    const idx = state.books.findIndex(b=>b.id===r.id);
    if(idx !== -1) state.books[idx].copies += 1;
  });
  saveReservations([]);
  updateCartCount();
  filterAndRender();
  alert('Reservas eliminadas.');
}

document.addEventListener('DOMContentLoaded', ()=>{
  document.getElementById('yearNow').textContent = new Date().getFullYear();

  setupUI();
});
