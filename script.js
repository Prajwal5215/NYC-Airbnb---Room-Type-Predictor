const API_URL = "https://nyc-airbnb-room-type-predictor-o7tv.onrender.com/predict";
// Approximate neighbourhood centres: name,lat,lon
const BOROUGHS = {
  "Manhattan": { color: "#ffc83d", spots: `Battery Park City,40.712,-74.016;Chelsea,40.746,-74.001;Chinatown,40.716,-73.997;Civic Center,40.713,-74.004;East Harlem,40.797,-73.940;East Village,40.727,-73.985;Financial District,40.707,-74.009;Flatiron District,40.741,-73.990;Gramercy,40.737,-73.984;Greenwich Village,40.732,-73.997;Harlem,40.812,-73.946;Hell's Kitchen,40.763,-73.992;Inwood,40.867,-73.921;Kips Bay,40.742,-73.977;Little Italy,40.719,-73.997;Lower East Side,40.715,-73.986;Marble Hill,40.876,-73.910;Midtown,40.755,-73.980;Morningside Heights,40.808,-73.962;Murray Hill,40.748,-73.978;NoHo,40.726,-73.993;Nolita,40.722,-73.995;Roosevelt Island,40.762,-73.950;SoHo,40.723,-74.002;Stuyvesant Town,40.732,-73.977;Theater District,40.759,-73.985;Tribeca,40.718,-74.008;Two Bridges,40.711,-73.993;Upper East Side,40.773,-73.956;Upper West Side,40.787,-73.975;Washington Heights,40.845,-73.940;West Village,40.735,-74.005` },
  "Brooklyn": { color: "#4fd8c4", spots: `Bath Beach,40.602,-74.004;Bay Ridge,40.626,-74.030;Bedford-Stuyvesant,40.687,-73.941;Bensonhurst,40.611,-73.995;Bergen Beach,40.615,-73.908;Boerum Hill,40.685,-73.983;Borough Park,40.633,-73.992;Brighton Beach,40.578,-73.960;Brooklyn Heights,40.696,-73.994;Brownsville,40.663,-73.910;Bushwick,40.698,-73.919;Canarsie,40.640,-73.901;Carroll Gardens,40.680,-73.999;Clinton Hill,40.689,-73.964;Cobble Hill,40.687,-73.996;Columbia St,40.688,-74.002;Coney Island,40.575,-73.985;Crown Heights,40.670,-73.945;Cypress Hills,40.682,-73.882;DUMBO,40.703,-73.989;Downtown Brooklyn,40.694,-73.986;Dyker Heights,40.621,-74.010;East Flatbush,40.650,-73.930;East New York,40.667,-73.882;Flatbush,40.645,-73.958;Flatlands,40.627,-73.930;Fort Greene,40.690,-73.975;Fort Hamilton,40.616,-74.031;Gowanus,40.674,-73.990;Gravesend,40.597,-73.973;Greenpoint,40.729,-73.951;Kensington,40.640,-73.973;Manhattan Beach,40.578,-73.944;Midwood,40.620,-73.960;Mill Basin,40.608,-73.911;Navy Yard,40.699,-73.971;Park Slope,40.671,-73.978;Prospect Heights,40.677,-73.969;Prospect-Lefferts Gardens,40.659,-73.951;Red Hook,40.675,-74.010;Sea Gate,40.577,-74.007;Sheepshead Bay,40.591,-73.944;South Slope,40.663,-73.987;Sunset Park,40.652,-74.005;Vinegar Hill,40.704,-73.982;Williamsburg,40.712,-73.955;Windsor Terrace,40.653,-73.976` },
  "Queens": { color: "#ff7aa2", spots: `Arverne,40.592,-73.797;Astoria,40.764,-73.923;Bay Terrace,40.781,-73.777;Bayside,40.761,-73.771;Bayswater,40.608,-73.766;Belle Harbor,40.575,-73.850;Bellerose,40.732,-73.720;Breezy Point,40.557,-73.925;Briarwood,40.710,-73.815;Cambria Heights,40.694,-73.734;College Point,40.786,-73.846;Corona,40.747,-73.862;Ditmars Steinway,40.775,-73.910;Douglaston,40.769,-73.747;East Elmhurst,40.762,-73.870;Edgemere,40.596,-73.775;Elmhurst,40.737,-73.878;Far Rockaway,40.604,-73.754;Flushing,40.765,-73.830;Forest Hills,40.718,-73.845;Fresh Meadows,40.734,-73.783;Glendale,40.701,-73.882;Hollis,40.711,-73.763;Holliswood,40.720,-73.765;Howard Beach,40.657,-73.842;Jackson Heights,40.756,-73.883;Jamaica,40.702,-73.800;Jamaica Estates,40.720,-73.785;Jamaica Hills,40.714,-73.797;Kew Gardens,40.709,-73.830;Kew Gardens Hills,40.729,-73.820;Laurelton,40.671,-73.743;Little Neck,40.763,-73.732;Long Island City,40.745,-73.948;Maspeth,40.723,-73.910;Middle Village,40.716,-73.880;Neponsit,40.570,-73.865;Ozone Park,40.678,-73.845;Queens Village,40.718,-73.740;Rego Park,40.726,-73.862;Richmond Hill,40.697,-73.830;Ridgewood,40.704,-73.902;Rockaway Beach,40.586,-73.815;Rosedale,40.660,-73.737;South Ozone Park,40.673,-73.815;Springfield Gardens,40.668,-73.760;St. Albans,40.691,-73.765;Sunnyside,40.743,-73.921;Whitestone,40.793,-73.810;Woodhaven,40.690,-73.857;Woodside,40.745,-73.904` },
  "Bronx": { color: "#b39bff", spots: `Allerton,40.866,-73.860;Baychester,40.869,-73.833;Belmont,40.855,-73.886;Bronxdale,40.854,-73.865;Castle Hill,40.819,-73.849;City Island,40.846,-73.787;Claremont Village,40.840,-73.905;Clason Point,40.813,-73.862;Co-op City,40.874,-73.830;Concourse,40.830,-73.922;Concourse Village,40.824,-73.916;East Morrisania,40.831,-73.891;Eastchester,40.887,-73.828;Edenwald,40.888,-73.845;Fieldston,40.895,-73.905;Fordham,40.860,-73.895;Highbridge,40.837,-73.927;Hunts Point,40.810,-73.884;Kingsbridge,40.880,-73.905;Longwood,40.821,-73.900;Melrose,40.822,-73.910;Morris Heights,40.850,-73.918;Morris Park,40.851,-73.852;Morrisania,40.828,-73.908;Mott Haven,40.809,-73.920;Mount Eden,40.843,-73.918;Mount Hope,40.849,-73.906;North Riverdale,40.907,-73.905;Norwood,40.878,-73.879;Olinville,40.883,-73.866;Parkchester,40.838,-73.857;Pelham Bay,40.851,-73.832;Pelham Gardens,40.862,-73.842;Port Morris,40.801,-73.910;Riverdale,40.890,-73.912;Schuylerville,40.833,-73.828;Soundview,40.825,-73.870;Spuyten Duyvil,40.881,-73.918;Throgs Neck,40.820,-73.820;Tremont,40.847,-73.897;Unionport,40.828,-73.850;University Heights,40.860,-73.912;Van Nest,40.846,-73.866;Wakefield,40.898,-73.853;West Farms,40.840,-73.880;Westchester Square,40.842,-73.842;Williamsbridge,40.880,-73.855;Woodlawn,40.897,-73.866` },
  "Staten Island": { color: "#7db8ff", spots: `Arden Heights,40.556,-74.180;Arrochar,40.598,-74.072;Bay Terrace, Staten Island,40.555,-74.133;Bull's Head,40.610,-74.163;Castleton Corners,40.610,-74.120;Clifton,40.620,-74.072;Concord,40.604,-74.082;Dongan Hills,40.588,-74.096;Eltingville,40.543,-74.163;Emerson Hill,40.608,-74.098;Graniteville,40.622,-74.155;Grant City,40.580,-74.107;Great Kills,40.551,-74.151;Grymes Hill,40.615,-74.092;Howland Hook,40.638,-74.183;Huguenot,40.530,-74.193;Mariners Harbor,40.633,-74.158;Midland Beach,40.571,-74.092;New Brighton,40.642,-74.094;New Dorp,40.573,-74.117;New Dorp Beach,40.563,-74.103;New Springville,40.590,-74.162;Oakwood,40.562,-74.121;Port Richmond,40.633,-74.133;Prince's Bay,40.513,-74.206;Randall Manor,40.640,-74.101;Rosebank,40.612,-74.068;Rossville,40.550,-74.212;Shore Acres,40.610,-74.064;Silver Lake,40.627,-74.092;South Beach,40.584,-74.075;St. George,40.643,-74.077;Stapleton,40.627,-74.076;Todt Hill,40.597,-74.107;Tompkinsville,40.636,-74.076;Tottenville,40.508,-74.243;West Brighton,40.629,-74.112;Westerleigh,40.619,-74.133;Willowbrook,40.603,-74.139` }
};

