/* Diapositivas que siguen capítulos del documento: 2 · Planteamiento y efectos,
   3 · Justificación, 4.3 · Alcance, 7 · Aspectos administrativos y el anexo de trabajo de campo.
   Poco texto en pantalla: la explicación completa va en las notas del expositor. */
import gsap from 'gsap';
import { PROBLEM, SCOPE } from '../../shared/content.js';
import { C, $, $$, fmt } from '../core.js';
import { generateMuzzle } from '../../experience/biometric/muzzle.js';

const EFF_SHORT = ['Robo y pérdidas (abigeato)', 'Pérdidas económicas', 'Errores de trazabilidad', 'Movilización sin control'];
const EFF_WHY = [
  ['Sin una forma confiable de comprobar a quién pertenece un animal, es más difícil demostrar la propiedad o sustentar una denuncia. Entre 2010 y 2023 se denunciaron 33.650 casos de abigeato.', ['r61']],
  ['Cada dato mal anotado o planilla extraviada cuesta. En 2024, la faena clandestina equivalió a poco más de 1,3 millones de animales.', ['r11']],
  ['Sin un historial confiable es difícil asociar a cada animal sus vacunas, movimientos y ventas.', ['r06']],
  ['Con registros dispersos es difícil verificar el origen y el destino de un animal cuando se traslada entre fincas.', ['r06']],
];
const RES_SHORT = ['Identificación no invasiva por el hocico', 'Aplicación web que centraliza el registro', 'Ficha e historial de cada animal', 'Registros con foto, más verificables'];
const MOD_SHORT = ['Registro', 'Identificación', 'Trazabilidad', 'Estadísticas', 'Dashboard'];
/** Tabla 13 (V30) agrupada · valores en pesos colombianos */
const COST_GROUPS = [
  ['Conectividad', 1398400], ['Equipos de cómputo y captura', 1357732], ['Capacitación y bibliografía', 1337025],
  ['Nube y servicios web', 530124], ['Transporte a las fincas', 400000], ['Materiales de campo', 273660], ['Software y modelo', 0],
];
const COST_TOTAL = 5561788, COST_IMP = 264847;
/** Tabla 14 · quincenas 0 (mes 1, Q1) a 15 (mes 8, Q2) */
const GANTT14 = [
  ['Aprobación de la idea', [0]], ['OE1 · Requerimientos', [1, 2, 3]], ['OE2 · Diseño', [3, 4, 5]], ['OE3 · Codificación', [5, 6, 7, 8, 9, 10]],
  ['OE4 · Pruebas', [10, 11, 12, 13]], ['OE5 · Documentación', [12, 13, 14]], ['Entrega y sustentación', [15]],
];
const TEAM = [
  ['JA', 'John Alejandro Piedrahita Muñoz', 'Servidor, base de datos y módulo biométrico', 'J'],
  ['DF', 'Daniel Felipe Colorado Amaya', 'Interfaz web, celular y trabajo de campo', 'D'],
  ['AQ', 'Prof. Alexánder Quintero Quintero', 'Asesor temático', 'A'],
];
const peso = v => '$' + fmt(v);


/** Pequeñas pantallas del celular para cada módulo del alcance (sin textos largos). */
const SCREENS = [
  `<div class="sc sc-reg"><div class="sc-h">Bovinos <i>19</i></div>${['A01', 'A02', 'B07'].map((c, k) => `<div class="sc-row" style="--k:${k}"><span class="sc-av"></span><b>BOV-${c}</b><span class="sc-ph">${'<i></i>'.repeat(5)}</span></div>`).join('')}<span class="sc-fab">+</span></div>`,
  `<div class="sc sc-id"><div class="sc-cam"><canvas width="120" height="120"></canvas><i class="c1"></i><i class="c2"></i><i class="c3"></i><i class="c4"></i><span class="sc-scan"></span></div><div class="sc-res"><b>BOV-A03</b><span>Identificado</span><em>0,94</em></div></div>`,
  `<div class="sc sc-tr"><div class="sc-h">BOV-A03</div>${[['Vacuna', 'ok'], ['Movimiento', 'mv'], ['Venta', 'sl']].map(([e, c], k) => `<div class="sc-ev ${c}" style="--k:${k}"><i></i><b>${e}</b></div>`).join('')}</div>`,
  `<div class="sc sc-st"><div class="sc-h">Identificaciones</div><div class="sc-bars">${[0.5, 0.8, 0.65, 0.95, 0.75].map((v, k) => `<i style="--v:${v};--k:${k}"></i>`).join('')}</div><div class="sc-kpi"><b>0,91</b><span>confianza promedio</span></div></div>`,
  `<div class="sc sc-db">${[['19', 'bovinos'], ['42', 'consultas'], ['3', 'alertas'], ['0,91', 'confianza']].map(([n, l], k) => `<div class="sc-t" style="--k:${k}"><b>${n}</b><span>${l}</span></div>`).join('')}</div>`,
];

/** Anexo · Trabajo de campo (última diapositiva): la planilla SINIGAN original (nombres y cédulas
 *  difuminados) y fotos de las fincas en tres grupos. Los pies de foto solo dicen lo que se ve. */
