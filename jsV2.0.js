// ========================================
// DATA: SALAS & PELÍCULAS
// ========================================
const salas = [
  { id:1, nombre:"Sala Yarumo", icono:"🌳", capacidad:80, filas:8, columnas:10, precio:15000, tipo:"Premium", tecnologia:["Dolby Atmos","Pantalla 4K","Butacas reclinables"], descripcion:"Nuestra sala premium con la mejor tecnología de sonido y video para los estrenos más esperados.", color:"#91A889" },
  { id:2, nombre:"Sala Río Grande", icono:"🌊", capacidad:60, filas:6, columnas:10, precio:12000, tipo:"Estándar Plus", tecnologia:["Audio envolvente 7.1","Pantalla HD"], descripcion:"Perfecta para disfrutar cine independiente y documentales con excelente calidad de audio.", color:"#4A90E2" },
  { id:3, nombre:"Sala Plaza Principal", icono:"🏛️", capacidad:100, filas:10, columnas:10, precio:18000, tipo:"3D Premium", tecnologia:["3D","IMAX-style","Dolby Atmos","Pantalla gigante"], descripcion:"La sala más grande con tecnología 3D para una experiencia cinematográfica inmersiva.", color:"#D4AF37" },
  { id:4, nombre:"Sala Marco Fidel Suárez", icono:"📚", capacidad:40, filas:4, columnas:10, precio:10000, tipo:"Boutique", tecnologia:["Proyección digital restaurada","Audio stereo premium"], descripcion:"Sala íntima para cine arte, clásicos y ciclos especiales. Ambiente acogedor y cultural.", color:"#8B4513" },
  { id:5, nombre:"Sala Cafetal", icono:"☕", capacidad:50, filas:5, columnas:10, precio:8000, tipo:"Familiar", tecnologia:["Audio ajustado","Iluminación suave","Asientos infantiles"], descripcion:"Diseñada especialmente para familias y niños, con funciones matinales y ambiente amigable.", color:"#CD853F" }
];

const movies = [
  { id:1, title:"La tierra de los artistas", poster:"assets/La_Tierra_Artistas.jpg", duration:"1h 42m", rating:"10+", type:"estreno", synopsis:"Un recorrido emotivo por la vida de pintores y escritores de Yarumal, explorando su legado cultural.", salaId:1, times:{"2025-11-28":["15:00","18:30","20:45"],"2025-11-29":["14:00","17:00","19:30"]}},
  { id:2, title:"Viento sobre el yarumo", poster:"assets/Viento_Yarumo.png", duration:"1h 30m", rating:"13+", type:"cartelera", synopsis:"Drama local con paisajes impresionantes del norte antioqueño y una historia conmovedora.", salaId:2, times:{"2025-11-27":["14:00","17:00","19:30"],"2025-11-28":["16:00","18:30"]}},
  { id:3, title:"Cuentos de la plaza", poster:"assets/Cuentos_Plaza.png", duration:"0h 55m", rating:"Todos", type:"cartelera", synopsis:"Corto documental sobre la plaza principal de Yarumal y las historias de su gente.", salaId:4, times:{"2025-11-26":["16:00","19:00"],"2025-11-27":["15:00","18:00"]}},
  { id:4, title:"Aventuras en 3D: El Dragón del Norte", poster:"assets/Dragon_Del_Norte.png", duration:"2h 05m", rating:"7+", type:"cartelera", synopsis:"Película animada en 3D sobre un dragón mágico que protege las montañas antioqueñas.", salaId:3, times:{"2025-11-28":["13:00","16:00","19:00"],"2025-11-29":["12:00","15:00","18:00"]}},
  { id:5, title:"El pequeño explorador", poster:"assets/El_pequeno_explorador.png", duration:"1h 15m", rating:"Todos", type:"cartelera", synopsis:"Aventura infantil sobre un niño que descubre los secretos mágicos del bosque.", salaId:5, times:{"2025-11-27":["10:00","14:00","16:30"],"2025-11-28":["11:00","13:30","16:00"]}},
  { id:6, title:"Héroes del café", poster:"assets/Heroes_del_cafe.png", duration:"1h 50m", rating:"13+", type:"cartelera", synopsis:"Documental inspirador sobre los caficultores del norte antioqueño y su lucha diaria.", salaId:2, times:{"2025-11-29":["15:00","18:00","20:30"]}},
  { id:7, title:"Ritmos de mi tierra", poster:"assets/Ritmos_Tierra.png", duration:"1h 38m", rating:"Todos", type:"cartelera", synopsis:"Musical que celebra la música tradicional del norte de Antioquia con ritmos auténticos.", salaId:1, times:{"2025-11-27":["17:00","20:00"],"2025-11-28":["16:30","19:30"]}}
];

