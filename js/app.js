(function () {
  var COLOR = { gratis: '#15803d', pago: '#d97706', comida: '#dc2626' };
  var ciudadPor = {};
  CIUDADES.forEach(function (c) { ciudadPor[c.id] = c; });

  var mapa = L.map('mapa', { zoomControl: true }).setView([39.6, -75.9], 7);
  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 19,
    attribution: '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
  }).addTo(mapa);

  var capa = L.layerGroup().addTo(mapa);
  var marcadores = {};
  var filtro = 'todas';
  var abierto = null;

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (ch) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch];
    });
  }
  function tipo(a) { return a.c === 0 ? 'gratis' : 'pago'; }
  function costo(a) {
    if (a.c === 0) return 'Gratis';
    if (typeof a.c === 'number') return 'US$' + a.c;
    return a.c.indexOf('US$') === -1 ? 'US$' + a.c : a.c;
  }
  // Rango aproximado en US$ a partir de textos como "~US$30–35" o 15
  function rango(a) {
    if (typeof a.c === 'number') return [a.c, a.c];
    var n = (a.c.match(/\d+/g) || []).map(Number);
    if (!n.length) return [0, 0];
    return [n[0], n[n.length - 1]];
  }

  function popup(nombre, etiqueta, nota) {
    return '<b>' + esc(nombre) + '</b>' + esc(etiqueta) + (nota ? '<br><span>' + esc(nota) + '</span>' : '');
  }

  function dibujar() {
    capa.clearLayers();
    marcadores = {};
    var dias = DIAS.filter(function (d) {
      return (filtro === 'todas' || d.ciudad === filtro) && (abierto === null || d.id === abierto);
    });
    var puntos = [];
    dias.forEach(function (d) {
      d.act.forEach(function (a, i) {
        var t = tipo(a);
        var m = L.circleMarker(a.ll, { radius: 8, color: '#fff', weight: 2, fillColor: COLOR[t], fillOpacity: 1 })
          .bindPopup(popup(a.n, 'Día ' + d.id + ' · ' + costo(a), a.t));
        m.addTo(capa);
        marcadores[d.id + '-a' + i] = m;
        puntos.push(a.ll);
      });
      d.comer.forEach(function (r, i) {
        var m = L.circleMarker(r.ll, { radius: 7, color: '#fff', weight: 2, fillColor: COLOR.comida, fillOpacity: 1 })
          .bindPopup(popup(r.n + (r.top ? ' ★' : ''), 'Día ' + d.id + ' · ' + r.p, r.pide));
        m.addTo(capa);
        marcadores[d.id + '-r' + i] = m;
        puntos.push(r.ll);
      });
    });
    if (puntos.length) mapa.fitBounds(L.latLngBounds(puntos), { padding: [30, 30], maxZoom: 15 });
  }

  function resumen(d) {
    var gratis = d.act.filter(function (a) { return a.c === 0; }).length;
    var pago = d.act.length - gratis;
    var min = 0, max = 0;
    d.act.forEach(function (a) { var r = rango(a); min += r[0]; max += r[1]; });
    var txt = '<span>' + gratis + ' gratis</span><span>' + pago + ' de pago</span>';
    if (max > 0) txt += '<span>Si haces todo lo de pago: ~US$' + (min === max ? max : min + '–' + max) + '</span>';
    return txt;
  }

  function tarjeta(d) {
    var c = ciudadPor[d.ciudad];
    var el = document.createElement('article');
    el.className = 'dia' + (abierto === d.id ? ' abierto' : '');
    var acts = d.act.map(function (a, i) {
      var t = tipo(a);
      return '<li data-k="' + d.id + '-a' + i + '"><span class="nom">' + esc(a.n) + '</span>' +
        '<span class="etq ' + t + '">' + esc(costo(a)) + '</span>' +
        (a.t ? '<span class="nota">' + esc(a.t) + '</span>' : '') + '</li>';
    }).join('');
    var com = d.comer.map(function (r, i) {
      return '<li data-k="' + d.id + '-r' + i + '"><span class="nom">' + esc(r.n) +
        (r.top ? '<span class="top">★ Top</span>' : '') + '</span>' +
        '<span class="etq comida">' + esc(r.p) + '</span>' +
        '<span class="nota">' + esc(r.pide) + '</span></li>';
    }).join('');
    el.innerHTML =
      '<button type="button" aria-expanded="' + (abierto === d.id) + '">' +
        '<span class="num" style="background:' + c.color + '">Día ' + d.id + ' · ' + esc(c.n) + '</span>' +
        '<h2>' + esc(d.titulo) + '</h2>' +
        '<p class="idea">' + esc(d.idea) + '</p>' +
        '<div class="resumen">' + resumen(d) + '</div>' +
      '</button>' +
      '<div class="cuerpo"><h3>Qué hacer</h3><ul>' + acts + '</ul>' +
      '<h3>Dónde comer</h3><ul>' + com + '</ul></div>';

    el.querySelector('button').addEventListener('click', function () {
      abierto = abierto === d.id ? null : d.id;
      pintar();
    });
    Array.prototype.forEach.call(el.querySelectorAll('li[data-k]'), function (li) {
      li.addEventListener('click', function () {
        var m = marcadores[li.getAttribute('data-k')];
        if (m) { mapa.setView(m.getLatLng(), 16); m.openPopup(); }
      });
    });
    return el;
  }

  function pintar() {
    var lista = document.getElementById('lista');
    lista.innerHTML = '';
    DIAS.filter(function (d) { return filtro === 'todas' || d.ciudad === filtro; })
      .forEach(function (d) { lista.appendChild(tarjeta(d)); });
    dibujar();
  }

  function filtros() {
    var nav = document.getElementById('filtros');
    var opciones = [{ id: 'todas', n: 'Todas' }].concat(CIUDADES);
    nav.innerHTML = '';
    opciones.forEach(function (o) {
      var b = document.createElement('button');
      b.type = 'button';
      b.textContent = o.n;
      if (o.id === filtro) b.className = 'activo';
      b.addEventListener('click', function () {
        filtro = o.id;
        abierto = null;
        filtros();
        pintar();
      });
      nav.appendChild(b);
    });
  }

  filtros();
  pintar();
})();