const CAMPO_IMG = `${import.meta.env.BASE_URL}campo/`;
const CAMPO_SHEET = { src: 'planilla-sinigan.webp', cap: 'Planilla SINIGAN original · nombres y cédulas difuminados', alt: 'Guía sanitaria de movilización expedida en el punto de servicio SINIGAN virtual, con los nombres y las cédulas difuminados', o: 'h', g: 'Planilla' };
/** [archivo, pie, orientación (h = horizontal 4:3, v = vertical 3:4)] · las tres primeras de cada grupo van en la fila de arriba */
const CAMPO_GRUPOS = [
  ['Las fincas', [['celular-junto-al-bovino.webp', 'Con el celular, junto al bovino', 'h'], ['paisaje.webp', 'El paisaje de la zona', 'h'], ['ladera.webp', 'En la ladera, cerca del bovino', 'h'], ['potrero.webp', 'Bovinos en el potrero', 'v'], ['corral.webp', 'Bovino en el corral', 'v']]],
  ['Los bovinos', [['cuerda.webp', 'Con un lazo, junto a los bovinos', 'v'], ['arete.webp', 'Arete de identificación', 'v'], ['sujecion.webp', 'Bovino sujetado', 'v'], ['amarrado.webp', 'Bovino con lazo', 'v'], ['pastando.webp', 'Bovino pastando', 'v']]],
  ['El hocico', [['hocico-frente.webp', 'Hocico de frente', 'v'], ['cara-hocico.webp', 'Cara y hocico', 'v'], ['hocico-detalle.webp', 'Detalle del hocico', 'v'], ['hocico-residuos.webp', 'Hocico con residuos', 'v'], ['hocico-pardo.webp', 'Hocico de un bovino pardo', 'v']]],
];
const ROT = [-4, 3, -2, 4, -3];
const AR = o => (o === 'h' ? 4 / 3 : 3 / 4);
/** Todas las imágenes en orden, para recorrerlas en el visor con las flechas. */
const CAMPO_ALL = [CAMPO_SHEET, ...CAMPO_GRUPOS.flatMap(([g, fotos]) => fotos.map(([src, cap, o]) => ({ src, cap, o, g })))];
/** Visor ampliado compartido (fuera de la diapositiva, que se desplaza con transformaciones). */
function campoLightbox() {
  let lb = document.getElementById('cp-lb');
  if (lb) return lb;
  lb = document.createElement('div'); lb.id = 'cp-lb'; lb.className = 'cp-lb interactive hidden';
  lb.setAttribute('role', 'dialog'); lb.setAttribute('aria-modal', 'true'); lb.setAttribute('aria-label', 'Imagen ampliada');
  lb.innerHTML = `<figure class="cp-lb-fig"><img alt=""><figcaption><b></b><span></span></figcaption></figure>
    <button class="cp-lb-nav prev" aria-label="Anterior (←)">‹</button><button class="cp-lb-nav next" aria-label="Siguiente (→)">›</button>
    <button class="cp-lb-x" aria-label="Cerrar (Esc)">×</button>`;
  document.body.append(lb);
  let cur = 0, tx = null;
  const show = (i, dir = 0) => {
    cur = (i + CAMPO_ALL.length) % CAMPO_ALL.length; const it = CAMPO_ALL[cur], img = $('img', lb);
    img.src = CAMPO_IMG + it.src; img.alt = it.alt || it.cap;
    $('figcaption b', lb).textContent = it.cap; $('figcaption span', lb).textContent = `${cur + 1} / ${CAMPO_ALL.length} · ${it.g}`;
    if (dir) gsap.fromTo(img, { opacity: 0, x: 40 * dir }, { opacity: 1, x: 0, duration: 0.3, ease: 'power2.out' });
  };
  const close = () => { if (lb.classList.contains('hidden')) return; gsap.to(lb, { opacity: 0, duration: 0.2, onComplete: () => { lb.classList.add('hidden'); gsap.set(lb, { clearProps: 'opacity' }); } }); lb._from?.focus?.({ preventScroll: true }); };
  lb.addEventListener('click', e => {
    if (e.target.closest('.cp-lb-nav')) return show(cur + (e.target.closest('.next') ? 1 : -1), e.target.closest('.next') ? 1 : -1);
    if (!e.target.closest('.cp-lb-fig img')) close();
  });
  lb.addEventListener('touchstart', e => { tx = e.touches[0].clientX; }, { passive: true });
  lb.addEventListener('touchend', e => { if (tx == null) return; const d = e.changedTouches[0].clientX - tx; tx = null; if (Math.abs(d) > 50) show(cur + (d < 0 ? 1 : -1), d < 0 ? 1 : -1); });
  addEventListener('keydown', e => {
    if (lb.classList.contains('hidden')) return;
    if (e.key === 'Escape') close();
    else if (e.key === 'ArrowRight') show(cur + 1, 1); else if (e.key === 'ArrowLeft') show(cur - 1, -1);
    e.stopImmediatePropagation(); if (e.key !== 'Tab') e.preventDefault(); // mientras está abierto, las teclas no cambian de diapositiva
  }, true);
  lb.open = (i, from) => {
    lb._from = from; show(i); lb.classList.remove('hidden'); $('.cp-lb-x', lb).focus({ preventScroll: true });
    gsap.fromTo(lb, { opacity: 0 }, { opacity: 1, duration: 0.25 }); gsap.fromTo($('.cp-lb-fig', lb), { scale: 0.86, y: 20 }, { scale: 1, y: 0, duration: 0.45, ease: 'back.out(1.6)' });
  };
  lb.close = close;
  return lb;
}
const campoPol = (src, cap, o, i, n) => `<button class="cp-pol ${o}" data-n="${n}" style="--r:${ROT[i]}deg;--a:${AR(o)}" aria-label="Ampliar: ${cap}">
  <img data-src="${CAMPO_IMG}${src}" alt="${cap}" width="${o === 'h' ? 1200 : 900}" height="${o === 'h' ? 900 : 1200}" decoding="async"><span>${cap}</span></button>`;

