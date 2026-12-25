/* ===== MOTOR DE RESERVAS DE MARQUIS (vista #/book/clave) =====
   Usa lo que ya define index.html: PLAN, elegido, detalle, usd, foto, icono, pintar, avisar, ir, quieto.
   Tres formas: calendario para todo, Patio Corao con sus habitaciones, y carros con mapa.
   TODO ES DE MUESTRA: no consulta disponibilidad real, no despacha carros y no cobra. */

/* ---------- Patio Corao: datos de la ficha técnica y del portafolio del hotel ---------- */
const CORAO_FOTOS = [['entrada','Stone doorway of Patio Corao lit from inside'],['piscina','Courtyard pool under stone arches and hanging vines'],['suite','Room with a king bed and a sitting area'],['balcon','Balcony with stone arches and iron railings at dusk'],['rooftop','Rooftop with loungers and the city skyline'],['king','King room with dark wood floor'],['patio','Small pool in a brick courtyard with palms'],['salon','Salon with wooden beams and an iron chandelier'],['desayuno','Breakfast served beside the pool'],['terraza','Rooftop pergola with tables and plants'],['calle','Colonial street seen from a wooden balcony'],['vista','Tiled roofs and balconies of San Diego'],['spa','Spa room with two massage tables']];
/* clave, nombre, detalle, personas, cuántas hay */
const CORAO_HAB = [
  ['vista','Double with tub and balcony','Two double beds · tub · balcony over San Diego',4,1],
  ['interior','Double with tub and inner balcony','Two double beds · tub · balcony over the courtyard',4,1],
  ['kingdoble','King and double with tub','One king and one double bed · tub · balcony over San Diego',4,1],
  ['deluxetina','King Deluxe with balcony and tub','One king bed · tub · balcony over Calle San Pedro Mártir',2,1],
  ['deluxe','King Deluxe with balcony','One king bed · balcony over Calle San Pedro Mártir',2,1],
  ['jacuzzi','King Deluxe with tub and outdoor jacuzzi','One king bed · tub · private outdoor jacuzzi',2,1],
  ['estandar','King Standard','One king bed · quiet interior room, no windows',2,2]
];
const CORAO_MAX = CORAO_HAB.reduce((t,h) => t + h[3]*h[4], 0), CORAO_N = CORAO_HAB.reduce((t,h) => t + h[4], 0);

/* ---------- carros: lugares, rutas por calles reales (OpenStreetMap) y tarifa ---------- */
const LUGARES = {airport:['Rafael Núñez Airport',10.44164,-75.51305],corao:['Patio Corao, San Diego',10.42664,-75.54559],clock:['Clock Tower, Walled City',10.4231,-75.5493],getsemani:['Plaza de la Trinidad, Getsemaní',10.42059,-75.54542],boca:['Bocagrande',10.40536,-75.55309],castle:['Castillo San Felipe',10.42271,-75.53937],pier:['La Bodeguita pier',10.41933,-75.55151],manga:['Club de Pesca, Manga',10.41426,-75.54432]};
/* par: [línea codificada, metros, segundos] */
const RUTAS = {"airport-corao":["_iv~@hx{kM\\?c@jE_CzFeCzEo@hC}BEq@fKvCTT`KSbCCjHRvD~@pEnA|BdCzCnChFnUd_@j@xCD|FjQf^~K~W`@vCzKiFlDpBpBZxAOvCgAnAFTl@Uf@cBAaDv@BtDrGc@SaB",5177,612],"airport-clock":["_iv~@hx{kM\\?c@jE_CzFeCzEo@hC}BEq@fKvCTT`KSbCCjHRvD~@pEnA|BdCzCnChFnUd_@j@xCD|FjQf^~K~W`@vCrKiFtDpBpBZxAOvCgAnAFxAfC~D`TCpDdKZ",5451,639],"airport-getsemani":["_iv~@hx{kM\\?c@jE_CzFeCzEo@hC}BEq@fKvCTT`KSbCCjHRvDb@lCdAjCjDpEnChFnUd_@j@xCD|FjQf^~K~W`@vCrKiFtDpBfCXrASlE_BvAh@l@BpJoCfDm@rBBLLp@KrMx@fATxCpAzEnCiBdCsD~CeCwCcCeB",6138,658],"airport-boca":["_iv~@hx{kM\\?c@jE_CzFeCzEo@hC}BEq@fKvCTT`KSbCCjHRvDt@zDr@|AjDpEnChFnUd_@j@xCD|FjQf^jKvVb@vAZ~Cj@~AvG~FtJ~N~BvEpFxGlCxEbEvCbARzBSx_@}KvBwAnUoIxa@jBnA\\|BrApLvJ",7621,837],"airport-castle":["_iv~@hx{kM\\?c@jE_CzFeCzEo@hC}BEq@fKvCTT`KSbCCjHRvDb@lCdAjCjDpEnChFnUd_@j@xCD|FjQf^~K~W`@vCrKiFtDpBpBZhBUlE_BvAh@l@BhNsDbDEp@oGp@cDd@s@|@m@vAoCoHsA",5713,606],"airport-pier":["_iv~@hx{kM\\?c@jE_CzFeCzEo@hC}BEq@fKvCTT`KSbCCjHRvDb@lCdAjCjDpEnChFnUd_@j@xCD|FjQf^jKvVb@vAr@|Ev@hArFvEtJ~N~BvEpFxGlCxEbEvCbARzBSv\\sJ`Bi@zAeAI[wCHuBw@",6271,680],"airport-manga":["_iv~@hx{kM\\?c@jE_CzFeCzEo@hC}BEq@fKvCTT`KSbCCjHRvDb@lCdAjCjDpEnChFnUd_@j@xCD|FjQf^~K~W`@vCrKiFtDpBfCXrASlE_BvAh@l@BpJoCfDm@rBBLLp@KrMx@fATxCpAzEnChJsPpHjELNEf@Xh@\\F",6356,692],"corao-clock":["oms~@|~alMUaBkAEaDv@Mc@H]xDqAn@A^HxAfC~D`TCpDdKZ",1179,166],"corao-getsemani":["oms~@|~alMUaBkAEaDv@Mc@H]~FoBvAh@l@BpJoCfDm@rBBLLp@KrMx@fATxCpAzEnCiBdCsD~CeCwCcCeB",1866,185],"corao-boca":["oms~@|~alMUaBkAEaDv@Mc@H]~FoBvAh@l@BhNsDbDET\\pArHd@|DRxFp@l@gD|DGx@t@|@hHdF~BvDvBlBx@dCbDcAvBwAnUoIxa@jBnA\\|BrApLvJ",3731,386],"corao-castle":["oms~@|~alMUaBkAEaDv@Mc@H]~FoBvAh@l@BhNsDbDEp@oGp@cDd@s@|@m@vAoCoHsA",1441,133],"corao-pier":["oms~@|~alMUaBkAEaDv@Mc@H]~FoBvAh@l@BhNsDbDET\\pArHd@|DRxFp@l@gD|DGx@t@|@hHdF~BvDvBlBx@dCbDcAzAeAI[wCHuBw@",2381,229],"corao-manga":["oms~@|~alMUaBkAEaDv@Mc@H]~FoBvAh@l@BpJoCfDm@rBBLLp@KrMx@fATxCpAzEnChJsPpHjELNEf@Xh@\\F",2084,219],"clock-getsemani":["qxr~@xxblM|At@J|D~CAZxKDJpA[`CkNsHeF_@m@Fq@xCgDvDfD\\?fGiGlHgJI}@OOiBdCsD~CeCwCcCeB",2312,317],"clock-boca":["qxr~@xxblM|At@J|D~CAb@|NiBl@D`@|VmHvBwAnUoIxa@jBnA\\|BrApLvJ",2664,322],"clock-castle":["qxr~@xxblM|At@J|D~CAb@|NoEbB}ErAqBAqDoBu@}@{BaEwGmIyAcDaJeN{@gAoFsE_@y@Q}A`K_FtDpBpBZhBUlE_BvAh@l@BhNsDbDEp@oGp@cDd@s@|@m@vAoCoHsA",3806,321],"clock-pier":["qxr~@xxblM|At@J|D~CAb@|NiBl@D`@|VmHzAeAI[wCHuBw@",1314,165],"clock-manga":["qxr~@xxblM|At@J|D~CAZxKDJpA[`CkNsHeF_@m@Fq@xCgDvDfDd@E~FcGjH}IKqBlDwFnDaHpHjELNEf@Xh@\\F",2526,342],"getsemani-boca":["ygr~@j~alMWCcBfE_DORxFp@l@}CnDUt@\\v@dI|F~BvDvBlBx@dCbDcAvBwAnUoIxa@jBnA\\|BrApLvJ",2806,327],"getsemani-castle":["ygr~@j~alMWCA_@`@O`AoFiMs@a@_@h@sFp@cDd@s@|@m@vAoCoHsA",1047,111],"getsemani-pier":["ygr~@j~alMWCcBfE_DORxFp@l@}CnDUt@\\v@dI|F~BvDvBlBx@dCbDcAzAeAI[wCHuBw@",1456,170],"getsemani-manga":["ygr~@j~alMWCA_@`@O`AoFfBX|G|CvAbAhJsPpHjELNEf@Xh@\\F",1141,141],"boca-castle":["gio~@xnclMz@l@gCdD{PwMkHaAuXcBJyDiUhIqARmB?eFkB{C}DaIsFQ_@@e@~CsDvDfD\\?fGiGjH}IEaAoAiAwHmDgAU}NaAM]dA{I^eAxAoAvAoCoHsA",4342,513],"boca-pier":["gio~@xnclMz@l@gCdD{PwMkHaAuXcBJyDiUhIcDVqC{@",1912,267],"boca-manga":["gio~@xnclMz@l@gCdD{PwMkHaAuXcBJyDiUhIoBVoACeFkB{C}DiI}FKa@He@lCcD\\?dDbDVBtFsFbIwJKqBlDwFnDaHpHjELNEf@Xh@\\F",3827,488],"castle-pier":["sur~@t{`lMoCc@uCsC[cAa@G_@VCd@NT^FFjAdAxAxKfGmAhAeA`CStB@bDPPRCT\\vBpNRxFp@l@gD|DGx@t@|@hHdF~BvDvBlBx@dCbDcAzAeAI[wCHuBw@",2565,248],"castle-manga":["sur~@t{`lMoCc@uCsC[cAa@G_@VCd@NT^FFjAdAxAxKfGmAhAeA`CStB@bDPP`@Hp@KrMx@fATxCpAzEnChJsPpHjELNEf@Xh@\\F",2268,238],"pier-manga":["e`r~@zdclMoBs@{C}DsHeF_@m@Fq@xCgDvDfDd@E~FcGjH}IKqBlDwFnDaHpHjELNEf@Xh@\\F",1915,221]};
/* TARIFA DE MUESTRA por trayecto: base + por kilómetro, con mínimo. Cambiar por la real antes de vender */
const TARIFA = {cadillac:[40,7,60], explorer:[25,5,40]};
const tarifa = (k,m) => Math.max(TARIFA[k][2], Math.round((TARIFA[k][0] + TARIFA[k][1]*m/1000)/5)*5);

