/* ══════════════════════════════════════════════
   EL FARO V4 – script.js (standalone, sin CDN)
   ══════════════════════════════════════════════ */

const noticiasInicio = [
    { titulo: "Alza del Diésel", desc: "Transportistas en alerta por nuevos precios de combustibles que impactarán la cadena logística nacional.", cat: "Nacional", color: "#dc3545", url: "noticia-inicio-1.html", img: "https://www.cooperativa.cl/noticias/site/artic/20260326/imag/foto_0000001420260326080102.jpg" },
    { titulo: "Aviso de Tormenta", desc: "Precipitaciones intensas en la zona central de Chile. Autoridades piden precaución en zonas de riesgo.", cat: "Clima", color: "#0d6efd", url: "noticia-inicio-2.html", img: "https://services.meteored.com/img/article/tormentas-electricas-y-lluvias-se-activan-en-el-norte-de-chile-dmc-emite-avisos-y-el-ecmwf-anticipa-inestabilidad-1774878675629_1024.png" },
    { titulo: "Teatro Regional", desc: "Inauguración de la cartelera anual en Rancagua con más de 20 obras programadas para el año.", cat: "Cultura", color: "#6f42c1", url: "noticia-inicio-3.html", img: "https://rancaguacultura.cl/wp-content/uploads/2026/02/4088d3c4-35fa-4d5b-b7fd-cf5b2ec26c96_20260219104413-1200x750.jpeg" }
];

/* ── RELOJ ─────────────────────────────────── */
function actualizarReloj() {
    const ahora = new Date();
    const fecha = ahora.toLocaleDateString('es-ES', { weekday:'long', year:'numeric', month:'long', day:'numeric' });
    const hora  = ahora.toLocaleTimeString('es-ES', { hour:'2-digit', minute:'2-digit', second:'2-digit' });
    const el = document.getElementById('reloj');
    if (el) el.textContent = fecha + '  |  ' + hora;
}
setInterval(actualizarReloj, 1000);

/* ── CONTADOR ──────────────────────────────── */
function actualizarContador() {
    const total = document.querySelectorAll('.article-card, .article-featured').length;
    const el = document.getElementById('contador-total');
    if (el) el.textContent = 'Total de artículos: ' + total;
}

/* ── ARTÍCULO DESTACADO (REQ 4) ────────────── */
function cargarNoticiasBase() {
    const destEl = document.getElementById('articulo-destacado');
    const secEl  = document.getElementById('contenedor-articulos');
    if (!destEl || !secEl) return;

    // Primera noticia: DESTACADA (grande, horizontal)
    const d = noticiasInicio[0];
    destEl.innerHTML = `
      <div class="card article-featured">
        <div class="row" style="margin:0; flex-wrap:wrap;">
          <div class="col-md-6" style="padding:0;">
            <img src="${d.img}" alt="${d.titulo}" style="width:100%;height:100%;min-height:220px;object-fit:cover;display:block;">
          </div>
          <div class="col-md-6 d-flex align-items-center">
            <div class="card-body" style="padding:1.5rem;">
              <span class="badge-cat" style="background:${d.color};">${d.cat}</span>
              <h2 class="featured-title" style="margin-top:8px;">${d.titulo}</h2>
              <p class="featured-desc">${d.desc}</p>
              <a href="${d.url}" class="btn-navy" style="margin-top:10px; display:inline-block;">Leer noticia &rarr;</a>
            </div>
          </div>
        </div>
      </div>`;

    // Resto: artículos SECUNDARIOS más chicos (REQ 5)
    secEl.innerHTML = '';
    noticiasInicio.slice(1).forEach(function(n) {
        const col = document.createElement('div');
        col.className = 'col-md-6';
        col.innerHTML = `
          <div class="card article-card">
            <div class="card-body">
              <span class="badge-cat" style="background:${n.color};">${n.cat}</span>
              <h5 class="article-title" style="margin-top:6px;">${n.titulo}</h5>
              <p class="article-body">${n.desc}</p>
              <a href="${n.url}" class="btn-link-gold">Leer noticia &rarr;</a>
            </div>
          </div>`;
        secEl.appendChild(col);
    });

    actualizarContador();
}

/* ── PUBLICAR ARTÍCULO ─────────────────────── */
function agregarArticulo() {
    const titulo = document.getElementById('titulo-articulo').value;
    const desc   = document.getElementById('descripcion-articulo').value;
    const cat    = document.getElementById('cat-articulo') ? document.getElementById('cat-articulo').value : 'Nuevo';
    const secEl  = document.getElementById('contenedor-articulos');

    if (!titulo.trim() || !desc.trim()) { alert('Por favor, completa los campos requeridos.'); return; }

    const col = document.createElement('div');
    col.className = 'col-md-6';
    col.innerHTML = `
      <div class="card article-card">
        <div class="card-body">
          <span class="badge-cat" style="background:#6c757d;">${cat}</span>
          <h5 class="article-title" style="margin-top:6px;">${titulo}</h5>
          <p class="article-body">${desc}</p>
          <span class="btn-link-gold">Nuevo artículo</span>
        </div>
      </div>`;
    if (secEl) secEl.prepend(col);

    actualizarContador();
    document.getElementById('titulo-articulo').value = '';
    document.getElementById('descripcion-articulo').value = '';
}

/* ── CONTACTO ──────────────────────────────── */
function enviarContacto() {
    const nombre  = document.getElementById('nombre-contacto').value;
    const mensaje = document.getElementById('mensaje-contacto').value;
    if (nombre.trim() && mensaje.trim()) {
        alert('¡Gracias ' + nombre + '! Tu mensaje ha sido enviado correctamente.');
        document.getElementById('nombre-contacto').value = '';
        document.getElementById('mensaje-contacto').value = '';
        var em = document.getElementById('email-contacto');
        if (em) em.value = '';
    } else {
        alert('Por favor, completa todos los campos de contacto.');
    }
}

/* ── INIT ──────────────────────────────────── */
window.onload = function() {
    actualizarReloj();
    cargarNoticiasBase();
};
