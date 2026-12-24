/* Factoría Lab · Herramientas digitales · utilidades comunes y acceso por usuario y permisos
   AVISO: el acceso se comprueba en el navegador (ver js/hz-usuarios.js). Sirve para la demo,
   no es una protección real. En producción, el acceso debe validarse en un servidor. */
(() => {

  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const eur = (n, dec = 0) => (Number(n) || 0).toLocaleString('es-ES', { style: 'currency', currency: 'EUR', minimumFractionDigits: dec, maximumFractionDigits: dec, useGrouping: 'always' });
  const leer = (k, d) => { try { const v = JSON.parse((localStorage.getItem(k) || 'null').replace(/Esca\u00f1o 0/g, 'Clic')); return v == null ? d : v; } catch (e) { return d; } };
  const guardar = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };
  const MES = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'];
  const fecha = s => { if (!s) return '—'; const d = new Date(String(s).slice(0, 10) + 'T12:00:00'); return isNaN(d) ? esc(s) : `${d.getDate()} ${MES[d.getMonth()]} ${d.getFullYear()}`; };
  const iso = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  const rel = n => { const d = new Date(); d.setHours(12, 0, 0, 0); d.setDate(d.getDate() + n); return iso(d); };
  const dias = s => Math.round((new Date(String(s).slice(0, 10) + 'T12:00:00') - new Date(iso(new Date()) + 'T12:00:00')) / 864e5);
  const track = (a, b) => window.flTrack && window.flTrack(a, b);

  function toast(t) {
    document.querySelectorAll('.hz-toast').forEach(x => x.remove());
    const el = document.createElement('div'); el.className = 'hz-toast'; el.setAttribute('role', 'status'); el.textContent = t;
    document.body.appendChild(el); setTimeout(() => el.remove(), 2800);
  }
  function descargar(nombre, contenido, tipo = 'text/plain') {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([contenido], { type: tipo + ';charset=utf-8' }));
    a.download = nombre; document.body.appendChild(a); a.click();
    setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 500);
  }
  // CSV con separador ; o , y comillas. Devuelve objetos con cabeceras normalizadas.
  function csv(texto) {
    texto = texto.replace(/^\uFEFF/, '');
    const primera = texto.split(/\r?\n/)[0] || '';
    const sep = (primera.match(/;/g) || []).length >= (primera.match(/,/g) || []).length ? ';' : ',';
    const filas = []; let fila = [], campo = '', q = false;
    for (let i = 0; i < texto.length; i++) {
      const c = texto[i];
      if (q) { if (c === '"') { if (texto[i + 1] === '"') { campo += '"'; i++; } else q = false; } else campo += c; }
      else if (c === '"') q = true;
      else if (c === sep) { fila.push(campo); campo = ''; }
      else if (c === '\n' || c === '\r') { if (c === '\r' && texto[i + 1] === '\n') i++; fila.push(campo); filas.push(fila); fila = []; campo = ''; }
      else campo += c;
    }
    if (campo || fila.length) { fila.push(campo); filas.push(fila); }
    const limpio = s => s.trim().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '_').replace(/^_|_$/g, '');
    const cab = (filas.shift() || []).map(limpio);
    return filas.filter(f => f.some(x => x.trim())).map(f => Object.fromEntries(cab.map((h, i) => [h, (f[i] ?? '').trim()])));
  }
  const num = s => { if (typeof s === 'number') return s; s = String(s ?? '').replace(/[€\s]/g, ''); if (/,\d{1,2}$/.test(s)) s = s.replace(/\./g, '').replace(',', '.'); else s = s.replace(/,/g, ''); const n = parseFloat(s); return isNaN(n) ? 0 : n; };
  const fechaIso = s => { s = String(s || '').trim(); let m = s.match(/^(\d{1,2})[\/.-](\d{1,2})[\/.-](\d{4})$/); if (m) return `${m[3]}-${m[2].padStart(2, '0')}-${m[1].padStart(2, '0')}`; m = s.match(/^\d{4}-\d{2}-\d{2}/); return m ? m[0] : ''; };

  const OTRAS = [['facturacero', 'Factura Cero'], ['subvenciona', 'Subvenciona'], ['letrapequena', 'Letra Pequeña'], ['aldia', 'Al Día'], ['ensayo', 'Ensayo'], ['transgestion', 'Transgestión'], ['escano', 'Clic'], ['noventa', 'Noventa']];


  /* Pantalla de acceso. opts: { id, root, badge, titulo (HTML), lead, feats: [[b, texto]], abrir() }
     Cada persona entra con su usuario y solo ve las herramientas que tiene permitidas.
     Los usuarios se gestionan en Admin › Herramientas (js/hz-usuarios.js). Prototipo: la
     comprobación ocurre en este navegador, no es un control de acceso real. */
  function gate(opts) {
    const root = opts.root, U = window.HzU;
    let fallos = 0;
    const MSG = { clave: 'Usuario o contraseña incorrectos.', desconocido: 'Usuario o contraseña incorrectos.' };
    const preUser = new URLSearchParams(location.search).get('usuario') || window.HZ_USUARIO || '';
    let conUsuario = !!preUser; // fase piloto: se entra solo con la contraseña común, salvo enlace con usuario
    const otras = (u) => OTRAS.filter(([f]) => f !== opts.id && (!u || u.permisos.includes(f)));
    function aviso(u, motivo) {
      const mias = otras(u);
      if (motivo === 'caducado') return `<h2>Tu acceso ha terminado</h2><p>El acceso de <b>${esc(u.nombre || u.usuario)}</b> terminó el ${esc(U.fecha(u.hasta))}. Escríbenos y lo renovamos.</p>`;
      if (motivo === 'inactivo') return `<h2>Cuenta desactivada</h2><p>La cuenta de <b>${esc(u.nombre || u.usuario)}</b> está desactivada. Si crees que es un error, escríbenos.</p>`;
      const n = (OTRAS.find(([f]) => f === opts.id) || [0, ''])[1];
      return `<h2>${esc(n)} no está en tu plan</h2><p>Has entrado como <b>${esc(u.nombre || u.usuario)}</b>, pero tu cuenta no incluye ${esc(n)}.</p>
        ${mias.length ? `<p class="hz-k" style="margin-top:14px">Tus herramientas</p><div class="hz-otras">${mias.map(([f, nn]) => `<a href="${f}.html">${nn}</a>`).join('')}</div>` : ''}`;
    }
    function pintar(bloqueo) {
      root.className = 'hz-gate';
      const u = bloqueo && bloqueo.u;
      root.innerHTML = `
        <div class="hz-gate-in">
          <div class="hz-pitch">
            <span class="hz-badge"><i aria-hidden="true"></i>${esc(opts.badge)}</span>
            <h1>${opts.titulo}</h1>
            <p class="lead">${esc(opts.lead)}</p>
            <ul class="hz-feats">${opts.feats.map(([b, t]) => `<li><b>${esc(b)}</b>${esc(t)}</li>`).join('')}</ul>
          </div>
          ${u ? `<div class="hz-card hz-aviso">
            <p class="hz-k">Acceso restringido</p>
            ${aviso(u, bloqueo.motivo)}
            <a class="btn full" href="contacto.html">Pedir acceso</a>
            <button type="button" class="linkbtn" data-otro>Entrar con otro usuario</button>
          </div>` : `<form class="hz-card" novalidate>
            <p class="hz-k">Acceso restringido</p>
            <h2>Entrar</h2>
            <p class="small muted" style="margin:0">Versión de demostración.</p>
            <div class="hz-conusuario" ${conUsuario ? '' : 'hidden'}><label for="hz-user">Usuario</label>
            <input id="hz-user" type="text" autocomplete="username" autocapitalize="off" spellcheck="false"></div>
            <label for="hz-pass">Contraseña${conUsuario ? '' : ' de acceso'}</label>
            <input id="hz-pass" type="password" autocomplete="current-password" required>
            <p class="hz-err" id="hz-err" aria-live="polite"></p>
            <button class="btn full" type="submit">Entrar</button>
            <button type="button" class="linkbtn hz-modo" data-modo>${conUsuario ? 'Entrar solo con la contraseña' : '¿Tienes usuario propio? Entra con él'}</button>
            <p class="hz-note">¿Quieres probarla en tu empresa? <a href="contacto.html" style="color:var(--hz)">Pide acceso</a>.</p>
            <div class="hz-otras" aria-label="Otras herramientas">${otras().map(([f, n]) => `<a href="${f}.html">${n}</a>`).join('')}<a href="herramientas.html">Ver todas</a></div>
          </form>`}
        </div>`;
      const otro = root.querySelector('[data-otro]');
      if (otro) { otro.addEventListener('click', () => { U.salir(); pintar(); }); return; }
      const f = root.querySelector('form'), us = f.querySelector('#hz-user'), inp = f.querySelector('#hz-pass'), err = f.querySelector('#hz-err');
      f.querySelector('[data-modo]').addEventListener('click', () => { conUsuario = !conUsuario; pintar(); });
      if (preUser && !us.value) us.value = preUser;
      setTimeout(() => (conUsuario && !us.value ? us : inp).focus(), 50);
      f.addEventListener('submit', e => {
        e.preventDefault();
        if (fallos >= 5) { err.textContent = 'Demasiados intentos. Recarga la página para volver a probar.'; return; }
        if (!inp.value || (conUsuario && !us.value.trim())) { err.textContent = conUsuario ? 'Escribe tu usuario y tu contraseña.' : 'Escribe la contraseña.'; return; }
        const r = conUsuario ? U.entrar(us.value, inp.value, opts.id) : U.entrarPiloto(inp.value, opts.id);
        if (r.ok) { track('herramienta', opts.id + ' · acceso'); entrar(r.usuario); return; }
        if (r.usuario) { pintar({ u: r.usuario, motivo: r.motivo }); return; }
        fallos++; err.textContent = conUsuario ? (MSG[r.motivo] || 'No se ha podido entrar.') : 'Contraseña incorrecta.'; inp.value = '';
        f.classList.remove('hz-shake'); void f.offsetWidth; f.classList.add('hz-shake'); inp.focus();
      });
    }
    function entrar(u) {
      if (opts.id === 'transgestion' && u.rolTg) { try { localStorage.setItem('fl-tg-rol', u.rolTg); } catch (e) {} }
      root.className = 'hz-app'; root.innerHTML = ''; opts.abrir(salir); window.scrollTo(0, 0);
      const s = root.querySelector('[data-salir]');
      if (s && !root.querySelector('.hz-todo')) s.insertAdjacentHTML('beforebegin', `<span class="hz-quien" title="${esc(u.usuario)}">${esc(u.nombre || u.usuario)}</span><a class="hz-todo" href="herramientas.html">Mis herramientas</a>`);
    }
    function salir() { U.salir(); pintar(); window.scrollTo(0, 0); }
    if (preUser) { const s0 = U.sesion(); if (s0 && s0.usuario !== U.norm(preUser)) U.salir(); }
    const u = U.sesion();
    if (!u) return pintar();
    if (U.puede(u, opts.id)) { U.anotar(u, opts.id, 'ok'); return entrar(u); }
    const m = U.estado(u) === 'activo' ? 'permiso' : U.estado(u);
    U.anotar(u, opts.id, m); pintar({ u, motivo: m });
  }

  window.Hz = { gate, esc, eur, leer, guardar, fecha, iso, rel, dias, toast, descargar, csv, num, fechaIso, track };
})();
