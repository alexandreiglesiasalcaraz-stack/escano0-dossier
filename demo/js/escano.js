/* Factoría Lab · Escaño 0 (versión de demostración)
   Gestión y participación para asociaciones, colectivos y ONG: personas, cuotas, avisos,
   actividades, propuestas, votaciones, asamblea y elecciones, más la salud de la asociación
   y la memoria anual. Adaptado del prototipo «Escaño 0 · Para asociaciones y colectivos».
   Todo se guarda en este navegador; los datos son ficticios. */
(() => {
  const root = document.getElementById('e0');
  if (!root || !window.Hz) return;
  const { esc, eur, leer, guardar, fecha, rel, dias, toast, descargar, csv } = Hz;
  const K = 'fl-e0-datos';

  const TIPOS = { sino: 'Sí / No / Abstención', multiple: 'Varias opciones', preferencia: 'Por orden de preferencia' };
  const MAYORIAS = { simple: 'Mayoría simple', absoluta: 'Mayoría absoluta', dostercios: 'Dos tercios' };
  const TC = { general: 'General', reducida: 'Reducida', exenta: 'Exenta' };

  // ---------- Asociación de ejemplo (ficticia) ----------
  function ejemplo() {
    // v1: datos de gestión y participación; migrar() añade contabilidad, grupos y documentos
    const p = (id, n, m, g, voto, cuota, tc, dom, alta) => ({ id, n, m, g, voto, cuota, tc, dom, alta: rel(-alta) });
    return {
      v: 1, me: 's2',
      cfg: { nombre: 'Colectivo Barrio Vivo (ejemplo)', siglas: 'BV', quorum: 30, mayoria: 'simple', secreto: true },
      censo: [
        p('s1', 'Marta Rey', 'coordinacion@barriovivo.example', 'Junta directiva', true, true, 'general', true, 900),
        p('s2', 'Lucía Prado', 'lucia@barriovivo.example', 'Socias', true, true, 'reducida', true, 400),
        p('s3', 'Alex Sanz', 'alex@barriovivo.example', 'Socias', true, true, 'general', true, 300),
        p('s4', 'Omar Haddad', 'omar@barriovivo.example', 'Junta directiva', true, true, 'general', false, 700),
        p('s5', 'Nerea Ibáñez', 'nerea@barriovivo.example', 'Socias', true, false, 'reducida', true, 120),
        p('s6', 'Pablo Couto', 'pablo@barriovivo.example', 'Socias', true, true, 'general', false, 60),
        p('s7', 'Sara Gil', 'sara@barriovivo.example', 'Voluntariado', false, false, 'exenta', false, 30),
        p('s8', 'Rosa Méndez', 'rosa@barriovivo.example', 'Socias', true, false, 'general', false, 220),
        p('s9', 'Adrián Vidal', 'adrian@barriovivo.example', 'Socias', true, true, 'general', true, 510),
        p('s10', 'Carmen Losada', 'carmen@barriovivo.example', 'Socias', true, true, 'reducida', true, 1300),
      ],
      cuotas: { anio: new Date().getFullYear() + 1, general: 15, reducida: 5, remesas: [{ f: rel(-340), t: 'Cuotas del año pasado', n: 6, total: 70, e: 'Cobrada' }] },
      avisos: [
        { f: rel(-1), a: 'Toda la asociación', n: 10, s: 'Asamblea en menos de una semana', t: 'Si no puedes venir, delega tu voto desde Escaño 0.', portada: true },
        { f: rel(-4), a: 'Toda la asociación', n: 10, s: 'Cuotas del próximo año', t: 'Ya podéis pagar la cuota: 15 € general, 5 € reducida. Las domiciliadas se cobran en enero.', portada: true },
        { f: rel(-9), a: 'Inscritas en: Limpieza del parque', n: 23, s: 'Gracias', t: 'Gracias a las 23 personas que vinisteis a la limpieza del parque.', portada: false },
      ],
      actividades: [
        { id: 'ac1', t: 'Limpieza de la ribera del río', f: rel(9), h: '10:30', lugar: 'Puente de hierro', aforo: 20, vol: 3, horas: 3, ins: ['s1', 's2', 's3', 's4', 's6', 's7', 's9'] },
        { id: 'ac2', t: 'Taller: cómo leer tu contrato de alquiler', f: rel(16), h: '19:00', lugar: 'Local social', aforo: 15, vol: 0, horas: 2, ins: ['s2', 's6'] },
        { id: 'ac3', t: 'Cine de invierno en el local', f: rel(23), h: '18:30', lugar: 'Local social', aforo: 40, vol: 2, horas: 3, ins: ['s3'] },
        { id: 'ac0', t: 'Limpieza del parque', f: rel(-12), h: '10:00', lugar: 'Parque de la Estación', aforo: 30, vol: 4, horas: 3, ins: ['s1', 's2', 's3', 's4', 's5', 's6', 's7', 's9', 's10'], asist: 23 },
        { id: 'acm', t: 'Mercadillo solidario', f: rel(-60), h: '11:00', lugar: 'Plaza Mayor', aforo: 50, vol: 6, horas: 5, ins: ['s1', 's4', 's6', 's7', 's8'], asist: 31 },
      ],
      props: [
        { id: 'p1', t: 'Abrir el local por las tardes para estudiar', d: 'Que el local esté abierto de 17 a 21 h entre semana en época de exámenes, con turnos de voluntariado.', by: 's3', f: rel(-5), apoyos: ['s2', 's4', 's6'], args: [{ s: 'favor', w: 's2', t: 'En el barrio no hay biblioteca cerca.' }, { s: 'contra', w: 's6', t: 'Hacen falta 10 personas para cubrir turnos.' }] },
        { id: 'p2', t: 'Pedir al Ayuntamiento una pista de baloncesto en el solar de la calle Río', d: 'Petición formal con firmas del barrio y una propuesta de diseño.', by: 's4', f: rel(-12), apoyos: ['s1', 's2', 's3', 's5', 's6', 's9'], args: [] },
        { id: 'p3', t: 'Fiesta de fin de año sin plástico', d: 'Vasos reutilizables con depósito y nada de botellas pequeñas.', by: 's5', f: rel(-2), apoyos: [], args: [] },
      ],
      vots: [
        { id: 'v1', q: '¿Aprobamos el presupuesto de fiestas (2.400 €)?', ops: ['Sí', 'No', 'Abstención'], tipo: 'sino', secreto: true, cierre: rel(5), r: [3, 1, 0], abierta: true, votaron: ['s1', 's3', 's4', 's9'] },
        { id: 'v2', q: '¿Qué hacemos en verano?', ops: ['Campamento', 'Intercambio europeo', 'Cine de verano en el barrio'], tipo: 'multiple', secreto: true, cierre: rel(9), r: [1, 0, 2], abierta: true, votaron: ['s1', 's4', 's10'] },
        { id: 'v3', q: 'Logo nuevo del colectivo', ops: ['Propuesta A (la casa)', 'Propuesta B (las manos)'], tipo: 'multiple', secreto: true, cierre: rel(-15), r: [4, 2], abierta: false, votaron: [] },
      ],
      asamblea: { t: 'Asamblea general ordinaria', f: rel(6), h: '18:00', lugar: 'Local social y en línea', orden: ['Lectura y aprobación del acta anterior', 'Cuentas del año', 'Presupuesto de fiestas', 'Elección de la junta directiva', 'Ruegos y preguntas'], asist: { s1: 'si', s3: 'si', s4: 'si' }, deleg: { s5: 's1' } },
      eleccion: { t: 'Junta directiva', cierre: rel(6), cands: [{ id: 'c1', n: 'Lucía Prado', cargo: 'Presidencia', l: 'Más actividades para menores de 18.', v: 4 }, { id: 'c2', n: 'Omar Haddad', cargo: 'Presidencia', l: 'Local abierto más horas y para más gente.', v: 3 }, { id: 'c3', n: 'Pablo Couto', cargo: 'Tesorería', l: 'Cuentas publicadas cada trimestre.', v: 6 }], votaron: ['s1', 's3', 's4', 's9', 's10', 's6'] },
      acuerdos: [
        { t: 'Pedir la pista de baloncesto al Ayuntamiento', r: 'Omar Haddad', f: rel(-60), e: 'En marcha', n: 'Petición registrada. Plazo de respuesta: tres meses.' },
        { t: 'Crear la Comisión de vivienda', r: 'Lucía Prado', f: rel(-70), e: 'Hecho', n: 'Se reúne los jueves.' },
        { t: 'Boletín mensual para socias', r: 'Marta Rey', f: rel(-40), e: 'Pendiente', n: 'Falta gente en Comunicación.' },
      ],
      actas: [{ t: 'Asamblea extraordinaria', f: rel(-70), a: 'Se aprueba pedir la pista de baloncesto (14 a favor, 2 en contra, 1 abstención). Se crea la Comisión de vivienda.' }],
      log: [{ f: rel(-2), t: 'Abierta la votación sobre el presupuesto de fiestas.' }, { f: rel(-6), t: 'Convocada la asamblea general ordinaria.' }],
    };
  }


  // ---------- Contabilidad, grupos y documentos (versión 2) ----------
  const CAT = { i: ['Cuotas', 'Subvenciones', 'Donaciones', 'Actividades', 'Otros ingresos'], g: ['Actividades', 'Local', 'Suministros', 'Material', 'Seguros', 'Comunicación', 'Gestoría y bancos', 'Otros gastos'] };
  const CARPETAS = ['Estatutos y legal', 'Actas', 'Contabilidad', 'Subvenciones', 'Seguros y contratos', 'Comunicación'];
  function ejemplo2() {
    const m = (d, c, cat, t, imp, cta, extra) => ({ id: 'm' + Math.random().toString(36).slice(2, 8), f: rel(-d), c, cat, t, imp, cta, just: true, ...extra });
    return {
      saldoIni: { banco: 1840, caja: 120 },
      mov: [
        m(300, 'Remesa de cuotas domiciliadas', 'Cuotas', 'i', 70, 'banco'), m(200, 'Cuotas pagadas en el local', 'Cuotas', 'i', 30, 'caja'),
        m(150, 'Ayuntamiento · Participación ciudadana (anticipo 50 %)', 'Subvenciones', 'i', 1200, 'banco', { subv: 'sb1' }), m(90, 'Diputación · Juventud activa', 'Subvenciones', 'i', 1500, 'banco', { subv: 'sb2' }),
        m(120, 'Donación Panadería La Espiga (ejemplo)', 'Donaciones', 'i', 300, 'banco', { donante: 'Panadería La Espiga (ejemplo)', nif: 'B00000000' }), m(60, 'Donación Rosa Méndez', 'Donaciones', 'i', 50, 'banco', { donante: 'Rosa Méndez', nif: '00000000T' }),
        m(110, 'Barra de la fiesta del barrio', 'Actividades', 'i', 980, 'caja'), m(60, 'Mercadillo solidario', 'Actividades', 'i', 640, 'caja'),
        m(180, 'Alquiler del local · primer semestre', 'Local', 'g', 600, 'banco'), m(20, 'Alquiler del local · segundo semestre', 'Local', 'g', 600, 'banco'),
        m(280, 'Seguro de responsabilidad civil', 'Seguros', 'g', 240, 'banco'), m(112, 'Escenario de la fiesta del barrio', 'Actividades', 'g', 650, 'banco', { subv: 'sb1' }),
        m(115, 'Carteles e impresión', 'Comunicación', 'g', 120, 'banco', { subv: 'sb1', just: false }), m(14, 'Material para la limpieza del parque', 'Material', 'g', 185, 'banco', { subv: 'sb1' }),
        m(45, 'Monitora del taller de juventud', 'Actividades', 'g', 400, 'banco', { subv: 'sb2' }), m(30, 'Luz y agua del local', 'Suministros', 'g', 260, 'banco'),
        m(10, 'Comisiones del banco', 'Gestoría y bancos', 'g', 48, 'banco'), m(62, 'Material del mercadillo', 'Material', 'g', 90, 'caja', { just: false }),
      ],
      presu: { i: { Cuotas: 150, Subvenciones: 3900, Donaciones: 400, Actividades: 1500, 'Otros ingresos': 0 }, g: { Actividades: 1800, Local: 1200, Suministros: 300, Material: 400, Seguros: 250, Comunicación: 250, 'Gestoría y bancos': 100, 'Otros gastos': 100 } },
      subv: [
        { id: 'sb1', n: 'Ayuntamiento · Participación ciudadana', conc: 2400, plazo: rel(75), estado: 'Concedida', cobrado: 1200 },
        { id: 'sb2', n: 'Diputación · Juventud activa', conc: 1500, plazo: rel(20), estado: 'Concedida', cobrado: 1500 },
      ],
      grupos: [
        { id: 'g1', n: 'Comisión de vivienda', d: 'Asesoría entre iguales sobre alquiler.', mi: ['s1', 's2', 's6'], chat: [{ w: 's2', t: 'He subido la guía de fianzas a Documentos.', f: rel(-3) }, { w: 's6', t: 'El jueves llevamos dos casos nuevos.', f: rel(-2) }] },
        { id: 'g2', n: 'Comisión de fiestas', d: 'Organiza la fiesta del barrio y la de fin de año.', mi: ['s3', 's4', 's5'], chat: [{ w: 's4', t: 'Ya tenemos presupuesto del escenario: 650 €.', f: rel(-5) }] },
        { id: 'g3', n: 'Comunicación y redes', d: 'Carteles, redes sociales y boletín mensual.', mi: ['s1', 's7'], chat: [] },
      ],
      docs: [
        { id: 'd1', n: 'Estatutos de la asociación.txt', carp: 'Estatutos y legal', f: rel(-900), size: 4200, por: 's1', vis: 'todas', texto: 'ESTATUTOS (ejemplo)\n\nArtículo 1. Denominación: Colectivo Barrio Vivo.\nArtículo 12. La asamblea general se reúne al menos una vez al año.\nArtículo 15. Los acuerdos se adoptan por mayoría simple con un quórum del 30 %.' },
        { id: 'd2', n: 'Acta de la asamblea extraordinaria.txt', carp: 'Actas', f: rel(-70), size: 1800, por: 's1', vis: 'todas', texto: 'ACTA (ejemplo)\n\nSe aprueba pedir la pista de baloncesto (14 a favor, 2 en contra, 1 abstención). Se crea la Comisión de vivienda.' },
        { id: 'd3', n: 'Póliza de responsabilidad civil.pdf', carp: 'Seguros y contratos', f: rel(-280), size: 312000, por: 's4', vis: 'junta' },
        { id: 'd4', n: 'Bases · Participación ciudadana.pdf', carp: 'Subvenciones', f: rel(-170), size: 540000, por: 's1', vis: 'junta' },
        { id: 'd5', n: 'Guía de fianzas.txt', carp: 'Comunicación', f: rel(-3), size: 900, por: 's2', vis: 'todas', texto: 'GUÍA DE FIANZAS (ejemplo)\n\nLa fianza de un alquiler de vivienda es de una mensualidad y se deposita en el organismo autonómico.' },
      ],
    };
  }
  // Cuadro de cuentas orientativo del plan de contabilidad de entidades sin fines lucrativos
  const CTA = { Cuotas: '720', Subvenciones: '740', Donaciones: '740', Actividades_i: '705', 'Otros ingresos': '759', Actividades_g: '629', Local: '621', Suministros: '628', Material: '602', Seguros: '625', Comunicación: '627', 'Gestoría y bancos': '626', 'Otros gastos': '629', banco: '572', caja: '570' };
  const cta = m => CTA[m.cat === 'Actividades' ? 'Actividades_' + m.t : m.cat] || (m.t === 'i' ? '759' : '629');
  const PROY_AUTO = [[/fiesta|escenario|barra/i, 'pr1'], [/juventud|taller|monitora/i, 'pr2'], [/mercadillo/i, 'pr3'], [/parque|limpieza/i, 'pr4']];
  function ejemplo3() {
    return {
      proyectos: [{ id: 'pr1', n: 'Fiesta del barrio', presu: 1700 }, { id: 'pr2', n: 'Taller de juventud', presu: 1500 }, { id: 'pr3', n: 'Mercadillo solidario', presu: 200 }, { id: 'pr4', n: 'Limpieza del parque', presu: 300 }],
      pend: [
        { id: 'q1', t: 'c', c: 'Ayuntamiento · 50 % restante de Participación ciudadana', imp: 1200, venc: rel(95), cat: 'Subvenciones', subv: 'sb1', quien: 'Ayuntamiento' },
        { id: 'q2', t: 'c', c: 'Patrocinio de la fiesta · Ferretería Nova (ejemplo)', imp: 250, venc: rel(-12), cat: 'Otros ingresos', quien: 'Ferretería Nova', proy: 'pr1' },
        { id: 'q3', t: 'p', c: 'Factura de Gráficas Sil · carteles de enero (ejemplo)', imp: 85, venc: rel(9), cat: 'Comunicación', quien: 'Gráficas Sil' },
        { id: 'q4', t: 'p', c: 'Monitora del taller · segundo bloque', imp: 400, venc: rel(25), cat: 'Actividades', quien: 'Monitora del taller', proy: 'pr2', subv: 'sb2' },
      ],
    };
  }
  function junta0() {
    return {
      cargos: [{ id: 's1', c: 'Presidencia' }, { id: 's9', c: 'Secretaría' }, { id: 's4', c: 'Tesorería' }, { id: 's10', c: 'Vocalía de actividades' }], fin: rel(420),
      reuniones: [
        { id: 'j1', f: rel(6), h: '19:30', lugar: 'Local de la asociación', orden: ['Cierre de la fiesta del barrio', 'Justificación de la subvención de Juventud', 'Propuesta de cuotas para el año que viene', 'Preparar la asamblea'], hecha: false },
        { id: 'j0', f: rel(-24), h: '19:30', lugar: 'Local de la asociación', orden: ['Presupuesto del escenario', 'Seguro de la fiesta'], hecha: true, acta: 'Asisten: Marta Rey, Adrián Vidal, Omar Haddad y Carmen Losada.\n1. Se aprueba el presupuesto del escenario (650 €).\n2. Omar confirma que el seguro cubre la fiesta.\nAcuerdos internos: pedir dos presupuestos más para el sonido.' },
      ],
      tareas: [
        { id: 't1', t: 'Subir las facturas de la fiesta a Documentos', r: 's4', f: rel(4), e: 'En marcha' },
        { id: 't2', t: 'Preparar la cuenta justificativa de Juventud', r: 's4', f: rel(15), e: 'Pendiente' },
        { id: 't3', t: 'Enviar la convocatoria de la asamblea', r: 's9', f: rel(10), e: 'Pendiente' },
        { id: 't4', t: 'Pedir presupuesto de sonido', r: 's10', f: rel(-3), e: 'Hecha' },
      ],
      notas: [{ w: 's4', t: 'Ojo: la factura de carteles sigue sin llegar. La reclamo esta semana.', f: rel(-2) }, { w: 's1', t: 'El Ayuntamiento me confirma que el segundo pago de la subvención llega en primavera.', f: rel(-1) }],
      aprob: { q4: ['s4'] }, firmas: 2, limite: 300,
    };
  }
  const INVCAT = ['Material de actividades', 'Equipos', 'Mobiliario', 'Consumibles', 'Material para vender'];
  function ejemplo5() {
    const it = (id, n, cat, cant, min, ud, valor, ubic, extra) => ({ id, n, cat, cant, min, ud, valor, ubic, prest: [], ...extra });
    return {
      inv: [
        it('i1', 'Equipo de sonido portátil', 'Equipos', 1, 0, 'ud', 420, 'Armario del local', { prestable: true, prest: [{ q: 's9', desde: rel(-2), hasta: rel(3) }] }),
        it('i2', 'Proyector y pantalla', 'Equipos', 1, 0, 'ud', 380, 'Armario del local', { prestable: true }),
        it('i3', 'Carpa plegable 3 × 3 m', 'Material de actividades', 2, 1, 'ud', 160, 'Trastero', { prestable: true }),
        it('i4', 'Mesas plegables', 'Mobiliario', 12, 8, 'ud', 35, 'Trastero', { prestable: true }),
        it('i5', 'Sillas', 'Mobiliario', 40, 30, 'ud', 12, 'Local'),
        it('i6', 'Guantes y bolsas para limpiezas', 'Consumibles', 14, 20, 'packs', 4, 'Trastero'),
        it('i7', 'Vasos reutilizables', 'Consumibles', 180, 250, 'ud', 0.6, 'Trastero'),
        it('i8', 'Camisetas de la asociación', 'Material para vender', 23, 10, 'ud', 6, 'Local', { precio: 10 }),
      ],
      invMov: [{ f: rel(-30), t: 'Vasos reutilizables', d: -70, por: 's4', m: 'Fiesta del barrio' }, { f: rel(-14), t: 'Guantes y bolsas para limpiezas', d: -6, por: 's10', m: 'Limpieza del parque' }, { f: rel(-5), t: 'Camisetas de la asociación', d: -4, por: 's1', m: 'Vendidas en el mercadillo' }],
      invSol: [{ id: 'so1', i: 'i3', q: 's5', f: rel(9), m: 'Cumpleaños en el parque' }],
    };
  }
  function migrar(d) {
    const s3 = d.censo && d.censo.find(x => x.id === 's3'); if (s3 && s3.n === 'Iker Sanz') { s3.n = 'Alex Sanz'; s3.m = 'alex@barriovivo.example'; }
    if (d.v === 1) { Object.assign(d, ejemplo2()); d.v = 2; }
    if (d.v === 2) { Object.assign(d, ejemplo3()); d.mov.forEach((m, i) => { if (!m.proy) { const r = PROY_AUTO.find(([re]) => re.test(m.c)); if (r) m.proy = r[1]; } if (m.conc === undefined) m.conc = m.cta === 'banco' && i % 5 !== 4; }); d.v = 3; }
    if (d.v === 3) { d.junta = junta0(); d.v = 4; }
    if (d.v === 4) { Object.assign(d, ejemplo5()); d.grupos.forEach((g, i) => { g.coord = g.coord || g.mi[0]; g.tareas = g.tareas || (i === 0 ? [{ id: 'gt1', t: 'Actualizar la guía de fianzas', r: 's2', hecha: false }, { id: 'gt2', t: 'Atender los dos casos del jueves', r: 's6', hecha: false }] : i === 1 ? [{ id: 'gt3', t: 'Cerrar cuentas de la barra', r: 's4', hecha: true }, { id: 'gt4', t: 'Pedir permiso para la fiesta de fin de año', r: 's3', hecha: false }] : []); }); if (!d.grupos[1].mi.includes('s3')) d.grupos[1].mi.push('s3'); d.v = 5; }
    // Nombre escrito en el dossier; sin él, la asociación de ejemplo
    const N = window.E0_NOMBRE; d.cfg.nombre = N ? N + ' (demo)' : 'Colectivo Barrio Vivo (ejemplo)';
    d.cfg.siglas = N ? N.split(/\s+/).filter(x => /^[A-ZÁÉÍÓÚÑ0-9]/.test(x)).map(x => x[0]).join('').slice(0, 3) || N[0].toUpperCase() : 'BV';
    return d;
  }
  let D = leer(K, null); if (!D || ![1, 2, 3, 4, 5].includes(D.v)) D = ejemplo(); D = migrar(D);
  let vista = 'resumen'; const sub = { gestion: 'personas', conta: 'resumen', part: 'votaciones', docs: '' }; let qDoc = ''; let fMov = ''; let adjPara = null;
  const yo = () => (window.HzU && HzU.sesion()) || null; const rol = () => { const u = yo(); return (u && u.e0rol) || 'junta'; }; const soloSocia = () => rol() === 'socia';
  const save = () => guardar(K, D);
  const nom = id => (D.censo.find(x => x.id === id) || { n: 'Alguien' }).n;
  const conVoto = () => D.censo.filter(x => x.voto);
  const importe = x => x.tc === 'reducida' ? D.cuotas.reducida : x.tc === 'exenta' ? 0 : D.cuotas.general;
  const pendientes = () => D.censo.filter(x => !x.cuota && x.tc !== 'exenta');
  const log = t => { D.log.unshift({ f: rel(0), t }); D.log = D.log.slice(0, 40); };
  const kpi = (k, v, s, big) => `<div class="hz-box hz-kpi${big ? ' big' : ''}"><p class="hz-k">${k}</p><b>${v}</b><span>${s || ''}</span></div>`;
  const pill = (t, c) => `<span class="hz-pill ${c || ''}">${esc(t)}</span>`;
  const barra = (n, tot) => `<div class="e0-bar"><i style="width:${tot ? Math.min(100, n / tot * 100) : 0}%"></i></div>`;

  // Resultado de una votación según quórum y mayoría
  function resultado(v) {
    const tot = v.r.reduce((a, b) => a + b, 0), cen = conVoto().length, part = cen ? tot / cen * 100 : 0;
    const qOk = part >= D.cfg.quorum;
    let txt = '', ok = false;
    if (v.tipo === 'sino') {
      const [si, no] = v.r, val = si + no;
      const need = D.cfg.mayoria === 'dostercios' ? (2 / 3) * val : D.cfg.mayoria === 'absoluta' ? cen / 2 : no;
      ok = qOk && (D.cfg.mayoria === 'simple' ? si > no : si > need - 1e-9 && si > 0);
      txt = !qOk ? 'Sin quórum' : ok ? 'Aprobada' : 'Rechazada';
    } else {
      const max = Math.max(...v.r), i = v.r.indexOf(max), emp = v.r.filter(x => x === max).length > 1;
      ok = qOk && max > 0 && !emp; txt = !qOk ? 'Sin quórum' : emp ? 'Empate' : 'Gana: ' + v.ops[i];
    }
    return { tot, cen, part: Math.round(part), qOk, ok, txt };
  }

  // Salud de la asociación: cuatro señales sencillas, de 0 a 100
  function salud() {
    const cobr = D.censo.filter(x => x.tc !== 'exenta'), alDia = cobr.length ? cobr.filter(x => x.cuota).length / cobr.length : 1;
    const cerr = D.vots, partV = cerr.length ? cerr.reduce((a, v) => a + resultado(v).part, 0) / cerr.length / 100 : 0;
    const pas = D.actividades.filter(a => dias(a.f) < 0 && dias(a.f) > -120), implic = D.censo.length ? new Set(pas.flatMap(a => a.ins)).size / D.censo.length : 0;
    const junta = D.censo.filter(x => /junta/i.test(x.g)).length, comis = new Set(D.props.map(p => p.by).concat(D.acuerdos.map(a => (D.censo.find(x => x.n === a.r) || {}).id))).size;
    const relevo = D.censo.length ? Math.min(1, (comis - junta + 1) / Math.max(3, D.censo.length * 0.3)) : 0;
    const s = [
      { k: 'Cuotas al día', v: alDia, c: alDia < .85 ? `Hay ${pendientes().length} cuotas pendientes: manda un recordatorio desde Cuotas.` : 'La tesorería va bien.' },
      { k: 'Participación en votaciones', v: partV, c: partV < .5 ? 'Vota menos de la mitad: abre las votaciones una semana antes de la asamblea y avisa por correo.' : 'Buena participación.' },
      { k: 'Gente en actividades', v: implic, c: implic < .6 ? 'Parte del censo no ha venido a nada en cuatro meses: prueba una actividad corta entre semana.' : 'La mayoría se implica.' },
      { k: 'Relevo', v: Math.max(0, relevo), c: relevo < .5 ? 'Las propuestas y los acuerdos dependen de pocas personas: reparte responsables.' : 'Hay gente nueva tomando la iniciativa.' },
    ].map(x => ({ ...x, p: Math.round(Math.max(0, Math.min(1, x.v)) * 100) }));
    return { total: Math.round(s.reduce((a, x) => a + x.p, 0) / s.length), s };
  }

  // ---------- Vistas de la junta ----------
  function resumen() {
    const sa = salud(), prox = D.actividades.filter(a => dias(a.f) >= 0).sort((a, b) => a.f.localeCompare(b.f)), ab = D.vots.filter(v => v.abierta);
    const A = D.asamblea, conf = Object.values(A.asist).filter(x => x === 'si').length, del = Object.keys(A.deleg).length;
    return `<div class="hz-h"><div><p class="hz-k">${esc(D.cfg.nombre)}</p><h2>Resumen de la asociación</h2><p class="muted">${D.censo.length} personas en el censo, ${conVoto().length} con voto.</p></div></div>
      <div class="hz-grid c4">
        ${kpi('Salud de la asociación', sa.total, 'de 100 · ' + (sa.total >= 70 ? 'va bien' : sa.total >= 50 ? 'hay cosas que mejorar' : 'necesita atención'), true)}
        ${kpi('Cuotas pendientes', pendientes().length, eur(pendientes().reduce((a, x) => a + importe(x), 0)) + ' por cobrar')}
        ${kpi('Votaciones abiertas', ab.length, ab.length ? 'Cierra la primera ' + (dias(ab[0].cierre) === 0 ? 'hoy' : 'en ' + dias(ab[0].cierre) + ' días') : 'Ninguna')}
        ${kpi('Asamblea', dias(A.f) >= 0 ? 'en ' + dias(A.f) + ' días' : 'celebrada', conf + ' confirmadas · ' + del + (del === 1 ? ' voto delegado' : ' votos delegados'))}
      </div>
      <div class="hz-grid c2">
        <div class="hz-box"><p class="hz-k">Salud de la asociación</p>
          ${sa.s.map(x => `<div class="e0-salud"><div><b>${x.k}</b><span>${x.c}</span></div><em>${x.p}</em>${barra(x.p, 100)}</div>`).join('')}
        </div>
        <div class="hz-box"><p class="hz-k">Lo próximo</p>
          <ul class="e0-list">
            <li><span>${fecha(A.f)} · ${esc(A.h)}</span><b>${esc(A.t)}</b>${pill(conf + ' confirmadas', 'info')}</li>
            ${ab.map(v => `<li><span>Cierra ${fecha(v.cierre)}</span><b>${esc(v.q)}</b>${pill(resultado(v).part + ' % ha votado', resultado(v).qOk ? 'ok' : 'warn')}</li>`).join('')}
            ${prox.slice(0, 3).map(a => `<li><span>${fecha(a.f)} · ${esc(a.h)}</span><b>${esc(a.t)}</b>${pill(a.ins.length + ' de ' + a.aforo + ' plazas')}</li>`).join('')}
          </ul>
          <div class="e0-sv"><b>¿Buscáis financiación?</b> Subvenciona encuentra ayudas para asociaciones (igualdad, juventud, cultura, medio ambiente) y os prepara la memoria.</div>
        </div>
      </div>
      <div class="hz-grid c2">
        <div class="hz-box"><p class="hz-k">Tesorería</p>${(() => { const sl = saldos(), mv = anioMov(), i2 = suma(mv.filter(m => m.t === 'i')), g2 = suma(mv.filter(m => m.t === 'g')), sv = D.subv.filter(x => dias(x.plazo) <= 30); return `<div class="e0-acu"><span>Saldo en banco y caja</span><b>${eur(sl.banco + sl.caja)}</b></div><div class="e0-acu"><span>Resultado del año</span><b>${eur(i2 - g2)}</b></div>${sv.map(x => `<div class="e0-acu"><span>Justificar «${esc(x.n)}»</span>${pill('en ' + dias(x.plazo) + ' días', 'warn')}</div>`).join('')}<div class="hz-acts" style="margin-top:10px"><button class="linkbtn" data-v="conta">Ir a Contabilidad</button> · <button class="linkbtn" data-v="part">Ver acuerdos y votaciones</button></div>`; })()}
        </div>
        <div class="hz-box"><p class="hz-k">Registro</p><ul class="e0-log">${D.log.slice(0, 8).map(l => `<li><span>${fecha(l.f)}</span>${esc(l.t)}</li>`).join('')}</ul></div>
      </div>`;
  }

  function personas() {
    return `<div class="hz-h"><div><p class="hz-k">Libro de socias</p><h2>Personas</h2><p class="muted">Solo estas personas pueden entrar en el espacio de la asociación.</p></div>
      <div class="hz-acts"><button class="btn ghost" data-a="csv">Descargar CSV</button></div></div>
      <div class="e0-lay"><div class="hz-box hz-scroll"><table class="hz-table"><thead><tr><th>Nombre</th><th>Grupo</th><th>Alta</th><th>Cuota</th><th>Vota</th><th></th></tr></thead><tbody>
        ${D.censo.map(x => `<tr><td><b>${esc(x.n)}</b><small>${esc(x.m)}</small></td><td>${esc(x.g)}</td><td>${fecha(x.alta)}</td><td>${x.tc === 'exenta' ? pill('Exenta') : x.cuota ? pill('Al día', 'ok') : pill('Pendiente', 'warn')}</td><td>${x.voto ? 'Sí' : 'No'}</td><td><button class="linkbtn" data-a="voto" data-id="${x.id}">${x.voto ? 'Quitar voto' : 'Dar voto'}</button></td></tr>`).join('')}
      </tbody></table></div>
      <div class="e0-side">
        <form class="hz-box hz-form" data-f="alta"><p class="hz-k">Añadir persona</p>
          <label>Nombre<input name="n" required maxlength="80"></label><label>Correo<input name="m" type="email" required></label>
          <label>Grupo<input name="g" value="Socias" maxlength="40"></label>
          <label>Cuota<select name="tc">${Object.entries(TC).map(([k, v]) => `<option value="${k}">${v}</option>`).join('')}</select></label>
          <label class="hz-chk"><input type="checkbox" name="voto" checked> Con derecho a voto</label>
          <button class="btn">Añadir</button></form>
        <form class="hz-box hz-form" data-f="importar"><p class="hz-k">Importar una lista</p>
          <label>Pega una hoja con columnas nombre; correo; grupo<textarea name="t" rows="4" placeholder="nombre;correo;grupo&#10;Ana López;ana@correo.org;Socias"></textarea></label>
          <button class="btn ghost">Importar</button></form>
      </div></div>`;
  }

  function cuotas() {
    const q = D.cuotas, pend = pendientes(), al = D.censo.filter(x => x.cuota);
    const cobrado = al.reduce((a, x) => a + importe(x), 0), previsto = D.censo.reduce((a, x) => a + importe(x), 0);
    return `<div class="hz-h"><div><p class="hz-k">Tesorería</p><h2>Cuotas ${q.anio}</h2></div>
      <div class="hz-acts">${pend.length ? `<button class="btn" data-a="recordar">Recordar a las ${pend.length} pendientes</button>` : ''}<button class="btn ghost" data-a="remesa" ${pend.some(x => x.dom) ? '' : 'disabled'}>Generar remesa SEPA</button></div></div>
      <div class="hz-grid c4">${kpi('Cobrado', eur(cobrado), 'de ' + eur(previsto) + ' previstos', true)}${kpi('Al día', al.length, 'personas')}${kpi('Pendientes', pend.length, eur(pend.reduce((a, x) => a + importe(x), 0)))}${kpi('Domiciliadas pendientes', pend.filter(x => x.dom).length, 'entran en la próxima remesa')}</div>
      <div class="e0-lay"><div class="hz-box hz-scroll"><table class="hz-table"><thead><tr><th>Persona</th><th>Tipo</th><th>Importe</th><th>Pago</th><th>Estado</th></tr></thead><tbody>
        ${D.censo.map(x => `<tr><td>${esc(x.n)}</td><td>${TC[x.tc]}</td><td>${eur(importe(x))}</td><td>${x.dom ? 'Domiciliada' : 'En mano o transferencia'}</td><td>${x.tc === 'exenta' ? pill('Exenta') : `<button class="linkbtn" data-a="pagar" data-id="${x.id}">${x.cuota ? pill('Al día', 'ok') : pill('Marcar pagada', 'warn')}</button>`}</td></tr>`).join('')}
      </tbody></table>
      <p class="hz-k" style="margin-top:18px">Remesas</p>${q.remesas.map(r => `<div class="e0-acu"><div><b>${esc(r.t)}</b><span>${fecha(r.f)} · ${r.n} recibos · ${eur(r.total)}</span></div>${pill(r.e, r.e === 'Cobrada' ? 'ok' : 'info')}</div>`).join('')}
      <p class="small muted">En la versión real se genera el fichero SEPA para el banco. Aquí se simula.</p></div>
      <form class="hz-box hz-form" data-f="importes"><p class="hz-k">Importes</p>
        <label>Año<input name="anio" type="number" min="2020" max="2100" value="${q.anio}"></label>
        <label>Cuota general (€)<input name="general" type="number" min="0" step="0.5" value="${q.general}"></label>
        <label>Cuota reducida (€)<input name="reducida" type="number" min="0" step="0.5" value="${q.reducida}"></label>
        <button class="btn">Guardar</button><p class="small muted">La reducida es para menores, estudiantes y personas en paro, según vuestros estatutos.</p></form></div>`;
  }

  function grupos() {
    return [['todas', 'Toda la asociación', D.censo], ['junta', 'Junta directiva', D.censo.filter(x => /junta/i.test(x.g))], ['pendientes', 'Cuota pendiente', pendientes()], ['voto', 'Personas con voto', conVoto()],
      ...D.actividades.filter(a => dias(a.f) >= 0).map(a => ['a:' + a.id, 'Inscritas en: ' + a.t, D.censo.filter(x => a.ins.includes(x.id))])];
  }
  function avisos() {
    return `<div class="hz-h"><div><p class="hz-k">Comunicación</p><h2>Avisos</h2><p class="muted">Correo a toda la asociación o solo a un grupo. Se acabó perderlos en el grupo de WhatsApp.</p></div></div>
      <div class="e0-lay"><div>${D.avisos.map(m => `<div class="hz-box e0-aviso"><div class="e0-meta"><span>${fecha(m.f)}</span>${pill(m.a)}<span>${m.n} personas</span>${m.portada ? pill('En portada', 'info') : ''}</div><b>${esc(m.s)}</b><p>${esc(m.t)}</p></div>`).join('')}</div>
      <form class="hz-box hz-form" data-f="aviso"><p class="hz-k">Nuevo aviso</p>
        <label>Para<select name="a">${grupos().map(([k, l, g]) => `<option value="${esc(k)}">${esc(l)} (${g.length})</option>`).join('')}</select></label>
        <label>Asunto<input name="s" required maxlength="120"></label><label>Mensaje<textarea name="t" rows="5" required maxlength="1500"></textarea></label>
        <label class="hz-chk"><input type="checkbox" name="portada" checked> Mostrarlo también en el inicio de las socias</label>
        <button class="btn">Enviar (simulado)</button></form></div>`;
  }

  function actividades() {
    const l = D.actividades.slice().sort((a, b) => b.f.localeCompare(a.f));
    return `<div class="hz-h"><div><p class="hz-k">Agenda</p><h2>Actividades</h2><p class="muted">Inscripciones con aforo, voluntariado y horas para la memoria anual.</p></div></div>
      <div class="e0-lay"><div>${l.map(a => { const pas = dias(a.f) < 0; return `<div class="hz-box e0-act${pas ? ' pas' : ''}"><div class="e0-meta"><span>${fecha(a.f)} · ${esc(a.h)}</span>${pas ? pill('Celebrada') : pill(a.ins.length >= a.aforo ? 'Completa' : 'Inscripción abierta', a.ins.length >= a.aforo ? 'warn' : 'ok')}${a.vol ? pill('Busca ' + a.vol + ' voluntarias', 'info') : ''}</div>
          <b>${esc(a.t)}</b><p>${esc(a.lugar)}${pas && a.asist ? ` · vinieron ${a.asist} personas` : ''}</p>${barra(a.ins.length, a.aforo)}<span class="small muted">${a.ins.length} de ${a.aforo} plazas · ${a.ins.map(nom).join(', ') || 'nadie todavía'}</span></div>`; }).join('')}</div>
      <form class="hz-box hz-form" data-f="actividad"><p class="hz-k">Nueva actividad</p>
        <label>Qué<input name="t" required maxlength="100"></label>
        <div class="e0-2"><label>Día<input name="f" type="date" required value="${rel(14)}"></label><label>Hora<input name="h" type="time" value="18:00"></label></div>
        <label>Dónde<input name="lugar" required maxlength="100"></label>
        <div class="e0-2"><label>Plazas<input name="aforo" type="number" min="1" value="20"></label><label>Voluntariado<input name="vol" type="number" min="0" value="0"></label></div>
        <button class="btn">Publicar</button></form></div>`;
  }

  function participacion() {
    const subP = sub.part;
    const tabs = [['votaciones', 'Votaciones'], ['propuestas', 'Propuestas'], ['asamblea', 'Asamblea'], ['elecciones', 'Elecciones'], ['acuerdos', 'Acuerdos']];
    const media = D.vots.length ? Math.round(D.vots.reduce((a, v) => a + resultado(v).part, 0) / D.vots.length) : 0, A = D.asamblea, E = D.eleccion;
    let body = '';
    if (subP === 'votaciones') body = `<div class="e0-lay"><div>${D.vots.map(v => { const r = resultado(v), tot = r.tot; return `<div class="hz-box e0-vot">
        <div class="e0-meta">${pill(v.abierta ? 'Abierta' : 'Cerrada', v.abierta ? 'ok' : '')}${pill(TIPOS[v.tipo])}${pill(v.secreto ? 'Secreto' : 'Nominal')}<span>${v.abierta ? 'Cierra ' : 'Cerró '}${fecha(v.cierre)}</span></div>
        <b>${esc(v.q)}</b>${v.ops.map((o, i) => `<div class="e0-op"><span>${esc(o)}</span><em>${v.r[i]}</em>${barra(v.r[i], tot)}</div>`).join('')}
        <p class="${r.qOk ? 'e0-ok' : 'e0-bad'}">Han votado ${tot} de ${r.cen} (${r.part} %). Quórum del ${D.cfg.quorum} %: ${r.qOk ? 'alcanzado' : 'no alcanzado'}. ${v.abierta ? 'Por ahora: ' : 'Resultado: '}<b>${esc(r.txt)}</b>.</p>
        <div class="hz-acts">${v.abierta ? `<button class="btn ghost" data-a="cerrar" data-id="${v.id}">Cerrar votación</button>` : ''}<button class="linkbtn" data-a="acta" data-id="${v.id}">Descargar acta</button></div></div>`; }).join('')}</div>
      <form class="hz-box hz-form" data-f="votacion"><p class="hz-k">Nueva votación</p>
        <label>Pregunta<input name="q" required maxlength="140"></label>
        <label>Tipo<select name="tipo">${Object.entries(TIPOS).map(([k, l]) => `<option value="${k}">${l}</option>`).join('')}</select></label>
        <label>Opciones (una por línea; con Sí/No se ponen solas)<textarea name="ops" rows="3"></textarea></label>
        <label>Cierre<input name="cierre" type="date" value="${rel(7)}"></label>
        <label class="hz-chk"><input type="checkbox" name="secreto" ${D.cfg.secreto ? 'checked' : ''}> Voto secreto</label>
        <div class="e0-2"><label>Quórum (%)<input name="quorum" type="number" min="0" max="100" value="${D.cfg.quorum}"></label><label>Mayoría<select name="mayoria">${Object.entries(MAYORIAS).map(([k, l]) => `<option value="${k}" ${k === D.cfg.mayoria ? 'selected' : ''}>${l}</option>`).join('')}</select></label></div>
        <button class="btn">Abrir votación</button><p class="small muted">Quórum y mayoría se aplican a todas las votaciones, como en vuestros estatutos.</p></form></div>`;
    if (subP === 'propuestas') body = `<div class="e0-lay"><div class="hz-grid c2" style="align-content:start">${D.props.slice().sort((a, b) => b.apoyos.length - a.apoyos.length).map(p => `<div class="hz-box e0-prop">
        <div class="e0-meta"><span>${fecha(p.f)} · ${esc(nom(p.by))}</span>${pill(p.apoyos.length + ' apoyos', p.apoyos.length >= Math.ceil(conVoto().length * .3) ? 'ok' : '')}</div>
        <b>${esc(p.t)}</b><p>${esc(p.d)}</p>${p.args.map(a => `<p class="e0-arg ${a.s}"><b>${a.s === 'favor' ? 'A favor' : 'En contra'} · ${esc(nom(a.w))}</b>${esc(a.t)}</p>`).join('')}
        ${p.apoyos.length >= Math.ceil(conVoto().length * .3) ? `<button class="btn ghost" data-a="avotar" data-id="${p.id}">Llevar a votación</button>` : `<p class="small muted">Con ${Math.ceil(conVoto().length * .3)} apoyos se puede llevar a votación.</p>`}</div>`).join('')}</div>
      <form class="hz-box hz-form" data-f="propuesta"><p class="hz-k">Nueva propuesta</p>
        <label>Título<input name="t" required maxlength="120"></label><label>Qué se propone<textarea name="d" rows="4" required maxlength="800"></textarea></label>
        <label>La presenta<select name="by">${D.censo.map(x => `<option value="${x.id}">${esc(x.n)}</option>`).join('')}</select></label>
        <button class="btn">Publicar propuesta</button><p class="small muted">Con el 30 % de apoyos de las personas con voto, la junta puede llevarla a votación.</p></form></div>`;
    if (subP === 'asamblea') body = `<div class="hz-grid c2"><div class="hz-box"><p class="hz-k">${fecha(A.f)} · ${esc(A.h)} · ${esc(A.lugar)}</p><h3>${esc(A.t)}</h3>
        <ol class="e0-orden">${A.orden.map(o => `<li>${esc(o)}</li>`).join('')}</ol>
        <div class="hz-acts" style="margin-top:12px"><button class="btn ghost" data-a="convocatoria">Descargar convocatoria</button></div></div>
        <div class="hz-box"><p class="hz-k">Asistencia y delegaciones</p>${conVoto().map(x => `<div class="e0-acu"><span>${esc(x.n)}</span>${A.asist[x.id] === 'si' ? pill('Viene', 'ok') : A.deleg[x.id] ? pill('Delega en ' + nom(A.deleg[x.id]), 'info') : pill('Sin respuesta')}</div>`).join('')}
        <p class="small muted">Quórum previsto: ${Object.values(A.asist).filter(v => v === 'si').length + Object.keys(A.deleg).length} de ${conVoto().length} con voto, contando delegaciones.</p></div></div>
        <div class="hz-box" style="margin-top:16px"><p class="hz-k">Actas</p>${D.actas.map(a => `<div class="e0-acu"><div><b>${esc(a.t)}</b><span>${fecha(a.f)} · ${esc(a.a)}</span></div></div>`).join('')}</div>`;
    if (subP === 'elecciones') { const totE = E.cands.reduce((a, c) => a + c.v, 0);
      body = `<div class="hz-box"><p class="hz-k">Cierra ${fecha(E.cierre)} · han votado ${E.votaron.length} de ${conVoto().length}</p><h3>${esc(E.t)}</h3>
        ${E.cands.map(c => `<div class="e0-op"><span><b>${esc(c.n)}</b> · ${esc(c.cargo)}<small>${esc(c.l)}</small></span><em>${c.v}</em>${barra(c.v, totE)}</div>`).join('')}
        <p class="small muted">Voto secreto. Cada persona con voto elige una candidatura por cargo desde su móvil.</p></div>`; }
    if (subP === 'acuerdos') body = `<div class="hz-box">${D.acuerdos.map((a, i) => `<div class="e0-acu"><div><b>${esc(a.t)}</b><span>${esc(a.r)} · ${fecha(a.f)} · ${esc(a.n)}</span></div><select data-acu="${i}" aria-label="Estado del acuerdo">${['Pendiente', 'En marcha', 'Hecho'].map(e => `<option ${e === a.e ? 'selected' : ''}>${e}</option>`).join('')}</select></div>`).join('')}
        <p class="small muted">Cada acuerdo de asamblea o de votación tiene responsable y estado. Las socias lo ven desde su móvil.</p></div>`;
    if (subP === 'grupos') body = `<div class="hz-grid c2">${D.grupos.map(g => `<div class="hz-box e0-grupo"><b>${esc(g.n)}</b><p>${esc(g.d)}</p><div class="e0-meta">${g.mi.map(id => pill(nom(id))).join('')}</div>
        <div class="e0-chat">${g.chat.map(c => `<p><b>${esc(nom(c.w))}</b>${esc(c.t)}<span>${fecha(c.f)}</span></p>`).join('') || '<p class="small muted">Todavía no hay mensajes.</p>'}</div>
        <form class="e0-chat-f" data-f="chat" data-id="${g.id}"><input name="t" placeholder="Escribe al grupo como la junta" maxlength="300" aria-label="Mensaje para ${esc(g.n)}"><button class="btn ghost">Enviar</button></form></div>`).join('')}</div>`;
    if (sub.part === 'grupos') sub.part = 'votaciones';
    return `<div class="hz-h"><div><p class="hz-k">Decidir en común</p><h2>Participación</h2><p class="muted">Propuestas, votaciones, asamblea, elecciones y acuerdos. También para quien no puede ir a la asamblea.</p></div></div>
      <div class="hz-grid c4">${kpi('Participación media', media + ' %', 'en las votaciones', true)}${kpi('Votaciones abiertas', D.vots.filter(v => v.abierta).length, 'quórum del ' + D.cfg.quorum + ' %')}${kpi('Propuestas', D.props.length, D.props.filter(p => p.apoyos.length >= Math.ceil(conVoto().length * .3)).length + ' listas para votar')}${kpi('Asamblea', dias(A.f) >= 0 ? 'en ' + dias(A.f) + ' días' : 'celebrada', Object.keys(A.deleg).length + (Object.keys(A.deleg).length === 1 ? ' voto delegado' : ' votos delegados'))}</div>
      ${subtabs('part', tabs)}${body}`;
  }
  const subtabs = (z, tabs) => `<div class="hz-filters e0-sub">${tabs.map(([k, t]) => `<button type="button" data-sub="${z}:${k}" aria-pressed="${k === sub[z]}">${t}</button>`).join('')}</div>`;

  // ---------- Equipos de trabajo ----------
  function equipoCard(g, comoSocio) {
    const hechas = g.tareas.filter(x => x.hecha).length;
    return `<div class="hz-box e0-grupo"><div class="e0-meta">${pill(g.mi.length + ' personas')}${g.tareas.length ? pill(hechas + ' de ' + g.tareas.length + ' tareas', hechas === g.tareas.length ? 'ok' : '') : ''}</div><b>${esc(g.n)}</b><p>${esc(g.d)}</p>
      <p class="small"><b>Coordina:</b> ${esc(nom(g.coord))} · ${g.mi.filter(id => id !== g.coord).map(nom).map(esc).join(', ')}</p>
      ${g.tareas.length ? `<div class="e0-gt">${g.tareas.map(x => `<label class="hz-chk"><input type="checkbox" data-gt="${g.id}:${x.id}" ${x.hecha ? 'checked' : ''}> <span>${esc(x.t)} <small>· ${esc(nom(x.r))}</small></span></label>`).join('')}</div>` : ''}
      ${comoSocio ? '' : `<form class="e0-chat-f" data-f="gtarea" data-id="${g.id}"><input name="t" placeholder="Nueva tarea del equipo" maxlength="120" aria-label="Nueva tarea para ${esc(g.n)}"><select name="r" aria-label="Responsable">${g.mi.map(id => `<option value="${id}">${esc(nom(id))}</option>`).join('')}</select><button class="btn ghost">Añadir</button></form>`}
      <div class="e0-chat">${g.chat.map(c => `<p><b>${esc(nom(c.w))}</b>${esc(c.t)}<span>${fecha(c.f)}</span></p>`).join('') || '<p class="small muted">Todavía no hay mensajes.</p>'}</div>
      <form class="e0-chat-f" data-f="chat" data-id="${g.id}"><input name="t" placeholder="Escribe al equipo" maxlength="300" aria-label="Mensaje para ${esc(g.n)}"><button class="btn ghost">Enviar</button></form></div>`;
  }
  function equipos() {
    return `<div class="hz-h"><div><p class="hz-k">Comisiones y grupos</p><h2>Equipos de trabajo</h2><p class="muted">Cada equipo tiene quien lo coordina, sus personas, sus tareas y su conversación. Cada socio ve los suyos desde su acceso.</p></div></div>
      <div class="e0-lay"><div class="hz-grid c2" style="align-content:start">${D.grupos.map(g => equipoCard(g)).join('')}</div>
      <form class="hz-box hz-form" data-f="equipo"><p class="hz-k">Crear un equipo</p><label>Nombre<input name="n" required maxlength="80"></label><label>Para qué<textarea name="d" rows="2" maxlength="200"></textarea></label>
        <label>Coordina<select name="coord">${D.censo.map(x => `<option value="${x.id}">${esc(x.n)}</option>`).join('')}</select></label>
        <fieldset class="e0-mi"><legend>Personas</legend>${D.censo.map(x => `<label class="hz-chk"><input type="checkbox" name="mi" value="${x.id}"> ${esc(x.n)}</label>`).join('')}</fieldset>
        <button class="btn">Crear equipo</button></form></div>`;
  }

  // ---------- Inventario ----------
  const invAlertas = () => D.inv.filter(x => x.cant <= x.min && x.min > 0).length + D.invSol.length;
  const enPrestamo = x => x.prest.filter(p => !p.dev).length;
  function inventario() {
    const valor = D.inv.reduce((a, x) => a + x.cant * x.valor, 0), bajo = D.inv.filter(x => x.min > 0 && x.cant <= x.min), prest = D.inv.reduce((a, x) => a + enPrestamo(x), 0);
    return `<div class="hz-h"><div><p class="hz-k">Material y stock</p><h2>Inventario</h2><p class="muted">Lo que tiene la asociación, dónde está, cuánto queda y quién lo tiene prestado.</p></div></div>
      <div class="hz-grid c4">${kpi('Valor del material', eur(valor), D.inv.length + ' artículos', true)}${kpi('Stock bajo', bajo.length, bajo.map(x => x.n).slice(0, 2).join(', ') || 'todo bien')}${kpi('En préstamo', prest, prest === 1 ? 'artículo fuera' : 'artículos fuera')}${kpi('Solicitudes', D.invSol.length, 'de préstamo por revisar')}</div>
      ${D.invSol.length ? `<div class="hz-box" style="margin-top:16px"><p class="hz-k">Solicitudes de préstamo</p>${D.invSol.map(so => { const x = D.inv.find(y => y.id === so.i); return `<div class="e0-acu"><div><b>${esc(nom(so.q))} pide ${esc(x ? x.n : '')}</b><span>Para el ${fecha(so.f)} · ${esc(so.m || '')}</span></div><div class="hz-acts"><button class="btn ghost" data-a="sol-ok" data-id="${so.id}">Prestar</button><button class="linkbtn" data-a="sol-no" data-id="${so.id}">Rechazar</button></div></div>`; }).join('')}</div>` : ''}
      <div class="e0-lay" style="margin-top:16px"><div class="hz-box hz-scroll"><table class="hz-table e0-libro"><thead><tr><th>Artículo</th><th>Categoría</th><th style="text-align:right">Cantidad</th><th>Estado</th><th></th></tr></thead><tbody>
        ${D.inv.map(x => { const pr = x.prest.filter(p => !p.dev); return `<tr><td><b>${esc(x.n)}</b><small>${esc(x.ubic)} · ${eur(x.valor, x.valor % 1 ? 2 : 0)}/${esc(x.ud)}${x.precio ? ' · se vende a ' + eur(x.precio) : ''}</small></td><td>${esc(x.cat)}</td>
          <td class="e0-nw" style="text-align:right"><button class="e0-mm" data-a="inv-menos" data-id="${x.id}" aria-label="Restar uno">−</button> <b class="e0-cant">${x.cant}</b> <button class="e0-mm" data-a="inv-mas" data-id="${x.id}" aria-label="Sumar uno">+</button></td>
          <td>${x.min > 0 && x.cant <= x.min ? pill('Reponer · mínimo ' + x.min, 'warn') : pill('Bien', 'ok')}${pr.map(p => `<small>Prestado a ${esc(nom(p.q))} hasta el ${fecha(p.hasta)}${dias(p.hasta) < 0 ? ' · <b>con retraso</b>' : ''} <button class="linkbtn" data-a="inv-dev" data-id="${x.id}">Devuelto</button></small>`).join('')}</td>
          <td class="e0-nw">${x.precio ? `<button class="linkbtn" data-a="inv-vender" data-id="${x.id}">Vender una</button>` : ''}</td></tr>`; }).join('')}</tbody></table>
        <p class="small muted">Con «Vender una» se resta del stock y se apunta el ingreso en Contabilidad. <button class="linkbtn" data-a="inv-csv">Descargar inventario</button></p></div>
      <div class="e0-side"><form class="hz-box hz-form" data-f="inv"><p class="hz-k">Añadir material</p><label>Artículo<input name="n" required maxlength="80"></label>
          <div class="e0-2"><label>Categoría<select name="cat">${INVCAT.map(c => `<option>${c}</option>`).join('')}</select></label><label>Dónde está<input name="ubic" value="Local" maxlength="60"></label></div>
          <div class="e0-2"><label>Cantidad<input name="cant" type="number" min="0" value="1"></label><label>Avisar con menos de<input name="min" type="number" min="0" value="0"></label></div>
          <div class="e0-2"><label>Valor por unidad (€)<input name="valor" type="number" min="0" step="0.01" value="0"></label><label>Unidad<input name="ud" value="ud" maxlength="12"></label></div>
          <label class="hz-chk"><input type="checkbox" name="prestable"> Se puede prestar a las socias</label><button class="btn">Añadir</button></form>
        <form class="hz-box hz-form" data-f="prestar"><p class="hz-k">Prestar material</p><label>Qué<select name="i">${D.inv.filter(x => x.prestable).map(x => `<option value="${x.id}">${esc(x.n)}</option>`).join('')}</select></label>
          <label>A quién<select name="q">${D.censo.map(x => `<option value="${x.id}">${esc(x.n)}</option>`).join('')}</select></label><label>Hasta<input type="date" name="hasta" value="${rel(7)}"></label><button class="btn ghost">Prestar</button></form>
        <div class="hz-box"><p class="hz-k">Últimos movimientos</p>${D.invMov.slice(-6).reverse().map(m => `<div class="e0-acu"><div><b>${esc(m.t)}</b><span>${fecha(m.f)} · ${esc(nom(m.por))} · ${esc(m.m || '')}</span></div><b class="e0-imp ${m.d > 0 ? 'i' : 'g'}">${m.d > 0 ? '+' : ''}${m.d}</b></div>`).join('')}</div></div></div>`;
  }

  // ---------- Junta directiva ----------
  const firmante = () => D.junta.cargos.some(c => c.id === D.me) ? D.me : D.junta.cargos[0].id;
  function junta() {
    const J = D.junta, prox = J.reuniones.filter(r => !r.hecha).sort((a, b) => a.f.localeCompare(b.f))[0], pas = J.reuniones.filter(r => r.hecha).sort((a, b) => b.f.localeCompare(a.f));
    const miembros = J.cargos.map(c => ({ ...c, p: D.censo.find(x => x.id === c.id) })).filter(c => c.p);
    const firmar = D.pend.filter(x => x.t === 'p' && x.imp >= J.limite), fi = firmante();
    const COL = ['Pendiente', 'En marcha', 'Hecha'];
    return `<div class="hz-h"><div><p class="hz-k">Solo para la junta directiva · las socias no ven esta zona</p><h2>Junta</h2><p class="muted">Reuniones, actas internas, tareas, autorizaciones de pago y el tablón de la junta.</p></div></div>
      <div class="hz-grid c4">${kpi('Próxima reunión', prox ? (dias(prox.f) === 0 ? 'hoy' : 'en ' + dias(prox.f) + ' días') : '—', prox ? fecha(prox.f) + ' · ' + prox.h : 'Convoca una', true)}${kpi('Tareas abiertas', J.tareas.filter(x => x.e !== 'Hecha').length, J.tareas.filter(x => x.e !== 'Hecha' && dias(x.f) < 0).length + ' fuera de plazo')}${kpi('Pagos por autorizar', firmar.filter(x => (J.aprob[x.id] || []).length < J.firmas).length, 'desde ' + eur(J.limite) + ' firman ' + J.firmas)}${kpi('Fin del mandato', fecha(J.fin).replace(/ \d{4}$/, ''), 'quedan ' + dias(J.fin) + ' días')}</div>
      <div class="hz-grid c2" style="margin-top:16px">
        <div class="hz-box"><p class="hz-k">Miembros y cargos</p>${miembros.map(c => `<div class="e0-acu"><div><b>${esc(c.p.n)}</b><span>${esc(c.p.m)}</span></div>${pill(c.c, 'info')}</div>`).join('')}
          <p class="small muted">Elegidos en asamblea. El mandato termina el ${fecha(J.fin)}; la renovación se prepara en Participación › Elecciones.</p></div>
        <div class="hz-box">${prox ? `<p class="hz-k">Próxima reunión · ${fecha(prox.f)} · ${esc(prox.h)} · ${esc(prox.lugar)}</p><ol class="e0-orden">${prox.orden.map(o => `<li>${esc(o)}</li>`).join('')}</ol>
          <form class="e0-chat-f" data-f="junta-punto" data-id="${prox.id}"><input name="t" placeholder="Añadir un punto al orden del día" maxlength="140" aria-label="Nuevo punto del orden del día"><button class="btn ghost">Añadir</button></form>
          <div class="hz-acts" style="margin-top:10px"><button class="btn ghost" data-a="junta-conv" data-id="${prox.id}">Descargar convocatoria</button><button class="btn" data-a="junta-acta" data-id="${prox.id}">Celebrada: redactar el acta</button></div>`
          : `<form class="hz-form" data-f="junta-reunion"><p class="hz-k">Convocar reunión de junta</p><div class="e0-2"><label>Fecha<input type="date" name="f" value="${rel(7)}"></label><label>Hora<input name="h" value="19:30"></label></div><label>Orden del día (un punto por línea)<textarea name="orden" rows="3"></textarea></label><button class="btn">Convocar</button></form>`}</div></div>
      <div class="hz-box" style="margin-top:16px"><p class="hz-k">Tareas de la junta</p><div class="e0-kan">${COL.map(col => `<div><p class="e0-kan-h">${col} · ${J.tareas.filter(x => x.e === col).length}</p>${J.tareas.filter(x => x.e === col).map(x => `<div class="e0-tarea"><b>${esc(x.t)}</b><span>${esc(nom(x.r))} · ${fecha(x.f)}${col !== 'Hecha' && dias(x.f) < 0 ? ' · <em>fuera de plazo</em>' : ''}</span>${col !== 'Hecha' ? `<button class="linkbtn" data-a="tarea" data-id="${x.id}">${col === 'Pendiente' ? 'Empezar' : 'Hecha'} →</button>` : ''}</div>`).join('')}</div>`).join('')}</div>
        <form class="hz-form e0-tf" data-f="tarea"><input name="t" placeholder="Nueva tarea" required maxlength="120" aria-label="Nueva tarea"><select name="r" aria-label="Responsable">${miembros.map(c => `<option value="${c.id}">${esc(c.p.n)}</option>`).join('')}</select><input type="date" name="f" value="${rel(7)}" aria-label="Fecha límite"><button class="btn ghost">Añadir</button></form></div>
      <div class="hz-grid c2" style="margin-top:16px">
        <div class="hz-box"><p class="hz-k">Autorizaciones de pago · desde ${eur(J.limite)} firman ${J.firmas} personas</p>${firmar.map(x => { const ok = J.aprob[x.id] || []; return `<div class="e0-acu"><div><b>${esc(x.c)}</b><span>${eur(x.imp, 2)} · vence ${fecha(x.venc)} · firmado por ${ok.length ? ok.map(nom).map(esc).join(', ') : 'nadie'}</span></div>${ok.length >= J.firmas ? pill('Autorizado', 'ok') : ok.includes(fi) ? pill('Ya has firmado') : `<button class="btn ghost" data-a="firmar" data-id="${x.id}">Firmar</button>`}</div>`; }).join('') || '<p class="small muted">No hay pagos grandes pendientes.</p>'}
          <p class="small muted">Firmas como <select id="e0-yo-j" aria-label="Miembro de la junta que firma">${miembros.map(c => `<option value="${c.id}" ${c.id === fi ? 'selected' : ''}>${esc(c.p.n)}</option>`).join('')}</select></p></div>
        <div class="hz-box"><p class="hz-k">Tablón de la junta</p><div class="e0-chat">${J.notas.map(n => `<p><b>${esc(nom(n.w))}</b>${esc(n.t)}<span>${fecha(n.f)}</span></p>`).join('')}</div>
          <form class="e0-chat-f" data-f="junta-nota"><input name="t" placeholder="Escribe a la junta" maxlength="300" aria-label="Mensaje para la junta"><button class="btn ghost">Enviar</button></form></div></div>
      <div class="hz-box" style="margin-top:16px"><p class="hz-k">Actas de la junta · internas</p>${pas.map(r => `<div class="e0-acu"><div><b>Reunión del ${fecha(r.f)}</b><span>${esc(r.orden.join(' · '))}</span></div><button class="linkbtn" data-a="junta-acta-dl" data-id="${r.id}">Descargar acta</button></div>`).join('') || '<p class="small muted">Todavía no hay actas.</p>'}
        <p class="small muted">Las actas de junta se guardan en Documentos › Actas como «solo la junta». Las de asamblea las ven todas las socias.</p></div>`;
  }

  // ---------- Contabilidad ----------
  const suma = (l) => l.reduce((a, m) => a + (Number(m.imp) || 0), 0);
  const anioMov = () => D.mov.filter(m => m.f.slice(0, 4) === String(new Date().getFullYear()));
  function saldos() { const r = { ...D.saldoIni }; D.mov.forEach(m => { r[m.cta] = (r[m.cta] || 0) + (m.t === 'i' ? 1 : -1) * m.imp; }); return r; }
  function contabilidad() {
    const z = sub.conta, mv = anioMov(), ing = suma(mv.filter(m => m.t === 'i')), gas = suma(mv.filter(m => m.t === 'g')), sl = saldos(), anio = new Date().getFullYear();
    const pendN = D.pend.length;
    const tabs = [['resumen', 'Resumen'], ['movimientos', 'Libro de caja'], ['pendientes', 'Cobros y pagos' + (pendN ? ' · ' + pendN : '')], ['proyectos', 'Proyectos'], ['presupuesto', 'Presupuesto'], ['subvenciones', 'Subvenciones'], ['donaciones', 'Donaciones'], ['cuentas', 'Cierre y gestoría']];
    let body = '';
    if (z === 'resumen') {
      const fila = (t, c) => { const real = suma(mv.filter(m => m.t === t && m.cat === c)), pre = D.presu[t][c] || 0; return `<div class="e0-pp"><span>${esc(c)}</span><em>${eur(real)} <small>de ${eur(pre)}</small></em><div class="e0-bar ${t === 'g' && real > pre ? 'over' : ''}"><i style="width:${pre ? Math.min(100, real / pre * 100) : real ? 100 : 0}%"></i></div></div>`; };
      const sinJ = D.mov.filter(m => m.t === 'g' && !m.just), meses = [];
      for (let k = 11; k >= 0; k--) { const f = new Date(); f.setDate(1); f.setMonth(f.getMonth() - k); const key = f.toISOString().slice(0, 7), l = D.mov.filter(m => m.f.slice(0, 7) === key); meses.push({ n: f.toLocaleDateString('es-ES', { month: 'short' }).replace('.', ''), i: suma(l.filter(m => m.t === 'i')), g: suma(l.filter(m => m.t === 'g')) }); }
      const tope = Math.max(1, ...meses.map(x => Math.max(x.i, x.g)));
      const cob = suma(D.pend.filter(x => x.t === 'c')), pag = suma(D.pend.filter(x => x.t === 'p')), sl2 = sl.banco + sl.caja;
      body = `<div class="hz-grid c2"><div class="hz-box"><p class="hz-k">Ingresos y gastos · últimos 12 meses</p>
          <div class="e0-chart" role="img" aria-label="Gráfico de ingresos y gastos por mes">${meses.map(x => `<div title="${x.n}: ingresos ${eur(x.i)}, gastos ${eur(x.g)}"><span class="i" style="height:${x.i / tope * 100}%"></span><span class="g" style="height:${x.g / tope * 100}%"></span><small>${x.n}</small></div>`).join('')}</div>
          <p class="e0-ley"><span class="i"></span>Ingresos <span class="g"></span>Gastos</p></div>
        <div class="hz-box"><p class="hz-k">Tesorería prevista</p>
          <div class="e0-acu"><span>Saldo hoy en banco y caja</span><b>${eur(sl2)}</b></div>
          <div class="e0-acu"><span>Pendiente de cobrar</span><b class="e0-imp i">+${eur(cob)}</b></div>
          <div class="e0-acu"><span>Pendiente de pagar</span><b class="e0-imp g">−${eur(pag)}</b></div>
          <div class="e0-acu"><span><b>Saldo cuando todo se cobre y se pague</b></span><b>${eur(sl2 + cob - pag)}</b></div>
          <p class="small muted">Sin conciliar con el banco: ${D.mov.filter(m => m.cta === 'banco' && !m.conc).length} movimientos. <button class="linkbtn" data-sub="conta:movimientos">Revisarlos</button></p></div></div>
        <div class="hz-grid c2" style="margin-top:16px"><div class="hz-box"><p class="hz-k">Ingresos ${anio} · real frente a presupuesto</p>${CAT.i.map(c => fila('i', c)).join('')}</div>
        <div class="hz-box"><p class="hz-k">Gastos ${anio} · real frente a presupuesto</p>${CAT.g.map(c => fila('g', c)).join('')}</div></div>
        <div class="hz-box" style="margin-top:16px"><p class="hz-k">Obligaciones de la asociación · próximas fechas</p>${obligaciones().map(o => `<div class="e0-acu"><div><b>${esc(o.n)}</b><span>${esc(o.d)}</span></div>${o.aplica ? pill(fecha(o.f) + ' · en ' + dias(o.f) + ' días', dias(o.f) <= 30 ? 'warn' : 'info') : pill('No os aplica')}</div>`).join('')}<p class="small muted">Orientativo y para entidades de ámbito estatal o autonómico sin actividad económica relevante. Confirmadlo con vuestra gestoría.</p></div>
        ${sinJ.length ? `<div class="hz-box e0-alerta"><b>${sinJ.length} gastos sin justificante</b><span>${sinJ.map(m => esc(m.c) + ' (' + eur(m.imp) + ')').join(' · ')}. Sube la factura a Documentos y márcalo en el libro de caja: sin justificante no se puede imputar a una subvención.</span></div>` : ''}`;
    }
    if (z === 'movimientos') {
      const FM = { '': 'Todos', i: 'Ingresos', g: 'Gastos', sj: 'Sin justificante', sc: 'Sin conciliar' };
      const l = D.mov.filter(m => !fMov || (fMov === 'i' || fMov === 'g' ? m.t === fMov : fMov === 'sj' ? m.t === 'g' && !m.just : m.cta === 'banco' && !m.conc)).sort((a, b) => b.f.localeCompare(a.f));
      const pN = id => (D.proyectos.find(x => x.id === id) || {}).n;
      body = `<div class="e0-lay"><div><div class="hz-filters">${Object.entries(FM).map(([k, t]) => `<button type="button" data-a="fmov" data-id="${k}" aria-pressed="${k === fMov}">${t}</button>`).join('')}</div>
        <div class="hz-box hz-scroll"><table class="hz-table e0-libro"><thead><tr><th>Fecha</th><th>Concepto</th><th>Partida</th><th style="text-align:right">Importe</th><th>Justificante</th><th>Banco</th><th></th></tr></thead><tbody>
          ${l.map(m => { const dc = m.doc && D.docs.find(x => x.id === m.doc); return `<tr><td>${fecha(m.f)}</td><td><b>${esc(m.c)}</b><small>${m.cta === 'caja' ? 'Caja' : 'Banco'}${m.proy ? ' · ' + esc(pN(m.proy) || '') : ''}${m.subv ? ' · imputado a ' + esc((D.subv.find(x => x.id === m.subv) || {}).n || '') : ''}</small></td><td>${esc(m.cat)}<small>cuenta ${cta(m)}</small></td><td class="e0-imp ${m.t}">${m.t === 'i' ? '+' : '−'}${eur(m.imp, 2)}</td>
          <td class="e0-nw">${dc ? `<button class="linkbtn" data-a="bajar" data-id="${dc.id}" title="${esc(dc.n)}">${pill('Adjunto', 'ok')}</button>` : `<button class="linkbtn" data-a="just" data-id="${m.id}">${m.just ? pill('Sí', 'ok') : pill('Falta', 'warn')}</button>`}${!dc ? ` <button class="linkbtn" data-a="adjuntar" data-id="${m.id}">Adjuntar</button>` : ''}</td>
          <td>${m.cta === 'banco' ? `<button class="linkbtn" data-a="conc" data-id="${m.id}" aria-label="${m.conc ? 'Conciliado' : 'Sin conciliar'}">${m.conc ? pill('✓', 'ok') : pill('Revisar')}</button>` : '—'}</td>
          <td><button class="linkbtn" data-a="borrar-mov" data-id="${m.id}" aria-label="Borrar movimiento">Borrar</button></td></tr>`; }).join('') || '<tr><td colspan="7">No hay movimientos con este filtro.</td></tr>'}
        </tbody></table></div><input type="file" id="e0-adj" hidden></div>
        <div class="e0-side"><form class="hz-box hz-form" data-f="mov"><p class="hz-k">Apuntar un movimiento</p>
          <div class="e0-2"><label>Tipo<select name="t" id="e0-t"><option value="g">Gasto</option><option value="i">Ingreso</option></select></label><label>Fecha<input type="date" name="f" value="${rel(0)}"></label></div>
          <label>Concepto<input name="c" required maxlength="120"></label>
          <div class="e0-2"><label>Importe (€)<input name="imp" type="number" min="0" step="0.01" required></label><label>Cuenta<select name="cta"><option value="banco">Banco</option><option value="caja">Caja</option></select></label></div>
          <label>Partida<select name="cat">${CAT.g.map(c => `<option>${c}</option>`).join('')}${CAT.i.map(c => `<option>${c}</option>`).join('')}</select></label>
          <div class="e0-2"><label>Proyecto<select name="proy"><option value="">General</option>${D.proyectos.map(x => `<option value="${x.id}">${esc(x.n)}</option>`).join('')}</select></label>
          <label>Subvención<select name="subv"><option value="">Ninguna</option>${D.subv.map(x => `<option value="${x.id}">${esc(x.n)}</option>`).join('')}</select></label></div>
          <label class="hz-chk"><input type="checkbox" name="just" checked> Tiene factura o justificante</label>
          <button class="btn">Apuntar</button></form>
        <form class="hz-box hz-form" data-f="extracto"><p class="hz-k">Importar el extracto del banco</p>
          <label>Pega el CSV del banco (fecha; concepto; importe)<textarea name="t" rows="4" placeholder="fecha;concepto;importe&#10;15/12/2026;Recibo luz;-62,40"></textarea></label>
          <button class="btn ghost">Importar y clasificar</button><p class="small muted">Se clasifica solo por palabras clave (cuota, alquiler, luz, donación…). Revísalo después.</p></form></div></div>`;
    }
    if (z === 'pendientes') {
      const fila = x => `<tr><td><b>${esc(x.c)}</b><small>${esc(x.quien || '')}${x.cat ? ' · ' + esc(x.cat) : ''}</small></td><td>${fecha(x.venc)}</td><td>${dias(x.venc) < 0 ? pill('Vencido hace ' + -dias(x.venc) + ' días', 'bad') : dias(x.venc) <= 15 ? pill('En ' + dias(x.venc) + ' días', 'warn') : pill('En ' + dias(x.venc) + ' días')}</td><td class="e0-imp ${x.t === 'c' ? 'i' : 'g'}">${eur(x.imp, 2)}</td>
        <td class="e0-nw"><button class="btn ghost" data-a="saldar" data-id="${x.id}">${x.t === 'c' ? 'Cobrado' : 'Pagado'}</button>${x.t === 'c' && dias(x.venc) < 0 ? ` <button class="linkbtn" data-a="reclamar" data-id="${x.id}">Reclamar</button>` : ''}</td></tr>`;
      const tabla = (t, tit) => { const l = D.pend.filter(x => x.t === t).sort((a, b) => a.venc.localeCompare(b.venc)); return `<div class="hz-box hz-scroll"><p class="hz-k">${tit} · ${eur(suma(l))}</p><table class="hz-table"><thead><tr><th>Concepto</th><th>Vence</th><th>Estado</th><th style="text-align:right">Importe</th><th></th></tr></thead><tbody>${l.map(fila).join('') || '<tr><td colspan="5">Nada pendiente.</td></tr>'}</tbody></table></div>`; };
      const cuotasP = D.censo.filter(x => !x.cuota && importe(x) > 0);
      body = `<div class="e0-lay"><div style="display:grid;gap:16px">${tabla('c', 'Pendiente de cobrar')}${tabla('p', 'Pendiente de pagar')}
          ${cuotasP.length ? `<div class="e0-sv"><b>${cuotasP.length} cuotas sin cobrar (${eur(cuotasP.reduce((a, x) => a + importe(x), 0))}).</b> Se gestionan desde Gestión › Cuotas, con recordatorio y remesa. <button class="linkbtn" data-a="ir-cuotas">Ir a cuotas</button></div>` : ''}</div>
        <form class="hz-box hz-form" data-f="pend"><p class="hz-k">Apuntar un cobro o un pago pendiente</p>
          <div class="e0-2"><label>Tipo<select name="t"><option value="p">Pago (factura recibida)</option><option value="c">Cobro (nos deben)</option></select></label><label>Vence<input type="date" name="venc" value="${rel(30)}"></label></div>
          <label>Concepto<input name="c" required maxlength="120"></label><label>Quién<input name="quien" maxlength="80"></label>
          <div class="e0-2"><label>Importe (€)<input name="imp" type="number" min="0" step="0.01" required></label><label>Partida<select name="cat">${CAT.g.map(c => `<option>${c}</option>`).join('')}${CAT.i.map(c => `<option>${c}</option>`).join('')}</select></label></div>
          <button class="btn">Apuntar</button><p class="small muted">Al marcarlo como cobrado o pagado pasa solo al libro de caja.</p></form></div>`;
    }
    if (z === 'proyectos') {
      const res = [...D.proyectos, { id: '', n: 'Estructura y funcionamiento', presu: 0 }].map(x => { const l = mv.filter(m => (m.proy || '') === x.id), i2 = suma(l.filter(m => m.t === 'i')), g2 = suma(l.filter(m => m.t === 'g')); return { ...x, i2, g2, r: i2 - g2 }; });
      body = `<div class="hz-box hz-scroll"><table class="hz-table"><thead><tr><th>Proyecto</th><th style="text-align:right">Ingresos</th><th style="text-align:right">Gastos</th><th style="text-align:right">Resultado</th><th>Gasto frente a presupuesto</th></tr></thead><tbody>
        ${res.map(x => `<tr><td><b>${esc(x.n)}</b>${x.presu ? `<small>Presupuesto de gasto: ${eur(x.presu)}</small>` : '<small>Local, seguros, suministros y bancos</small>'}</td><td class="e0-imp i">${eur(x.i2)}</td><td class="e0-imp g">${eur(x.g2)}</td><td class="e0-imp ${x.r >= 0 ? 'i' : 'g'}">${eur(x.r)}</td><td style="min-width:160px">${x.presu ? `<div class="e0-bar ${x.g2 > x.presu ? 'over' : ''}"><i style="width:${Math.min(100, x.g2 / x.presu * 100)}%"></i></div><small>${Math.round(x.g2 / x.presu * 100)} %</small>` : '—'}</td></tr>`).join('')}</tbody></table>
        <p class="small muted">Cada movimiento se asigna a un proyecto. Así sabéis qué actividad se paga sola, cuál necesita la cuota o una subvención, y tenéis los datos para la memoria.</p></div>
        <form class="hz-box hz-form" data-f="proyecto" style="margin-top:16px;max-width:520px"><p class="hz-k">Nuevo proyecto</p><div class="e0-2"><label>Nombre<input name="n" required maxlength="80"></label><label>Presupuesto de gasto (€)<input name="presu" type="number" min="0" step="10" value="0"></label></div><button class="btn ghost">Crear proyecto</button></form>`;
    }
    if (z === 'presupuesto') body = `<form class="hz-box hz-form" data-f="presu"><p class="hz-k">Presupuesto ${anio} · se aprueba en la asamblea</p>
        <div class="hz-grid c2"><div><p class="hz-k">Ingresos previstos</p>${CAT.i.map(c => `<label>${esc(c)}<input type="number" min="0" step="10" name="i:${esc(c)}" value="${D.presu.i[c] || 0}"></label>`).join('')}<p class="e0-tot">Total: ${eur(Object.values(D.presu.i).reduce((a, b) => a + b, 0))}</p></div>
        <div><p class="hz-k">Gastos previstos</p>${CAT.g.map(c => `<label>${esc(c)}<input type="number" min="0" step="10" name="g:${esc(c)}" value="${D.presu.g[c] || 0}"></label>`).join('')}<p class="e0-tot">Total: ${eur(Object.values(D.presu.g).reduce((a, b) => a + b, 0))}</p></div></div>
        <div class="hz-acts"><button class="btn">Guardar presupuesto</button><button type="button" class="btn ghost" data-a="presu-votar">Llevarlo a votación</button></div></form>`;
    if (z === 'subvenciones') body = `<div class="hz-grid c2">${D.subv.map(x => { const imp = D.mov.filter(m => m.t === 'g' && m.subv === x.id), j = suma(imp.filter(m => m.just)), sj = suma(imp.filter(m => !m.just)), falta = Math.max(0, x.conc - j);
        return `<div class="hz-box"><div class="e0-meta">${pill(x.estado, 'ok')}<span>Justificar antes del ${fecha(x.plazo)}</span>${dias(x.plazo) <= 30 ? pill('Quedan ' + dias(x.plazo) + ' días', 'warn') : ''}</div><b class="e0-t">${esc(x.n)}</b>
          <div class="e0-pp"><span>Justificado con factura</span><em>${eur(j)} <small>de ${eur(x.conc)}</small></em><div class="e0-bar"><i style="width:${Math.min(100, j / x.conc * 100)}%"></i></div></div>
          <p class="small muted">Cobrado: ${eur(x.cobrado)} · gastos imputados sin justificante: ${eur(sj)} · falta por justificar: <b>${eur(falta)}</b></p>
          <div class="hz-acts"><button class="linkbtn" data-a="cuenta-just" data-id="${x.id}">Descargar cuenta justificativa</button></div></div>`; }).join('')}</div>
        <div class="e0-sv"><b>¿Buscáis más ayudas?</b> Subvenciona revisa las convocatorias abiertas para asociaciones y os prepara la memoria.</div>`;
    if (z === 'donaciones') { const dn = mv.filter(m => m.cat === 'Donaciones');
      body = `<div class="hz-box hz-scroll"><table class="hz-table"><thead><tr><th>Fecha</th><th>Donante</th><th>NIF</th><th style="text-align:right">Importe</th><th></th></tr></thead><tbody>
        ${dn.map(m => `<tr><td>${fecha(m.f)}</td><td>${esc(m.donante || m.c)}</td><td>${esc(m.nif || '—')}</td><td class="e0-imp i">${eur(m.imp, 2)}</td><td><button class="linkbtn" data-a="certificado" data-id="${m.id}">Certificado</button></td></tr>`).join('') || '<tr><td colspan="5">No hay donaciones este año.</td></tr>'}</tbody></table>
        <p class="small muted">Si la asociación es de utilidad pública o está acogida a la Ley 49/2002, las donaciones desgravan: cada donante necesita su certificado y la asociación presenta el modelo 182 en enero. <button class="linkbtn" data-a="m182">Descargar listado para el modelo 182</button></p></div>`; }
    if (z === 'cuentas') body = `<div class="hz-grid c2"><div class="hz-box"><p class="hz-k">Cuentas anuales para la asamblea</p><pre class="e0-mem">${esc(textoCuentas())}</pre><div class="hz-acts"><button class="btn" data-a="cuentas-dl">Descargar</button><button class="btn ghost" data-a="cuentas-doc">Guardar en Documentos</button></div></div>
      <div class="hz-box"><p class="hz-k">Para la gestoría</p>
        <div class="e0-acu"><div><b>Libro diario</b><span>Cada movimiento con su asiento y sus cuentas (debe y haber), listo para importar en un programa contable.</span></div><button class="btn ghost" data-a="diario">CSV</button></div>
        <div class="e0-acu"><div><b>Sumas y saldos por cuenta</b><span>Total de cada cuenta del cuadro de entidades sin fines lucrativos.</span></div><button class="btn ghost" data-a="sumas">CSV</button></div>
        <div class="e0-acu"><div><b>Modelo 347</b><span>Terceros con más de 3.005,06 € en el año: ${terceros347().length ? terceros347().map(x => esc(x[0])).join(', ') : 'ninguno'}.</span></div><button class="btn ghost" data-a="m347">CSV</button></div>
        <div class="e0-acu"><div><b>Paquete de cierre</b><span>Diario, sumas y saldos, cuentas anuales y lista de justificantes en un solo archivo.</span></div><button class="btn" data-a="cierre">Descargar</button></div>
        <p class="small muted">Cuadro de cuentas orientativo: 720 cuotas, 740 subvenciones y donaciones, 705 actividades, 621 local, 628 suministros, 625 seguros, 627 comunicación, 626 bancos, 629 otros servicios, 572 banco y 570 caja.</p></div></div>`;
    return `<div class="hz-h"><div><p class="hz-k">Tesorería y cuentas claras</p><h2>Contabilidad</h2><p class="muted">Libro de caja, presupuesto, subvenciones y cuentas anuales, listos para la asamblea y para el registro.</p></div></div>
      <div class="hz-grid c4">${kpi('Resultado ' + anio, eur(ing - gas), (ing - gas) >= 0 ? 'superávit' : 'déficit', true)}${kpi('Ingresos', eur(ing), Math.round(ing / Math.max(1, Object.values(D.presu.i).reduce((a, b) => a + b, 0)) * 100) + ' % de lo previsto')}${kpi('Gastos', eur(gas), Math.round(gas / Math.max(1, Object.values(D.presu.g).reduce((a, b) => a + b, 0)) * 100) + ' % de lo previsto')}${kpi('Saldo', eur(sl.banco + sl.caja), 'banco ' + eur(sl.banco) + ' · caja ' + eur(sl.caja))}</div>
      ${subtabs('conta', tabs)}${body}`;
  }
  function proxima(mes, dia) { const h = new Date(), y = h.getFullYear(); let f = new Date(y, mes, dia, 12); if (f < h) f = new Date(y + 1, mes, dia, 12); return f.toISOString().slice(0, 10); }
  function obligaciones() {
    const mv = anioMov(), don = mv.some(m => m.cat === 'Donaciones'), prof = D.mov.some(m => m.t === 'g' && /monitor|profesional|gestor/i.test(m.c));
    const tri = [[0, 20], [3, 20], [6, 20], [9, 20]].map(([m, d]) => proxima(m, d)).sort()[0];
    return [
      { n: 'Modelo 182 · declaración de donativos', d: 'En enero, si la asociación está acogida a la Ley 49/2002 o es de utilidad pública.', f: proxima(0, 31), aplica: don },
      { n: 'Modelo 111 · retenciones a profesionales', d: 'Cada trimestre, si pagáis a profesionales o monitores con factura con retención.', f: tri, aplica: prof },
      { n: 'Modelo 347 · operaciones con terceros', d: 'En febrero, si algún proveedor o cliente supera 3.005,06 € en el año.', f: proxima(1, 28), aplica: terceros347().length > 0 },
      { n: 'Aprobación de cuentas en asamblea', d: 'En los seis meses siguientes al cierre del ejercicio, con el presupuesto del año.', f: proxima(5, 30), aplica: true },
      { n: 'Impuesto sobre sociedades (modelo 200)', d: 'En julio. Las asociaciones parcialmente exentas no lo presentan si ingresan menos de 75.000 € y cumplen las demás condiciones.', f: proxima(6, 25), aplica: suma(mv.filter(m => m.t === 'i')) >= 75000 },
    ];
  }
  function terceros347() { const t = {}; anioMov().forEach(m => { const k = m.donante || m.quien; if (k && m.cat !== 'Subvenciones') t[k] = (t[k] || 0) + m.imp; }); return Object.entries(t).filter(([, v]) => v > 3005.06); }
  function diario() {
    const l = D.mov.slice().sort((a, b) => a.f.localeCompare(b.f)); let n = 0;
    return '\uFEFFfecha;asiento;cuenta;concepto;debe;haber\n' + l.map(m => { n++; const c = String(m.imp.toFixed(2)).replace('.', ','), caja = CTA[m.cta];
      return m.t === 'g' ? `${m.f};${n};${cta(m)};${m.c};${c};\n${m.f};${n};${caja};${m.c};;${c}` : `${m.f};${n};${caja};${m.c};${c};\n${m.f};${n};${cta(m)};${m.c};;${c}`; }).join('\n');
  }
  function sumas() { const t = {}; D.mov.forEach(m => { const a = cta(m), b = CTA[m.cta]; t[a] = t[a] || [0, 0]; t[b] = t[b] || [0, 0]; if (m.t === 'g') { t[a][0] += m.imp; t[b][1] += m.imp; } else { t[b][0] += m.imp; t[a][1] += m.imp; } });
    return '\uFEFFcuenta;debe;haber;saldo\n' + Object.keys(t).sort().map(k => [k, ...t[k], t[k][0] - t[k][1]].map((v, i) => i ? v.toFixed(2).replace('.', ',') : v).join(';')).join('\n'); }
  function textoCuentas() {
    const mv = anioMov(), anio = new Date().getFullYear(), sl = saldos(), ing = suma(mv.filter(m => m.t === 'i')), gas = suma(mv.filter(m => m.t === 'g'));
    const lin = (t) => CAT[t].map(c => [c, suma(mv.filter(m => m.t === t && m.cat === c))]).filter(([, v]) => v).map(([c, v]) => `  ${c.padEnd(22, '.')} ${eur(v, 2).padStart(12)}`).join('\n');
    return [`CUENTAS ANUALES ${anio} · ${D.cfg.nombre}`, '', 'CUENTA DE RESULTADOS', 'Ingresos', lin('i'), `  ${'Total ingresos'.padEnd(22, '.')} ${eur(ing, 2).padStart(12)}`, '', 'Gastos', lin('g'), `  ${'Total gastos'.padEnd(22, '.')} ${eur(gas, 2).padStart(12)}`, '',
      `RESULTADO DEL EJERCICIO: ${eur(ing - gas, 2)} (${ing - gas >= 0 ? 'superávit' : 'déficit'})`, '', 'TESORERÍA A FECHA DE HOY', `  Banco: ${eur(sl.banco, 2)}`, `  Caja: ${eur(sl.caja, 2)}`, '',
      'SUBVENCIONES', ...D.subv.map(x => `  ${x.n}: concedida ${eur(x.conc)}, cobrada ${eur(x.cobrado)}.`), '', 'Documento generado con Escaño 0 · Factoría Lab. Lo aprueba la asamblea; revisadlo con vuestra gestoría si tenéis obligación de presentar cuentas.'].join('\n');
  }

  // ---------- Documentos ----------
  function documentos() {
    const c = sub.docs, q = qDoc.toLowerCase(), l = D.docs.filter(d => (!c || d.carp === c) && (!q || d.n.toLowerCase().includes(q))).sort((a, b) => b.f.localeCompare(a.f));
    const tam = n => n > 1e6 ? (n / 1e6).toFixed(1) + ' MB' : Math.max(1, Math.round(n / 1024)) + ' KB';
    return `<div class="hz-h"><div><p class="hz-k">Todo en su sitio</p><h2>Documentos</h2><p class="muted">Estatutos, actas, facturas, subvenciones, seguros y carteles. Cada documento es visible solo para la junta o para todas las socias.</p></div></div>
      <p class="adm-warn e0-warn"><b>Demo:</b> los archivos se guardan en este navegador y se pierden si borras sus datos. No subas documentos reales todavía. En la versión real se guardan cifrados en servidores de la UE.</p>
      <div class="e0-docs"><aside class="hz-box e0-carps"><button type="button" data-sub="docs:" aria-pressed="${!c}">Todas <small>${D.docs.length}</small></button>${CARPETAS.map(k => `<button type="button" data-sub="docs:${esc(k)}" aria-pressed="${c === k}">${esc(k)} <small>${D.docs.filter(d => d.carp === k).length}</small></button>`).join('')}</aside>
      <div><div class="hu-bar"><input type="search" id="e0-q" placeholder="Buscar un documento" value="${esc(qDoc)}" aria-label="Buscar documentos"></div>
        <div class="hz-box hz-scroll"><table class="hz-table"><thead><tr><th>Documento</th><th>Carpeta</th><th>Subido</th><th>Visible para</th><th></th></tr></thead><tbody>
        ${l.map(d => `<tr><td><b>${esc(d.n)}</b><small>${tam(d.size)} · ${esc(nom(d.por))}${d.texto || d.data ? '' : ' · solo la ficha en la demo'}</small></td><td>${esc(d.carp)}</td><td>${fecha(d.f)}</td>
          <td><button class="linkbtn" data-a="vis" data-id="${d.id}">${d.vis === 'todas' ? pill('Todas las socias', 'info') : pill('Solo la junta')}</button></td>
          <td class="e0-nw">${d.texto || d.data ? `<button class="linkbtn" data-a="bajar" data-id="${d.id}">Descargar</button> · ` : ''}<button class="linkbtn" data-a="borrar-doc" data-id="${d.id}">Borrar</button></td></tr>`).join('') || '<tr><td colspan="5">No hay documentos en esta carpeta.</td></tr>'}</tbody></table></div>
        <form class="hz-box hz-form e0-subir" data-f="subir"><p class="hz-k">Subir un documento</p>
          <div class="e0-2"><label>Archivo<input type="file" name="file" required></label><label>Carpeta<select name="carp">${CARPETAS.map(k => `<option ${k === c ? 'selected' : ''}>${esc(k)}</option>`).join('')}</select></label></div>
          <label>Visible para<select name="vis"><option value="junta">Solo la junta</option><option value="todas">Todas las socias</option></select></label>
          <button class="btn">Subir</button><p class="small muted">En la demo se guarda el archivo si ocupa 500 KB o menos; si es mayor, solo su ficha.</p></form></div></div>`;
  }

  // Memoria anual: se escribe sola con lo que ya está dentro
  function textoMemoria() {
    const pas = D.actividades.filter(a => dias(a.f) < 0), horas = pas.reduce((a, x) => a + (x.vol || 0) * (x.horas || 0), 0), asist = pas.reduce((a, x) => a + (x.asist || x.ins.length), 0);
    const altas = D.censo.filter(x => dias(x.alta) > -365).length, cer = D.vots.filter(v => !v.abierta);
    return [
      `MEMORIA DE ACTIVIDADES · ${D.cfg.nombre}`, '',
      `1. Quiénes somos`, `La asociación cuenta con ${D.censo.length} personas, ${conVoto().length} con derecho a voto. En los últimos doce meses se han incorporado ${altas}.`, '',
      `2. Actividades`, `Se han celebrado ${pas.length} actividades con ${asist} asistencias en total y ${horas} horas de voluntariado.`, ...pas.map(a => `- ${fecha(a.f)}: ${a.t} (${a.lugar}).`), '',
      `3. Participación y decisiones`, `Se han cerrado ${cer.length} votaciones. ${cer.map(v => `«${v.q}»: ${resultado(v).txt.toLowerCase()} con un ${resultado(v).part} % de participación.`).join(' ')}`,
      ...D.acuerdos.map(a => `- Acuerdo: ${a.t}. Responsable: ${a.r}. Estado: ${a.e.toLowerCase()}.`), '',
      `4. Cuentas de cuotas`, `Cuota general de ${eur(D.cuotas.general)} y reducida de ${eur(D.cuotas.reducida)}. Al día: ${D.censo.filter(x => x.cuota).length} personas.`, '',
      `Documento generado con Escaño 0 · Factoría Lab. Revisadlo antes de presentarlo.`,
    ].join('\n');
  }
  function memoria() {
    return `<div class="hz-h"><div><p class="hz-k">Se escribe sola</p><h2>Memoria anual</h2><p class="muted">La memoria que piden el registro de asociaciones y casi todas las subvenciones, con los datos que ya tenéis dentro.</p></div>
      <div class="hz-acts"><button class="btn" data-a="memoria">Descargar memoria</button></div></div>
      <div class="hz-box"><pre class="e0-mem">${esc(textoMemoria())}</pre></div>`;
  }

  // ---------- Lo que ve una socia ----------
  function socia() {
    const me = D.censo.find(x => x.id === D.me) || D.censo[1], A = D.asamblea;
    const ab = D.vots.filter(v => v.abierta), prox = D.actividades.filter(a => dias(a.f) >= 0).sort((a, b) => a.f.localeCompare(b.f));
    const SOC = rol() !== 'junta';
    return (SOC ? `<div class="hz-h"><div><p class="hz-k">${esc(D.cfg.nombre)}</p><h2>Hola, ${esc(me.n.split(' ')[0])}</h2><p class="muted">Tu cuota, las votaciones, la asamblea, las actividades y los documentos de tu asociación.</p></div></div>` : `<div class="hz-h"><div><p class="hz-k">Así lo ve cada persona del censo, desde el móvil</p><h2>Vista de socia</h2></div>
      <label class="e0-yo">Ver como<select id="e0-yo">${D.censo.map(x => `<option value="${x.id}" ${x.id === me.id ? 'selected' : ''}>${esc(x.n)}</option>`).join('')}</select></label></div>`) + `
      <div class="e0-movil${soloSocia() ? ' e0-solo' : ''}"><div class="e0-movil-h"><span class="e0-sig">${esc(D.cfg.siglas)}</span><b>${esc(D.cfg.nombre)}</b><span>Hola, ${esc(me.n.split(' ')[0])}</span></div>
        ${!me.cuota && me.tc !== 'exenta' ? `<div class="e0-card warn"><b>Tu cuota está pendiente</b><span>${eur(importe(me))} · ${me.dom ? 'se cobrará en la próxima remesa' : 'puedes pagarla en el local o por transferencia'}</span></div>` : ''}
        ${D.avisos.filter(a => a.portada).slice(0, 2).map(a => `<div class="e0-card"><span>${fecha(a.f)}</span><b>${esc(a.s)}</b><span>${esc(a.t)}</span></div>`).join('')}
        <p class="hz-k">Votaciones abiertas</p>
        ${!me.voto ? '<p class="small muted">No tienes derecho a voto, pero puedes seguir los resultados.</p>' : ab.map(v => v.votaron.includes(me.id) ? `<div class="e0-card ok"><b>${esc(v.q)}</b><span>Ya has votado. ${v.secreto ? 'El voto es secreto.' : ''}</span></div>` : `<div class="e0-card"><b>${esc(v.q)}</b><div class="e0-ops">${v.ops.map((o, i) => `<button class="btn ghost" data-a="votar" data-id="${v.id}" data-i="${i}">${esc(o)}</button>`).join('')}</div><span>Cierra ${fecha(v.cierre)}</span></div>`).join('') || '<p class="small muted">No hay votaciones abiertas.</p>'}
        ${me.voto ? `<p class="hz-k">${esc(A.t)} · ${fecha(A.f)}</p><div class="e0-card">${A.asist[me.id] === 'si' ? '<b>Has confirmado que vienes.</b>' : A.deleg[me.id] ? `<b>Has delegado tu voto en ${esc(nom(A.deleg[me.id]))}.</b>` : `<b>¿Vienes?</b><div class="e0-ops"><button class="btn ghost" data-a="voy">Sí, voy</button><select id="e0-deleg" aria-label="Delegar el voto en"><option value="">Delegar mi voto en…</option>${conVoto().filter(x => x.id !== me.id).map(x => `<option value="${x.id}">${esc(x.n)}</option>`).join('')}</select></div>`}</div>` : ''}
        <p class="hz-k">Actividades</p>${prox.map(a => `<div class="e0-card"><span>${fecha(a.f)} · ${esc(a.h)} · ${esc(a.lugar)}</span><b>${esc(a.t)}</b>${a.ins.includes(me.id) ? '<span class="e0-okt">Te has apuntado</span>' : a.ins.length >= a.aforo ? '<span>Completa</span>' : `<button class="btn ghost" data-a="apuntar" data-id="${a.id}">Apuntarme</button>`}</div>`).join('')}
        <p class="hz-k">Cuentas de la asociación</p><div class="e0-card"><b>Resultado ${new Date().getFullYear()}: ${eur(suma(anioMov().filter(m => m.t === 'i')) - suma(anioMov().filter(m => m.t === 'g')))}</b><span>Ingresos ${eur(suma(anioMov().filter(m => m.t === 'i')))} · gastos ${eur(suma(anioMov().filter(m => m.t === 'g')))}. Las cuentas completas se presentan en la asamblea.</span></div>
        <p class="hz-k">Documentos</p>${D.docs.filter(d => d.vis === 'todas').slice(0, 4).map(d => `<div class="e0-card"><b>${esc(d.n)}</b><span>${esc(d.carp)} · ${fecha(d.f)}</span>${d.texto || d.data ? `<button class="btn ghost" data-a="bajar" data-id="${d.id}">Descargar</button>` : ''}</div>`).join('') || '<p class="small muted">No hay documentos compartidos.</p>'}
        <p class="hz-k">Mis equipos</p>${D.grupos.filter(g => g.mi.includes(me.id)).map(g => equipoCard(g, true)).join('') || '<p class="small muted">No estás en ningún equipo. Pregunta a la junta cómo apuntarte.</p>'}
        <p class="hz-k">Material que puedes pedir prestado</p>${D.inv.filter(x => x.prestable).map(x => { const fuera = enPrestamo(x) >= x.cant, mio = x.prest.find(p => !p.dev && p.q === me.id), pedido = D.invSol.find(so => so.i === x.id && so.q === me.id);
          return `<div class="e0-card"><b>${esc(x.n)}</b><span>${mio ? 'Lo tienes tú hasta el ' + fecha(mio.hasta) : fuera ? 'Prestado ahora' : 'Disponible · ' + esc(x.ubic)}</span>${pedido ? '<span class="e0-okt">Pedido: la junta te responde</span>' : !mio && !fuera ? `<button class="btn ghost" data-a="pedir" data-id="${x.id}">Pedirlo prestado</button>` : ''}</div>`; }).join('')}
        <p class="hz-k">Propuestas</p>${D.props.map(p => `<div class="e0-card"><b>${esc(p.t)}</b><span>${p.apoyos.length} apoyos</span>${p.apoyos.includes(me.id) ? '<span class="e0-okt">La apoyas</span>' : `<button class="btn ghost" data-a="apoyar" data-id="${p.id}">Apoyar</button>`}</div>`).join('')}
      </div>`;
  }

  // ---------- Acciones ----------
  function clic(e) {
    const t = e.target.closest('[data-v],[data-a],[data-sub],[data-salir]'); if (!t || !root.contains(t) || t.closest('.hz-gate')) return;
    if (t.dataset.salir !== undefined) return;
    if (t.dataset.v) { vista = t.dataset.v; return pintar(true); }
    if (t.dataset.sub !== undefined) { const [z, ...k] = t.dataset.sub.split(':'); sub[z] = k.join(':'); return pintar(); }
    const a = t.dataset.a, id = t.dataset.id, me = D.censo.find(x => x.id === D.me);
    if (soloSocia() && !['votar', 'voy', 'apuntar', 'apoyar', 'bajar', 'deleg', 'pedir'].includes(a) && !t.dataset.v) return;
    if (a === 'csv') { descargar('libro-de-socias.csv', '\uFEFFnombre;correo;grupo;alta;cuota;voto\n' + D.censo.map(x => [x.n, x.m, x.g, x.alta, x.tc === 'exenta' ? 'exenta' : x.cuota ? 'al día' : 'pendiente', x.voto ? 'sí' : 'no'].join(';')).join('\n'), 'text/csv'); return; }
    if (a === 'voto') { const x = D.censo.find(y => y.id === id); x.voto = !x.voto; log(`${x.n}: ${x.voto ? 'ahora vota' : 'ya no vota'}.`); }
    if (a === 'pagar') { const x = D.censo.find(y => y.id === id); x.cuota = !x.cuota;
      if (x.cuota) { log(`Cuota de ${x.n} cobrada.`); D.mov.push({ id: 'm' + Date.now(), f: rel(0), c: 'Cuota de ' + x.n, cat: 'Cuotas', t: 'i', imp: importe(x), cta: x.dom ? 'banco' : 'caja', just: true, ref: 'cuota:' + x.id }); }
      else D.mov = D.mov.filter(m => m.ref !== 'cuota:' + x.id); }
    if (a === 'recordar') { const p = pendientes(); D.avisos.unshift({ f: rel(0), a: 'Cuota pendiente', n: p.length, s: 'Recordatorio de cuota', t: `Te recordamos que la cuota de ${D.cuotas.anio} está pendiente. Gracias por sostener la asociación.`, portada: false }); log(`Recordatorio de cuota a ${p.length} personas.`); toast(`Recordatorio enviado a ${p.length} personas (simulado).`); }
    if (a === 'remesa') { const p = pendientes().filter(x => x.dom); if (!p.length) return; D.cuotas.remesas.unshift({ f: rel(0), t: 'Remesa de cuotas ' + D.cuotas.anio, n: p.length, total: p.reduce((s, x) => s + importe(x), 0), e: 'Enviada al banco' }); p.forEach(x => { x.cuota = true; }); D.mov.push({ id: 'm' + Date.now(), f: rel(0), c: 'Remesa de cuotas ' + D.cuotas.anio, cat: 'Cuotas', t: 'i', imp: p.reduce((s2, x) => s2 + importe(x), 0), cta: 'banco', just: true }); log(`Remesa SEPA con ${p.length} recibos.`); toast('Remesa generada (simulada).'); }
    if (a === 'cerrar') { const v = D.vots.find(x => x.id === id); v.abierta = false; v.cierre = rel(0); const r = resultado(v); D.actas.unshift({ t: v.q, f: rel(0), a: `${r.txt}. Participación: ${r.part} %. ${v.ops.map((o, i) => o + ': ' + v.r[i]).join(', ')}.` }); log(`Cerrada la votación «${v.q}»: ${r.txt.toLowerCase()}.`); }
    if (a === 'acta') { const v = D.vots.find(x => x.id === id), r = resultado(v); descargar('acta-votacion.txt', `ACTA DE VOTACIÓN · ${D.cfg.nombre}\n\nPregunta: ${v.q}\nTipo: ${TIPOS[v.tipo]}, ${v.secreto ? 'secreto' : 'nominal'}\nCierre: ${fecha(v.cierre)}\n\n${v.ops.map((o, i) => `${o}: ${v.r[i]}`).join('\n')}\n\nParticipación: ${r.tot} de ${r.cen} (${r.part} %). Quórum exigido: ${D.cfg.quorum} %.\nMayoría: ${MAYORIAS[D.cfg.mayoria]}.\nResultado: ${r.txt}.\n`); return; }
    if (a === 'avotar') { const p = D.props.find(x => x.id === id); D.vots.unshift({ id: 'v' + Date.now(), q: '¿Aprobamos: ' + p.t.replace(/\.$/, '') + '?', ops: ['Sí', 'No', 'Abstención'], tipo: 'sino', secreto: D.cfg.secreto, cierre: rel(7), r: [0, 0, 0], abierta: true, votaron: [] }); log(`La propuesta «${p.t}» pasa a votación.`); sub.part = 'votaciones'; toast('Votación abierta.'); }
    if (a === 'memoria') { descargar('memoria-anual.txt', textoMemoria()); return; }
    if (a === 'votar' && me) { const v = D.vots.find(x => x.id === id); if (!v.votaron.includes(me.id)) { v.r[+t.dataset.i]++; v.votaron.push(me.id); toast('Voto registrado.'); } }
    if (a === 'voy' && me) { D.asamblea.asist[me.id] = 'si'; delete D.asamblea.deleg[me.id]; }
    if (a === 'apuntar' && me) { const x = D.actividades.find(y => y.id === id); if (!x.ins.includes(me.id) && x.ins.length < x.aforo) x.ins.push(me.id); }
    if (a === 'apoyar' && me) { const p = D.props.find(x => x.id === id); if (!p.apoyos.includes(me.id)) p.apoyos.push(me.id); }
    if (a === 'pedir') { if (!D.invSol.some(so => so.i === id && so.q === D.me)) D.invSol.push({ id: 'so' + Date.now(), i: id, q: D.me, f: rel(3), m: 'Pedido desde su acceso' }); toast('Pedido enviado a la junta.'); }
    if (a === 'sol-ok' || a === 'sol-no') { const so = D.invSol.find(y => y.id === id), x = D.inv.find(y => y.id === so.i); D.invSol = D.invSol.filter(y => y.id !== id); if (a === 'sol-ok' && x) { x.prest.push({ q: so.q, desde: rel(0), hasta: rel(7) }); log(`${x.n} prestado a ${nom(so.q)}.`); } }
    if (a === 'inv-mas' || a === 'inv-menos') { const x = D.inv.find(y => y.id === id), dd = a === 'inv-mas' ? 1 : -1; if (x.cant + dd < 0) return; x.cant += dd; D.invMov.push({ f: rel(0), t: x.n, d: dd, por: D.me, m: 'Ajuste manual' }); }
    if (a === 'inv-dev') { const x = D.inv.find(y => y.id === id), p = x.prest.find(y => !y.dev); if (p) { p.dev = rel(0); log(`${x.n} devuelto por ${nom(p.q)}.`); } }
    if (a === 'inv-vender') { const x = D.inv.find(y => y.id === id); if (x.cant < 1) return toast('No queda stock.'); x.cant--; D.invMov.push({ f: rel(0), t: x.n, d: -1, por: D.me, m: 'Venta' }); D.mov.push({ id: 'm' + Date.now(), f: rel(0), c: 'Venta: ' + x.n, cat: 'Actividades', t: 'i', imp: x.precio, cta: 'caja', just: true }); toast('Venta apuntada en Contabilidad.'); }
    if (a === 'inv-csv') { descargar('inventario.csv', '\uFEFFarticulo;categoria;ubicacion;cantidad;minimo;valor_unidad;valor_total;prestado\n' + D.inv.map(x => [x.n, x.cat, x.ubic, x.cant, x.min, String(x.valor).replace('.', ','), String(Math.round(x.cant * x.valor * 100) / 100).replace('.', ','), enPrestamo(x)].join(';')).join('\n'), 'text/csv'); return; }
    if (a === 'tarea') { const x = D.junta.tareas.find(y => y.id === id); x.e = x.e === 'Pendiente' ? 'En marcha' : 'Hecha'; if (x.e === 'Hecha') log(`Tarea de junta hecha: ${x.t}.`); }
    if (a === 'firmar') { const fi = firmante(), l = D.junta.aprob[id] = D.junta.aprob[id] || []; if (!l.includes(fi)) l.push(fi); const x = D.pend.find(y => y.id === id); log(`${nom(fi)} firma el pago «${x.c}».`); if (l.length >= D.junta.firmas) toast('Pago autorizado: ya puede hacerse.'); }
    if (a === 'junta-conv') { const r = D.junta.reuniones.find(y => y.id === id); descargar('convocatoria-junta.txt', `CONVOCATORIA DE LA JUNTA DIRECTIVA · ${D.cfg.nombre}\n\n${fecha(r.f)}, ${r.h}, ${r.lugar}.\n\nOrden del día:\n${r.orden.map((o, i) => (i + 1) + '. ' + o).join('\n')}`); return; }
    if (a === 'junta-acta') { const r = D.junta.reuniones.find(y => y.id === id); r.hecha = true; r.acta = `Asisten: ${D.junta.cargos.map(c => nom(c.id)).join(', ')}.\n` + r.orden.map((o, i) => `${i + 1}. ${o}: (escribe aquí lo que se acordó)`).join('\n');
      D.docs.unshift({ id: 'd' + Date.now(), n: `Acta de junta ${fecha(r.f)}.txt`, carp: 'Actas', f: rel(0), size: r.acta.length, por: D.me, vis: 'junta', texto: 'ACTA DE LA JUNTA DIRECTIVA\n\n' + r.acta }); log('Acta de junta guardada en Documentos.'); toast('Acta creada en Documentos › Actas, solo para la junta.'); }
    if (a === 'junta-acta-dl') { const r = D.junta.reuniones.find(y => y.id === id); descargar('acta-junta.txt', `ACTA DE LA JUNTA DIRECTIVA · ${D.cfg.nombre}\n${fecha(r.f)}\n\n${r.acta || ''}`); return; }
    if (a === 'just') { const m = D.mov.find(x => x.id === id); m.just = !m.just; }
    if (a === 'fmov') { fMov = id; return pintar(); }
    if (a === 'conc') { const m = D.mov.find(x => x.id === id); m.conc = !m.conc; }
    if (a === 'adjuntar') { adjPara = id; root.querySelector('#e0-adj').click(); return; }
    if (a === 'ir-cuotas') { vista = 'gestion'; sub.gestion = 'cuotas'; return pintar(true); }
    if (a === 'saldar') { const x = D.pend.find(y => y.id === id); D.pend = D.pend.filter(y => y.id !== id); D.mov.push({ id: 'm' + Date.now(), f: rel(0), c: x.c, cat: x.cat || (x.t === 'c' ? 'Otros ingresos' : 'Otros gastos'), t: x.t === 'c' ? 'i' : 'g', imp: x.imp, cta: 'banco', just: x.t === 'c', conc: false, quien: x.quien, ...(x.proy ? { proy: x.proy } : {}), ...(x.subv && x.t === 'p' ? { subv: x.subv } : {}) });
      if (x.subv && x.t === 'c') { const sv = D.subv.find(y => y.id === x.subv); if (sv) sv.cobrado += x.imp; } log(`${x.t === 'c' ? 'Cobrado' : 'Pagado'}: ${x.c} (${eur(x.imp)}).`); toast('Pasado al libro de caja.'); }
    if (a === 'reclamar') { const x = D.pend.find(y => y.id === id); descargar('reclamacion.txt', `Hola:\n\nOs escribimos desde ${D.cfg.nombre}. Según nuestros datos, está pendiente «${x.c}», por ${eur(x.imp, 2)}, con vencimiento el ${fecha(x.venc)}.\n\n¿Podéis confirmarnos cuándo se hará el pago? Si ya está hecho, decídnoslo y lo revisamos.\n\nGracias,\nla tesorería`); return; }
    if (a === 'diario') { descargar('libro-diario.csv', diario(), 'text/csv'); return; }
    if (a === 'sumas') { descargar('sumas-y-saldos.csv', sumas(), 'text/csv'); return; }
    if (a === 'm347') { descargar('modelo-347.csv', '\uFEFFtercero;importe\n' + terceros347().map(([k, v]) => k + ';' + v.toFixed(2).replace('.', ',')).join('\n'), 'text/csv'); return; }
    if (a === 'cierre') { const sj = D.mov.filter(m => m.t === 'g' && !m.just && !m.doc); descargar('cierre-' + new Date().getFullYear() + '.txt', textoCuentas() + '\n\n==== LIBRO DIARIO ====\n' + diario().slice(1) + '\n\n==== SUMAS Y SALDOS ====\n' + sumas().slice(1) + '\n\n==== GASTOS SIN JUSTIFICANTE ====\n' + (sj.map(m => `${m.f} · ${m.c} · ${eur(m.imp, 2)}`).join('\n') || 'Ninguno')); return; }
    if (a === 'borrar-mov') { const m = D.mov.find(x => x.id === id); if (!t.dataset.ok) { t.dataset.ok = 1; t.textContent = '¿Seguro?'; return; } D.mov = D.mov.filter(x => x.id !== id); log(`Borrado el movimiento «${m.c}».`); }
    if (a === 'presu-votar') { D.vots.unshift({ id: 'v' + Date.now(), q: `¿Aprobamos el presupuesto de ${new Date().getFullYear() + 1}? Ingresos ${eur(Object.values(D.presu.i).reduce((x, y) => x + y, 0))}, gastos ${eur(Object.values(D.presu.g).reduce((x, y) => x + y, 0))}.`, ops: ['Sí', 'No', 'Abstención'], tipo: 'sino', secreto: false, cierre: D.asamblea.f, r: [0, 0, 0], abierta: true, votaron: [] }); log('El presupuesto pasa a votación.'); vista = 'part'; sub.part = 'votaciones'; toast('Votación del presupuesto abierta.'); }
    if (a === 'cuenta-just') { const x = D.subv.find(y => y.id === id), l = D.mov.filter(m => m.t === 'g' && m.subv === id); descargar('cuenta-justificativa.csv', '\uFEFFfecha;concepto;partida;importe;justificante\n' + l.map(m => [m.f, m.c, m.cat, String(m.imp).replace('.', ','), m.just ? 'sí' : 'falta'].join(';')).join('\n') + `\n;Total;;${String(suma(l)).replace('.', ',')};\n;Concedido: ${x.n};;${x.conc};`, 'text/csv'); return; }
    if (a === 'certificado') { const m = D.mov.find(x => x.id === id); descargar('certificado-donacion.txt', `CERTIFICADO DE DONACIÓN\n\n${D.cfg.nombre} certifica que ${m.donante || ''}${m.nif ? ', con NIF ' + m.nif : ''}, ha realizado el ${fecha(m.f)} una donación dineraria e irrevocable de ${eur(m.imp, 2)} para sus fines.\n\nFirmado: la tesorería.\n\n(Modelo de ejemplo. La desgravación solo se aplica a entidades acogidas a la Ley 49/2002.)`); return; }
    if (a === 'm182') { const l = anioMov().filter(m => m.cat === 'Donaciones'); descargar('modelo-182.csv', '\uFEFFnif;donante;importe\n' + l.map(m => [m.nif || '', m.donante || m.c, String(m.imp).replace('.', ',')].join(';')).join('\n'), 'text/csv'); return; }
    if (a === 'cuentas-dl') { descargar('cuentas-anuales.txt', textoCuentas()); return; }
    if (a === 'cuentas-doc') { const tx = textoCuentas(); D.docs.unshift({ id: 'd' + Date.now(), n: `Cuentas anuales ${new Date().getFullYear()}.txt`, carp: 'Contabilidad', f: rel(0), size: tx.length, por: 's1', vis: 'todas', texto: tx }); log('Cuentas anuales guardadas en Documentos.'); toast('Guardadas en Documentos › Contabilidad.'); }
    if (a === 'convocatoria') { const A = D.asamblea; descargar('convocatoria.txt', `CONVOCATORIA · ${D.cfg.nombre}\n\nSe convoca la ${A.t.toLowerCase()} el ${fecha(A.f)} a las ${A.h} en ${A.lugar}.\n\nOrden del día:\n${A.orden.map((o, i) => (i + 1) + '. ' + o).join('\n')}\n\nSi no puedes asistir, delega tu voto desde Escaño 0.`); return; }
    if (a === 'vis') { const d = D.docs.find(x => x.id === id); d.vis = d.vis === 'todas' ? 'junta' : 'todas'; }
    if (a === 'bajar') { const d = D.docs.find(x => x.id === id); if (d.data) { const l = document.createElement('a'); l.href = d.data; l.download = d.n; document.body.appendChild(l); l.click(); l.remove(); } else descargar(d.n.replace(/\.[a-z]+$/i, '') + '.txt', d.texto || ''); return; }
    if (a === 'borrar-doc') { if (!t.dataset.ok) { t.dataset.ok = 1; t.textContent = '¿Seguro?'; return; } const d = D.docs.find(x => x.id === id); D.docs = D.docs.filter(x => x.id !== id); log(`Borrado el documento «${d.n}».`); }
    if (a === 'reset') { D = migrar(ejemplo()); fMov = ''; vista = 'resumen'; toast('Datos de ejemplo restablecidos.'); }
    save(); pintar();
  }
  root.addEventListener('input', e => { if (e.target.id !== 'e0-q') return; qDoc = e.target.value; const pos = e.target.selectionStart; pintar(); const n = root.querySelector('#e0-q'); n.focus(); try { n.setSelectionRange(pos, pos); } catch (x) {} });
  root.addEventListener('change', e => { if (e.target.id !== 'e0-adj' || !adjPara) return; const file = e.target.files[0], m = D.mov.find(x => x.id === adjPara); adjPara = null; if (!file || !m) return;
    const doc = { id: 'd' + Date.now(), n: file.name, carp: 'Contabilidad', f: rel(0), size: file.size, por: 's1', vis: 'junta', mov: m.id };
    const fin = () => { D.docs.unshift(doc); m.doc = doc.id; m.just = true; log(`Justificante adjunto a «${m.c}».`); save(); toast('Justificante guardado en Documentos › Contabilidad.'); pintar(); };
    if (file.size > 500 * 1024) return fin(); const rd = new FileReader(); rd.onload = () => { doc.data = rd.result; fin(); }; rd.readAsDataURL(file); });
  function cambio(e) {
    const t = e.target;
    if (t.dataset.acu !== undefined) { const ac = D.acuerdos[+t.dataset.acu]; ac.e = t.value; log(`Acuerdo «${ac.t}»: ${t.value.toLowerCase()}.`); save(); return pintar(); }
    if (t.dataset.gt) { const [gid, tid] = t.dataset.gt.split(':'), x = D.grupos.find(g => g.id === gid).tareas.find(y => y.id === tid); x.hecha = t.checked; save(); return pintar(); }
    if (t.id === 'e0-yo' || t.id === 'e0-yo-j') { D.me = t.value; save(); return pintar(); }
    if (t.id === 'e0-deleg' && t.value) { D.asamblea.deleg[D.me] = t.value; delete D.asamblea.asist[D.me]; save(); toast('Voto delegado.'); return pintar(); }
  }
  function enviar(e) {
    const f = e.target.closest('form[data-f]'); if (!f) return; e.preventDefault();
    const d = Object.fromEntries(new FormData(f)), k = f.dataset.f;
    if (soloSocia() && k !== 'chat') return;
    if (k === 'alta') { if (!d.n.trim() || !d.m.trim()) return toast('Faltan el nombre o el correo.'); D.censo.push({ id: 's' + Date.now(), n: d.n.trim(), m: d.m.trim(), g: d.g.trim() || 'Socias', voto: !!d.voto, cuota: false, tc: d.tc, dom: false, alta: rel(0) }); log(`Alta de ${d.n.trim()}.`); toast('Persona añadida.'); }
    if (k === 'importar') { const filas = csv(d.t || ''); let n = 0; filas.forEach(r => { const nn = r.nombre || r.name, mm = r.correo || r.email; if (nn && mm && !D.censo.some(x => x.m === mm)) { D.censo.push({ id: 's' + Date.now() + n, n: nn, m: mm, g: r.grupo || 'Socias', voto: true, cuota: false, tc: 'general', dom: false, alta: rel(0) }); n++; } }); log(`Importadas ${n} personas.`); toast(n ? `${n} personas importadas.` : 'No se ha importado nadie: revisa que haya columnas nombre y correo.'); }
    if (k === 'importes') { D.cuotas.anio = +d.anio || D.cuotas.anio; D.cuotas.general = +d.general || 0; D.cuotas.reducida = +d.reducida || 0; toast('Importes guardados.'); }
    if (k === 'aviso') { const g = grupos().find(x => x[0] === d.a); D.avisos.unshift({ f: rel(0), a: g[1], n: g[2].length, s: d.s.trim(), t: d.t.trim(), portada: !!d.portada }); log(`Aviso «${d.s.trim()}» a ${g[2].length} personas.`); toast(`Aviso enviado a ${g[2].length} personas (simulado).`); }
    if (k === 'actividad') { D.actividades.push({ id: 'ac' + Date.now(), t: d.t.trim(), f: d.f, h: d.h, lugar: d.lugar.trim(), aforo: +d.aforo || 20, vol: +d.vol || 0, horas: 2, ins: [] }); log(`Nueva actividad: ${d.t.trim()}.`); toast('Actividad publicada.'); }
    if (k === 'mov') { const imp = Math.abs(+d.imp || 0); if (!d.c.trim() || !imp) return toast('Faltan el concepto o el importe.'); const t = CAT.i.includes(d.cat) && !CAT.g.includes(d.cat) ? 'i' : CAT.g.includes(d.cat) && !CAT.i.includes(d.cat) ? 'g' : d.t; D.mov.push({ id: 'm' + Date.now(), f: d.f || rel(0), c: d.c.trim(), cat: d.cat, t, imp, cta: d.cta, just: !!d.just, conc: false, ...(d.subv ? { subv: d.subv } : {}), ...(d.proy ? { proy: d.proy } : {}) }); log(`Apuntado: ${d.c.trim()} (${eur(imp)}).`); toast('Movimiento apuntado.'); }
    if (k === 'extracto') { const reglas = [[/cuota|socio|socia/i, 'Cuotas', 'i'], [/donaci|donativo/i, 'Donaciones', 'i'], [/subvenci|ayuntamiento|diputaci|xunta|junta de|gobierno/i, 'Subvenciones', 'i'], [/alquiler|arrend/i, 'Local', 'g'], [/luz|agua|gas|electric|telefon|internet/i, 'Suministros', 'g'], [/seguro|p[oó]liza/i, 'Seguros', 'g'], [/comisi[oó]n|mantenimiento cuenta|gestor/i, 'Gestoría y bancos', 'g'], [/imprenta|cartel|publicidad|redes/i, 'Comunicación', 'g']];
      let n = 0; csv(d.t || '').forEach(r => { const imp = Hz.num(r.importe || r.cantidad || ''); if (!imp || !(r.concepto || r.descripcion)) return; const c = r.concepto || r.descripcion; const rg = reglas.find(([re]) => re.test(c)); const t = imp > 0 ? 'i' : 'g'; const cat = rg && rg[2] === t ? rg[1] : t === 'i' ? 'Otros ingresos' : 'Otros gastos'; const pr = PROY_AUTO.find(([re]) => re.test(c)); D.mov.push({ id: 'm' + Date.now() + n, f: Hz.fechaIso(r.fecha) || rel(0), c, cat, t, imp: Math.abs(imp), cta: 'banco', just: t === 'i', conc: true, ...(pr ? { proy: pr[1] } : {}) }); n++; });
      log(`Importados ${n} movimientos del banco.`); toast(n ? `${n} movimientos importados y clasificados.` : 'No se ha importado nada: revisa que haya columnas fecha, concepto e importe.'); sub.conta = 'movimientos'; }
    if (k === 'gtarea') { const g = D.grupos.find(x => x.id === f.dataset.id); if (!d.t.trim()) return; g.tareas.push({ id: 'gt' + Date.now(), t: d.t.trim(), r: d.r, hecha: false }); }
    if (k === 'equipo') { const mi = new FormData(f).getAll('mi'); if (!d.n.trim()) return; if (!mi.includes(d.coord)) mi.unshift(d.coord); D.grupos.push({ id: 'g' + Date.now(), n: d.n.trim(), d: d.d.trim(), coord: d.coord, mi, chat: [], tareas: [] }); log(`Nuevo equipo: ${d.n.trim()}.`); toast('Equipo creado.'); }
    if (k === 'inv') { if (!d.n.trim()) return; D.inv.push({ id: 'i' + Date.now(), n: d.n.trim(), cat: d.cat, ubic: d.ubic, cant: +d.cant || 0, min: +d.min || 0, valor: +d.valor || 0, ud: d.ud || 'ud', prestable: !!d.prestable, prest: [] }); D.invMov.push({ f: rel(0), t: d.n.trim(), d: +d.cant || 0, por: D.me, m: 'Alta en inventario' }); toast('Añadido al inventario.'); }
    if (k === 'prestar') { const x = D.inv.find(y => y.id === d.i); if (!x) return; if (enPrestamo(x) >= x.cant) return toast('No quedan unidades libres.'); x.prest.push({ q: d.q, desde: rel(0), hasta: d.hasta || rel(7) }); log(`${x.n} prestado a ${nom(d.q)}.`); toast('Préstamo apuntado.'); }
    if (k === 'junta-punto') { const r = D.junta.reuniones.find(y => y.id === f.dataset.id); if (!d.t.trim()) return; r.orden.push(d.t.trim()); }
    if (k === 'junta-reunion') { D.junta.reuniones.push({ id: 'j' + Date.now(), f: d.f || rel(7), h: d.h || '19:30', lugar: 'Local de la asociación', orden: (d.orden || '').split('\n').map(x => x.trim()).filter(Boolean), hecha: false }); log('Reunión de junta convocada.'); toast('Reunión convocada.'); }
    if (k === 'tarea') { if (!d.t.trim()) return; D.junta.tareas.push({ id: 't' + Date.now(), t: d.t.trim(), r: d.r, f: d.f || rel(7), e: 'Pendiente' }); }
    if (k === 'junta-nota') { if (!d.t.trim()) return; D.junta.notas.push({ w: D.me, t: d.t.trim(), f: rel(0) }); }
    if (k === 'pend') { const imp = Math.abs(+d.imp || 0); if (!d.c.trim() || !imp) return toast('Faltan el concepto o el importe.'); D.pend.push({ id: 'q' + Date.now(), t: d.t, c: d.c.trim(), quien: d.quien.trim(), imp, venc: d.venc || rel(30), cat: d.cat }); log(`Pendiente: ${d.c.trim()} (${eur(imp)}).`); toast('Apuntado como pendiente.'); }
    if (k === 'proyecto') { if (!d.n.trim()) return; D.proyectos.push({ id: 'pr' + Date.now(), n: d.n.trim(), presu: +d.presu || 0 }); log(`Nuevo proyecto: ${d.n.trim()}.`); toast('Proyecto creado.'); }
    if (k === 'presu') { CAT.i.forEach(c => { D.presu.i[c] = +d['i:' + c] || 0; }); CAT.g.forEach(c => { D.presu.g[c] = +d['g:' + c] || 0; }); log('Presupuesto actualizado.'); toast('Presupuesto guardado.'); }
    if (k === 'propuesta') { if (!d.t.trim()) return toast('Escribe el título.'); D.props.unshift({ id: 'p' + Date.now(), t: d.t.trim(), d: d.d.trim(), by: d.by, f: rel(0), apoyos: [], args: [] }); log(`Nueva propuesta: ${d.t.trim()}.`); toast('Propuesta publicada.'); }
    if (k === 'chat') { const g = D.grupos.find(x => x.id === f.dataset.id); if (!d.t.trim()) return; g.chat.push({ w: rol() === 'junta' ? 's1' : D.me, t: d.t.trim(), f: rel(0) }); }
    if (k === 'subir') { const file = f.querySelector('[type=file]').files[0]; if (!file) return toast('Elige un archivo.');
      const doc = { id: 'd' + Date.now(), n: file.name, carp: d.carp, f: rel(0), size: file.size, por: 's1', vis: d.vis };
      if (file.size > 500 * 1024) { D.docs.unshift(doc); log(`Subido «${file.name}» (solo la ficha).`); save(); toast('Archivo grande: en la demo se guarda solo su ficha.'); return pintar(); }
      const rd = new FileReader(); rd.onload = () => { doc.data = rd.result; D.docs.unshift(doc); log(`Subido «${file.name}».`); save(); toast('Documento subido.'); pintar(); }; rd.readAsDataURL(file); return; }
    if (k === 'votacion') {
      let ops = d.tipo === 'sino' ? ['Sí', 'No', 'Abstención'] : String(d.ops || '').split('\n').map(s => s.trim()).filter(Boolean);
      if (!d.q.trim()) return toast('Escribe la pregunta.'); if (ops.length < 2) return toast('Pon al menos dos opciones, una por línea.');
      D.cfg.quorum = Math.max(0, Math.min(100, +d.quorum || 0)); D.cfg.mayoria = d.mayoria;
      D.vots.unshift({ id: 'v' + Date.now(), q: d.q.trim(), ops, tipo: d.tipo, secreto: !!d.secreto, cierre: d.cierre || rel(7), r: ops.map(() => 0), abierta: true, votaron: [] }); log(`Abierta la votación «${d.q.trim()}».`); toast('Votación abierta.');
    }
    save(); pintar();
  }

  function app(salir) {
    root.innerHTML = `<div class="hz-bar"><div class="wrap hz-bar-in"><span class="hz-logo"><i aria-hidden="true">0</i>Escaño 0</span><nav class="hz-tabs" aria-label="Secciones de Escaño 0"></nav><button type="button" class="linkbtn" data-salir>Salir</button></div></div>
      <div class="hz-main"><div class="wrap" id="e0-v" tabindex="-1"></div></div>`;
    root.querySelector('[data-salir]').addEventListener('click', salir);
    root.addEventListener('click', clic); root.addEventListener('change', cambio); root.addEventListener('submit', enviar);
    pintar();
  }
  function gestion() {
    const tabs = [['personas', 'Personas'], ['cuotas', 'Cuotas'], ['avisos', 'Avisos'], ['actividades', 'Actividades'], ['memoria', 'Memoria anual']];
    const v = ({ personas, cuotas, avisos, actividades, memoria })[sub.gestion]();
    return subtabs('gestion', tabs) + v;
  }
  function pintar(arriba) {
    const SOC = soloSocia(), R = rol(); if (R !== 'junta') { const u = yo(); if (u.e0id && D.censo.some(x => x.id === u.e0id)) D.me = u.e0id; }
    if (SOC) vista = 'socia';
    if (R === 'tesoreria' && !['resumen', 'junta', 'conta', 'inv', 'docs', 'socia'].includes(vista)) vista = 'conta';
    const tabs = SOC ? [['socia', 'Mi asociación']] : R === 'tesoreria' ? [['resumen', 'Resumen'], ['junta', 'Junta'], ['conta', 'Contabilidad'], ['inv', 'Inventario'], ['docs', 'Documentos'], ['socia', 'Mi asociación']] : [['resumen', 'Resumen'], ['junta', 'Junta'], ['gestion', 'Gestión'], ['conta', 'Contabilidad'], ['part', 'Participación'], ['equipos', 'Equipos'], ['inv', 'Inventario'], ['docs', 'Documentos'], ['socia', 'Vista de socia']];
    const ab = D.vots.filter(v => v.abierta).length, sj = D.mov.filter(m => m.t === 'g' && !m.just).length;
    root.querySelector('.hz-tabs').innerHTML = tabs.map(([k, t]) => `<button type="button" data-v="${k}" ${k === vista ? 'aria-current="page"' : ''}>${t}${k === 'gestion' && pendientes().length ? ` <small>${pendientes().length}</small>` : ''}${k === 'part' && ab ? ` <small>${ab}</small>` : ''}${k === 'conta' && sj ? ` <small>${sj}</small>` : ''}${k === 'inv' && invAlertas() ? ` <small>${invAlertas()}</small>` : ''}</button>`).join('');
    root.querySelector('#e0-v').innerHTML = ({ resumen, junta, gestion, conta: contabilidad, part: participacion, equipos, inv: inventario, docs: documentos, socia })[vista]() +
      (SOC ? `<p class="hz-demo">Demo: has entrado como socio, sin acceso a la gestión de la junta. Lo que haces aquí (votar, apuntarte, apoyar) lo ve la junta en este mismo navegador.</p>` : `<p class="hz-demo">Demo con una asociación ficticia. Todo se guarda en este navegador. <button class="linkbtn" data-a="reset">Restablecer los datos de ejemplo</button></p>`);
    if (arriba) window.scrollTo({ top: 0 });
  }

  Hz.gate({
    id: 'escano', root, badge: window.HZ_PLATAFORMA ? 'Escaño 0 · ' + window.HZ_PLATAFORMA : 'Herramienta Factoría Lab · Escaño 0',
    titulo: 'Cobra las cuotas. Avisa a tu gente. <em>Vota en asamblea.</em>',
    lead: 'Para asociaciones, colectivos y ONG. La lista de socias, las cuotas, los avisos, las actividades, las votaciones y la asamblea, en un solo sitio y desde el móvil. A precio de asociación.',
    feats: [['Socias y cuotas', 'Libro de socias, recibos y remesas'], ['Votaciones con quórum', 'Las reglas de vuestros estatutos'], ['Asamblea y elecciones', 'Asistencia, delegación de voto y actas'], ['Memoria anual', 'Se escribe sola con lo que ya está dentro']],
    abrir: app
  });
})();