export const DOCUMENTO = {
  campo: {
    id: 'campo', title: 'Trabajo de campo', spk: 'D', wide: true, hide3d: true,
    html: () => { let n = 0; return `<div class="col wide cp-col">
      <div class="eyebrow" data-a>Anexos · trabajo de campo</div>
      <h2 data-a>Así se ve el <em>trabajo de campo</em>.</h2>
      <div class="cp interactive">
        <div class="cp-desk"><button class="cp-sheet" data-n="0" aria-label="Ampliar la planilla SINIGAN">
          <img src="${CAMPO_IMG}${CAMPO_SHEET.src}" alt="${CAMPO_SHEET.alt}" width="1600" height="751" decoding="async"><small>${CAMPO_SHEET.cap}</small></button></div>
        <div class="cp-right">
          <div class="cp-tabs" role="tablist">${CAMPO_GRUPOS.map(([g, f], k) => `<button class="cp-tab" role="tab" data-k="${k}">${g}<i>${f.length}</i><u></u></button>`).join('')}<button class="cp-tab" role="tab" data-k="${CAMPO_GRUPOS.length}">Todas<i>${CAMPO_ALL.length - 1}</i><u></u></button><span class="cp-hint">${CAMPO_ALL.length - 1} fotos · clic para ampliar</span></div>
          <div class="cp-wall">${CAMPO_GRUPOS.map(([g, fotos]) => {
            const s = o => fotos.slice(o === 'top' ? 0 : 3, o === 'top' ? 3 : 5).reduce((t, f) => t + AR(f[2]), 0), k1 = s('top') + s('bot'), k2 = Math.max(s('top'), s('bot'));
            return `<div class="cp-set" role="tabpanel" aria-label="${g}" style="--k1:${k1.toFixed(3)};--k2:${k2.toFixed(3)}">${fotos.map(([src, cap, o], i) => (i === 3 ? '<i class="cp-br"></i>' : '') + campoPol(src, cap, o, i, ++n)).join('')}</div>`;
          }).join('')}<div class="cp-set cp-all" role="tabpanel" aria-label="Todas las fotos">${CAMPO_ALL.slice(1).map((f, i) => `<button class="cp-th" data-n="${i + 1}" style="--r:${ROT[i % 5] / 2}deg" aria-label="Ampliar: ${f.cap}" title="${f.cap}"><img data-src="${CAMPO_IMG}${f.src}" alt="${f.cap}" width="300" height="300" decoding="async"></button>`).join('')}</div></div>
        </div>
      </div>
      <p class="cp-why" data-a>El papel autoriza mover 10 animales, pero no dice <b>cuál es cuál</b>. Por eso la identificación es poco confiable.</p></div>`; },
    mount(root) {
      const lb = campoLightbox();
      // las fotos se descargan al llegar a esta diapositiva, no al abrir la presentación
      $$('img[data-src]', root).forEach(img => { img.src = img.dataset.src; });
      $$('.cp-sheet, .cp-pol, .cp-th', root).forEach(b => b.onclick = () => lb.open(+b.dataset.n, b));
      const sets = $$('.cp-set', root), tabs = $$('.cp-tab', root);
      this._group = (k, anim = true) => {
        this._k = k;
        tabs.forEach((t, j) => { t.classList.toggle('on', j === k); t.setAttribute('aria-selected', j === k); });
        sets.forEach((s, j) => s.classList.toggle('on', j === k));
        const bar = $$('.cp-tab u', root); gsap.killTweensOf(bar); gsap.set(bar, { scaleX: 0 });
        if (this._autoOn) gsap.fromTo(bar[k], { scaleX: 0 }, { scaleX: 1, duration: 7, ease: 'none', transformOrigin: '0 50%' });
        if (!anim) return;
        // las fotos entran como polaroids, una por una
        $$('.cp-pol, .cp-th', sets[k]).forEach((p, i) => {
          const r = parseFloat(p.style.getPropertyValue('--r')); gsap.killTweensOf(p);
          gsap.fromTo(p, { opacity: 0, y: -70, x: 50, rotation: r + (i % 2 ? 18 : -18), scale: 1.2 },
            { opacity: 1, y: 0, x: 0, rotation: r, scale: 1, duration: 0.55, delay: (this._d0 || 0) + i * (sets[k].classList.contains('cp-all') ? 0.05 : 0.16), ease: 'back.out(1.5)', clearProps: 'transform' });
        });
        this._d0 = 0;
      };
      tabs.forEach(t => t.onclick = () => { this._autoOn = false; clearInterval(this._auto); this._group(+t.dataset.k); });
    },
    enter(root) {
      const sheet = $('.cp-sheet', root), why = $('.cp-why', root);
      gsap.killTweensOf([sheet, why]); clearInterval(this._auto); this._autoOn = true;
      // la planilla cae girando sobre la mesa y se acomoda
      gsap.timeline({ delay: 0.25 })
        .fromTo(sheet, { opacity: 0, y: -260, x: -40, rotation: -32, rotationX: 55, scale: 1.08, transformPerspective: 900 },
          { opacity: 1, y: 0, x: 0, rotation: -6, rotationX: 0, scale: 1, duration: 0.95, ease: 'power2.in' })
        .to(sheet, { rotation: -1.5, y: -6, duration: 0.22, ease: 'sine.out' })
        .to(sheet, { rotation: -3, y: 0, duration: 0.35, ease: 'bounce.out', clearProps: 'transform' });
      gsap.fromTo($$('.cp-tab', root), { opacity: 0, y: 10 }, { opacity: 1, y: 0, stagger: 0.08, duration: 0.4, delay: 0.9 });
      this._d0 = 1.1; this._group(0);
      gsap.fromTo(why, { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.6, delay: 2.2 });
      // recorre los tres grupos solo hasta que alguien haga clic en una pestaña
      this._auto = setInterval(() => { if (!root.classList.contains('on') || !this._autoOn) return clearInterval(this._auto); this._group((this._k + 1) % (CAMPO_GRUPOS.length + 1)); }, 7000);
    },
    leave() { clearInterval(this._auto); document.getElementById('cp-lb')?.close?.(); },
    notes: { idea: 'Lo que encontramos en las fincas: el papel que hoy acompaña a los animales y las fotos del trabajo de campo en tres grupos.', guion: [
      'A la izquierda está una guía sanitaria de movilización original, expedida en el punto de servicio SINIGAN virtual. Difuminamos los nombres y las cédulas de las personas.',
      'La guía autoriza mover 10 animales: cinco hembras de 3 a 5 años y cinco machos de 3 a 9 meses. Pero la casilla de identificación, la del hierro, la chapeta o el microchip, está vacía: el papel dice cuántos animales son, no cuáles.',
      'A la derecha están las 15 fotos del trabajo de campo en tres grupos, que van pasando solos o con clic en cada pestaña; la pestaña Todas las muestra juntas. Las fincas: la toma con el celular junto al bovino, el paisaje, la ladera, el potrero y el corral. Los bovinos: el lazo, un arete de identificación, un animal sujetado y otros en el potrero. El hocico: de frente, de cerca, con residuos y de un bovino pardo.',
      'Al hacer clic en cualquier imagen se amplía, y con las flechas se recorren todas sin salir del visor.',
      'En los detalles del hocico se ven las crestas y los surcos que el prototipo compara. También se nota que cada foto depende de la luz, la distancia y la limpieza del hocico, que son condiciones que registramos en la ficha de captura.',
      'Por eso esto importa: si la identidad del animal depende de un papel que no dice cuál es cuál, o de un arete que se puede perder, la identificación es poco confiable. Eso es lo que el prototipo busca mejorar.',
    ] },
  },
  planteamiento: {
    id: 'planteamiento', title: 'Planteamiento del problema', spk: 'D', wide: true, hide3d: true,
    html: () => `<div class="col wide pp-col">
      <div class="eyebrow" data-a>2 · Planteamiento del problema · clic en cada efecto</div>
      <h2 data-a>Planteamiento del <em>problema</em></h2>
      <div class="pp interactive" data-a>
        <div class="pp-ctx"><small>Contexto · Colombia</small>
          <div class="pp-f"><b data-to="29.5" data-dec="1">0</b><span>millones de bovinos</span></div>
          <div class="pp-f"><b data-to="46" data-suf=" %">0</b><span>del PIB pecuario</span></div>
          <div class="pp-f"><b data-to="33650">0</b><span>casos de abigeato denunciados (2010–2023)</span></div>
          <p class="pp-root">Hay sistemas oficiales (SINIGAN), pero muchas fincas no tienen una plataforma propia.</p>
          <div class="pp-cites">${C('r11', 'r61', 'r06', 'r07')}</div></div>
        <div class="pp-core"><small>Problema central</small><b class="pl-core">Baja confiabilidad en la identificación de ganado bovino</b>
          <div class="pl2-id"><div class="pl2-mz"><canvas width="160" height="160"></canvas><i class="pl2-scan"></i><i class="pl2-ring"></i></div>
            <div class="pl2-who"><span>Identidad asignada</span><b class="pl-code">BOV-012</b><em class="pl2-st">Verificando…</em></div></div></div>
        <div class="pp-eff"><small>Efectos</small>${EFF_SHORT.map((t, i) => `<button class="pp-e" data-i="${i}"><i>${i + 1}</i><b>${t}</b></button>`).join('')}<div class="pp-why" id="pp-why"></div></div>
        <svg class="pp-lines" aria-hidden="true"></svg>
      </div></div>`,
    mount(root) {
      const cv = $('.pl2-mz canvas', root); cv.getContext('2d').drawImage(generateMuzzle(12, 'pigmentado', 'limpio', 200).color, 0, 0, cv.width, cv.height);
      const show = i => { $$('.pp-e', root).forEach((b, k) => b.classList.toggle('on', k === i)); $$('.pp-lines path.e', root).forEach((p, k) => p.classList.toggle('on', k === i)); $('#pp-why').innerHTML = `<b>${PROBLEM.effects[i].t}.</b> ${EFF_WHY[i][0]} ${C(...EFF_WHY[i][1])}`; gsap.fromTo('#pp-why', { opacity: 0, y: 6 }, { opacity: 1, y: 0, duration: 0.35 }); };
      this._show = show; $$('.pp-e', root).forEach(b => b.onclick = () => { clearInterval(this._auto); show(+b.dataset.i); });
      const draw = () => {
        const box = $('.pp', root), B = box.getBoundingClientRect(), svgEl = $('.pp-lines', root);
        if (getComputedStyle(svgEl).display === 'none') return [];
        const R = el => el.getBoundingClientRect(), ctx = R($('.pp-ctx', root)), core = R($('.pp-core', root));
        const cy = core.top - B.top + core.height / 2, x1 = ctx.right - B.left, x2 = core.left - B.left, x3 = core.right - B.left;
        let h = `<path class="c" d="M${x1},${cy} L${x2 - 4},${cy}"/>`;
        h += $$('.pp-e', root).map(b => { const r = R(b), x = r.left - B.left, y = r.top - B.top + r.height / 2; return `<path class="e" d="M${x3},${cy} C${x3 + 40},${cy} ${x - 40},${y} ${x},${y}"/>`; }).join('');
        svgEl.setAttribute('viewBox', `0 0 ${B.width} ${B.height}`); svgEl.innerHTML = h; return $$('path', svgEl);
      };
      this._draw = draw; addEventListener('resize', () => root.classList.contains('on') && draw());
    },
    enter(root) {
      clearInterval(this._auto); this._tl?.kill();
      const code = $('.pl-code', root), st = $('.pl2-st', root), mz = $('.pl2-mz', root);
      code.textContent = 'BOV-012'; code.classList.remove('lost'); st.textContent = 'Verificando…'; st.classList.remove('bad'); mz.classList.remove('bad');
      $('#pp-why').innerHTML = ''; $$('.pp-e', root).forEach(b => b.classList.remove('on'));
      gsap.set($$('.pp-e', root), { opacity: 0, x: 16 }); gsap.set($('.pp-core', root), { opacity: 0, scale: 0.9 });
      gsap.fromTo($$('.pp-f, .pp-root', root), { opacity: 0, y: 14 }, { opacity: 1, y: 0, stagger: 0.15, duration: 0.5, delay: 0.3 });
      $$('.pp-f b', root).forEach((el, k) => { const to = +el.dataset.to, dec = +(el.dataset.dec || 0), suf = el.dataset.suf || '', o = { v: 0 }; gsap.to(o, { v: to, duration: 1.4, delay: 0.35 + k * 0.15, ease: 'power2.out', onUpdate: () => { el.textContent = fmt(o.v, dec) + suf; } }); });
      setTimeout(() => {
        const paths = this._draw?.() || [], tl = this._tl = gsap.timeline();
        paths.forEach(p => { const L = p.getTotalLength(); gsap.set(p, { strokeDasharray: L, strokeDashoffset: L }); });
        if (paths[0]) tl.to(paths[0], { strokeDashoffset: 0, duration: 0.5, ease: 'power2.inOut' });
        tl.to($('.pp-core', root), { opacity: 1, scale: 1, duration: 0.6, ease: 'back.out(1.7)' })
          .fromTo($('.pl-core', root), { clipPath: 'inset(0 100% 0 0)' }, { clipPath: 'inset(0 0% 0 0)', duration: 0.9, ease: 'power2.inOut' }, '-=0.3')
          .fromTo($('.pl2-scan', root), { top: '6%' }, { top: '90%', duration: 0.5, repeat: 3, yoyo: true, ease: 'sine.inOut' })
          .to({ v: 0 }, { v: 1, duration: 0.7, ease: 'none', onUpdate: () => { code.textContent = 'BOV-' + String(Math.floor(Math.random() * 900 + 100)); }, onComplete: () => { code.textContent = 'BOV-¿?'; code.classList.add('lost'); st.textContent = 'No se puede comprobar'; st.classList.add('bad'); mz.classList.add('bad'); } }, '-=1');
        paths.slice(1).forEach((p, i) => { tl.to(p, { strokeDashoffset: 0, duration: 0.4, ease: 'power2.out' }, i ? '-=0.2' : '+=0.1').to($$('.pp-e', root)[i], { opacity: 1, x: 0, duration: 0.4, ease: 'back.out(2)' }, '-=0.25'); });
        if (!paths.length) tl.to($$('.pp-e', root), { opacity: 1, x: 0, stagger: 0.15, duration: 0.4 });
        tl.call(() => { this._show(0); let k = 0; this._auto = setInterval(() => { if (!root.classList.contains('on')) return clearInterval(this._auto); k = (k + 1) % 4; this._show(k); }, 4200); });
      }, 900);
    },
    leave() { clearInterval(this._auto); },
    notes: { idea: 'Del contexto al problema central y de ahí a sus cuatro efectos, en una sola escena.', guion: ['En Colombia hay 29,5 millones de bovinos; la ganadería aporta el 46 % del PIB pecuario, y entre 2010 y 2023 se denunciaron 33.650 casos de abigeato.', 'Existen sistemas oficiales como SINIGAN, pero muchas fincas no tienen una plataforma tecnológica propia: dependen de planillas, aretes que se pierden y registros en papel que se pueden alterar.', 'Eso produce el problema central: la baja confiabilidad en la identificación, es decir, la dificultad para comprobar con seguridad que un animal corresponde a la identidad que se le asignó.', 'De ahí nacen cuatro efectos: más vulnerabilidad ante el robo, pérdidas económicas, errores en la trazabilidad y limitaciones para controlar la movilización.'] },
  },

  efectos: {
    id: 'efectos', title: 'Efectos del problema', spk: 'D', wide: true, hide3d: true,
    html: () => `<div class="col wide ef-col">
      <div class="eyebrow" data-a>2 · Planteamiento del problema · efectos · clic en cada uno</div>
      <h2 data-a>Lo que provoca el <em>problema</em>.</h2>
      <div class="ef interactive" data-a>
        <div class="ef-core"><small>Problema central</small><b>Baja confiabilidad en la identificación</b><span class="ef-ring"></span></div>
        <svg class="ef-lines" aria-hidden="true"></svg>
        <div class="ef-list">${EFF_SHORT.map((t, i) => `<button class="ef-i" data-i="${i}"><i>${i + 1}</i><b>${t}</b></button>`).join('')}</div>
      </div>
      <div class="ef-why panel" id="ef-why" data-a></div></div>`,
    mount(root) {
      const show = i => { $$('.ef-i', root).forEach((b, k) => b.classList.toggle('on', k === i)); $$('.ef-lines path', root).forEach((p, k) => p.classList.toggle('on', k === i)); $('#ef-why').innerHTML = `<div class="eyebrow">Efecto ${i + 1}</div><h3>${PROBLEM.effects[i].t}</h3><p>${EFF_WHY[i][0]}</p>${C(...EFF_WHY[i][1])}`; gsap.fromTo('#ef-why > *', { opacity: 0, y: 8 }, { opacity: 1, y: 0, stagger: 0.06, duration: 0.35 }); };
      this._show = show; $$('.ef-i', root).forEach(b => b.onclick = () => { clearInterval(this._auto); show(+b.dataset.i); });
      const draw = () => {
        const box = $('.ef', root), B = box.getBoundingClientRect(), c = $('.ef-core', root).getBoundingClientRect(), svgEl = $('.ef-lines', root);
        if (getComputedStyle(svgEl).display === 'none') return [];
        const x0 = c.right - B.left, y0 = c.top - B.top + c.height / 2;
        svgEl.setAttribute('viewBox', `0 0 ${B.width} ${B.height}`);
        svgEl.innerHTML = $$('.ef-i', root).map(b => { const r = b.getBoundingClientRect(), x = r.left - B.left, y = r.top - B.top + r.height / 2; return `<path d="M${x0},${y0} C${x0 + 60},${y0} ${x - 60},${y} ${x},${y}"/>`; }).join('');
        return $$('path', svgEl);
      };
      this._draw = draw; addEventListener('resize', () => root.classList.contains('on') && draw());
    },
    enter(root) {
      clearInterval(this._auto);
      gsap.fromTo($('.ef-core', root), { scale: 0.7, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.7, delay: 0.3, ease: 'back.out(1.8)' });
      gsap.fromTo($$('.ef-i', root), { opacity: 0, y: 16 }, { opacity: 0, y: 16 });
      setTimeout(() => {
        const paths = this._draw?.() || [], items = $$('.ef-i', root);
        items.forEach((it, i) => {
          const p = paths[i];
          if (p) { const L = p.getTotalLength(); gsap.fromTo(p, { strokeDasharray: L, strokeDashoffset: L }, { strokeDashoffset: 0, duration: 0.6, delay: i * 0.35, ease: 'power2.out' }); }
          gsap.to(it, { opacity: 1, y: 0, duration: 0.5, delay: 0.35 + i * 0.35, ease: 'back.out(1.6)' });
        });
        this._show(0); let k = 0; this._auto = setInterval(() => { if (!root.classList.contains('on')) return clearInterval(this._auto); k = (k + 1) % 4; this._show(k); }, 3800);
      }, 500);
    },
    leave() { clearInterval(this._auto); },
    notes: { idea: 'Cada efecto nace del problema central; son cuatro y se relacionan con la justificación.', guion: ['Primero, la mayor vulnerabilidad ante pérdidas y robo: sin forma de comprobar la propiedad, es más difícil denunciar o recuperar un animal. Entre 2010 y 2023 hubo 33.650 denuncias de abigeato.', 'Segundo, las pérdidas económicas por robo, errores de registro y gestión.', 'Tercero, los errores en la trazabilidad sanitaria, productiva y comercial: vacunas, movimientos y ventas mal asociados.', 'Cuarto, las limitaciones para controlar la movilización: es difícil verificar origen y destino.'] },
  },

  justificacion: {
    id: 'justificacion', title: 'Justificación', spk: 'D', wide: true, hide3d: true,
    html: () => `<div class="col wide jf-col">
      <div class="eyebrow" data-a>3 · Justificación · clic en cada tarjeta para girarla</div>
      <h2 data-a>Cada efecto tiene una <em>respuesta</em>.</h2>
      <div class="jf interactive" data-a>
        <div class="jf-cards">${EFF_SHORT.map((t, i) => `<button class="jf-c" data-i="${i}"><span class="jf-in"><span class="jf-f"><small>Efecto ${i + 1}</small><b>${t}</b><em>↻</em></span><span class="jf-b"><small>Respuesta</small><b>${RES_SHORT[i]}</b></span></span></button>`).join('')}</div>
        <svg class="jf-lines" aria-hidden="true"></svg>
        <div class="jf-goal"><small>Objetivo</small><b>Alta confiabilidad en la identificación</b><span class="jf-fill"><i></i></span></div>
      </div>
      <div class="js-ben" data-a><span class="eyebrow">Beneficios esperados</span>${PROBLEM.benefits.map(b => `<span class="chip">${b}</span>`).join('')}</div></div>`,
    mount(root) {
      $$('.jf-c', root).forEach(c => c.onclick = () => c.classList.toggle('flip'));
      const draw = () => {
        const box = $('.jf', root), B = box.getBoundingClientRect(), g = $('.jf-goal', root).getBoundingClientRect(), svgEl = $('.jf-lines', root);
        if (getComputedStyle(svgEl).display === 'none') return [];
        const gx = g.left - B.left + g.width / 2, gy = g.top - B.top;
        svgEl.setAttribute('viewBox', `0 0 ${B.width} ${B.height}`);
        svgEl.innerHTML = $$('.jf-c', root).map(c => { const r = c.getBoundingClientRect(), x = r.left - B.left + r.width / 2, y = r.bottom - B.top; return `<path d="M${x},${y} C${x},${(y + gy) / 2} ${gx},${(y + gy) / 2} ${gx},${gy}"/>`; }).join('') + '<circle class="jf-dot" r="6"/>';
        return $$('path', svgEl);
      };
      this._draw = draw; addEventListener('resize', () => root.classList.contains('on') && draw());
    },
    enter(root) {
      const cards = $$('.jf-c', root), fill = $('.jf-fill i', root);
      cards.forEach(c => c.classList.remove('flip')); gsap.set(fill, { scaleX: 0 }); gsap.killTweensOf(cards);
      gsap.fromTo(cards, { opacity: 0, y: 40, rotateX: -50 }, { opacity: 1, y: 0, rotateX: 0, stagger: 0.12, duration: 0.6, delay: 0.25, ease: 'back.out(1.5)', clearProps: 'transform' });
      gsap.fromTo($('.jf-goal', root), { opacity: 0, scale: 0.85 }, { opacity: 1, scale: 1, duration: 0.6, delay: 0.6, ease: 'back.out(2)' });
      gsap.fromTo($$('.js-ben .chip', root), { opacity: 0, scale: 0.6 }, { opacity: 0, scale: 0.6 });
      setTimeout(() => {
        const paths = this._draw?.() || [], dot = $('.jf-dot', root), tl = gsap.timeline();
        paths.forEach(p => { const L = p.getTotalLength(); gsap.set(p, { strokeDasharray: L, strokeDashoffset: L }); });
        cards.forEach((c, i) => {
          tl.call(() => c.classList.add('flip'), null, i * 1.1);
          const p = paths[i];
          if (p) {
            const L = p.getTotalLength(), o = { t: 0 };
            tl.to(p, { strokeDashoffset: 0, duration: 0.6, ease: 'power1.inOut' }, i * 1.1 + 0.35)
              .to(o, { t: 1, duration: 0.6, ease: 'power1.inOut', onStart: () => gsap.set(dot, { opacity: 1 }), onUpdate: () => { const pt = p.getPointAtLength(o.t * L); dot.setAttribute('cx', pt.x); dot.setAttribute('cy', pt.y); }, onComplete: () => gsap.set(dot, { opacity: 0 }) }, i * 1.1 + 0.35);
          }
          tl.to(fill, { scaleX: (i + 1) / cards.length, duration: 0.4, ease: 'power2.out' }, i * 1.1 + 0.95);
        });
        tl.call(() => $('.jf-goal', root).classList.add('lit'))
          .to($$('.js-ben .chip', root), { opacity: 1, scale: 1, stagger: 0.1, duration: 0.45, ease: 'back.out(2.4)' });
      }, 1100);
      $('.jf-goal', root).classList.remove('lit');
    },
    notes: { idea: 'La justificación responde, uno por uno, a los cuatro efectos.', guion: ['Frente al robo y las pérdidas, una identificación no invasiva por el hocico con registro digital.', 'Frente a las pérdidas por errores de registro, una aplicación web que centraliza el registro de los bovinos.', 'Frente a los errores de trazabilidad, una ficha con el historial de vacunas, movimientos y ventas.', 'Frente al control débil de la movilización, registros respaldados por una foto, más verificables. No reemplazamos SINIGAN: lo complementamos.', 'Todo apunta a una alta confiabilidad en la identificación. La reducción de robos o el aumento de la rentabilidad son beneficios esperados de una futura implementación; el prototipo no pretende demostrarlos por sí solo.'] },
  },

  alcance: {
    id: 'alcance', title: 'Alcance', spk: 'D', wide: true, hide3d: true,
    html: () => `<div class="col wide ap-col">
      <div class="eyebrow" data-a>4.3 · Alcance · clic en cada módulo</div>
      <h2 data-a>Un prototipo web, en el <em>celular</em>.</h2>
      <div class="ap interactive" data-a>
        <div class="ap-mods">${SCOPE.modules.map((m, i) => `<button class="ap-m" data-i="${i}"><i>${i + 1}</i><span><b>${MOD_SHORT[i]}</b></span><u></u></button>`).join('')}</div>
        <div class="ap-phone"><div class="ap-notch"></div><div class="ap-scr">${SCREENS.map((h, i) => `<div class="ap-s" data-i="${i}">${h}</div>`).join('')}</div></div>
        <div class="ap-say"><small class="ap-k">Módulo 1 de 5</small><b class="ap-t"></b><p class="ap-d"></p><div class="ap-dots">${SCOPE.modules.map(() => '<i></i>').join('')}</div><p class="ap-note">Prototipo académico: complementa, no reemplaza, los sistemas oficiales.</p></div>
      </div></div>`,
    mount(root) {
      const cv = $('.sc-id canvas', root); if (cv) cv.getContext('2d').drawImage(generateMuzzle(5, 'pigmentado', 'limpio', 160).color, 0, 0, cv.width, cv.height);
      const show = i => {
        this._i = i;
        $$('.ap-m', root).forEach((b, k) => { b.classList.toggle('on', k === i); });
        $$('.ap-s', root).forEach((s, k) => { s.classList.toggle('on', k === i); if (k !== i) { gsap.killTweensOf(s); gsap.set(s, { opacity: 0 }); } });
        const s = $$('.ap-s', root)[i];
        gsap.fromTo(s, { opacity: 0, y: 18, scale: 0.96 }, { opacity: 1, y: 0, scale: 1, duration: 0.45, ease: 'power2.out' });
        gsap.fromTo($$('.sc-row, .sc-ev, .sc-t, .sc-bars i, .sc-res, .sc-fab', s), { opacity: 0, y: 10 }, { opacity: 1, y: 0, stagger: 0.08, duration: 0.35, delay: 0.15 });
        if (i === 3) gsap.fromTo($$('.sc-bars i', s), { scaleY: 0 }, { scaleY: 1, transformOrigin: '50% 100%', stagger: 0.08, duration: 0.5, delay: 0.2, ease: 'back.out(1.6)' });
        if (i === 1) { gsap.fromTo($('.sc-scan', s), { top: '8%' }, { top: '88%', duration: 0.9, repeat: 1, yoyo: true, ease: 'sine.inOut' }); gsap.fromTo($('.sc-res', s), { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.4, delay: 1.7, ease: 'back.out(2)' }); }
        const say = $('.ap-say', root), m = SCOPE.modules[i];
        $('.ap-k', say).textContent = `Módulo ${i + 1} de 5`; $('.ap-t', say).textContent = m.t;
        $('.ap-d', say).innerHTML = m.d.split(' ').map(w => `<span>${w}</span>`).join(' ');
        $$('.ap-dots i', say).forEach((d, k) => d.classList.toggle('on', k === i));
        gsap.fromTo([$('.ap-k', say), $('.ap-t', say)], { opacity: 0, y: 14 }, { opacity: 1, y: 0, stagger: 0.08, duration: 0.45, ease: 'power3.out' });
        gsap.fromTo($$('.ap-d span', say), { opacity: 0, y: 8, filter: 'blur(4px)' }, { opacity: 1, y: 0, filter: 'blur(0px)', stagger: 0.035, duration: 0.35, delay: 0.2 });
        const bar = $$('.ap-m u', root)[i]; gsap.killTweensOf($$('.ap-m u', root)); gsap.set($$('.ap-m u', root), { scaleX: 0 });
        if (this._autoOn) gsap.fromTo(bar, { scaleX: 0 }, { scaleX: 1, duration: 3, ease: 'none', transformOrigin: '0 50%' });
      };
      this._show = show;
      $$('.ap-m', root).forEach(b => b.onclick = () => { this._autoOn = false; clearInterval(this._auto); show(+b.dataset.i); });
    },
    enter(root) {
      clearInterval(this._auto); this._autoOn = true;
      gsap.fromTo($('.ap-say', root), { opacity: 0, x: 30 }, { opacity: 1, x: 0, duration: 0.6, delay: 0.6 });
      gsap.fromTo($('.ap-phone', root), { opacity: 0, y: 40, rotate: -6 }, { opacity: 1, y: 0, rotate: 0, duration: 0.9, delay: 0.3, ease: 'back.out(1.4)' });
      gsap.fromTo($$('.ap-m', root), { opacity: 0, x: -24 }, { opacity: 1, x: 0, stagger: 0.1, duration: 0.45, delay: 0.5, ease: 'power2.out' });
      this._show(0); let k = 0;
      this._auto = setInterval(() => { if (!root.classList.contains('on') || !this._autoOn) return clearInterval(this._auto); k = (k + 1) % 5; this._show(k); }, 3000);
    },
    leave() { clearInterval(this._auto); },
    notes: { idea: 'Es un prototipo académico, web y adaptable al celular; no reemplaza los sistemas oficiales.', guion: ['El usuario abre la aplicación en el navegador del celular, toma la foto del hocico y obtiene la identificación.', 'Tiene cinco módulos: registro y gestión de entre 10 y 20 bovinos con fotos de referencia; identificación biométrica con la cámara y un nivel de confianza; trazabilidad con la ficha y el historial de vacunas, movimientos y ventas; estadísticas e informes; y un dashboard que reúne los indicadores.', 'No incluye reconocer muchos animales a la vez, drones o cámaras fijas, la integración oficial con SINIGAN, reemplazar los sistemas oficiales, una app de tienda, entrenar la red, un detector automático del hocico ni el uso sin internet.'] },
  },

  administrativos: {
    id: 'administrativos', title: 'Aspectos administrativos', spk: 'DJ', wide: true, hide3d: true,
    html: () => `<div class="col wide ad2-col">
      <div class="eyebrow" data-a>7 · Aspectos administrativos</div>
      <h2 data-a>Equipo, costos y <em>ocho meses</em> de trabajo.</h2>
      <div class="ad2" data-a>
        <section class="ad2-c ad2-team"><header><small>7.1 · Personal</small></header>
          ${TEAM.map(([ini, n, r, k]) => `<div class="ad2-p ${k}"><span class="ad-av">${ini}</span><div><b>${n.replace('Prof. ', '').split(' ').slice(0, 2).join(' ')}</b><span>${r}</span></div></div>`).join('')}</section>
        <section class="ad2-c ad2-cost"><header><small>7.2 · Costos</small></header>
          <div class="ad2-donut"><svg viewBox="0 0 120 120">${COST_GROUPS.filter(g => g[1]).map((g, i) => `<circle class="seg s${i}" cx="60" cy="60" r="46" pathLength="100"/>`).join('')}</svg>
            <div class="ad2-tot"><b class="ad-num" data-to="${COST_TOTAL}">$0</b><span>total estimado</span></div></div>
          <ul class="ad2-leg">${COST_GROUPS.filter(g => g[1]).slice(0, 4).map(([g], i) => `<li><i class="s${i}"></i>${g}</li>`).join('')}<li class="more">+ materiales y transporte</li></ul></section>
        <section class="ad2-c ad2-time"><header><small>7.3 · Cronograma · 8 meses</small></header>
          <div class="ad2-gt">${GANTT14.map(([t, q], r) => `<div class="ad2-r${r === GANTT14.length - 1 ? ' last' : ''}"><span>${t.replace(' · ', ' ')}</span><div class="ad2-tr"><i style="--a:${q[0]};--b:${q[q.length - 1] + 1}"></i></div></div>`).join('')}
            <div class="ad2-m">${Array.from({ length: 8 }, (_, m) => `<span>${m + 1}</span>`).join('')}</div><i class="ad2-now"></i></div></section>
      </div></div>`,
    enter(root) {
      const cards = $$('.ad2-c', root);
      gsap.fromTo(cards, { opacity: 0, y: 50, rotateX: -30 }, { opacity: 1, y: 0, rotateX: 0, stagger: 0.18, duration: 0.8, delay: 0.25, ease: 'back.out(1.4)', clearProps: 'transform' });
      gsap.fromTo($$('.ad2-p', root), { opacity: 0, x: -20 }, { opacity: 1, x: 0, stagger: 0.15, duration: 0.5, delay: 0.7 });
      gsap.fromTo($$('.ad2-p .ad-av', root), { scale: 0 }, { scale: 1, stagger: 0.15, duration: 0.5, delay: 0.75, ease: 'back.out(3)' });
      // dona: cada grupo ocupa su parte del total
      const vals = COST_GROUPS.filter(g => g[1]).map(g => g[1]), sum = vals.reduce((a, b) => a + b, 0); let acc = 0;
      $$('.ad2-donut .seg', root).forEach((c, i) => { const len = vals[i] / sum * 100 - 0.8; c.style.strokeDashoffset = -acc; acc += vals[i] / sum * 100; gsap.fromTo(c, { strokeDasharray: `0 100` }, { strokeDasharray: `${len} ${100 - len}`, duration: 0.7, delay: 0.9 + i * 0.18, ease: 'power2.out' }); });
      const n = $('.ad-num', root), o = { v: 0 }; gsap.to(o, { v: +n.dataset.to, duration: 2, delay: 0.9, ease: 'power2.out', onUpdate: () => { n.textContent = peso(Math.round(o.v)); } });
      gsap.fromTo($$('.ad2-leg li', root), { opacity: 0, x: 10 }, { opacity: 1, x: 0, stagger: 0.1, duration: 0.4, delay: 1.6 });
      gsap.fromTo($$('.ad2-tr i', root), { scaleX: 0 }, { scaleX: 1, transformOrigin: '0 50%', stagger: 0.22, duration: 0.6, delay: 1.1, ease: 'power3.out' });
      const tw = $('.ad2-tr', root).offsetWidth; gsap.fromTo($('.ad2-now', root), { x: 0, opacity: 1 }, { x: tw, duration: 2.6, delay: 1.1, ease: 'none', onComplete: () => gsap.to($('.ad2-now', root), { opacity: 0, duration: 0.3 }) });
    },
    notes: { idea: 'Quiénes hacen el proyecto, cuánto cuesta y en cuánto tiempo.', guion: ['Alejandro se encarga del servidor, la base de datos y el módulo biométrico; Daniel, de la interfaz web, el celular y el trabajo de campo. Los dos participan en los cinco objetivos y revisan el trabajo del otro.', 'Nuestro asesor temático es el profesor Alexánder Quintero Quintero, por su formación en instrumentación, redes y servicios telemáticos y gerencia de proyectos.', 'El costo total estimado es de $5.561.788, unos $695.000 al mes, con 5 % de imprevistos y sin mano de obra: lo que más pesa es la conectividad, el uso de los equipos y la capacitación. El software y la red preentrenada no cuestan.', 'El cronograma tiene ocho meses por quincenas: aprobación de la idea, los cinco objetivos en cascada con un pequeño traslape, y la entrega y sustentación en la última quincena.'] },
  },
};