// ========================================
// UTIL
// ========================================
function calcularDisponibilidad(salaId) {
  const ocupacion = Math.floor(Math.random() * 100);
  if (ocupacion < 40) return { status: 'disponible', porcentaje: ocupacion, color: '#4CAF50' };
  if (ocupacion < 80) return { status: 'parcial', porcentaje: ocupacion, color: '#FFA726' };
  return { status: 'llena', porcentaje: ocupacion, color: '#EF5350' };
}

// ========================================
// RENDER PELÍCULAS & SALAS
// ========================================
function createMovieCard(movie) {
  const card = document.createElement('div');
  card.className = 'movie-card';

  const sala = salas.find(s => s.id === movie.salaId);

  card.innerHTML = `
    <div class="poster">
      <img src="${movie.poster}" alt="${movie.title}">
      <div class="poster-title-overlay">${movie.title}</div>
      <div class="sala-badge" style="background:${sala.color}"></div>
    </div>
    <div class="info">
      <h4>${movie.title}</h4>
      <div class="meta">
        <small>${movie.duration} • ${movie.rating}</small>
        <small>$${sala.precio.toLocaleString()}</small>
      </div>
      <p>${movie.synopsis}</p>
      <div class="movie-actions">
        <button onclick="openTrailerByIndex(${movies.indexOf(movie)})">Trailer</button>
        <button class="secondary" onclick="preReserveByIndex(${movies.indexOf(movie)})">Reservar</button>
      </div>
    </div>
  `;
  return card;
}

function renderMovies() {
  const estrenosEl = document.getElementById('estrenosList');
  const carteleraEl = document.getElementById('carteleraList');
  estrenosEl.innerHTML = '';
  carteleraEl.innerHTML = '';
  movies.forEach(movie => {
    const card = createMovieCard(movie);
    if (movie.type === 'estreno') estrenosEl.appendChild(card);
    else carteleraEl.appendChild(card);
  });
}

function renderSalasSection() {
  const salasContainer = document.getElementById('salasContainer');
  if (!salasContainer) return;
  salasContainer.innerHTML = '';
  salas.forEach(sala => {
    const disponibilidad = calcularDisponibilidad(sala.id);
    const peliculasEnSala = movies.filter(m => m.salaId === sala.id);
    const card = document.createElement('div');
    card.className = 'sala-card';
    card.innerHTML = `
      <div class="sala-header" style="background: linear-gradient(135deg, ${sala.color}22, ${sala.color}08);">
        <div class="sala-icono">${sala.icono}</div>
        <div>
          <h3>${sala.nombre}</h3>
          <span class="sala-tipo">${sala.tipo}</span>
        </div>
      </div>
      <div class="sala-body">
        <div class="sala-info">
          <div class="info-item"><strong>Capacidad:</strong> ${sala.capacidad} asientos</div>
          <div class="info-item"><strong>Precio:</strong> <span style="color:var(--gold)">$${sala.precio.toLocaleString()}</span></div>
          <div class="info-item"><strong>Tecnología:</strong> ${sala.tecnologia.join(', ')}</div>
        </div>
        <p class="sala-desc">${sala.descripcion}</p>
        <div class="disponibilidad-bar">
          <div class="disp-label">
            <span>Disponibilidad hoy</span>
            <span style="color:${disponibilidad.color};font-weight:700">${disponibilidad.porcentaje}%</span>
          </div>
          <div class="progress-bar"><div class="progress-fill" style="width:${disponibilidad.porcentaje}%;background:${disponibilidad.color}"></div></div>
        </div>
        <div class="sala-peliculas">
          <strong>En cartelera (${peliculasEnSala.length}):</strong>
          ${peliculasEnSala.map(p => `<span class="pelicula-tag" onclick="verPelicula(${p.id})">${p.title}</span>`).join('')}
        </div>
        <button class="btn primary" onclick="verCarteleraSala(${sala.id})" style="width:100%;margin-top:12px">Ver cartelera completa</button>
      </div>
    `;
    salasContainer.appendChild(card);
  });
}

