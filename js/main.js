(function () {
  "use strict";
  var C = window.CLEO || {};
  var doc = document, root = doc.documentElement;
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Copy (EN / ES) ---------- */
  var T = {
    en: {
      skip: "Skip to content",
      "nav.collection": "Collection", "nav.gallery": "Gallery", "nav.visit": "Visit", "nav.about": "About",
      "btn.chat": "Chat on WhatsApp", "btn.chatShort": "WhatsApp", "btn.directions": "Get directions",
      "hero.eyebrow": "Fashion boutique · Estepona",
      "hero.title": "Dressed for <em>Estepona.</em>",
      "hero.sub": "Easy, colourful pieces for the Costa del Sol. Ask us anything on WhatsApp.",
      "about.eyebrow": "About Cleo",
      "about.title": "Fashion with a little <em>sunshine</em> in it.",
      "about.p1": "Cleo is a women's fashion boutique in Estepona. Flowing dresses, delicate lace, soft knits, bold jewellery and bags, styled in the window and ready to try on.",
      "about.p2": "Not sure what suits you? Send us a message with the occasion and your size, and we'll help you choose.",
      "col.eyebrow": "The collection", "col.title": "What you'll find",
      "col.sub": "Pieces change with the season. Message us to ask what's in store right now.",
      "col.1.t": "Dresses & lace", "col.1.p": "Light, flowing and made for warm evenings.",
      "col.2.t": "Knits & shirts", "col.2.p": "Soft layers for cooler days.",
      "col.3.t": "Jackets & boots", "col.3.p": "The finishing touch that carries you into winter.",
      "col.4.t": "Jewellery & bags", "col.4.p": "Statement necklaces, bags and small details.",
      "col.ask": "Ask about this",
      "col.1.msg": "Hello Cleo! I'd like to ask about your dresses and lace pieces.",
      "col.2.msg": "Hello Cleo! I'd like to ask about your knits and shirts.",
      "col.3.msg": "Hello Cleo! I'd like to ask about your jackets and boots.",
      "col.4.msg": "Hello Cleo! I'd like to ask about your jewellery and bags.",
      "band.text": "Pieces that <em>catch the light.</em>",
      "gal.eyebrow": "Gallery", "gal.title": "Window shopping", "gal.sub": "A look at Cleo's windows and rails.",
      "gal.a1": "The Cleo shop front in Estepona with its arched window and wooden sign",
      "gal.a2": "A striped wrap dress in front of a gold sunburst mirror",
      "gal.a3": "Window display with white lace outfits, a snakeprint dress and gold heels",
      "gal.a4": "Dark velvet jacket styled with red beaded necklaces and a studded bag",
      "gal.a5": "Brown polka dot knit with a paisley silk scarf",
      "gal.a6": "Soft leather jacket with layered necklaces and ankle boots",
      "gal.a7": "Cream pleated shirt with a dark pleated skirt and faux fur stole",
      "gal.a8": "Fluffy cream top with a checked mini skirt and red boots",
      "visit.eyebrow": "Find us", "visit.title": "Visit Cleo", "visit.address": "Address", "visit.hours": "Opening hours",
      "map.title": "Map showing Cleo in Estepona",
      "chat.title": "Chat with us on WhatsApp",
      "chat.sub": "Ask about a piece, a size or our opening hours. Tap a message to start, or write your own.",
      "chat.c1": "Ask about a piece", "chat.c2": "Sizes", "chat.c3": "Opening hours",
      "chat.m1": "Hello Cleo! I'd like to ask about a piece I saw on your website.",
      "chat.m2": "Hello Cleo! Could you help me with sizes?",
      "chat.m3": "Hello Cleo! What are your opening hours today?",
      "wa.default": "Hello Cleo! I found you on your website.",
      "foot.tag": "Fashion boutique in Estepona, Málaga.",
      "bar.dir": "Directions", "bar.call": "Call",
      "ph.addr": "[ADD ADDRESS]", "ph.hours": "[ADD OPENING HOURS]", "ph.wa": "[ADD WHATSAPP NUMBER]",
      "lang.btn": "ES", "lb.close": "Close", "lb.prev": "Previous", "lb.next": "Next"
    },
    es: {
      skip: "Saltar al contenido",
      "nav.collection": "Colección", "nav.gallery": "Galería", "nav.visit": "Visítanos", "nav.about": "Sobre Cleo",
      "btn.chat": "Escríbenos por WhatsApp", "btn.chatShort": "WhatsApp", "btn.directions": "Cómo llegar",
      "hero.eyebrow": "Boutique de moda · Estepona",
      "hero.title": "Vestida para <em>Estepona.</em>",
      "hero.sub": "Prendas fáciles y con color para la Costa del Sol. Pregúntanos lo que quieras por WhatsApp.",
      "about.eyebrow": "Sobre Cleo",
      "about.title": "Moda con un poco de <em>sol.</em>",
      "about.p1": "Cleo es una boutique de moda femenina en Estepona. Vestidos fluidos, encajes delicados, punto suave, joyas y bolsos con carácter, presentados en el escaparate y listos para probar.",
      "about.p2": "¿No sabes qué te favorece? Escríbenos con la ocasión y tu talla y te ayudamos a elegir.",
      "col.eyebrow": "La colección", "col.title": "Lo que encontrarás",
      "col.sub": "Las prendas cambian con la temporada. Escríbenos y te contamos qué hay ahora en tienda.",
      "col.1.t": "Vestidos y encaje", "col.1.p": "Ligeros, fluidos y pensados para las noches de verano.",
      "col.2.t": "Punto y camisas", "col.2.p": "Capas suaves para los días más frescos.",
      "col.3.t": "Chaquetas y botas", "col.3.p": "El toque final que te lleva hasta el invierno.",
      "col.4.t": "Joyas y bolsos", "col.4.p": "Collares con personalidad, bolsos y pequeños detalles.",
      "col.ask": "Preguntar por esto",
      "col.1.msg": "¡Hola Cleo! Me gustaría preguntar por vuestros vestidos y prendas de encaje.",
      "col.2.msg": "¡Hola Cleo! Me gustaría preguntar por vuestro punto y camisas.",
      "col.3.msg": "¡Hola Cleo! Me gustaría preguntar por vuestras chaquetas y botas.",
      "col.4.msg": "¡Hola Cleo! Me gustaría preguntar por vuestras joyas y bolsos.",
      "band.text": "Prendas que <em>atrapan la luz.</em>",
      "gal.eyebrow": "Galería", "gal.title": "Escaparate", "gal.sub": "Un vistazo a los escaparates y las perchas de Cleo.",
      "gal.a1": "La fachada de Cleo en Estepona, con su ventana en arco y el cartel de madera",
      "gal.a2": "Vestido cruzado de rayas frente a un espejo dorado en forma de sol",
      "gal.a3": "Escaparate con conjuntos de encaje blanco, un vestido de serpiente y tacones dorados",
      "gal.a4": "Chaqueta de terciopelo oscuro con collares rojos de cuentas y un bolso con tachuelas",
      "gal.a5": "Jersey marrón de lunares con un pañuelo de seda estampado",
      "gal.a6": "Chaqueta de piel suave con collares superpuestos y botines",
      "gal.a7": "Camisa crema plisada con falda plisada oscura y estola de pelo",
      "gal.a8": "Top crema esponjoso con minifalda de cuadros y botas rojas",
      "visit.eyebrow": "Encuéntranos", "visit.title": "Visita Cleo", "visit.address": "Dirección", "visit.hours": "Horario",
      "map.title": "Mapa con la ubicación de Cleo en Estepona",
      "chat.title": "Escríbenos por WhatsApp",
      "chat.sub": "Pregunta por una prenda, una talla o nuestro horario. Toca un mensaje para empezar o escribe el tuyo.",
      "chat.c1": "Preguntar por una prenda", "chat.c2": "Tallas", "chat.c3": "Horario",
      "chat.m1": "¡Hola Cleo! Me gustaría preguntar por una prenda que he visto en vuestra web.",
      "chat.m2": "¡Hola Cleo! ¿Me podéis ayudar con las tallas?",
      "chat.m3": "¡Hola Cleo! ¿Cuál es vuestro horario de hoy?",
      "wa.default": "¡Hola Cleo! Os he encontrado en vuestra web.",
      "foot.tag": "Boutique de moda en Estepona, Málaga.",
      "bar.dir": "Cómo llegar", "bar.call": "Llamar",
      "ph.addr": "[AÑADIR DIRECCIÓN]", "ph.hours": "[AÑADIR HORARIO]", "ph.wa": "[AÑADIR NÚMERO DE WHATSAPP]",
      "lang.btn": "EN", "lb.close": "Cerrar", "lb.prev": "Anterior", "lb.next": "Siguiente"
    }
  };

  var lang = "en";
  try {
    var saved = localStorage.getItem("cleo-lang");
    if (saved === "es" || saved === "en") lang = saved;
    else if ((navigator.language || "").toLowerCase().indexOf("es") === 0) lang = "es";
  } catch (e) {
    if ((navigator.language || "").toLowerCase().indexOf("es") === 0) lang = "es";
  }

  function t(k) { return (T[lang] && T[lang][k]) || T.en[k] || ""; }
  function digits(s) { return String(s || "").replace(/\D/g, ""); }

  /* ---------- Links built from config ---------- */
  function waHref(msg) {
    var n = digits(C.whatsapp);
    var text = encodeURIComponent(msg || t("wa.default"));
    return "https://wa.me/" + (n ? n + "?text=" : "?text=") + text;
  }
  function mapsQuery() { return C.address ? C.address + ", Estepona" : "Estepona, Málaga, Spain"; }

  function applyLinks() {
    doc.querySelectorAll("[data-wa]").forEach(function (a) {
      var key = a.getAttribute("data-msg");
      a.href = waHref(key ? t(key) : "");
      a.target = "_blank";
      a.rel = "noopener";
    });
    var dir = "https://www.google.com/maps/dir/?api=1&destination=" + encodeURIComponent(mapsQuery());
    doc.querySelectorAll("[data-directions]").forEach(function (a) { a.href = dir; });
    var map = doc.getElementById("map");
    var src = "https://www.google.com/maps?q=" + encodeURIComponent(mapsQuery()) + "&hl=" + lang + "&z=16&output=embed";
    if (map.getAttribute("data-src") !== src) { map.setAttribute("data-src", src); map.src = src; }
  }

  function applyContact() {
    var ph = digits(C.phone);
    var call = doc.getElementById("barCall");
    var tel = doc.getElementById("footTel");
    if (ph) {
      call.href = "tel:+" + ph; call.hidden = false;
      tel.href = "tel:+" + ph; tel.textContent = "+" + ph; tel.hidden = false;
      doc.querySelector(".bar").classList.add("bar--3");
    }
    var ig = doc.getElementById("ig");
    if (C.instagram) { ig.href = C.instagram; ig.hidden = false; }

    var addr = doc.getElementById("addr"), fAddr = doc.getElementById("footAddr");
    var hours = doc.getElementById("hours"), wn = doc.getElementById("waNum");
    var a = C.address || t("ph.addr");
    addr.textContent = a; fAddr.textContent = a;
    addr.classList.toggle("is-ph", !C.address); fAddr.classList.toggle("is-ph", !C.address);
    if (C.hours && C.hours.length) {
      hours.innerHTML = "";
      C.hours.forEach(function (h) {
        var d = doc.createElement("span");
        d.textContent = typeof h === "string" ? h : (h[lang] || h.en);
        hours.appendChild(d);
      });
      hours.classList.remove("is-ph");
    } else { hours.textContent = t("ph.hours"); hours.classList.add("is-ph"); }
    if (C.whatsapp) { wn.textContent = "+" + digits(C.whatsapp); wn.classList.remove("is-ph"); }
    else { wn.textContent = t("ph.wa"); wn.classList.add("is-ph"); }
  }

  function applyJsonLd() {
    var ld = {
      "@context": "https://schema.org", "@type": "ClothingStore", name: "Cleo",
      description: "Women's fashion boutique in Estepona.",
      image: location.origin + "/assets/og.jpg", url: location.origin + "/",
      address: { "@type": "PostalAddress", addressLocality: "Estepona", addressRegion: "Málaga", addressCountry: "ES" }
    };
    if (C.address) ld.address.streetAddress = C.address;
    if (C.phone) ld.telephone = "+" + digits(C.phone);
    if (C.hours && C.hours.length) ld.openingHours = C.hours.map(function (h) { return typeof h === "string" ? h : h.en; });
    if (C.instagram) ld.sameAs = [C.instagram];
    doc.getElementById("ld").textContent = JSON.stringify(ld);
  }

  /* ---------- Language ---------- */
  function applyLang() {
    root.lang = lang;
    doc.querySelectorAll("[data-i18n]").forEach(function (el) { el.textContent = t(el.getAttribute("data-i18n")); });
    doc.querySelectorAll("[data-i18n-html]").forEach(function (el) { el.innerHTML = t(el.getAttribute("data-i18n-html")); });
    doc.querySelectorAll("img[data-alt]").forEach(function (im) { im.alt = t(im.getAttribute("data-alt")); });
    var lb = doc.getElementById("lang");
    lb.textContent = t("lang.btn");
    doc.getElementById("map").title = t("map.title");
    doc.getElementById("lbX").setAttribute("aria-label", t("lb.close"));
    doc.getElementById("lbP").setAttribute("aria-label", t("lb.prev"));
    doc.getElementById("lbN").setAttribute("aria-label", t("lb.next"));
    applyLinks(); applyContact();
  }
  doc.getElementById("lang").addEventListener("click", function () {
    lang = lang === "en" ? "es" : "en";
    try { localStorage.setItem("cleo-lang", lang); } catch (e) {}
    applyLang();
  });

  /* ---------- Header on scroll ---------- */
  var header = doc.getElementById("header");
  function onScroll() { header.classList.toggle("is-scrolled", window.scrollY > 40); }
  window.addEventListener("scroll", onScroll, { passive: true }); onScroll();

  /* ---------- Reveal on scroll ---------- */
  var revealEls = doc.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !reduce) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); } });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    revealEls.forEach(function (el, i) { el.style.transitionDelay = (i % 4) * 70 + "ms"; io.observe(el); });
  } else { revealEls.forEach(function (el) { el.classList.add("is-in"); }); }

  /* ---------- Gentle parallax ---------- */
  var para = doc.querySelectorAll("[data-parallax]");
  if (para.length && !reduce) {
    var ticking = false;
    var run = function () {
      para.forEach(function (el) {
        var r = el.parentNode.getBoundingClientRect();
        if (r.bottom < 0 || r.top > window.innerHeight) return;
        var p = (r.top + r.height / 2 - window.innerHeight / 2) / window.innerHeight;
        el.style.transform = "translate3d(0," + (p * -60).toFixed(1) + "px,0) scale(1.15)";
      });
      ticking = false;
    };
    window.addEventListener("scroll", function () { if (!ticking) { ticking = true; requestAnimationFrame(run); } }, { passive: true });
    run();
  }

  /* ---------- Hero video ---------- */
  var v = doc.getElementById("heroVideo");
  var saveData = navigator.connection && navigator.connection.saveData;
  if (reduce || saveData) { v.removeAttribute("autoplay"); v.pause(); v.preload = "none"; }
  else {
    var p = v.play(); if (p && p.catch) p.catch(function () {});
    doc.addEventListener("visibilitychange", function () {
      if (doc.hidden) v.pause(); else v.play().catch(function () {});
    });
  }
  requestAnimationFrame(function () { doc.getElementById("heroMedia").classList.add("is-open"); });

  /* ---------- Lightbox ---------- */
  var lb = doc.getElementById("lb"), lbImg = doc.getElementById("lbImg");
  var items = Array.prototype.slice.call(doc.querySelectorAll(".gal__item")), idx = 0;
  function show(i) {
    idx = (i + items.length) % items.length;
    var im = items[idx].querySelector("img");
    lbImg.src = items[idx].getAttribute("data-full"); lbImg.alt = im.alt;
  }
  items.forEach(function (b, i) {
    b.setAttribute("aria-haspopup", "dialog");
    b.addEventListener("click", function () { show(i); if (lb.showModal) lb.showModal(); else lb.setAttribute("open", ""); });
  });
  doc.getElementById("lbX").addEventListener("click", function () { lb.close(); });
  doc.getElementById("lbP").addEventListener("click", function () { show(idx - 1); });
  doc.getElementById("lbN").addEventListener("click", function () { show(idx + 1); });
  lb.addEventListener("click", function (e) { if (e.target === lb) lb.close(); });
  doc.addEventListener("keydown", function (e) {
    if (!lb.open) return;
    if (e.key === "ArrowLeft") show(idx - 1);
    if (e.key === "ArrowRight") show(idx + 1);
  });

  /* ---------- Go ---------- */
  applyLang(); applyJsonLd();
})();
