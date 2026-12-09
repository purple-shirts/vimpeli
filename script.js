/* Visit Vimpeli
   Two small features: the route tabs on Getting here, and the town walk
   on What to do. Content lives in the HTML; this file only adds behaviour. */

/* ---------- Route tabs (Getting here) ---------- */

(function () {
  var journey = document.querySelector(".journey");
  if (!journey) return;

  var tabs = Array.prototype.slice.call(journey.querySelectorAll('[role="tab"]'));

  function select(tab) {
    tabs.forEach(function (t) {
      var on = t === tab;
      t.setAttribute("aria-selected", on ? "true" : "false");
      t.tabIndex = on ? 0 : -1;
      document.getElementById(t.getAttribute("aria-controls")).hidden = !on;
    });
    var route = tab.dataset.route;
    journey.dataset.route = route;
    // basemap.js listens for this to redraw the live map
    journey.dispatchEvent(new CustomEvent("routechange", { detail: route }));
  }

  tabs.forEach(function (tab, i) {
    tab.addEventListener("click", function () {
      select(tab);
    });
    tab.addEventListener("keydown", function (e) {
      var next = null;
      if (e.key === "ArrowRight") next = tabs[(i + 1) % tabs.length];
      if (e.key === "ArrowLeft") next = tabs[(i - 1 + tabs.length) % tabs.length];
      if (e.key === "Home") next = tabs[0];
      if (e.key === "End") next = tabs[tabs.length - 1];
      if (next) {
        e.preventDefault();
        next.focus();
        select(next);
      }
    });
  });
})();

/* ---------- Town walk (What to do) ---------- */