// Order matches model.classes_
const ROOMS = [
  { name: "Entire home/apt", color: "#ffc83d", text: "The guest gets the whole place to themselves.",
    icon: ["M8 30 L32 10 L56 30", "M14 26 V54 H50 V26", "M27 54 V38 H37 V54"] },
  { name: "Private room", color: "#4fd8c4", text: "The guest has their own room in a shared home.",
    icon: ["M16 56 V8 H48 V56", "M8 56 H56", "M39 32 L40 32"] },
  { name: "Shared room", color: "#ff7aa2", text: "The guest shares the sleeping space with others.",
    icon: ["M12 8 V58", "M52 8 V58", "M12 24 H52", "M12 48 H52", "M18 18 H28", "M18 42 H28"] }
];

const PRESETS = {
  midtown:  { n: "Midtown", price: 260, availability_365: 220, minimum_nights: 3, number_of_reviews: 45, reviews_per_month: 1.8, calculated_host_listings_count: 1 },
  bushwick: { n: "Bushwick", price: 65, availability_365: 90, minimum_nights: 2, number_of_reviews: 30, reviews_per_month: 1.4, calculated_host_listings_count: 2 },
  budget:   { n: "Jamaica", price: 30, availability_365: 340, minimum_nights: 1, number_of_reviews: 12, reviews_per_month: 2.1, calculated_host_listings_count: 6 }
};

