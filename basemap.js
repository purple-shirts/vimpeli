/* Visit Vimpeli: live map on Getting here.
   Replaces the drawn route map with an OpenStreetMap map when Leaflet loads.
   If Leaflet or the map tiles cannot load, the drawn map stays in place. */

(function () {
  var journey = document.querySelector(".journey");
  var wrap = document.getElementById("journey-map");
  if (!journey || !wrap || !window.L) return;

  // Place names and the map label come from the page, so they match its language
  function text(sel, fallback) {
    var node = document.querySelector(sel);
    return node ? node.textContent.trim() : fallback;
  }
  var drawn = wrap.querySelector("svg");
  var homeName = text(".home-name", "Vimpeli");
  var home = [63.161, 23.819];
  var cities = {
    helsinki: { name: text("#tab-helsinki", "Helsinki"), at: [60.1699, 24.9384] },
    tampere: { name: text("#tab-tampere", "Tampere"), at: [61.4978, 23.761] },
    seinajoki: { name: text("#tab-seinajoki", "Seinäjoki"), at: [62.7903, 22.8403] }
  };

  var el = document.createElement("div");
  el.setAttribute("role", "region");
  el.setAttribute("aria-label", drawn ? drawn.getAttribute("aria-label") : homeName);
  wrap.replaceChildren(el);

  var map = L.map(el, { scrollWheelZoom: false });
  L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
    maxZoom: 19,
    className: "muted-tiles"
  }).addTo(map);

  function pin(label) {
    return L.divIcon({
      className: "",
      html: '<span class="map-label">' + label + "</span>",
      iconSize: null,
      iconAnchor: [-10, 12]
    });
  }

  function dot(isHome) {
    return L.circleMarker(isHome ? home : [0, 0], {
      radius: isHome ? 9 : 7,
      color: "#ffffff",
      weight: 2,
      fillColor: isHome ? "#b31200" : "#003359",
      fillOpacity: 1
    });
  }

  dot(true).addTo(map);
  L.marker(home, { icon: pin(homeName), keyboard: false }).addTo(map);

  Object.keys(cities).forEach(function (key) {
    var city = cities[key];
    city.dot = dot(false).setLatLng(city.at).addTo(map);
    L.marker(city.at, { icon: pin(city.name), keyboard: false }).addTo(map);
    // Clicking a city on the map selects its tab
    city.dot.on("click", function () {
      document.getElementById("tab-" + key).click();
    });
  });

  var line = L.polyline([], { color: "#b31200", weight: 3, dashArray: "6 6" }).addTo(map);

  function showRoute(key) {
    var city = cities[key];
    Object.keys(cities).forEach(function (k) {
      cities[k].dot.setStyle({ fillColor: k === key ? "#b31200" : "#003359" });
    });
    line.setLatLngs([city.at, home]);
    map.fitBounds([city.at, home], { padding: [48, 48] });
  }

  journey.addEventListener("routechange", function (e) {
    showRoute(e.detail);
  });

  showRoute(journey.dataset.route || "helsinki");
})();