/* ---------- fechas ---------- */
const MESES = ['January','February','March','April','May','June','July','August','September','October','November','December'];
const iso = d => `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
const dia = s => new Date(s + 'T12:00');
const hoy = () => iso(new Date());
const corto = s => dia(s).toLocaleDateString('en-US',{weekday:'short',month:'short',day:'numeric'});
const noches = (a,b) => Math.round((dia(b) - dia(a))/864e5);
const plural = (n,t) => `${n} ${t}${n === 1 ? '' : 's'}`;
const flecha = d => icono('', d < 0 ? 'M15 5l-7 7 7 7' : 'M9 5l7 7-7 7');
const sello = '<svg viewBox="0 0 173.9 184.9" aria-hidden="true"><use href="#imagotipo"/></svg>';

function calendario(caja, o){
  const tope = dia(hoy()); tope.setDate(1); let mes = dia(o.a || hoy()); mes.setDate(1);
  const uno = m => {
    const y = m.getFullYear(), n = m.getMonth(), total = new Date(y, n+1, 0).getDate(), h = hoy(); let t = '';
    for (let i = 0; i < new Date(y, n, 1).getDay(); i++) t += '<i></i>';
    for (let d = 1; d <= total; d++) {
      const s = iso(new Date(y, n, d, 12)), fin = o.b || (o.rango ? null : o.a);
      const c = [s === h ? 'hoy' : '', s === o.a ? 'a' : '', o.b && s === o.b ? 'b' : '', o.a && fin && s > o.a && s < fin ? 'en' : ''].join(' ').trim();
      t += `<button type="button" data-dia="${s}" class="${c}" ${s < h ? 'disabled' : ''} aria-label="${dia(s).toLocaleDateString('en-US',{weekday:'long',month:'long',day:'numeric'})}" ${s === o.a || s === o.b ? 'aria-pressed="true"' : ''}>${d}</button>`;
    }
    return `<div class="mes"><h4>${MESES[n]} ${y}</h4><div class="dias">${'SMTWTFS'.split('').map(x => `<span>${x}</span>`).join('')}${t}</div></div>`;
  };
  const pinta = foco => {
    const m2 = new Date(mes); m2.setMonth(m2.getMonth() + 1);
    caja.className = 'cal' + (o.doble ? ' doble' : '');
    caja.innerHTML = `<button class="cal-ir" type="button" data-mes="-1" aria-label="Previous month" ${mes <= tope ? 'disabled' : ''}>${flecha(-1)}</button><button class="cal-ir" type="button" data-mes="1" aria-label="Next month">${flecha(1)}</button><div class="cal-meses">${uno(mes)}${o.doble ? uno(m2) : ''}</div>`;
    if (foco) (caja.querySelector(foco) || caja).focus?.({preventScroll:true});
  };
  caja.onclick = e => {
    const b = e.target.closest('button'); if (!b || b.disabled) return;
    if (b.dataset.mes) { mes.setMonth(mes.getMonth() + +b.dataset.mes); return pinta(`[data-mes="${b.dataset.mes}"]`); }
    const d = b.dataset.dia; if (!d) return;
    if (!o.rango) o.a = d;
    else if (!o.a || o.b || d < o.a || (d === o.a && !o.mismo)) { o.a = d; o.b = null; }
    else o.b = d;
    pinta(`[data-dia="${d}"]`); o.cambia();
  };
  pinta();
}

/* ---------- estado de la reserva abierta ---------- */
let R = null, rvListo = false, vjMapa = null, vjCapas = {}, vjRelojes = [], vjVivo = 0;
const rvCaja = () => document.querySelector('#reserva');
const esCarro = k => !!TARIFA[k];
const rvModo = k => k === 'corao' ? 'casa' : esCarro(k) ? 'viaje' : ({night:'noches', day:'dias', guest:'mesa'})[PLAN[k][3]] || 'una';
const HORAS = k => ({cubierta:['4:00 PM','4:30 PM','5:00 PM'], nadar:[]})[k] || ({Dinner:['7:00 PM','7:30 PM','8:00 PM','8:30 PM','9:00 PM','9:30 PM'], Nightlife:['9:00 PM','10:00 PM','11:00 PM','12:00 AM'], 'Beach clubs':['8:30 AM','9:30 AM','10:30 AM'], 'On the water':['8:00 AM','9:00 AM','10:00 AM','11:00 AM'], Islands:['8:00 AM','9:00 AM','10:00 AM']})[PLAN[k][4]] || [];
const HORA_ES = c => ({Dinner:'Table time', Nightlife:'Arrival', Cars:'Pick-up'})[c] || 'Departure';

function reservaAbrir(k, desde){
  reservaCerrar();
  const g = detalle[k] || {}, s = document.querySelector('[data-ruta=book]');
  R = {k, desde:['book','checkout','receipt','login'].includes(desde) ? 'stay' : desde || '', a:g.a || null, b:g.b || null, hora:g.hora || '', pax:g.pax || 2, hab:{...(g.hab || {})},
       de:g.de || 'airport', ha:g.ha || 'corao', cuando:g.cuando || 'now', porDia:g.tipo === 'dia', fase:'pedir'};
  if (R.a && R.a < hoy()) R.a = R.b = null;
  if (!rvListo) { rvListo = true; rvCaja().addEventListener('click', rvClic); rvCaja().addEventListener('change', rvCambio); addEventListener('keydown', e => { const v = document.querySelector('.rv-visor'); if (!v) return; if (e.key === 'Escape') v.remove(); if (e.key === 'ArrowRight') rvVisor(1, true); if (e.key === 'ArrowLeft') rvVisor(-1, true); }); }
  const m = rvModo(k), mapa = m === 'viaje' && !R.porDia; s.classList.toggle('viaje', mapa);
  if (mapa) vjAbrir(); else if (m === 'casa') casaAbrir(); else comunAbrir();
}
function reservaCerrar(){
  vjVivo++; vjRelojes.forEach(clearTimeout); vjRelojes = []; if (vjMapa) { vjMapa.remove(); vjMapa = null; } vjCapas = {};
  document.querySelector('.rv-visor')?.remove(); document.querySelector('[data-ruta=book]')?.classList.remove('viaje');
}
const rvSalir = () => ir(R.desde ? '#/' + R.desde : '');
const rvAtras = () => `<button class="rv-volver" type="button" data-rv="volver">${icono('','M19 12H5M11 6l-6 6 6 6')}Back</button>`;
const pasoDe = (n,t,e = '') => `<h3 class="rv-paso"><b>${n}</b>${t}${e ? `<em>${e}</em>` : ''}</h3>`;
const contador = (v,n,min,max,que) => `<div class="paso"><button type="button" data-rv="${v}" data-v="-1" aria-label="Fewer ${que}" ${n <= min ? 'disabled' : ''}>&minus;</button><span>${n}</span><button type="button" data-rv="${v}" data-v="1" aria-label="More ${que}" ${n >= max ? 'disabled' : ''}>+</button></div>`;
/* cambia un trozo sin perder el foco del teclado */
function pon(sel, html){
  const el = rvCaja().querySelector(sel); if (!el) return; const f = document.activeElement, d = f && el.contains(f) ? f.dataset : null;
  el.innerHTML = html; if (d && d.rv) { const x = [...el.querySelectorAll(`[data-rv="${d.rv}"]`)].find(y => (y.dataset.v || '') === (d.v || '')); if (x && !x.disabled) x.focus({preventScroll:true}); }
}
const calPie = (a,b) => `<div class="cal-pie"><div><small>${a[0]}</small><span>${a[1]}</span></div><div><small>${b[0]}</small><span>${b[1]}</span></div></div>`;

/* ---------- reserva común: una fecha o un rango, hora y personas ---------- */
function cuentaComun(){
  const k = R.k, m = R.porDia ? 'dias' : rvModo(k), horas = HORAS(k); let n = 0, linea = '', falta = '';
  if (m === 'noches') { if (R.a && R.b) { n = noches(R.a, R.b); linea = `${corto(R.a)} → ${corto(R.b)} · ${plural(n,'night')} · ${plural(R.pax,'guest')}`; } else falta = R.a ? 'Choose your check-out date' : 'Choose your check-in date'; }
  else if (m === 'dias') { if (R.a) { n = R.b ? noches(R.a, R.b) + 1 : 1; linea = (n > 1 ? `${corto(R.a)} → ${corto(R.b)} · ${n} days` : `${corto(R.a)} · 1 day`) + (R.hora ? ` · ${R.hora}` : '') + (esCarro(k) || k === 'concierge' ? '' : ` · ${plural(R.pax,'guest')}`); } else falta = 'Choose the day, or the first and last day'; }
  else { if (!R.a) falta = 'Choose the date'; else if (horas.length && !R.hora) falta = 'Choose a time'; else { n = m === 'mesa' ? R.pax : 1; linea = `${corto(R.a)}${R.hora ? ' · ' + R.hora : ''} · ${plural(R.pax,'guest')}`; } }
  return {n, linea, falta, total:PLAN[k][2]*n, m, horas};
}
function comunAbrir(){
  const k = R.k, p = PLAN[k], m = R.porDia ? 'dias' : rvModo(k), horas = HORAS(k), carro = esCarro(k) || k === 'concierge'; let i = 1;
  const fechas = m === 'noches' ? 'Your dates' : m === 'dias' ? 'Your days' : 'The date';
  rvCaja().innerHTML = `${rvAtras()}<div class="rv-dos">
    <figure class="rv-foto"><img src="${foto(k)}" alt=""></figure>
    <div class="rv-panel">
      ${esCarro(k) ? `<div class="vj-modo" role="group" aria-label="How"><button type="button" data-rv="modo" data-v="viaje" aria-pressed="false">A ride</button><button type="button" data-rv="modo" data-v="dia" aria-pressed="true">By the day</button></div>` : ''}
      <p class="rv-cat">${p[4]} · ${p[1]}</p>
      <h2 class="rv-nombre">${p[0]}</h2>
      <p class="rv-precio">${usd(p[2])}${p[3] ? ' / ' + p[3] : ''}</p>
      ${p[4] === 'Dinner' ? '<p class="rv-nota"><b>Choosing a date and time does not confirm your table.</b> We receive your request, process it and arrange it with the restaurant. The final confirmation comes directly from the restaurant.</p>' : ''}
      ${pasoDe(i++, fechas, m === 'dias' ? 'One day, or first and last' : '')}<div id="rv-cal" tabindex="-1"></div><div id="rv-calpie"></div>
      ${horas.length ? pasoDe(i++, HORA_ES(p[4])) + '<div class="rv-horas" id="rv-horas"></div>' : ''}
      ${carro ? '' : pasoDe(i++, 'Guests') + '<div class="rv-cuenta" id="rv-pax"></div>'}
      <p class="rv-nota">Dates and times are your preference. Your concierge confirms availability with you personally before anything is charged.</p>
    </div></div>
    <div class="fondo rv-fondo" id="rv-fondo"></div>`;
  calendario(rvCaja().querySelector('#rv-cal'), {get a(){ return R.a; }, set a(v){ R.a = v; }, get b(){ return R.b; }, set b(v){ R.b = v; }, rango:m === 'noches' || m === 'dias', mismo:m === 'dias', doble:false, cambia:comunPinta});
  comunPinta();
}
function comunPinta(){
  const k = R.k, c = cuentaComun(), ya = elegido.has(k);
  pon('#rv-calpie', c.m === 'noches' ? calPie(['Check-in', R.a ? corto(R.a) : 'Add date'], ['Check-out', R.b ? corto(R.b) : 'Add date']) : c.m === 'dias' ? calPie(['From', R.a ? corto(R.a) : 'Add date'], ['To', R.a ? corto(R.b || R.a) : 'Add date']) : '');
  pon('#rv-horas', c.horas.map(h => `<button type="button" data-rv="hora" data-v="${h}" aria-pressed="${R.hora === h}">${h}</button>`).join(''));
  pon('#rv-pax', `<p>${plural(R.pax,'guest')}${c.m === 'mesa' ? `<br><span class="suave chico">${usd(PLAN[k][2])} each</span>` : ''}</p>${contador('pax', R.pax, 1, 20, 'guests')}`);
  pon('#rv-fondo', `<p class="rv-res"><b>${PLAN[k][0]}</b>${c.linea || c.falta}</p>${ya ? '<button class="suelto rv-quita" type="button" data-rv="quitar">Remove</button>' : ''}<dl><dt>Total</dt><dd>${c.n ? usd(c.total) : '—'}</dd></dl><button class="mas" type="button" data-rv="listo" ${c.n ? '' : 'disabled'}>${ya ? 'Update my stay' : 'Add to my stay'}</button>`);
}

/* ---------- Patio Corao: fotos reales, fechas, huéspedes y habitaciones ---------- */
const casaCuartos = () => CORAO_HAB.reduce((t,h) => t + (R.hab[h[0]] || 0), 0);
const casaCupo = () => CORAO_HAB.reduce((t,h) => t + (R.hab[h[0]] || 0)*h[3], 0);
function cuentaCasa(){
  const r = casaCuartos(), cupo = casaCupo(), n = R.a && R.b ? noches(R.a, R.b) : 0; let falta = '';
  if (!R.a) falta = 'Choose your check-in date'; else if (!R.b) falta = 'Choose your check-out date'; else if (!r) falta = 'Choose your rooms'; else if (cupo < R.pax) falta = `Those rooms sleep ${cupo}. Add a room for ${R.pax} guests`;
  const llena = r === CORAO_N;
  return {r, cupo, n, falta, llena, total:PLAN.corao[2]*r*n, linea:n && r ? `${corto(R.a)} → ${corto(R.b)} · ${plural(n,'night')} · ${llena ? 'Full House, 8 rooms' : plural(r,'room')} · ${plural(R.pax,'guest')}` : ''};
}
function casaAbrir(){
  rvCaja().innerHTML = `${rvAtras()}
    <div class="rv-galeria" id="rv-galeria">${CORAO_FOTOS.map(([f,t],i) => `<button type="button" data-rv="foto" data-v="${i}" aria-label="Open photo: ${t}"><img src="https://cdn.jsdelivr.net/gh/Marquis-Hospitality-Group/marquis-hospitality-group.github.io@main/fotos/corao/${f}.jpg" alt="${t}" ${i ? 'loading="lazy"' : ''}></button>`).join('')}<button class="mas rv-todas" type="button" data-rv="foto" data-v="0">View all ${CORAO_FOTOS.length} photos</button></div>
    <div class="rv-casa">
      <div>
        <div class="rv-cabeza"><p class="rv-cat">Heritage Boutique Hotel · San Diego, Walled City</p>
        <h2 class="rv-nombre">Patio Corao</h2>
        <p class="rv-intro">A colonial house turned into a hotel of only eight rooms. Few guests, rooms with a character of their own, and a pool, a rooftop and a spa to take the day slowly.</p>
        <ul class="rv-datos"><li><b>8</b><span>Rooms</span></li><li><b>22</b><span>Guests at most</span></li><li><b>3 PM</b><span>Check-in</span></li><li><b>12 PM</b><span>Check-out</span></li></ul></div>
        <div class="rv-resto">
        ${pasoDe(3, 'Your rooms', 'Sample rate · ' + usd(PLAN.corao[2]) + ' per room, per night')}
        <div class="rv-llena"><div><h4>Full House</h4><p>The whole house, only for your people. Eight rooms, up to 22 guests, breakfast together.</p></div><button class="mas" type="button" data-rv="llena" id="rv-llena"></button></div>
        <ul class="rv-habs" id="rv-habs"></ul>
        ${pasoDe('', 'In every room')}
        <ul class="rv-lista"><li>Air conditioning</li><li>High-speed Wi-Fi</li><li>Safe</li><li>Bath amenities</li><li>Ironing kit</li><li>Minibar <small>at extra cost</small></li></ul>
        ${pasoDe('', 'The house')}
        <ul class="rv-lista"><li>Breakfast included</li><li>Pool in the courtyard</li><li>Rooftop terrace</li><li>Spa</li><li>Salon for private events</li><li>Dining room</li><li>Luggage service</li></ul>
        ${pasoDe('', 'Where')}
        <p>Calle 37 San Pedro Mártir #10-85, San Diego.<br>Inside the Walled City of Cartagena de Indias.</p>
        <p class="rv-nota">Photos by Patio Corao. The rate shown is a sample: your concierge confirms the rate of each room and its availability before anything is charged.</p>
        </div>
      </div>
      <aside class="rv-lado">
        ${pasoDe(1, 'Your dates')}<div id="rv-cal" tabindex="-1"></div><div id="rv-calpie"></div>
        ${pasoDe(2, 'Guests')}<div class="rv-cuenta" id="rv-pax"></div>
        <p class="rv-aviso" id="rv-aviso" role="status"></p>
      </aside>
    </div>
    <div class="fondo rv-fondo" id="rv-fondo"></div>`;
  calendario(rvCaja().querySelector('#rv-cal'), {get a(){ return R.a; }, set a(v){ R.a = v; }, get b(){ return R.b; }, set b(v){ R.b = v; }, rango:true, doble:false, cambia:casaPinta});
  casaPinta();
}
function casaPinta(){
  const c = cuentaCasa(), ya = elegido.has('corao');
  pon('#rv-calpie', calPie(['Check-in · 3 PM', R.a ? corto(R.a) : 'Add date'], ['Check-out · 12 PM', R.b ? corto(R.b) : 'Add date']));
  pon('#rv-pax', `<p>${plural(R.pax,'guest')}</p>${contador('pax', R.pax, 1, CORAO_MAX, 'guests')}`);
  pon('#rv-habs', CORAO_HAB.map(([id,n,d,cap,hay]) => { const q = R.hab[id] || 0; return `<li class="${q ? 'puesta' : ''}"><div><h4>${n}</h4><p>${d}</p><p class="cap">Sleeps ${cap}${hay > 1 ? ` · ${hay} rooms like this` : ''}</p></div>${contador('hab:' + id, q, 0, hay, 'rooms')}</li>`; }).join(''));
  const b = rvCaja().querySelector('#rv-llena'); b.textContent = c.llena ? 'The house is yours' : 'Take the whole house'; b.setAttribute('aria-pressed', c.llena);
  rvCaja().querySelector('#rv-aviso').textContent = c.r && c.cupo < R.pax ? c.falta + '.' : '';
  pon('#rv-fondo', `<p class="rv-res"><b>Patio Corao</b>${c.falta || c.linea}</p>${ya ? '<button class="suelto rv-quita" type="button" data-rv="quitar">Remove</button>' : ''}<dl><dt>Total</dt><dd>${c.falta ? '—' : usd(c.total)}</dd></dl><button class="mas" type="button" data-rv="listo" ${c.falta ? 'disabled' : ''}>${ya ? 'Update my stay' : 'Add to my stay'}</button>`);
}
/* la foto vuela hasta la bolsa de arriba: se ve que entra a la estancia */
const late = () => { const b = document.querySelector('#cuenta'); b.classList.remove('late'); void b.offsetWidth; b.classList.add('late'); };
function vuela(src, el){
  if (quieto) return Promise.resolve(); document.querySelector('#barra').classList.remove('baja');
  const d = document.querySelector('#cuenta').getBoundingClientRect(), r = el?.getBoundingClientRect(), ve = r && r.width && r.bottom > 90 && r.top < innerHeight - 90;
  const w = Math.min(ve ? r.width : 240, innerWidth*.6, 300), h = w*1.3, x = ve ? Math.max(8, Math.min(innerWidth - w - 8, r.left + r.width/2 - w/2)) : innerWidth/2 - w/2, y = Math.max(80, Math.min(innerHeight - h - 100, ve ? r.top + r.height/2 - h/2 : innerHeight/2 - h/2));
  const i = document.createElement('img'); i.src = src; i.alt = ''; i.className = 'rv-vuela'; i.style.cssText = `left:${x}px;top:${y}px;width:${w}px;height:${h}px`; document.body.append(i);
  const dx = d.left + d.width/2 - (x + w/2), dy = d.top + d.height/2 - (y + h/2);
  return i.animate([{transform:'translate(0,0) scale(.92)', opacity:0}, {transform:'translate(0,0) scale(1)', opacity:1, offset:.16}, {transform:`translate(${dx*.42}px,${dy*.3}px) scale(.6)`, opacity:1, offset:.6}, {transform:`translate(${dx}px,${dy}px) scale(.05)`, opacity:.5}], {duration:1050, easing:'cubic-bezier(.45,0,.2,1)'}).finished.then(() => i.remove(), () => i.remove());
}
function rvVisor(paso, mover){
  let v = document.querySelector('.rv-visor'), i = mover ? (+v.dataset.i + paso + CORAO_FOTOS.length) % CORAO_FOTOS.length : paso;
  if (!v) { v = document.createElement('div'); v.className = 'rv-visor'; v.setAttribute('role','dialog'); v.setAttribute('aria-label','Photos of Patio Corao'); document.body.append(v);
    v.onclick = e => { const b = e.target.closest('button'); if (!b) return; b.dataset.x === '0' ? v.remove() : rvVisor(+b.dataset.x, true); }; }
  v.dataset.i = i; const [f,t] = CORAO_FOTOS[i];
  v.innerHTML = `<header><span>Patio Corao · ${i+1} / ${CORAO_FOTOS.length}</span><button type="button" data-x="0" aria-label="Close photos">${icono('','M5 5l14 14M19 5L5 19')}</button></header><figure><img src="https://cdn.jsdelivr.net/gh/Marquis-Hospitality-Group/marquis-hospitality-group.github.io@main/fotos/corao/${f}.jpg" alt="${t}"></figure><footer><button type="button" data-x="-1" aria-label="Previous photo">${flecha(-1)}</button><button type="button" data-x="1" aria-label="Next photo">${flecha(1)}</button></footer>`;
  if (!mover) v.querySelector('[data-x="1"]').focus();
}

/* ---------- clics de toda la vista ---------- */
function rvCambio(e){ const s = e.target.closest('select[data-rv]'); if (!s) return; const d = s.dataset.rv; R[d] = s.value;
  if (d === 'de' || d === 'ha') { if (R.de === R.ha) R[d === 'de' ? 'ha' : 'de'] = Object.keys(LUGARES).find(x => x !== s.value); vjHoja(); vjPuntos(true); } else vjHoja(); }
function rvClic(e){
  const b = e.target.closest('[data-rv]'); if (!b || b.tagName === 'SELECT') return; const [que, id] = b.dataset.rv.split(':'), v = b.dataset.v, k = R.k, casa = rvModo(k) === 'casa', pinta = casa ? casaPinta : comunPinta;
  if (que === 'volver') return rvSalir();
  if (que === 'pax') { R.pax = Math.max(1, Math.min(casa ? CORAO_MAX : 20, R.pax + +v)); return pinta(); }
  if (que === 'hora') { R.hora = R.hora === v ? '' : v; return R.fase && esCarro(k) && !R.porDia ? vjHoja() : pinta(); }
  if (que === 'hab') { const h = CORAO_HAB.find(x => x[0] === id); R.hab[id] = Math.max(0, Math.min(h[4], (R.hab[id] || 0) + +v)); return pinta(); }
  if (que === 'llena') { const si = casaCuartos() < CORAO_N; CORAO_HAB.forEach(h => R.hab[h[0]] = si ? h[4] : 0); return pinta(); }
  if (que === 'foto') return rvVisor(+v);
  if (que === 'quitar') { quitar(k); return rvSalir(); }
  if (que === 'modo') { R.porDia = v === 'dia'; R.a = R.b = null; R.hora = ''; const g = detalle[k]; if (g) { /* se conserva lo guardado hasta confirmar */ } reservaCerrar(); document.querySelector('[data-ruta=book]').classList.toggle('viaje', !R.porDia); R.fase = 'pedir'; return R.porDia ? comunAbrir() : vjAbrir(); }
  if (que === 'listo') {
    if (casa) { const c = cuentaCasa(); if (c.falta) return; elegido.set(k, c.r*c.n); detalle[k] = {linea:c.linea, total:c.total, a:R.a, b:R.b, pax:R.pax, hab:{...R.hab}, nota:'Rooms: ' + CORAO_HAB.filter(h => R.hab[h[0]]).map(h => `${h[1]}${R.hab[h[0]] > 1 ? ' ×' + R.hab[h[0]] : ''}`).join(', ')}; }
    else { const c = cuentaComun(); if (!c.n) return; elegido.set(k, c.n); detalle[k] = {linea:c.linea, total:c.total, a:R.a, b:R.b, hora:R.hora, pax:R.pax, tipo:R.porDia ? 'dia' : ''}; }
    const n = elegido.get(k); b.disabled = true; return vuela(foto(k), rvCaja().querySelector(casa ? '#rv-galeria img' : '.rv-foto img')).then(() => { pintar(); late(); rvSalir(); avisar(k, n, true); });
  }
  /* carros */
  if (que === 'cuando') { R.cuando = v; return vjHoja(); }
  if (que === 'auto') { if (v === k) return; R.k = vistaArg = v; history.replaceState(null, '', enRides() ? location.pathname + location.search : '#/book/' + v); document.title = PLAN[v][0] + ' · Marquis Hospitality'; return vjHoja(); }
  if (que === 'tarifa') return vjBuscar();
  if (que === 'cambiar') { R.fase = 'pedir'; vjLimpia(); vjHoja(); return vjPuntos(true); }
  if (que === 'aceptar') { if (!vjVerif()) { R.fase = 'datos'; return vjHoja(); } return vjAceptar(); }
  if (que === 'verificar') return vjVerificar();
  if (que === 'otro-numero') { try { localStorage.removeItem('marquis_verif'); } catch {} R.fase = 'datos'; return vjHoja(); }
  if (que === 'cancelar') { if (elegido.has(k)) { elegido.delete(k); delete detalle[k]; pintar(); } R.fase = 'pedir'; vjLimpia(); vjHoja(); return vjPuntos(true); }
  if (que === 'estancia') return ir('#/stay');
}

/* ---------- carros con mapa ---------- */
function decodifica(s){ let i = 0, la = 0, lo = 0; const o = []; while (i < s.length) { for (const w of [0,1]) { let sh = 0, r = 0, b; do { b = s.charCodeAt(i++) - 63; r |= (b & 31) << sh; sh += 5; } while (b >= 32); const d = r & 1 ? ~(r >> 1) : r >> 1; w ? lo += d : la += d; } o.push([la/1e5, lo/1e5]); } return o; }
function rutaDe(a,b){ const r = RUTAS[a + '-' + b], s = RUTAS[b + '-' + a], x = r || s; if (!x) return {p:[LUGARES[a].slice(1), LUGARES[b].slice(1)], m:2000, s:300}; const p = decodifica(x[0]); return {p:r ? p : p.reverse(), m:x[1], s:x[2]}; }
const metros = (a,b) => Math.hypot((b[0]-a[0])*111320, (b[1]-a[1])*111320*Math.cos(a[0]*Math.PI/180));
const rumbo = (a,b) => Math.atan2((b[1]-a[1])*Math.cos(a[0]*Math.PI/180), b[0]-a[0])*180/Math.PI;
const largos = p => p.reduce((d,x,i) => (d.push(i ? d[i-1] + metros(p[i-1], x) : 0), d), []);
function enLinea(p,d,m){ let i = 1; while (i < d.length - 1 && d[i] < m) i++; const t = Math.max(0, Math.min(1, (m - d[i-1])/Math.max(.01, d[i] - d[i-1]))); return {ll:[p[i-1][0] + (p[i][0]-p[i-1][0])*t, p[i-1][1] + (p[i][1]-p[i-1][1])*t], r:rumbo(p[i-1], p[i]), i}; }
function trozo(p,m){ const d = largos(p), fin = Math.min(m, d[d.length-1]), x = enLinea(p, d, fin); return [...p.slice(0, x.i), x.ll]; }
const suave = x => x < .5 ? 2*x*x : 1 - Math.pow(-2*x + 2, 2)/2;
function anima(ms, paso, fin){ const yo = vjVivo, t0 = performance.now(), dur = quieto ? 1 : ms; const f = t => { if (yo !== vjVivo) return; const x = Math.min(1, (t - t0)/dur); paso(x); x < 1 ? requestAnimationFrame(f) : fin && fin(); }; requestAnimationFrame(f); }
const luego = (ms,f) => { const yo = vjVivo; vjRelojes.push(setTimeout(() => yo === vjVivo && f(), quieto ? 0 : ms)); };
const carroSvg = k => { const n = k === 'cadillac', c = n ? '#0B1230' : '#FFFFFF', s = n ? '#F3F0E9' : '#14204A', v = n ? '#3B4A7C' : '#14204A'; return `<svg viewBox="0 0 22 44" aria-hidden="true"><rect x="2" y="1.5" width="18" height="41" rx="6.5" fill="${c}" stroke="${s}"/><path d="M4.8 14.6q6.200-3 12.400 0l-1 6H5.800z" fill="${v}"/><path d="M5.800 31.800h10.400l.8 5q-6 1.900-12 0z" fill="${v}"/><path d="M4.300 21.800l.9 9M17.700 21.800l-.9 9" stroke="${v}" stroke-width="1.3" fill="none"/></svg>`; };
function carroEn(k, ll, r, mio){
  const m = L.marker(ll, {interactive:false, zIndexOffset:mio ? 900 : 300, icon:L.divIcon({className:'mk mk-carro' + (mio ? ' mio' : ''), iconSize:[44,44], iconAnchor:[22,22], html:`<div class="mk-rot" style="rotate:${r}deg">${carroSvg(k)}</div><span class="mk-sello">${sello}</span>${mio ? '<span class="mk-nombre"><i>MARQUIS</i></span>' : ''}`})}).addTo(vjMapa);
  m.giro = r; m.mueve = (p, g) => { m.setLatLng(p); const d = ((g - m.giro + 540) % 360) - 180; if (Math.abs(d) > .5) { m.giro += d; const e = m.getElement()?.firstChild; if (e) e.style.rotate = m.giro + 'deg'; } };
  return m;
}
const pc = () => matchMedia('(min-width:900px)').matches;
function encuadra(p, zoom){
  if (!vjMapa) return; const h = document.querySelector('#vj-hoja'), o = pc() ? {paddingTopLeft:[470,120], paddingBottomRight:[70,70]} : {paddingTopLeft:[36,96], paddingBottomRight:[36, Math.min(innerHeight*.62, (h?.offsetHeight || 300)) + 30]};
  vjMapa.flyToBounds(L.latLngBounds(p), {...o, maxZoom:zoom || 16, duration:quieto ? 0 : 1.1});
}
function cargaMapa(){
  if (window.L) return Promise.resolve();
  return window.mqMapa ||= new Promise((si, no) => {
    const c = document.createElement('link'); c.rel = 'stylesheet'; c.href = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.css'; c.integrity = 'sha256-p4NxAoJBhIIN+hmNHrzRCf9tD/miZyoHS5obTRR9BMY='; c.crossOrigin = ''; document.head.append(c);
    const s = document.createElement('script'); s.src = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.js'; s.integrity = 'sha256-20nQCchB9co0qIjJZRGuk2/Z9VM+kNiyxNV1lvTlZBo='; s.crossOrigin = ''; s.onload = si; s.onerror = () => { window.mqMapa = null; no(); }; document.head.append(s);
  });
}
function vjAbrir(){
  const yo = ++vjVivo;
  rvCaja().innerHTML = `<div class="vj"><div class="vj-mapa" id="vj-mapa" role="img" aria-label="Map of Cartagena with Marquis cars nearby"></div><div class="vj-hoja" id="vj-hoja"></div></div>`;
  vjHoja();
  cargaMapa().then(() => {
    if (yo !== vjVivo || !R) return; const de = LUGARES[R.de];
    vjMapa = L.map('vj-mapa', {zoomControl:false, attributionControl:true, center:[de[1], de[2]], zoom:14, zoomSnap:.25});
    vjMapa.attributionControl.setPrefix(false);
    /* MAPA DE MUESTRA con OpenStreetMap. Para vender: cambiar por un proveedor con llave propia (Mapbox, Google o MapTiler) */
    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {maxZoom:19, attribution:'&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'}).addTo(vjMapa);
    vjMapa.invalidateSize(); vjPuntos(true);
  }).catch(() => document.querySelector('#vj-mapa')?.classList.add('sin'));
}
function vjLimpia(){ vjVivo++; vjRelojes.forEach(clearTimeout); vjRelojes = []; if (!vjMapa) return; Object.values(vjCapas).flat().forEach(c => c && c.remove()); vjCapas = {}; }
/* recogida, destino y los carros que rondan cerca */
function vjPuntos(mover){
  if (!vjMapa) return; vjLimpia(); const yo = vjVivo, via = rutaDe(R.de, R.ha).p, a = [0, ...via[0]], b = [0, ...via[via.length-1]]; /* los pines van sobre la calle, donde empieza y termina la ruta */
  const pin = (l,c,t) => L.marker([l[1], l[2]], {interactive:false, zIndexOffset:600, title:t, icon:L.divIcon({className:'mk', iconSize:[22,22], iconAnchor:[11,11], html:`<span class="${c}"></span>`})}).addTo(vjMapa);
  vjCapas.pines = [pin(a, 'mk-a', 'Pick-up'), pin(b, 'mk-b', 'Drop-off')];
  const otros = Object.keys(LUGARES).filter(x => x !== R.de), rondas = otros.slice(0, 5).map((x,i) => { const p = trozo(rutaDe(R.de, x).p, 1500), d = largos(p), ini = 180 + i*90; return {p, d, ini, fin:d[d.length-1], k:i % 2 ? 'explorer' : 'cadillac', f:i*.37}; }).filter(r => r.fin - r.ini > 250).slice(0, 4);
  vjCapas.carros = rondas.map(r => { const x = enLinea(r.p, r.d, r.ini); r.m = carroEn(r.k, x.ll, x.r); return r.m; }); vjCapas.rondas = rondas;
  if (mover) encuadra([[a[1], a[2]], ...rondas.map(r => r.p[r.p.length-1])], 15.5);
  if (quieto) return; const t0 = performance.now();
  const f = t => { if (yo !== vjVivo) return; rondas.forEach(r => { const largo = r.fin - r.ini, u = ((t - t0)/1000*5.5/largo + r.f) % 2, ida = u < 1, m = r.ini + largo*(ida ? u : 2 - u), x = enLinea(r.p, r.d, m); r.m.mueve(x.ll, ida ? x.r : x.r + 180); }); requestAnimationFrame(f); };
  requestAnimationFrame(f);
}
const HORAS_CARRO = ['6:00 AM','8:00 AM','10:00 AM','12:00 PM','2:00 PM','4:00 PM','6:00 PM','8:00 PM','10:00 PM','12:00 AM'];
/* ---- datos y teléfono verificado de quien pide el viaje ---- */
const vjEsc = x => String(x ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]);
const BOT = 'https://ozebooomlicmblrvvaxg.supabase.co/functions/v1/wa-bot?tarea=';
const vjGuardado = () => { try { return JSON.parse(localStorage.getItem('marquis_verif')); } catch { return null; } };
const vjVerif = () => { const g = vjGuardado(); return g && g.ok && g.id ? g : null; };
async function vjVerificar(){
  const val = id => (document.querySelector(id)?.value || '').trim(), err = t => { const e = document.querySelector('#vd-error'); if (e) e.textContent = t; };
  const d = {nombre:val('#vd-nombre'), apellido:val('#vd-apellido'), telefono:val('#vd-tel'), correo:val('#vd-correo')};
  if (!d.nombre || !d.apellido) return err('Write your first and last name.');
  if (d.telefono.replace(/\D/g, '').length < 7) return err('Write your mobile number with the country code, like +1 305 555 0123.');
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(d.correo)) return err('Write a full email, like anna@mail.com.');
  err(''); const b = document.querySelector('[data-rv="verificar"]'); if (b) { b.disabled = true; b.textContent = 'One moment…'; }
  const w = window.open('', '_blank'); /* se abre ya, al tocar, para que el navegador no lo bloquee */
  try {
    const r = await fetch(BOT + 'verificar', {method:'POST', headers:{'Content-Type':'text/plain'}, body:JSON.stringify(d)}).then(x => x.json());
    if (!r.id) throw 0;
    localStorage.setItem('marquis_verif', JSON.stringify({...d, id:r.id, ok:false}));
    R.codigo = r.codigo; R.waLink = `https://wa.me/573001326118?text=${encodeURIComponent('Código de verificación MARQUIS: ' + r.codigo)}`;
    if (w) w.location = R.waLink; else window.open(R.waLink, '_blank', 'noopener');
    R.fase = 'verificando'; vjHoja(); vjEspera(r.id, 0);
  } catch { if (w) w.close(); err('We could not connect. Please try again.'); if (b) { b.disabled = false; b.textContent = 'Verify with WhatsApp'; } }
}
function vjEspera(id, n){
  if (R.fase !== 'verificando' || n > 300) return;
  setTimeout(async () => {
    try { const r = await fetch(BOT + 'verificado', {method:'POST', headers:{'Content-Type':'text/plain'}, body:JSON.stringify({id})}).then(x => x.json());
      if (r.ok) { const g = {...vjGuardado(), ok:true, telefono:r.telefono}; localStorage.setItem('marquis_verif', JSON.stringify(g)); if (R.fase === 'verificando') { R.fase = 'oferta'; vjAceptar(); } return; } } catch {}
    vjEspera(id, n + 1);
  }, 2000);
}
function vjEnviar(k, precio){
  const g = vjVerif(); if (!g) return;
  const d = detalle[k], texto = `Hello, Marquis. This is ${g.nombre} ${g.apellido}. Ride request.\n• ${PLAN[k][0]} (${d.linea}): ${usd(precio)}\nEmail: ${g.correo}`;
  const lugar = x => (LUGARES[x] || [String(x)])[0];
  try { fetch(BOT + 'web', {method:'POST', mode:'no-cors', keepalive:true, headers:{'Content-Type':'text/plain'}, body:JSON.stringify({texto, nombre:`${g.nombre} ${g.apellido}`, correo:g.correo, verif:g.id, viajes:[{de:lugar(d.de), ha:lugar(d.ha), fecha:d.cuando === 'now' ? '' : (d.a || ''), hora:d.cuando === 'now' ? 'now' : (d.hora || ''), auto:PLAN[k][0]}]})}); } catch {}
}
function vjCuando(){ return R.cuando === 'now' ? 'Now' : R.a && R.hora ? `${corto(R.a)} · ${R.hora}` : ''; }
function vjHoja(){
  const k = R.k, h = document.querySelector('#vj-hoja'); if (!h) return; const r = rutaDe(R.de, R.ha), km = (r.m/1000).toFixed(1), min = Math.max(4, Math.round(r.s/60*1.5)), precio = tarifa(k, r.m), auto = PLAN[k];
  const cab = `<div class="vj-cab">${rvAtras()}<div class="vj-modo" role="group" aria-label="How"><button type="button" data-rv="modo" data-v="viaje" aria-pressed="true">A ride</button><button type="button" data-rv="modo" data-v="dia" aria-pressed="false">By the day</button></div></div>`;
  const chofer = `<div class="vj-chofer"><span class="vj-sello">${sello}</span><div><b>${auto[0]}</b><span>${auto[1]} · Marquis chauffeur</span></div><img src="${foto(k)}" alt=""></div>`;
  const pie = `<button class="mas" type="button" data-rv="estancia">View my stay (${elegido.size})</button><button class="suelto" type="button" data-rv="cancelar">Cancel this ride</button><p class="vj-chico">Your ride is in the Marquis drivers' schedule. Nothing is charged online; your concierge will write to you on WhatsApp.</p>`;
  if (R.fase === 'pedir') {
    const sel = (cual, t) => `<label><small>${t}</small><select data-rv="${cual}" aria-label="${t}">${Object.entries(LUGARES).map(([x,l]) => `<option value="${x}" ${R[cual] === x ? 'selected' : ''}>${l[0]}</option>`).join('')}</select></label>`;
    h.innerHTML = `${cab}<h2 class="vj-t">Where to?</h2>
      <div class="vj-ruta">${sel('de','Pick-up')}${sel('ha','Drop-off')}</div>
      <div class="vj-cuando" role="group" aria-label="When"><button type="button" data-rv="cuando" data-v="now" aria-pressed="${R.cuando === 'now'}">Now</button><button type="button" data-rv="cuando" data-v="later" aria-pressed="${R.cuando !== 'now'}">Schedule</button></div>
      ${R.cuando === 'now' ? '' : `<div class="vj-agenda"><div id="vj-cal" tabindex="-1"></div><div class="rv-horas" role="group" aria-label="Pick-up time">${HORAS_CARRO.map(x => `<button type="button" data-rv="hora" data-v="${x}" aria-pressed="${R.hora === x}">${x}</button>`).join('')}</div></div>`}
      <div class="vj-autos" role="group" aria-label="Car">${Object.keys(TARIFA).map(x => `<button class="vj-auto" type="button" data-rv="auto" data-v="${x}" aria-pressed="${x === k}"><img src="${foto(x)}" alt=""><span><b>${PLAN[x][0]}</b><span>${PLAN[x][1]}</span></span><i>${usd(tarifa(x, r.m))}</i></button>`).join('')}</div>
      <button class="mas" type="button" data-rv="tarifa" ${vjCuando() ? '' : 'disabled'}>${vjCuando() ? 'See fare' : 'Choose day and time'}</button>
      <p class="vj-chico">${km} km · about ${min} min. Sample fares, confirmed by your concierge.</p>`;
    const c = h.querySelector('#vj-cal'); if (c) calendario(c, {get a(){ return R.a; }, set a(v){ R.a = v; }, b:null, rango:false, doble:false, cambia:vjHoja});
  } else if (R.fase === 'datos') {
    const g = vjGuardado() || {};
    h.innerHTML = `${cab}<h2 class="vj-t">Your details</h2>
      <p class="suave" style="margin:-8px 0 16px">Before we book your ride, tell us who is travelling. We verify your phone with one WhatsApp message.</p>
      <div class="campos vj-datos"><div><label for="vd-nombre">First name</label><input id="vd-nombre" autocomplete="given-name" value="${vjEsc(g.nombre || '')}"></div><div><label for="vd-apellido">Last name</label><input id="vd-apellido" autocomplete="family-name" value="${vjEsc(g.apellido || '')}"></div>
      <div class="ancho2"><label for="vd-tel">Mobile with WhatsApp, with country code</label><input id="vd-tel" type="tel" autocomplete="tel" inputmode="tel" placeholder="+1 305 555 0123" value="${vjEsc(g.telefono || '')}"></div>
      <div class="ancho2"><label for="vd-correo">Email</label><input id="vd-correo" type="email" autocomplete="email" inputmode="email" value="${vjEsc(g.correo || '')}"></div></div>
      <p class="error" id="vd-error" role="alert" style="color:#9E3B33;margin-top:12px"></p>
      <button class="mas" type="button" data-rv="verificar" style="margin-top:18px">Verify with WhatsApp</button>
      <p class="vj-chico">WhatsApp opens with a short code. Send it as it is, then come back here: your ride is booked as soon as it arrives.</p>`;
  } else if (R.fase === 'verificando') {
    h.innerHTML = `<div class="vj-busca" role="status"><span class="vj-sello">${sello}</span><h2 class="vj-t" style="margin:0">Waiting for your WhatsApp</h2><p class="suave">Send the message with the code <b>${vjEsc(R.codigo || '')}</b> to Marquis, then come back to this page.</p>
      <a class="mas" href="${R.waLink || '#'}" target="_blank" rel="noopener" style="display:block;text-align:center;margin-top:16px">Open WhatsApp again</a><button class="mas linea" type="button" data-rv="otro-numero">Use another number</button></div>`;
  } else if (R.fase === 'buscando') {
    h.innerHTML = `<div class="vj-busca" role="status"><span class="vj-sello">${sello}</span><h2 class="vj-t" style="margin:0">Finding your Marquis</h2><p class="suave">Looking for the nearest ${auto[0]} to ${LUGARES[R.de][0]}.</p></div>`;
  } else if (R.fase === 'oferta') {
    h.innerHTML = `${cab}<h2 class="vj-t">Your ride</h2>
      <div class="vj-tarifa"><b>${usd(precio)}</b><span>${km} km<br>about ${min} min</span></div>
      <dl class="vj-det"><dt>Pick-up</dt><dd>${LUGARES[R.de][0]}</dd><dt>Drop-off</dt><dd>${LUGARES[R.ha][0]}</dd><dt>When</dt><dd>${vjCuando()}</dd><dt>Car</dt><dd>${auto[0]}, ${auto[1].toLowerCase()}</dd></dl>
      <button class="mas" type="button" data-rv="aceptar">Accept ride</button><button class="mas linea" type="button" data-rv="cambiar">Change</button>
      <p class="vj-chico">Sample fare for a private transfer with driver. Your concierge confirms it before anything is charged.</p>`;
  } else if (R.fase === 'camino') {
    h.innerHTML = `<h2 class="vj-t">${R.cuando === 'now' ? 'Your Marquis is on the way' : 'Your ride is booked'}</h2>${R.cuando === 'now' ? '' : `<p class="suave" style="margin:-8px 0 14px">${vjCuando()}. This is how you will see your car arrive.</p>`}
      <p class="vj-eta"><span>Arriving at ${LUGARES[R.de][0]}</span><span id="vj-min"></span></p><div class="vj-avance"><i id="vj-barra"></i></div>${chofer}${pie}`;
  } else if (R.fase === 'llego') {
    h.innerHTML = `<h2 class="vj-t">Your Marquis is here</h2><p class="suave" style="margin:-8px 0 14px">Your chauffeur is at the door of ${LUGARES[R.de][0]}.</p>${chofer}${pie}`;
  } else if (R.fase === 'ruta') {
    h.innerHTML = `<h2 class="vj-t">On the way</h2><p class="vj-eta"><span>To ${LUGARES[R.ha][0]}</span><span id="vj-min"></span></p><div class="vj-avance"><i id="vj-barra"></i></div>${chofer}${pie}`;
  } else {
    h.innerHTML = `<h2 class="vj-t">You have arrived</h2><p class="suave" style="margin:-8px 0 14px">${LUGARES[R.ha][0]}. ${usd(precio)}, added to your stay.</p>${chofer}<button class="mas" type="button" data-rv="estancia">View my stay (${elegido.size})</button><button class="mas linea" type="button" data-rv="cambiar">Book another ride</button><p class="vj-chico">Your ride is in the Marquis drivers' schedule. Nothing is charged online; your concierge will write to you on WhatsApp.</p>`;
  }
  h.scrollTop = 0;
}
function vjBuscar(){
  if (!vjCuando()) return; R.fase = 'buscando'; vjHoja();
  const a = [0, ...rutaDe(R.de, R.ha).p[0]]; vjCapas.pines?.[0]?.getElement()?.firstChild.classList.add('late'); if (vjMapa) vjMapa.flyTo([a[1], a[2]], 15.25, {duration:quieto ? 0 : 1});
  luego(2800, () => { R.fase = 'oferta'; vjHoja(); vjCapas.pines?.[0]?.getElement()?.firstChild.classList.remove('late'); if (!vjMapa) return;
    const r = rutaDe(R.de, R.ha), d = largos(r.p), linea = L.polyline([r.p[0]], {color:'#14204A', weight:4, opacity:.95, lineCap:'round', lineJoin:'round', interactive:false}).addTo(vjMapa); vjCapas.linea = [linea];
    encuadra(r.p, 16); anima(1500, x => linea.setLatLngs(trozo(r.p, d[d.length-1]*suave(x)))); });
}
function vjAceptar(){
  const k = R.k, r = rutaDe(R.de, R.ha), precio = tarifa(k, r.m);
  elegido.set(k, 1); detalle[k] = {linea:`Ride · ${LUGARES[R.de][0]} → ${LUGARES[R.ha][0]} · ${vjCuando()}`, total:precio, tipo:'viaje', de:R.de, ha:R.ha, cuando:R.cuando, a:R.a, hora:R.hora, enviado:true}; pintar();
  vjEnviar(k, precio);
  vuela(foto(k), document.querySelector('#vj-hoja')).then(late);
  R.fase = 'camino'; vjHoja(); if (!vjMapa) return;
  /* los que rondaban se van; el tuyo llega por una calle cercana */
  const linea = vjCapas.linea; vjVivo++; (vjCapas.carros || []).forEach(c => c.remove()); vjCapas.carros = []; vjCapas.linea = linea;
  const otro = Object.keys(LUGARES).find(x => x !== R.de && x !== R.ha), ven = trozo(rutaDe(R.de, otro).p, 1150).reverse(), dv = largos(ven), total = dv[dv.length-1], espera = Math.max(2, Math.round(total/230));
  const mio = carroEn(k, ven[0], rumbo(ven[0], ven[1]), true); vjCapas.carros = [mio];
  encuadra([...ven, r.p[0]], 16.5);
  const pinta = (x, min) => { const m = document.querySelector('#vj-min'), b = document.querySelector('#vj-barra'); if (m) m.textContent = min > 0 ? `${min} min` : 'Now'; if (b) b.style.width = x*100 + '%'; };
  luego(900, () => anima(13000, x => { const e = suave(x), p = enLinea(ven, dv, total*e); mio.mueve(p.ll, p.r); pinta(x, Math.ceil(espera*(1 - x))); }, () => {
    R.fase = 'llego'; vjHoja();
    luego(2600, () => { R.fase = 'ruta'; vjHoja(); const d = largos(r.p), fin = d[d.length-1], min = Math.max(4, Math.round(r.s/60*1.5)); encuadra(r.p, 16);
      luego(1200, () => anima(Math.max(9000, Math.min(17000, fin*2.6)), x => { const e = suave(x), p = enLinea(r.p, d, fin*e); mio.mueve(p.ll, p.r); pinta(x, Math.ceil(min*(1 - x))); }, () => { R.fase = 'fin'; vjHoja(); })); });
  }));
}