const $ = id => document.getElementById(id);
const map = $("map"), tip = $("tip"), group = $("neighbourhood_group"), hood = $("neighbourhood");
const NS = "http://www.w3.org/2000/svg";

const places = {};
for (const [borough, { color, spots }] of Object.entries(BOROUGHS)) {
  for (const spot of spots.split(";")) {
    const parts = spot.split(",");
    const lon = +parts.pop(), lat = +parts.pop();
    places[parts.join(",")] = { borough, color, lat, lon };
  }
}

// longitude/latitude -> SVG coordinates
const project = (lat, lon) => [(lon + 74.265) * 1330, (40.925 - lat) * 1755];

function el(tag, attrs, parent) {
  const node = document.createElementNS(NS, tag);
  for (const key in attrs) node.setAttribute(key, attrs[key]);
  parent.appendChild(node);
  return node;
}

/* ---------- map ---------- */
const [cx, cy] = project(40.755, -73.98);
for (const [name, p] of Object.entries(places)) {
  const [x, y] = project(p.lat, p.lon);
  const g = el("g", { class: "dot", tabindex: 0, role: "button", "aria-label": `${name}, ${p.borough}` }, map);
  g.style.setProperty("--c", p.color);
  g.style.setProperty("--d", `${Math.hypot(x - cx, y - cy) * 2.2}ms`); // ripple out from Midtown
  el("circle", { class: "hit", cx: x, cy: y, r: 9 }, g);
  el("circle", { class: "core", cx: x, cy: y, r: 4.5 }, g);

  const show = () => {
    tip.textContent = name;
    tip.style.left = `${x / 8}%`;
    tip.style.top = `${y / 7.6}%`;
    tip.hidden = false;
  };
  g.addEventListener("mouseenter", show);
  g.addEventListener("focus", show);
  g.addEventListener("mouseleave", () => tip.hidden = true);
  g.addEventListener("blur", () => tip.hidden = true);
  g.addEventListener("click", () => choose(name));
  g.addEventListener("keydown", e => {
    if (e.key === "Enter" || e.key === " ") { e.preventDefault(); choose(name); }
  });
}
const pin = el("g", { id: "pin" }, map);
el("circle", { class: "ring", r: 12 }, pin);
el("circle", { r: 9 }, pin);

for (const [borough, { color }] of Object.entries(BOROUGHS)) {
  group.add(new Option(borough));
  const li = document.createElement("li");
  li.textContent = borough;
  li.style.setProperty("--c", color);
  $("legend").appendChild(li);
}

