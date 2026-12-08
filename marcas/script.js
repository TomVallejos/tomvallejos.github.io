/* Tom's · /marcas — JavaScript sin librerías (funciona tal cual en GitHub Pages) */
(() => {
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const R = "../media/kurimi/";
  const root = document.documentElement;
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const fine = matchMedia("(hover: hover) and (pointer: fine)").matches;
  const pad = n => String(n).padStart(2, "0");
  const mmss = s => `${pad(Math.floor(s / 60))}:${pad(Math.floor(s % 60))}`;
  const tc = s => `${pad(Math.floor(s / 3600))}:${pad(Math.floor(s / 60) % 60)}:${pad(Math.floor(s) % 60)}:${pad(Math.floor((s % 1) * 25))}`;
  root.classList.add("js");
  requestAnimationFrame(() => requestAnimationFrame(() => root.classList.add("ready")));

  /* ---------- MATERIAL ----------
     Reels de Kurimi (duración real en segundos). "stop" = stop motion.
     TODO: confirmar cuáles reels son stop motion (marqué los que se ven animados cuadro a cuadro). */
  const WORKS = [
    { k: "reel", id: "cocodrilo", t: "Cocodrilo Valentín", d: 20.8 },
    { k: "foto", id: "01", t: "Cocodrilo Valentín" },
    { k: "stop", id: "monstruos2", t: "Monstruos y sus emociones", d: 16.5 },
    { k: "foto", id: "09", t: "Cocina de Madera" },
    { k: "stop", id: "r14", t: "Banco de descarga", d: 23.2 },
    { k: "post", id: "posts/01_1", t: "Posteo de lanzamiento" },
    { k: "reel", id: "juanbeto", t: "Juan y Beto", d: 24.9 },
    { k: "foto", id: "03", t: "Carro Caminador Pasitos" },
    { k: "visita", id: "r08", t: "Así se hacen: el taller", d: 47.1 },
    { k: "foto", id: "16", t: "Banco de figuras" },
    { k: "reel", id: "mpp", t: "Mis primeras palabras", d: 18.7 },
    { k: "post", id: "posts/03_1", t: "Carrusel de producto" },
    { k: "reel", id: "r01", t: "Pizarra Triple Imantada", d: 36 },
    { k: "stop", id: "r16", t: "Carro caminador con bloques", d: 10.9 },
    { k: "foto", id: "07", t: "Caracol Beto" },
    { k: "reel", id: "dinos", t: "Torre de Dinos Argentinos", d: 28.9 },
    { k: "foto", id: "14", t: "Changuito Rosa" },
    { k: "visita", id: "r10", t: "Kurimi en la Rural", d: 25.7 },
    { k: "post", id: "historias/02", t: "Historia diaria" },
    { k: "reel", id: "r02", t: "Perro Salchicha Clemen", d: 20.7 },
    { k: "foto", id: "12", t: "Torre de colores" },
    { k: "stop", id: "r13", t: "Banco de figuras geométricas", d: 30 },
    { k: "foto", id: "13", t: "Carrito Susanita Lila" },
    { k: "reel", id: "r06", t: "Conocé la Cocina de Madera", d: 29.3 },
    { k: "post", id: "posts/05_1", t: "Posteo de producto" },
    { k: "reel", id: "espacio", t: "Rompecabezas del Espacio", d: 18.5 },
    { k: "foto", id: "10", t: "Anafe de Madera" },
    { k: "reel", id: "r12", t: "Bichito de arrastre", d: 19.8 },
    { k: "foto", id: "06", t: "Cubo Fauna" },
    { k: "visita", id: "r09", t: "En el taller", d: 16.4 },
    { k: "post", id: "posts/07_1", t: "Posteo de producto" },
    { k: "foto", id: "15", t: "Autos Aventureros" },
  ];
  /* Ficha de cada tipo. TODO: sumar "Equipo" (cámara, lente, luces) si querés mostrarlo: agregá { equipo: "..." } acá. */
  const KIND = {
    reel:   { lbl: "Reel", f: ["video"], obj: "Mostrar el juguete en uso y frenar el scroll en el primer segundo.", proc: "Guion · rodaje en el estudio · sonido · edición y color", ent: "Reel vertical 9:16 para Instagram y TikTok" },
    stop:   { lbl: "Stop-motion", f: ["video", "stop"], obj: "Que el producto se mueva solo y se entienda cómo se usa, sin explicar nada.", proc: "Guion · animación cuadro a cuadro en el estudio · sonido · edición", ent: "Reel vertical 9:16 para Instagram y TikTok" },
    visita: { lbl: "Visita", f: ["video"], obj: "Mostrar el taller, el equipo y lo que pasa detrás de cada producto.", proc: "Rodaje en el lugar · sonido directo · edición", ent: "Reel vertical 9:16 para Instagram y TikTok" },
    foto:   { lbl: "Foto producto", f: ["foto"], obj: "Foto de catálogo para la tienda online, Mercado Libre y redes.", proc: "Estudio en Lanús · fondo blanco · retoque y color", ent: "JPG en cada tamaño: tienda, Mercado Libre y posteo" },
    post:   { lbl: "Posteo", f: ["post"], obj: "Mantener la línea visual de la marca en el feed y en las historias.", proc: "Foto propia · diseño · textos · programación", ent: "Posteos, carruseles e historias listos para publicar" },
  };
  const isV = w => w.k === "reel" || w.k === "stop" || w.k === "visita";
  const thumb = w => isV(w) ? `${R}reels/${w.id}.jpg` : w.k === "foto" ? `${R}fotos/min/${w.id}.jpg` : `${R}${w.id}.jpg`;
  const full = w => isV(w) ? `${R}reels/${w.id}.mp4` : w.k === "foto" ? `${R}fotos/${w.id}.jpg` : `${R}${w.id}.jpg`;

  /* ---------- TEMA LIGHTBOX / DARKROOM ---------- */
  const themeBtn = $("#theme"), metaTheme = $('meta[name="theme-color"]');
  const setTheme = t => {
    root.dataset.theme = t;
    themeBtn.setAttribute("aria-checked", t === "darkroom");
    metaTheme.content = t === "darkroom" ? "#0E0E0E" : "#F4F2ED";
  };
  setTheme(root.dataset.theme);
  themeBtn.addEventListener("click", () => {
    const t = root.dataset.theme === "darkroom" ? "lightbox" : "darkroom";
    setTheme(t);
    try { localStorage.setItem("toms-tema", t); } catch (e) {}
  });

  /* ---------- VISOR: timecode y hora de Buenos Aires ---------- */
  const vfTC = $("#vfTC"), clock = $("#clock"), t0 = performance.now();
  const hora = new Intl.DateTimeFormat("es-AR", { hour: "2-digit", minute: "2-digit", hour12: false, timeZone: "America/Argentina/Buenos_Aires" });
  const tickClock = () => { clock.textContent = hora.format(new Date()); };
  tickClock(); setInterval(tickClock, 15000);

  /* ---------- SHOWREEL ---------- */
  const CLIPS = [["cocodrilo", "Cocodrilo Valentín"], ["r01", "Pizarra Triple Imantada"], ["r08", "En la carpintería"], ["r10", "Feria del Juguete · Día 2"], ["juanbeto", "Juan y Beto"]];
  const player = $("#player"), pv = $("#plV"), seg = $("#plSeg");
  const plPlay = $("#plPlay"), plSnd = $("#plSnd"), plTC = $("#plTC");
  let ci = 0, userPaused = reduce;
  seg.innerHTML = CLIPS.map((c, i) => `<button aria-label="Clip ${i + 1}: ${c[1]}"><i></i></button>`).join("");
  const segs = $$("button", seg);
  const loadClip = (i, play = true) => {
    ci = (i + CLIPS.length) % CLIPS.length;
    const [id, name] = CLIPS[ci];
    pv.src = `${R}reels/${id}.mp4`;
    pv.poster = `${R}reels/${id}.jpg`;
    $("#plName").textContent = name;
    $("#plIdx").textContent = `${pad(ci + 1)}/${pad(CLIPS.length)}`;
    segs.forEach((s, j) => { s.classList.toggle("done", j < ci); s.firstChild.style.width = ""; });
    if (play) pv.play().catch(() => setPaused(true));
  };
  const setPaused = p => {
    player.classList.toggle("paused", p);
    plPlay.textContent = p ? "▶" : "❚❚";
    plPlay.setAttribute("aria-label", p ? "Reproducir" : "Pausar");
  };
  const togglePlay = () => {
    if (pv.paused) { userPaused = false; pv.play().catch(() => {}); }
    else { userPaused = true; pv.pause(); }
  };
  pv.addEventListener("play", () => setPaused(false));
  pv.addEventListener("pause", () => setPaused(true));
  pv.addEventListener("ended", () => loadClip(ci + 1));
  plPlay.addEventListener("click", togglePlay);
  $("#plBig").addEventListener("click", togglePlay);
  pv.addEventListener("click", togglePlay);
  $("#plNext").addEventListener("click", () => { userPaused = false; loadClip(ci + 1); });
  segs.forEach((s, i) => s.addEventListener("click", () => { userPaused = false; loadClip(i); }));
  plSnd.addEventListener("click", () => {
    const on = pv.muted;
    pv.muted = !on;
    if (on) { pv.currentTime = 0; userPaused = false; pv.play().catch(() => {}); }
    plSnd.setAttribute("aria-pressed", on);
    plSnd.textContent = on ? "SONIDO ON" : "SONIDO OFF";
  });
  loadClip(0, false);
  setPaused(true);
  // se reproduce solo cuando está a la vista
  new IntersectionObserver(([e]) => {
    if (e.isIntersecting && !userPaused) pv.play().catch(() => {});
    else if (!e.isIntersecting && !pv.paused) pv.pause();
  }, { threshold: .25 }).observe(player);

  /* bucle de animación: timecodes y barra del clip */
  const frame = () => {
    vfTC.textContent = tc((performance.now() - t0) / 1000);
    if (pv.duration) {
      plTC.textContent = mmss(pv.currentTime);
      segs[ci].firstChild.style.width = `${(pv.currentTime / pv.duration) * 100}%`;
    }
    requestAnimationFrame(frame);
  };
  requestAnimationFrame(frame);

  /* ---------- MESA DE LUZ ---------- */
  const table = $("#table");
  table.innerHTML = WORKS.map((w, i) => {
    const K = KIND[w.k], v = isV(w);
    return `<button class="item ${v ? "v" : "f"}" data-i="${i}" data-cursor="${v ? "play" : "inspect"}" aria-label="Abrir ficha: ${w.t}">
      <span class="it-m" style="aspect-ratio:${v || w.id.startsWith("historias") ? "9/16" : w.k === "post" ? "4/5" : "1"}"><img src="${thumb(w)}" alt="${w.t}, ${K.lbl.toLowerCase()} para Kurimi" loading="lazy" decoding="async"><span class="it-badge">${v ? '<i class="rec"></i>' : ""}${K.lbl.toUpperCase()}</span></span>
      <span class="it-cap"><span>A-${pad(i + 1)} — ${w.t}</span><span>${v ? mmss(w.d) : w.k === "foto" ? "JPG" : "DISEÑO"}</span></span>
    </button>`;
  }).join("");
  const items = $$(".item", table);

  // conteos de cada filtro
  const count = f => WORKS.filter(w => f === "all" || KIND[w.k].f.includes(f)).length;
  [["#cAll", "all"], ["#cFoto", "foto"], ["#cVideo", "video"], ["#cStop", "stop"], ["#cPost", "post"]].forEach(([s, f]) => $(s).textContent = count(f));

  // se ven 8 destacados; "Ver todos" muestra el resto sin salir de la página
  const LIMIT = 8, tMore = $("#tMore");
  let filter = "all", all = false;
  const applyFilter = (anim = true) => {
    let n = 0, total = 0;
    items.forEach((el, i) => {
      const show = filter === "all" || KIND[WORKS[i].k].f.includes(filter);
      if (show) total++;
      const extra = show && !all && ++n > LIMIT;
      el.classList.toggle("hide", !show);
      el.classList.toggle("more", extra);
      el.classList.remove("enter");
      if (anim && show && !extra && !reduce) { void el.offsetWidth; el.classList.add("enter"); }
    });
    tMore.hidden = total <= LIMIT;
    tMore.textContent = all ? "Ver menos ↑" : `Ver todos los trabajos (${total}) ↓`;
    tMore.setAttribute("aria-expanded", all);
  };
  $$(".flt").forEach(b => b.addEventListener("click", () => {
    filter = b.dataset.f;
    $$(".flt").forEach(x => { x.classList.toggle("on", x === b); x.setAttribute("aria-pressed", x === b); });
    applyFilter();
  }));
  tMore.addEventListener("click", () => {
    all = !all;
    if (all) {
      applyFilter(false);
      items.filter(el => !el.classList.contains("hide")).slice(LIMIT).forEach(el => { if (!reduce) { void el.offsetWidth; el.classList.add("enter"); } });
    } else {
      applyFilter(false);
      $("#trabajos").scrollIntoView({ behavior: reduce ? "auto" : "smooth" });
    }
  });
  applyFilter(false);

  // otras secciones con "Ver más": precios por pieza y dudas
  $$(".more-btn[data-target]").forEach(b => {
    const t = $(b.dataset.target), [mas, menos] = [b.textContent, b.dataset.less];
    b.addEventListener("click", () => {
      const open = t.classList.toggle("open");
      b.textContent = open ? menos : mas;
      b.setAttribute("aria-expanded", open);
    });
  });

  // los reels arrancan en loop mudo al pasar el mouse
  if (fine) items.forEach((el, i) => {
    const w = WORKS[i];
    if (!isV(w)) return;
    const m = $(".it-m", el);
    el.addEventListener("mouseenter", () => {
      let v = $("video", m);
      if (!v) {
        v = document.createElement("video");
        Object.assign(v, { src: full(w), muted: true, loop: true, playsInline: true, preload: "auto" });
        v.setAttribute("aria-hidden", "true");
        m.appendChild(v);
      }
      v.play().then(() => el.classList.add("playing")).catch(() => {});
    });
    el.addEventListener("mouseleave", () => { const v = $("video", m); if (v) v.pause(); el.classList.remove("playing"); });
  });

  /* ---------- VISOR DE CASO ---------- */
  const modal = $("#modal"), mMedia = $("#mMedia");
  let list = [], pos = 0, lastFocus = null;
  const render = () => {
    const w = WORKS[list[pos]], K = KIND[w.k], v = isV(w);
    mMedia.innerHTML = v
      ? `<video src="${full(w)}" poster="${thumb(w)}" controls autoplay playsinline></video>`
      : `<img src="${full(w)}" alt="${w.t}, ${K.lbl.toLowerCase()} para Kurimi">`;
    $("#mIdx").textContent = `${pad(pos + 1)} / ${pad(list.length)}`;
    $("#mKind").innerHTML = `${v ? '<i class="rec"></i>' : ""}${K.lbl.toUpperCase()} · KURIMI`;
    $("#mTitle").textContent = w.t;
    const rows = [["Cliente", "Juegos Kurimi"], ["Objetivo", K.obj], ["Proceso", K.proc], ["Entregables", K.ent], ["Formato", v ? `9:16 · ${mmss(w.d)}` : "…"]];
    if (K.equipo) rows.splice(3, 0, ["Equipo", K.equipo]);
    $("#mDl").innerHTML = rows.map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join("");
    if (!v) {
      const img = $("img", mMedia);
      const fmt = () => {
        const W = img.naturalWidth, H = img.naturalHeight, g = (a, b) => b ? g(b, a % b) : a, d = g(W, H);
        $$("#mDl dd").at(-1).textContent = `${W / d}:${H / d} · ${W}×${H}`;
      };
      img.complete ? fmt() : img.addEventListener("load", fmt);
    }
  };
  const openModal = i => {
    list = items.map((el, j) => el.classList.contains("hide") ? -1 : j).filter(j => j >= 0);
    pos = Math.max(0, list.indexOf(i));
    lastFocus = document.activeElement;
    pv.pause();
    modal.hidden = false;
    modal.classList.remove("open"); void modal.offsetWidth; modal.classList.add("open");
    root.style.overflow = "hidden";
    render();
    $("#mClose").focus();
  };
  const closeModal = () => {
    modal.hidden = true;
    mMedia.innerHTML = "";
    root.style.overflow = "";
    if (lastFocus) lastFocus.focus();
  };
  const step = d => { pos = (pos + d + list.length) % list.length; render(); };
  table.addEventListener("click", e => { const b = e.target.closest(".item"); if (b) openModal(+b.dataset.i); });
  $("#mClose").addEventListener("click", closeModal);
  $("#mPrev").addEventListener("click", () => step(-1));
  $("#mNext").addEventListener("click", () => step(1));
  $(".m-cta").addEventListener("click", closeModal);
  document.addEventListener("keydown", e => {
    if (modal.hidden) return;
    if (e.key === "Escape") closeModal();
    else if (e.key === "ArrowRight" && e.target.tagName !== "VIDEO") step(1);
    else if (e.key === "ArrowLeft" && e.target.tagName !== "VIDEO") step(-1);
    else if (e.key === "Tab") { // foco atrapado dentro del visor
      const f = $$("button, a, video[controls]", modal).filter(x => x.offsetParent);
      const first = f[0], last = f.at(-1);
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });

  /* ---------- ÍNDICE DE SERVICIOS: vista previa flotante ---------- */
  const flt = $("#float"), fIn = $("#floatIn"), fL = $("#floatL");
  const FOTOS = ["01", "09", "03", "16", "07", "14", "10", "12"].map(n => `${R}fotos/min/${n}.jpg`);
  const POSTS = ["posts/01_1", "posts/03_1", "historias/02", "posts/05_1", "posts/07_1", "historias/05"].map(n => `${R}${n}.jpg`);
  let fTimer = 0, fx = innerWidth / 2, fy = innerHeight / 2, tx = fx, ty = fy, fOn = false;
  const cycle = srcs => {
    let k = 0;
    fIn.innerHTML = `<img src="${srcs[0]}" alt="">`;
    const img = $("img", fIn);
    srcs.forEach(s => { const p = new Image(); p.src = s; });
    fTimer = setInterval(() => { k = (k + 1) % srcs.length; img.src = srcs[k]; }, 650);
  };
  // zona "apagada": desde las etiquetas hasta "Consultar" (a la derecha en pantalla ancha, abajo en angosta)
  const nearGo = (row, e) => {
    const t = $(".idx-tags", row).getBoundingClientRect(), m = $(".idx-main", row).getBoundingClientRect();
    return t.top < m.bottom ? e.clientX > t.left - 24 : e.clientY > t.top - 12;
  };
  if (fine) $$(".idx-row").forEach(row => {
    row.addEventListener("mouseenter", e => {
      clearInterval(fTimer);
      const p = row.dataset.prev;
      if (p === "fotos") cycle(FOTOS);
      else if (p === "posts") cycle(POSTS);
      else fIn.innerHTML = `<video src="${R}reels/${p.split(":")[1]}.mp4" muted loop playsinline autoplay></video>`;
      fL.textContent = `${$(".idx-n", row).textContent} / ${row.dataset.servicio}`;
      if (!fOn) { fx = tx = e.clientX; fy = ty = e.clientY; }
      fOn = true; flt.classList.toggle("on", !nearGo(row, e));
    });
    // desde las etiquetas hasta "Consultar" no se muestra, para no tapar el botón
    row.addEventListener("mousemove", e => flt.classList.toggle("on", fOn && !nearGo(row, e)));
    row.addEventListener("mouseleave", () => { fOn = false; flt.classList.remove("on"); clearInterval(fTimer); const v = $("video", fIn); if (v) v.pause(); });
  });

  /* ---------- CURSOR MAGNÉTICO ---------- */
  const cur = $("#cur"), curL = $("#curL");
  let mx = -100, my = -100, cx = -100, cy = -100;
  const LBL = { play: "[ PLAY REEL ]", inspect: "[ INSPECCIONAR ]", drag: "[ ← ARRASTRAR → ]" };
  if (fine) addEventListener("pointermove", e => { tx = e.clientX; ty = e.clientY; }, { passive: true });
  if (fine && !reduce) {
    root.classList.add("has-cur");
    addEventListener("pointermove", e => {
      mx = e.clientX; my = e.clientY;
      const t = e.target.closest("[data-cursor], .idx-row, a, button, summary, label");
      const k = t && t.dataset.cursor;
      let lbl = k ? LBL[k] : "";
      if (k === "play" && t === player && !pv.paused) lbl = "[ PAUSA ]";
      if (t && t.classList.contains("idx-row")) lbl = "[ VER SERVICIO ]";
      if (e.target.closest(".pl-ctl, .pl-seg, .ctas")) lbl = "";
      curL.textContent = lbl;
      cur.classList.toggle("lbl", !!lbl);
      cur.classList.toggle("hover", !lbl && !!t);
    }, { passive: true });
    addEventListener("pointerdown", () => cur.classList.add("down"));
    addEventListener("pointerup", () => cur.classList.remove("down"));
    document.addEventListener("mouseleave", () => { mx = my = -100; });

    // botones que atraen el cursor
    $$(".magnetic").forEach(b => {
      b.addEventListener("pointermove", e => {
        const r = b.getBoundingClientRect();
        const dx = e.clientX - (r.left + r.width / 2), dy = e.clientY - (r.top + r.height / 2);
        b.style.transition = "transform .15s";
        b.style.transform = `translate(${dx * .25}px, ${dy * .35}px)`;
      });
      b.addEventListener("pointerleave", () => { b.style.transition = "transform .6s cubic-bezier(.2,.7,.1,1)"; b.style.transform = ""; });
    });
  }
  // un solo bucle con inercia (lerp) para el cursor y la ventana flotante
  const lerp = (a, b, n) => a + (b - a) * n;
  const loop = () => {
    cx = lerp(cx, mx, .5); cy = lerp(cy, my, .5);
    cur.style.transform = `translate3d(${cx}px, ${cy}px, 0)`;
    if (fOn) {
      fx = lerp(fx, tx, .2); fy = lerp(fy, ty, .2);
      const w = flt.offsetWidth, h = flt.offsetHeight;
      const x = Math.min(innerWidth - w - 16, fx + 28), y = Math.min(innerHeight - h - 40, Math.max(16, fy - h / 2));
      flt.style.transform = `translate3d(${x}px, ${y}px, 0) rotate(${(tx - fx) * .03}deg)`;
    }
    requestAnimationFrame(loop);
  };
  if (fine) requestAnimationFrame(loop);

  /* ---------- COMPARADOR SET / RESULTADO ---------- */
  const cmp = $("#cmp"), cmpIn = $("#cmpIn");
  const setP = p => { p = Math.max(0, Math.min(100, p)); cmp.style.setProperty("--p", `${p}%`); cmpIn.value = p; };
  cmpIn.addEventListener("input", () => setP(+cmpIn.value));
  let drag = false;
  const fromEvent = e => { const r = cmp.getBoundingClientRect(); setP(((e.clientX - r.left) / r.width) * 100); };
  cmp.addEventListener("pointerdown", e => { drag = true; cmp.setPointerCapture(e.pointerId); fromEvent(e); });
  cmp.addEventListener("pointermove", e => { if (drag) fromEvent(e); });
  ["pointerup", "pointercancel"].forEach(t => cmp.addEventListener(t, () => { drag = false; }));
  // pequeña demostración la primera vez que aparece
  if (!reduce) new IntersectionObserver(([e], o) => {
    if (!e.isIntersecting) return;
    o.disconnect();
    const t1 = performance.now();
    const demo = t => { const k = (t - t1) / 1400; if (k > 1 || drag) return; setP(50 + Math.sin(k * Math.PI * 2) * 22); requestAnimationFrame(demo); };
    requestAnimationFrame(demo);
  }, { threshold: .6 }).observe(cmp);

  /* ---------- CONTACTO ---------- */
  const chips = $("#chips");
  $$("[data-pick]").forEach(a => a.addEventListener("click", () => {
    const r = $(`input[value="${a.dataset.pick}"]`, chips);
    if (!r) return;
    r.checked = true;
    chips.classList.remove("flash"); void chips.offsetWidth; chips.classList.add("flash");
  }));
  $("#cForm").addEventListener("submit", e => {
    e.preventDefault();
    const f = new FormData(e.target);
    const nombre = (f.get("nombre") || "").trim(), marca = (f.get("marca") || "").trim(), msg = (f.get("msg") || "").trim();
    let txt = "Hola Tomás";
    if (nombre) txt += `, soy ${nombre}`;
    if (marca) txt += `${nombre ? "" : ", te escribo"} de ${marca}`;
    txt += `. Me interesa: ${f.get("servicio")}.`;
    if (msg) txt += ` Vendo: ${msg}`;
    window.open(`https://wa.me/5491131100794?text=${encodeURIComponent(txt)}`, "_blank", "noopener");
  });
  const copyBtn = $("#copy");
  copyBtn.addEventListener("click", async () => {
    const mail = $("#mail").textContent.trim();
    try { await navigator.clipboard.writeText(mail); }
    catch (err) { const r = document.createRange(); r.selectNodeContents($("#mail")); const s = getSelection(); s.removeAllRanges(); s.addRange(r); document.execCommand("copy"); s.removeAllRanges(); }
    copyBtn.textContent = "[ COPIADO ✓ ]"; copyBtn.classList.add("ok");
    setTimeout(() => { copyBtn.textContent = "[ COPIAR ]"; copyBtn.classList.remove("ok"); }, 2000);
  });

  /* ---------- NAVEGACIÓN ACTIVA Y APARICIONES ---------- */
  const navLinks = $$(".nav a");
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    navLinks.forEach(a => a.classList.toggle("on", a.getAttribute("href") === `#${e.target.id}`));
  }), { rootMargin: "-45% 0px -50% 0px" });
  navLinks.forEach(a => { const s = $(a.getAttribute("href")); if (s) io.observe(s); });

  if (!reduce) {
    const rv = $$(".sec-h, .idx-row, .steps li, .plans, .pilot, .carta, .qa, .cmp, .c-grid");
    rv.forEach(el => el.classList.add("rv"));
    const ro = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); ro.unobserve(e.target); } }), { rootMargin: "0px 0px -8% 0px" });
    rv.forEach(el => ro.observe(el));
  }
})();