(function () {
  var town = document.getElementById("town");
  if (!town) return;

  var SVG = "http://www.w3.org/2000/svg";
  var STEP = 12;
  var walker = document.getElementById("walker");
  var pinLayer = document.getElementById("pins");
  var nameEl = document.getElementById("place-name");
  var titleEl = document.getElementById("place-title");
  var textEl = document.getElementById("place-text");
  var markBtn = document.getElementById("mark-found");
  var countEl = document.getElementById("found-count");
  // Labels come from the HTML, so each language page can set its own
  var label = {
    found: town.dataset.found || "Places found: {n} of {total}",
    mark: town.dataset.mark || "Mark as discovered",
    marked: town.dataset.marked || "Discovered"
  };

  // Each place is a button in the list under the map. Add or edit places there.
  var buttons = Array.prototype.slice.call(town.querySelectorAll(".town-places button"));
  var places = buttons.map(function (btn, i) {
    return {
      name: btn.textContent.trim(),
      title: btn.dataset.title,
      text: btn.dataset.text,
      x: Number(btn.dataset.x),
      y: Number(btn.dataset.y),
      button: btn,
      pin: null,
      found: i === 0 // the first place (Home) starts as found
    };
  });

  var pos = { x: places[0].x, y: places[0].y };
  var current = places[0];

  // Keep the walker on the ground diamond of the drawing
  function onGround(x, y) {
    return Math.abs(x - 300) / 280 + Math.abs(y - 245) / 162 < 0.94;
  }

  function drawWalker() {
    walker.setAttribute("transform", "translate(" + pos.x + " " + pos.y + ")");
  }

  function show(place) {
    current = place;
    nameEl.textContent = place.name;
    titleEl.textContent = place.title;
    textEl.textContent = place.text;
    markBtn.textContent = place.found ? label.marked : label.mark;
    markBtn.disabled = place.found;
    places.forEach(function (p) {
      p.pin.classList.toggle("current", p === place);
      p.pin.classList.toggle("found", p.found);
      p.button.setAttribute("aria-pressed", p === place ? "true" : "false");
    });
  }

  function goTo(place) {
    pos.x = place.x;
    pos.y = place.y;
    drawWalker();
    show(place);
  }

  function nearest() {
    var best = places[0];
    var bestDist = Infinity;
    places.forEach(function (p) {
      var d = Math.hypot(p.x - pos.x, p.y - pos.y);
      if (d < bestDist) {
        bestDist = d;
        best = p;
      }
    });
    return best;
  }

  function move(dx, dy) {
    if (!onGround(pos.x + dx, pos.y + dy)) return;
    pos.x += dx;
    pos.y += dy;
    drawWalker();
  }

  function updateCount() {
    var n = places.filter(function (p) {
      return p.found;
    }).length;
    countEl.textContent = label.found.replace("{n}", n).replace("{total}", places.length);
  }

  // Draw a numbered pin on the map for each place
  places.forEach(function (place, i) {
    var g = document.createElementNS(SVG, "g");
    g.setAttribute("class", "pin");
    g.setAttribute("transform", "translate(" + place.x + " " + (place.y - 34) + ")");
    g.setAttribute("tabindex", "0");
    g.setAttribute("role", "button");
    g.setAttribute("aria-label", place.name);
    var c = document.createElementNS(SVG, "circle");
    c.setAttribute("r", "13");
    var t = document.createElementNS(SVG, "text");
    t.textContent = String(i + 1);
    g.appendChild(c);
    g.appendChild(t);
    pinLayer.appendChild(g);
    place.pin = g;

    g.addEventListener("click", function () {
      goTo(place);
    });
    g.addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        goTo(place);
      }
    });
    place.button.addEventListener("click", function () {
      goTo(place);
    });
  });

  markBtn.addEventListener("click", function () {
    current.found = true;
    updateCount();
    show(current);
  });

  document.getElementById("look-around").addEventListener("click", function () {
    show(nearest());
  });

  var steps = { left: [-STEP, 0], right: [STEP, 0], up: [0, -STEP], down: [0, STEP] };

  town.querySelectorAll("[data-step]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var s = steps[btn.dataset.step];
      move(s[0], s[1]);
    });
  });

  var keys = {
    ArrowLeft: "left", a: "left",
    ArrowRight: "right", d: "right",
    ArrowUp: "up", w: "up",
    ArrowDown: "down", s: "down"
  };

  // Keys only move the walker while focus is inside the town, so they never
  // take over scrolling or typing elsewhere on the page.
  town.addEventListener("keydown", function (e) {
    if (e.target.closest("[role=button]") && (e.key === "Enter" || e.key === " ")) return;
    if (e.key === "e") {
      show(nearest());
      return;
    }
    var dir = keys[e.key];
    if (!dir) return;
    e.preventDefault();
    move(steps[dir][0], steps[dir][1]);
  });

  town.tabIndex = -1;
  drawWalker();
  updateCount();
  show(current);
})();

/* ---------- Language menu ---------- */

(function () {
  var menu = document.querySelector(".lang-menu");
  if (!menu) return;
  // Close the menu when someone clicks elsewhere or presses Escape
  document.addEventListener("click", function (e) {
    if (!menu.contains(e.target)) menu.open = false;
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && menu.open) {
      menu.open = false;
      menu.querySelector("summary").focus();
    }
  });
})();

/* ---------- Home page video ---------- */

(function () {
  var video = document.querySelector(".hero-video");
  var btn = document.querySelector(".video-toggle");
  if (!video || !btn) return;

  var PAUSE = '<svg viewBox="0 0 16 16" aria-hidden="true"><rect x="3" y="2" width="3.5" height="12" /><rect x="9.5" y="2" width="3.5" height="12" /></svg>';
  var PLAY = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4 2L14 8L4 14Z" /></svg>';

  // The button's labels come from the page, so each language sets its own
  function show(playing) {
    btn.innerHTML = playing ? PAUSE : PLAY;
    btn.setAttribute("aria-label", playing ? btn.dataset.pause : btn.dataset.play);
  }

  btn.addEventListener("click", function () {
    if (video.paused) {
      video.play().catch(function () {});
    } else {
      video.pause();
    }
  });
  video.addEventListener("play", function () { show(true); });
  video.addEventListener("pause", function () { show(false); });

  // People who have asked their device for less motion see the still frame until they press play
  show(false);
  if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    video.play().catch(function () {});
  }
})();