// ========================================
// RESERVAS
// ========================================
function populateSalaSelect() {
  const sel = document.getElementById('salaSelect');
  if (!sel) return;
  sel.innerHTML = '<option value="">Todas las salas</option>';
  salas.forEach(s => {
    const opt = document.createElement('option');
    opt.value = s.id;
    opt.textContent = `${s.icono} ${s.nombre}`;
    sel.appendChild(opt);
  });
}

function updateMovieOptions() {
  const salaId = document.getElementById('salaSelect').value;
  const movieSelect = document.getElementById('movieSelect');
  if (!movieSelect) return;
  const filtered = salaId ? movies.filter(m => m.salaId == salaId) : movies;
  movieSelect.innerHTML = '';
  filtered.forEach(m => {
    const sala = salas.find(s => s.id === m.salaId);
    const opt = document.createElement('option');
    opt.value = m.id;
    opt.textContent = `${m.title} (${sala.nombre})`;
    movieSelect.appendChild(opt);
  });
  updateDateOptions();
}

function updateDateOptions() {
  const movieSelect = document.getElementById('movieSelect');
  if (!movieSelect) return;
  const movieId = movieSelect.value || movies[0].id;
  const movie = movies.find(m => m.id == movieId);
  const dateSel = document.getElementById('dateSelect');
  dateSel.innerHTML = '';
  Object.keys(movie.times).forEach(d => {
    const opt = document.createElement('option');
    opt.value = d; opt.textContent = d; dateSel.appendChild(opt);
  });
  updateTimeOptions();
}

function updateTimeOptions() {
  const movieSelect = document.getElementById('movieSelect');
  const movieId = movieSelect ? movieSelect.value || movies[0].id : movies[0].id;
  const movie = movies.find(m => m.id == movieId);
  const tSel = document.getElementById('timeSelect');
  tSel.innerHTML = '';
  (movie.times[document.getElementById('dateSelect').value] || []).forEach(t => {
    const opt = document.createElement('option'); opt.value = t; opt.textContent = t; tSel.appendChild(opt);
  });
  renderSeatMap();
}

let selectedSeats = [];

function renderSeatMap() {
  const movieSelect = document.getElementById('movieSelect');
  const movieId = movieSelect ? movieSelect.value || movies[0].id : movies[0].id;
  const movie = movies.find(m => m.id == movieId);
  const sala = salas.find(s => s.id === movie.salaId);
  const seatMap = document.getElementById('seatMap');
  seatMap.innerHTML = '';
  seatMap.style.gridTemplateColumns = `repeat(${sala.columnas}, 1fr)`;
  for (let r=0; r<sala.filas; r++){
    for (let c=0; c<sala.columnas; c++){
      const idx = r * sala.columnas + c + 1;
      const el = document.createElement('div'); el.className='seat'; el.textContent = idx;
      if (idx % 7 === 0) el.classList.add('booked');
      else el.onclick = () => toggleSeat(el);
      seatMap.appendChild(el);
    }
  }
  selectedSeats = [];
  updateSummary();
}

function toggleSeat(el) {
  if (el.classList.contains('booked')) return;
  const id = el.textContent;
  if (el.classList.contains('selected')) {
    el.classList.remove('selected'); selectedSeats = selectedSeats.filter(s => s !== id);
  } else { el.classList.add('selected'); selectedSeats.push(id); }
  updateSummary();
}