/* ---------- location ---------- */
function fillHoods(borough) {
  hood.replaceChildren(...Object.keys(places)
    .filter(n => places[n].borough === borough).sort().map(n => new Option(n)));
}
function movePin() {
  const [x, y] = project(+$("latitude").value, +$("longitude").value);
  pin.style.transform = `translate(${x}px, ${y}px)`;
}
function choose(name) {
  const p = places[name];
  if (group.value !== p.borough || !hood.options.length) {
    group.value = p.borough;
    fillHoods(p.borough);
  }
  hood.value = name;
  $("latitude").value = p.lat.toFixed(4);
  $("longitude").value = p.lon.toFixed(4);
  movePin();
}
group.addEventListener("change", () => { fillHoods(group.value); choose(hood.value); });
hood.addEventListener("change", () => choose(hood.value));
$("latitude").addEventListener("input", movePin);
$("longitude").addEventListener("input", movePin);

/* ---------- sliders and presets ---------- */
function paint(input) {
  const pct = (input.value - input.min) / (input.max - input.min) * 100;
  input.style.setProperty("--fill", `${pct}%`);
  input.closest("label").querySelector("output").textContent = (input.dataset.prefix || "") + input.value;
}
const sliders = document.querySelectorAll("input[type=range]");
sliders.forEach(s => s.addEventListener("input", () => paint(s)));

document.querySelectorAll("[data-preset]").forEach(btn => btn.addEventListener("click", () => {
  const { n, ...values } = PRESETS[btn.dataset.preset];
  choose(n);
  for (const [id, v] of Object.entries(values)) $(id).value = v;
  sliders.forEach(paint);
}));

/* ---------- result ---------- */
const bars = ROOMS.map(room => {
  const row = document.createElement("div");
  row.className = "bar";
  row.style.setProperty("--c", room.color);
  row.innerHTML = `<span>${room.name}</span><i><b></b></i><span>0%</span>`;
  $("bars").appendChild(row);
  return { fill: row.querySelector("b"), label: row.lastElementChild };
});

function drawIcon(room) {
  $("icon").replaceChildren();
  room.icon.forEach(d => el("path", { d, pathLength: 1 }, $("icon")));
}

function countUp(node, target) {
  const start = performance.now();
  const step = now => {
    const t = Math.max(0, Math.min((now - start) / 900, 1));
    node.textContent = `${(target * (1 - (1 - t) ** 3)).toFixed(1)}%`;
    if (t < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

function showResult(data) {
  const index = ROOMS.findIndex(r => r.name === data.prediction_room_type);
  const room = ROOMS[index];
  const result = $("result");
  result.style.setProperty("--accent", room.color);
  $("room").textContent = room.name;
  $("detail").textContent = `${room.text} Model confidence: ${(data.probability[index] * 100).toFixed(1)}%.`;
  drawIcon(room);
  data.probability.forEach((p, i) => {
    bars[i].fill.style.width = `${p * 100}%`;
    countUp(bars[i].label, p * 100);
  });
  result.classList.remove("reveal");
  void result.offsetWidth; // restart the animation
  result.classList.add("reveal");
  result.scrollIntoView({ behavior: "smooth", block: "nearest" });
}

/* ---------- submit ---------- */
$("form").addEventListener("submit", async e => {
  e.preventDefault();
  const button = $("go"), error = $("error");
  const body = { neighbourhood_group: group.value, neighbourhood: hood.value };
  ["latitude", "longitude", "price", "availability_365", "minimum_nights", "number_of_reviews",
   "reviews_per_month", "calculated_host_listings_count"].forEach(id => body[id] = Number($(id).value));

  button.disabled = true;
  button.textContent = "Predicting…";
  error.hidden = true;
  try {
    const res = await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body)
    });
    if (!res.ok) {
      const info = await res.json().catch(() => ({}));
      throw new Error(Array.isArray(info.detail)
        ? info.detail.map(d => `${d.loc.at(-1)}: ${d.msg}`).join("; ")
        : `The server returned error ${res.status}. Check the uvicorn terminal.`);
    }
    showResult(await res.json());
  } catch (err) {
    error.textContent = err instanceof TypeError
      ? "Can't reach the API. Start it with: uvicorn main:app --reload"
      : err.message;
    error.hidden = false;
  } finally {
    button.disabled = false;
    button.textContent = "Predict room type";
  }
});

choose("Midtown");
sliders.forEach(paint);
drawIcon(ROOMS[0]);
