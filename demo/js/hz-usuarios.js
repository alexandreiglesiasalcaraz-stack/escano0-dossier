// Factoría Lab · Usuarios y permisos de las herramientas (prototipo)
// IMPORTANTE: igual que el resto del admin, esto se guarda y se comprueba en el navegador
// (localStorage). Sirve para diseñar el modelo de cuentas y permisos y para enseñarlo, pero
// NO es un control de acceso real: quien abra las herramientas desde otro navegador no verá
// estos usuarios, y alguien con conocimientos puede saltarse la comprobación. Para venderlas
// hace falta un servidor con cuentas (ver README, «Usuarios y permisos»).
(function () {
  const KEY = 'fl-hz-usuarios', SES = 'fl-hz-sesion';
  const HERR = [
    { id: 'facturacero', n: 'Factura Cero', c: 'fc' },
    { id: 'subvenciona', n: 'Subvenciona', c: 'sv' },
    { id: 'letrapequena', n: 'Letra Pequeña', c: 'lp' },
    { id: 'aldia', n: 'Al Día', c: 'ad' },
    { id: 'ensayo', n: 'Ensayo', c: 'en' },
    { id: 'transgestion', n: 'Transgestión', c: 'tg' },
    { id: 'escano', n: 'Clic', c: 'e0' },
    { id: 'noventa', n: 'Noventa', c: 'nv' },
  ];
  const PACKS = {
    'Pack Básico': ['aldia', 'letrapequena', 'subvenciona'],
    'Pack Empresa': ['facturacero', 'subvenciona', 'letrapequena', 'aldia', 'ensayo'],
    'Pack Asesoría': ['subvenciona', 'letrapequena', 'aldia', 'transgestion'],
    'Pack Tercer Sector': ['escano', 'subvenciona', 'aldia'],
    'Todas': HERR.map(h => h.id),
  };
  // Modalidades de pago (días de acceso de cada periodo). Mensual: permanencia de 12 meses.
  const MODOS = { Demo: 90, Mensual: 365, Trimestral: 92, Anual: 365 };

  // SHA-256 en JavaScript puro: funciona también sin HTTPS (sin crypto.subtle)
  const sha = t => {
    const K = [0x428a2f98,0x71374491,0xb5c0fbcf,0xe9b5dba5,0x3956c25b,0x59f111f1,0x923f82a4,0xab1c5ed5,0xd807aa98,0x12835b01,0x243185be,0x550c7dc3,0x72be5d74,0x80deb1fe,0x9bdc06a7,0xc19bf174,0xe49b69c1,0xefbe4786,0x0fc19dc6,0x240ca1cc,0x2de92c6f,0x4a7484aa,0x5cb0a9dc,0x76f988da,0x983e5152,0xa831c66d,0xb00327c8,0xbf597fc7,0xc6e00bf3,0xd5a79147,0x06ca6351,0x14292967,0x27b70a85,0x2e1b2138,0x4d2c6dfc,0x53380d13,0x650a7354,0x766a0abb,0x81c2c92e,0x92722c85,0xa2bfe8a1,0xa81a664b,0xc24b8b70,0xc76c51a3,0xd192e819,0xd6990624,0xf40e3585,0x106aa070,0x19a4c116,0x1e376c08,0x2748774c,0x34b0bcb5,0x391c0cb3,0x4ed8aa4a,0x5b9cca4f,0x682e6ff3,0x748f82ee,0x78a5636f,0x84c87814,0x8cc70208,0x90befffa,0xa4506ceb,0xbef9a3f7,0xc67178f2];
    const b = [...new TextEncoder().encode(t)], l = b.length * 8;
    b.push(0x80); while (b.length % 64 !== 56) b.push(0);
    for (let i = 7; i >= 0; i--) b.push(i > 3 ? 0 : (l >>> (i * 8)) & 255);
    let H = [0x6a09e667,0xbb67ae85,0x3c6ef372,0xa54ff53a,0x510e527f,0x9b05688c,0x1f83d9ab,0x5be0cd19];
    const r = (x, n) => (x >>> n) | (x << (32 - n));
    for (let o = 0; o < b.length; o += 64) {
      const w = [];
      for (let i = 0; i < 64; i++) {
        if (i < 16) w[i] = (b[o + i * 4] << 24) | (b[o + i * 4 + 1] << 16) | (b[o + i * 4 + 2] << 8) | b[o + i * 4 + 3];
        else { const s0 = r(w[i - 15], 7) ^ r(w[i - 15], 18) ^ (w[i - 15] >>> 3), s1 = r(w[i - 2], 17) ^ r(w[i - 2], 19) ^ (w[i - 2] >>> 10); w[i] = (w[i - 16] + s0 + w[i - 7] + s1) | 0; }
      }
      let [a, bb, c, d, e, f, g, h] = H;
      for (let i = 0; i < 64; i++) {
        const t1 = (h + (r(e, 6) ^ r(e, 11) ^ r(e, 25)) + ((e & f) ^ (~e & g)) + K[i] + w[i]) | 0;
        const t2 = ((r(a, 2) ^ r(a, 13) ^ r(a, 22)) + ((a & bb) ^ (a & c) ^ (bb & c))) | 0;
        h = g; g = f; f = e; e = (d + t1) | 0; d = c; c = bb; bb = a; a = (t1 + t2) | 0;
      }
      H = H.map((x, i) => (x + [a, bb, c, d, e, f, g, h][i]) | 0);
    }
    return H.map(x => (x >>> 0).toString(16).padStart(8, '0')).join('');
  };
  const rid = () => Math.random().toString(36).slice(2, 10);
  const hoy = () => new Date().toISOString().slice(0, 10);
  const mas = (d, n) => { const x = new Date(d + 'T12:00:00'); x.setDate(x.getDate() + n); return x.toISOString().slice(0, 10); };
  const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const fecha = s => s ? new Date(s.length > 10 ? s : s + 'T12:00:00').toLocaleDateString('es-ES', { day: 'numeric', month: 'short', year: 'numeric' }) : '—';
  const hora = s => s ? new Date(s).toLocaleString('es-ES', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' }) : '—';
  const norm = s => String(s || '').trim().toLowerCase();
  const hashClave = (sal, clave) => sha(sal + ':' + String(clave).trim());

  function nuevoUsuario(d) {
    const sal = rid() + rid();
    return { id: rid(), nombre: d.nombre || '', empresa: d.empresa || '', usuario: norm(d.usuario), sal, hash: hashClave(sal, d.clave),
      permisos: d.permisos || [], rolTg: d.rolTg || 'empresa', e0rol: d.e0rol || 'junta', e0id: d.e0id || '', plan: d.plan || 'Personalizado', modo: d.modo || 'Mensual',
      hasta: d.hasta || mas(hoy(), MODOS[d.modo || 'Mensual']), activo: d.activo !== false, notas: d.notas || '',
      creado: new Date().toISOString(), ultimo: null, accesos: 0, ejemplo: !!d.ejemplo };
  }
  const socia = () => nuevoUsuario({ nombre: 'Alex Sanz', empresa: 'Colectivo Barrio Vivo · socio', usuario: 'alex', clave: '000', permisos: ['escano'], plan: 'Socia de una entidad', modo: 'Anual', hasta: mas(hoy(), 365), e0rol: 'socia', e0id: 's3', notas: 'Entra en Clic como socio, sin la gestión de la junta.', ejemplo: true });
  const tesorero = () => nuevoUsuario({ nombre: 'Omar Haddad', empresa: 'Colectivo Barrio Vivo · tesorería', usuario: 'omar@barriovivo.example', clave: 'tesoreria2027', permisos: ['escano'], plan: 'Socia de una entidad', modo: 'Anual', hasta: mas(hoy(), 365), e0rol: 'tesoreria', e0id: 's4', notas: 'Entra en Clic con el rol de tesorería.', ejemplo: true });
  function semilla() {
    const h = hoy();
    const u = [
      nuevoUsuario({ nombre: 'Demo Factoría Lab', empresa: 'Factoría Lab', usuario: 'demo', clave: rid(), permisos: PACKS.Todas, rolTg: 'empresa', plan: 'Todas', modo: 'Demo', hasta: mas(h, 90), notas: 'Usuario para enseñar las herramientas en reuniones.', ejemplo: true }),
      nuevoUsuario({ nombre: 'Marta Ribera', empresa: 'Rótulos Ribera, S. L.', usuario: 'marta@rotulosribera.example', clave: 'ribera2027', permisos: PACKS['Pack Empresa'], plan: 'Pack Empresa', modo: 'Anual', hasta: mas(h, 340), ejemplo: true }),
      nuevoUsuario({ nombre: 'Andrés Llorente', empresa: 'Transportes Llorente', usuario: 'trafico@llorente.example', clave: 'llorente2027', permisos: ['transgestion'], rolTg: 'empresa', plan: 'Personalizado', modo: 'Mensual', hasta: mas(h, 12), ejemplo: true }),
      nuevoUsuario({ nombre: 'Lucía Pardo', empresa: 'Gestoría Pardo', usuario: 'lucia@gestoriapardo.example', clave: 'pardo2027', permisos: PACKS['Pack Asesoría'], rolTg: 'gestoria', plan: 'Pack Asesoría', modo: 'Trimestral', hasta: mas(h, 70), ejemplo: true }),
      nuevoUsuario({ nombre: 'Marta Rey', empresa: 'Colectivo Barrio Vivo', usuario: 'coordinacion@barriovivo.example', clave: 'barriovivo2027', permisos: ['escano', 'subvenciona', 'aldia'], plan: 'Pack Tercer Sector', modo: 'Anual', hasta: mas(h, 300), ejemplo: true }),
      nuevoUsuario({ nombre: 'Horno Alba', empresa: 'Horno Alba', usuario: 'hola@hornoalba.example', clave: 'alba2027', permisos: ['ensayo'], plan: 'Personalizado', modo: 'Trimestral', hasta: mas(h, -3), notas: 'Ensayo puntual terminado. Proponer Ensayo continuo.', ejemplo: true }),
      socia(),
      tesorero(),
    ];
    u[1].ultimo = new Date(Date.now() - 864e5 * 1.2).toISOString(); u[1].accesos = 38;
    u[2].ultimo = new Date(Date.now() - 864e5 * 4).toISOString(); u[2].accesos = 11;
    u[3].ultimo = new Date(Date.now() - 36e5 * 5).toISOString(); u[3].accesos = 64;
    u[4].ultimo = new Date(Date.now() - 864e5 * 6).toISOString(); u[4].accesos = 9;
    const reg = [
      [3, u[3].usuario, 'transgestion', 'ok'], [5, u[3].usuario, 'aldia', 'ok'], [26, u[1].usuario, 'facturacero', 'ok'], [30, u[1].usuario, 'ensayo', 'ok'],
      [52, u[1].usuario, 'transgestion', 'permiso'], [96, u[2].usuario, 'transgestion', 'ok'], [100, u[2].usuario, 'transgestion', 'clave'], [140, u[4].usuario, 'ensayo', 'ok'],
      [20, u[4].usuario, 'ensayo', 'caducado'],
    ].map(([hAtras, us, he, r]) => ({ f: new Date(Date.now() - hAtras * 36e5).toISOString(), u: us, h: he, r })).sort((a, b) => b.f.localeCompare(a.f));
    return { v: 5, usuarios: u, registro: reg };
  }
  function leer() {
    let d = null; try { d = JSON.parse((localStorage.getItem(KEY) || 'null').replace(/Esca\u00f1o 0/g, 'Clic')); } catch (e) {}
    if (!d || !Array.isArray(d.usuarios)) { d = semilla(); guardar(d); }
    if ((d.v || 1) < 2) { // llega Clic: «Todas» la incluye y se añade la asociación de ejemplo
      d.usuarios.forEach(u => { if (u.plan === 'Todas' && !u.permisos.includes('escano')) u.permisos.push('escano'); });
      if (!d.usuarios.some(u => u.usuario === 'coordinacion@barriovivo.example')) d.usuarios.push(nuevoUsuario({ nombre: 'Marta Rey', empresa: 'Colectivo Barrio Vivo', usuario: 'coordinacion@barriovivo.example', clave: 'barriovivo2027', permisos: ['escano', 'subvenciona', 'aldia'], plan: 'Pack Tercer Sector', modo: 'Anual', hasta: mas(hoy(), 300), ejemplo: true }));
      d.v = 2; guardar(d);
    }
    if (d.v < 3) { // tarifas 2027: sin acceso puntual ni Pack Asistido
      d.usuarios.forEach(u => { if (u.modo === 'Puntual') u.modo = 'Trimestral'; if (u.plan === 'Pack Asistido') u.plan = 'Pack Empresa'; });
      d.v = 3; guardar(d);
    }
    if (d.v < 4) { // Clic: socia de ejemplo que entra sin permisos de junta
            if (!d.usuarios.some(u => u.usuario === 'omar@barriovivo.example')) d.usuarios.push(tesorero());
      d.v = 4; guardar(d);
    }
    if (d.v < 5) { // el socio de ejemplo pasa a ser «alex» con la contraseña 000
      d.usuarios = d.usuarios.filter(u => u.usuario !== 'iker@barriovivo.example');
      if (!d.usuarios.some(u => u.usuario === 'alex')) d.usuarios.push(socia());
      d.v = 5; guardar(d);
    }
    return d;
  }
  function guardar(d) { try { localStorage.setItem(KEY, JSON.stringify(d)); } catch (e) {} }
  function registrar(d, u, h, r) { d.registro.unshift({ f: new Date().toISOString(), u, h, r }); d.registro = d.registro.slice(0, 300); }
  const estado = u => !u.activo ? 'inactivo' : (u.hasta && u.hasta < hoy()) ? 'caducado' : 'activo';

  // ---- Para las herramientas ----
  function sesion() {
    let id = null; try { id = sessionStorage.getItem(SES); } catch (e) {}
    if (!id) return null;
    return leer().usuarios.find(u => u.id === id) || null;
  }
  // Devuelve { ok, motivo, usuario }
  function entrar(usuario, clave, herr) {
    const d = leer(), u = d.usuarios.find(x => x.usuario === norm(usuario));
    let r;
    if (!u || u.hash !== hashClave(u.sal, clave)) r = u ? 'clave' : 'desconocido';
    else if (estado(u) !== 'activo') r = estado(u);
    else if (!u.permisos.includes(herr)) r = 'permiso';
    else r = 'ok';
    registrar(d, u ? u.usuario : norm(usuario), herr, r);
    if (u && r !== 'clave') { try { sessionStorage.setItem(SES, u.id); } catch (e) {} }
    if (r === 'ok') { u.ultimo = new Date().toISOString(); u.accesos = (u.accesos || 0) + 1; }
    guardar(d);
    return { ok: r === 'ok', motivo: r, usuario: r === 'clave' || r === 'desconocido' ? null : u };
  }
  // Acceso de la fase piloto: desactivado en esta copia. Entra como el usuario «demo», con todas las herramientas.
  const PILOTO = '-';
  function entrarPiloto(clave, herr) {
    if (sha(String(clave).trim()) !== PILOTO) { const d = leer(); registrar(d, 'contraseña común', herr, 'clave'); guardar(d); return { ok: false, motivo: 'clave' }; }
    const d = leer(); let u = d.usuarios.find(x => x.usuario === 'demo');
    if (!u) { u = nuevoUsuario({ nombre: 'Demo Factoría Lab', empresa: 'Factoría Lab', usuario: 'demo', clave: rid(), permisos: HERR.map(h => h.id), plan: 'Todas', modo: 'Demo' }); d.usuarios.unshift(u); }
    HERR.forEach(h => { if (!u.permisos.includes(h.id)) u.permisos.push(h.id); });
    u.activo = true; if (u.hasta < hoy()) u.hasta = mas(hoy(), 90);
    registrar(d, 'contraseña común', herr, 'ok'); u.ultimo = new Date().toISOString(); u.accesos = (u.accesos || 0) + 1; guardar(d);
    try { sessionStorage.setItem(SES, u.id); } catch (e) {}
    return { ok: true, motivo: 'ok', usuario: u };
  }
  // Comprueba una sesión ya abierta al cambiar de herramienta
  function puede(u, herr) { return !!u && estado(u) === 'activo' && u.permisos.includes(herr); }
  function anotar(u, herr, r) { const d = leer(); const x = d.usuarios.find(y => y.id === u.id); registrar(d, u.usuario, herr, r); if (x && r === 'ok') { x.ultimo = new Date().toISOString(); x.accesos = (x.accesos || 0) + 1; } guardar(d); }
  function salir() { try { sessionStorage.removeItem(SES); } catch (e) {} }

  window.HzU = { entrarPiloto, HERR, PACKS, MODOS, leer, guardar, sesion, entrar, puede, anotar, salir, estado, nuevoUsuario, hashClave, rid, mas, hoy, esc, fecha, hora, norm };
})();