function updateSummary() {
  const movieSelect = document.getElementById('movieSelect');
  const movieId = movieSelect ? movieSelect.value || movies[0].id : movies[0].id;
  const movie = movies.find(m => m.id == movieId);
  const sala = salas.find(s => s.id === movie.salaId);
  document.getElementById('resMovie').textContent = movie.title;
  document.getElementById('resSala').innerHTML = `${sala.icono} ${sala.nombre}`;
  document.getElementById('resTime').textContent = (document.getElementById('dateSelect').value || '') + ' • ' + (document.getElementById('timeSelect').value || '');
  document.getElementById('resSeats').textContent = selectedSeats.length ? selectedSeats.join(', ') : '—';
  document.getElementById('resTotal').textContent = '$' + (selectedSeats.length * sala.precio).toLocaleString();
}

function confirmPurchase() {
  const name = document.getElementById('buyerName').value.trim();
  const phone = document.getElementById('buyerPhone').value.trim();
  if (!name || !phone) { alert('Por favor completa tu nombre y teléfono.'); return; }
  if (selectedSeats.length === 0) { alert('Selecciona al menos un asiento.'); return; }
  const movieSelect = document.getElementById('movieSelect');
  const movieId = movieSelect ? movieSelect.value || movies[0].id : movies[0].id;
  const movie = movies.find(m => m.id == movieId);
  const sala = salas.find(s => s.id === movie.salaId);
  const total = selectedSeats.length * sala.precio;
  alert(`¡Compra exitosa! 🎉\n\nPelícula: ${movie.title}\nSala: ${sala.nombre}\nAsientos: ${selectedSeats.join(', ')}\nTotal: $${total.toLocaleString()}\n\nTe esperamos, ${name}!`);
  selectedSeats = []; renderSeatMap();
  document.getElementById('buyerName').value = ''; document.getElementById('buyerPhone').value = ''; updateSummary();
}

// ========================================
// MODAL Y NAVEGACIÓN (TRAILER, PRE-RESERVA, ETC.)
// ========================================
function openTrailerByIndex(i) {
  const movie = movies[i];
  const sala = salas.find(s => s.id === movie.salaId);
  const modal = document.getElementById('modalBackdrop');
  const body = document.getElementById('modalBody');
  body.innerHTML = `
    <button class="close" onclick="closeModal()">✕</button>
    <h3 style="margin-bottom:16px;color:var(--gold)">Trailer — ${movie.title}</h3>
    <div class="movie-grid">
      <div class="trailer" style="background-image:url('${movie.poster}')">
        <div style="background:rgba(0,0,0,0.7);width:100%;height:100%;display:flex;align-items:center;justify-content:center;font-size:48px">▶️</div>
      </div>
      <div>
        <h4 style="margin-bottom:8px">${movie.title}</h4>
        <div style="color:var(--muted);margin-bottom:12px">${movie.duration} • ${movie.rating}</div>
        <div style="display:flex;align-items:center;gap:8px;margin-bottom:12px">
          <span style="font-size:20px">${sala.icono}</span>
          <span style="color:var(--gold);font-weight:600">${sala.nombre}</span>
          <span style="color:var(--muted)">• $${sala.precio.toLocaleString()}</span>
        </div>
        <p style="color:var(--muted);line-height:1.6">${movie.synopsis}</p>
        <button class="btn primary" onclick="closeModal();preReserveByIndex(${i})" style="margin-top:16px;width:100%">Reservar ahora</button>
      </div>
    </div>
  `;
  modal.style.display = 'flex';
}

function preReserveByIndex(i) {
  const m = movies[i];
  document.getElementById('salaSelect').value = m.salaId;
  updateMovieOptions();
  setTimeout(() => {
    document.getElementById('movieSelect').value = m.id;
    updateDateOptions();
    scrollToSection('reservas');
  }, 100);
}

function closeModal() {
  document.getElementById('modalBackdrop').style.display = 'none';
}

function scrollToSection(id) {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior:'smooth', block:'start' });
}

function openInscription() { scrollToSection('inscripcion'); }

function submitInscription(e) {
  e.preventDefault();
  const name = document.getElementById('insName').value.trim();
  const email = document.getElementById('insEmail').value.trim();
  if (!name || !email) { alert('Completa todos los campos'); return; }
  alert(`¡Bienvenido al Club Cinema Norte, ${name}! 🎬\n\nRecibirás ofertas exclusivas en ${email}`);
  document.getElementById('inscriptionForm').reset();
}

function verCarteleraSala(salaId) {
  document.getElementById('salaSelect').value = salaId;
  updateMovieOptions();
  scrollToSection('reservas');
}

function verPelicula(movieId) {
  const idx = movies.findIndex(m => m.id === movieId);
  if (idx >= 0) openTrailerByIndex(idx);
}

// ========================================
// ILUSTRES DATA + RENDER + MODAL UNIFORME
// ========================================
const ilustres = [
  { nombre:"Francisco Antonio Cano", descripcion:"Artista plástico de renombre, considerado uno de los referentes del arte antioqueño.", foto:"assets/ilustres/francisco_cano.png" },
  { nombre:"Epifanio Mejía", descripcion:"Poeta y escritor, autor del himno de Antioquia y figura emblemática de la literatura regional.", foto:"assets/ilustres/epifanio_mejia.png" },
  { nombre:"Padre Marianito", descripcion:"Presbítero beatificado en el año 2000 por su vida espiritual y servicio comunitario.", foto:"assets/ilustres/marianito.png" },
  { nombre:"Benjamín de la Calle", descripcion:"Fotógrafo reconocido nacional e internacionalmente por el valor documental de su obra.", foto:"assets/ilustres/benjamin_calle.png" },
  { nombre:"Rubén Piedrahíta Arango", descripcion:"Vicealmirante de la República y Ministro de Obras Públicas.", foto:"assets/ilustres/ruben_piedrahita.png" },
  { nombre:"Solina Gallego Fernández", descripcion:"Fundadora de importantes instituciones sociales como Carla Cristina y Ximena Rico.", foto:"assets/ilustres/solina_gallego.png" }
];

function renderIlustres() {
  const grid = document.getElementById('ilustresGrid');
  if (!grid) return;
  grid.innerHTML = '';
  ilustres.forEach((ilu, index) => {
    const card = document.createElement('div'); card.className = 'ilustre-card';
    card.innerHTML = `
      <div class="ilustre-photo" style="background-image:url('${ilu.foto}')"></div>
      <div class="ilustre-content">
        <h4>${ilu.nombre}</h4>
        <p>${ilu.descripcion}</p>
        <button class="ilustre-more" onclick="openIlustre(${index})">Ver más</button>
      </div>
    `;
    grid.appendChild(card);
  });
}

// Modal premium uniforme para todos los ilustres
function openIlustre(index) {
  const ilu = ilustres[index];
  const modal = document.getElementById("modalBackdrop");
  const body = document.getElementById("modalBody");
  body.innerHTML = `
    <button class="close" onclick="closeModal()">✕</button>
    <h3 style="margin-bottom:16px;color:var(--gold)">${ilu.nombre}</h3>
    <div class="movie-grid">
      <div class="trailer" style="background-image:url('${ilu.foto}');height:420px;border-radius:12px"></div>
      <div>
        <p style="color:var(--muted);line-height:1.6;font-size:15px">${ilu.descripcion}</p>
      </div>
    </div>
  `;
  modal.style.display = "flex";
}

// ========================================
// INICIALIZACIÓN (único load listener)
// ========================================
window.addEventListener('load', () => {
  renderIlustres();
  renderMovies();
  renderSalasSection();
  populateSalaSelect();
  updateMovieOptions();

  // Hero reveal animation
  const hero = document.getElementById('heroTitle');
  if (hero) {
    const text = hero.textContent;
    hero.textContent = '';
    const wrapper = document.createElement('span'); wrapper.className = 'reveal-letters';
    for (let i=0;i<text.length;i++){ const sp=document.createElement('span'); sp.textContent = text[i]===' ' ? '\u00A0' : text[i]; wrapper.appendChild(sp); }
    hero.appendChild(wrapper);
    Array.from(wrapper.children).forEach((ch, idx) => {
      setTimeout(()=>{ ch.style.transition='transform 420ms cubic-bezier(.2,.9,.3,1), opacity 420ms'; ch.style.transform='translateY(0)'; ch.style.opacity=1; }, 300 + idx*40);
    });
  }
});

// Cerrar modal con ESC
window.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeModal(); });
