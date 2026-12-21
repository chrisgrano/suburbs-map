// New construction widgets for chrisgrano.com. Built into dist/new-construction.js by new-construction/build.js.
// Mounts:  <div data-nc="map"></div>  <div data-nc="coming"></div>  <div data-nc="builders"></div>
// Counts:  <span data-nc-count="communities|builders|soon"></span> anywhere on the page.
// Leads:   data-lead-endpoint="https://…" on a mount (or window.NC_LEAD_ENDPOINT) receives a JSON POST.
var R = { west: "Western Suburbs", sw: "Southwest Suburbs", fox: "Fox Valley", nw: "Northwest Suburbs", north: "North & North Shore", south: "South Suburbs" };
var T = { sf: "Single-family", th: "Townhomes", ranch: "Ranch & villas", a55: "55+", custom: "Custom build" };
var SL = { coming_soon: "Coming soon", pre_sales: "Pre-sales", grand_opening: "Grand opening", model_open: "Model open", now_selling: "Now selling", final_homes: "Final homes" };
var SOON = { coming_soon: 1, pre_sales: 1 };
var X0 = -88.80, KX = 0.74314 * 1000 / 953 * 100, KY = 1000 / 1400 * 100;
var PHONE = "(630) 864-6449", TEL = "+16308646449";

function esc(s) { return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
var dataP = null;
function load() {
  if (!dataP) {
    var stamp = Math.floor(Date.now() / 3600000);
    dataP = fetch(DATA_URL + "?h=" + stamp, { cache: "no-cache" }).then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); }).then(prep);
  }
  return dataP;
}
function prep(d) {
  d.list = d.communities.filter(function (c) { return c.status !== "sold_out"; }).map(function (c) {
    c.soon = !!SOON[c.status];
    c.statusLabel = c.builder === "Builder TBA" ? "Approved" : (SL[c.status] || "Now selling");
    c.px = (c.lng - X0) * KX; c.py = (42.5 - c.lat) * KY;
    return c;
  });
  var spots = {};
  d.list.forEach(function (c) { var k = Math.round(c.px * 3) + "," + Math.round(c.py * 3); (spots[k] = spots[k] || []).push(c); });
  Object.keys(spots).forEach(function (k) {
    var g = spots[k], n = g.length;
    g.forEach(function (c, i) { var r = n > 1 ? 7 + n * 2 : 0, a = 2 * Math.PI * i / n - Math.PI / 2; c.dx = Math.round(Math.cos(a) * r); c.dy = Math.round(Math.sin(a) * r); });
  });
  return d;
}
function addFonts() {
  if (document.querySelector('link[data-nc-fonts]')) return;
  var l = document.createElement("link"); l.rel = "stylesheet"; l.setAttribute("data-nc-fonts", "1");
  l.href = "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@500;600;700&family=Montserrat:wght@500;600;700&family=Open+Sans:wght@400;600&display=swap";
  document.head.appendChild(l);
}
function shadow(el) {
  var root = el.shadowRoot || el.attachShadow({ mode: "open" });
  root.innerHTML = "<style>" + CSS + "</style><div class=body></div>";
  return root;
}
function endpointFor(el) { return el.getAttribute("data-lead-endpoint") || window.NC_LEAD_ENDPOINT || ""; }

function post(ep, body) {
  var ctl = window.AbortController ? new AbortController() : null, t = ctl && setTimeout(function () { ctl.abort(); }, 75000);
  return fetch(ep, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body), signal: ctl ? ctl.signal : undefined })
    .then(function (r) { if (t) clearTimeout(t); return r; }, function (e) { if (t) clearTimeout(t); throw e; });
}
var woke = {};
function wake(ep) {
  // The lead service sleeps when idle; nudge it awake as soon as a visitor opens the page.
  try { var o = new URL(ep, location.href).origin; if (woke[o]) return; woke[o] = 1; fetch(o + "/", { mode: "no-cors", cache: "no-store" }).catch(function () { }); } catch (e) { }
}

// ---------- lead form (modal) ----------
function openForm(root, host, o) {
  var ep = endpointFor(host);
  var ov = document.createElement("div"); ov.className = "ov";
  var fields = ep ? (
    '<label>Name<input name=name autocomplete=name required></label>' +
    '<label>Email<input name=email type=email autocomplete=email required></label>' +
    '<label>Phone<input name=phone type=tel autocomplete=tel required></label>' +
    (o.towns ? '<label>Towns you\'re considering<input name=towns placeholder="e.g. Naperville, Oswego, Plainfield"></label>' : "") +
    (o.timeframe ? '<label>When are you hoping to move?<select name=timeframe><option>Within 6 months</option><option>6–12 months</option><option>1–2 years</option><option>Just exploring</option></select></label>' : "") +
    '<input name=website tabindex=-1 autocomplete=off aria-hidden=true style="position:absolute;left:-9999px;width:1px;height:1px;opacity:0">' +
    '<label>Anything we should know? <span class=small>(optional)</span><textarea name=message></textarea></label>' +
    '<div class=msg></div><button class=go type=submit>' + esc(o.button || "SEND") + '</button>' +
    '<span class=small>By sending this you agree that Chris Grano Home Specialists may call, text or email you about new construction. We never sell your information.</span>'
  ) : ('<p>Call or text Chris at <a href="tel:' + TEL + '"><b>' + PHONE + '</b></a> and mention ' + esc(o.community || "new construction") + '.</p>');
  ov.innerHTML = '<form class=md novalidate><div class=mh><div><div class="k gold">' + esc(o.kicker || "NEW CONSTRUCTION") + '</div><div class=t>' + esc(o.title) + '</div></div><button type=button class=x aria-label="Close">✕</button></div>' + (o.text ? '<p style="margin:0;font-size:15px;line-height:1.6;color:#33414C">' + esc(o.text) + '</p>' : "") + fields + '</form>';
  root.appendChild(ov);
  var f = ov.querySelector("form"), close = function () { ov.remove(); document.removeEventListener("keydown", key); };
  function key(e) { if (e.key === "Escape") close(); }
  document.addEventListener("keydown", key);
  ov.addEventListener("click", function (e) { if (e.target === ov) close(); });
  ov.querySelector(".x").addEventListener("click", close);
  var first = f.querySelector("input"); if (first) setTimeout(function () { first.focus(); }, 30);
  if (!ep) return;
  f.addEventListener("submit", function (e) {
    e.preventDefault();
    var v = {}; [].forEach.call(f.elements, function (x) { if (x.name) v[x.name] = x.value.trim(); });
    var msg = f.querySelector(".msg"), digits = (v.phone || "").replace(/\D/g, "");
    if (!v.name || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v.email || "") || digits.length < 10) { msg.innerHTML = '<div class=err>Please add your name, email and a 10-digit phone number.</div>'; return; }
    var btn = f.querySelector(".go"); btn.disabled = true; btn.textContent = "SENDING…";
    var body = { kind: "new-construction", intent: o.intent, community: o.community || "", builder: o.builder || "", town: o.town || "",
      name: v.name, email: v.email, phone: v.phone, towns: v.towns || "", timeframe: v.timeframe || "", message: v.message || "", website: v.website || "", page: location.href };
    post(ep, body).then(function (r) {
      if (!r.ok) throw new Error(r.status);
      f.innerHTML = '<div class=mh><div class=t>' + esc(o.done || "Got it, thank you!") + '</div><button type=button class=x aria-label="Close">✕</button></div><p style="margin:0;font-size:15px;line-height:1.6;color:#33414C">Chris or someone on our team will reach out shortly. Need us sooner? Call or text <a href="tel:' + TEL + '">' + PHONE + '</a>.</p>';
      f.querySelector(".x").addEventListener("click", close);
    }).catch(function () {
      btn.disabled = false; btn.textContent = o.button || "SEND";
      msg.innerHTML = '<div class=err>That didn\'t go through. Please call or text <a href="tel:' + TEL + '">' + PHONE + '</a>.</div>';
    });
  });
}

// ---------- homes for sale (from the site's own home search) ----------
// Asks the Luxury Presence home search on this site for new-build MLS listings around a community's pin,
// then keeps the ones whose MLS subdivision matches the community. If the search changes or fails, the card just omits them.
var SEARCH_URL = window.NC_SEARCH_URL || "/federation";
var HOMES_Q = "query NcListings($filter: MlsListingsFilterInput, $p: MlsListingsPaginationInput, $s: [MlsListingsSortInput!], $o: MlsListingsOptionsInput) { mlsListings(filter: $filter, pagination: $p, sort: $s, options: $o) { total items { displayId listingId lpListingSlug listPrice lpDisplayAddress lpShowAddress city bedroomsTotal lpTotalDecimalBath lpSqft lpPropertyType propertySubType newConstructionYn subdivisionName latitude longitude listOfficeName lpPrimaryPhoto { photoUrl smallUrl } } } }";
var SMALL = " the at of in on by and a ii ", GENERIC = " estates towns homes single family villas villa ranch ranches collection duplexes del webb traditional freedom north subdivision ";
function words(n) {
  return String(n || "").toLowerCase().replace(/['\u2019]/g, "").replace(/\b(townhomes?|townhouses?|townes?|town)\b/g, "towns").replace(/\bestate\b/g, "estates").split(/[^a-z0-9]+/).filter(function (w) { return w && SMALL.indexOf(" " + w + " ") < 0; });
}
function full(n) { return words(n).join(" "); }
function core(n) { return words(n).filter(function (w) { return GENERIC.indexOf(" " + w + " ") < 0; }); }
function kmApart(a, b) { return Math.sqrt(Math.pow((a.lat - b.latitude) * 111, 2) + Math.pow((a.lng - b.longitude) * 83, 2)); }
// Exact name first, then the same name without words like "Townhomes", then a shortened name close to the pin.
// A listing whose subdivision is another community's exact name never counts here.
// Brokerages that list for one builder, so two builders sharing a subdivision don't show each other's homes.
var OFFICE = { "daynae gaudio": "D.R. Horton", "homesmart connect llc": "Lennar", "little realty": "M/I Homes", "twin vines real estate svcs": "Pulte Homes", "home sell flat llc": "Ryan Homes" };
function otherBuilder(c, x) { var b = OFFICE[String(x.listOfficeName || "").toLowerCase().trim()]; return !!b && b !== (c.builder === "Del Webb" ? "Pulte Homes" : c.builder); }
// "th" = attached homes only, "sf" = detached only, "" = the community sells both (or we don't know), so show everything.
function homeStyle(c) {
  var sf = c.types.indexOf("sf") >= 0 || c.types.indexOf("custom") >= 0, th = c.types.indexOf("th") >= 0;
  return sf === th ? "" : sf ? "sf" : "th";
}
function matchHomes(c, items, all) {
  var cf = full(c.name), cc = core(c.name), others = {};
  all.forEach(function (o) { if (o.id !== c.id && full(o.name) !== cf) others[full(o.name)] = 1; });
  var t = [[], [], []];
  items.forEach(function (x) {
    if (!x.subdivisionName || x.newConstructionYn === false || x.latitude == null || otherBuilder(c, x)) return;
    var xf = full(x.subdivisionName), xc = core(x.subdivisionName), km = kmApart(c, x);
    if (xf === cf) { t[0].push(x); return; }
    if (!xc.length || !cc.length) return;
    if (xc.join(" ") === cc.join(" ")) { if (!others[xf] || sameProject(c, xf, all)) t[1].push(x); return; }
    if (others[xf] || km > 2.5) return;
    var a = xc.length < cc.length ? xc : cc, b = a === xc ? cc : xc;
    if (a.every(function (w) { return b.indexOf(w) >= 0; })) t[2].push(x);
  });
  var hit = t[0].length ? t[0] : t[1].length ? t[1] : t[2];
  var style = homeStyle(c);
  if (style) hit = hit.filter(function (x) { return (x.lpPropertyType === "HOUSE") === (style === "sf"); });
  if (style === "th") {
    // Ranch townhomes and duplexes have their own MLS subtypes; split them when a community comes in both kinds.
    var ranch = c.types.indexOf("ranch") >= 0, key = core(c.name).join(" ");
    var sibling = all.some(function (o) { return o.id !== c.id && o.builder === c.builder && homeStyle(o) === "th" && core(o.name).join(" ") === key && (o.types.indexOf("ranch") >= 0) !== ranch; });
    if (sibling) hit = hit.filter(function (x) { return /ranch|duplex/i.test([].concat(x.propertySubType || []).join(" ")) === ranch; });
  }
  return hit;
}
// "Sonoma Trails Townhomes" may use listings filed under "Sonoma Trails" only when no other builder owns that name.
function sameProject(c, xf, all) { return all.every(function (o) { return full(o.name) !== xf || o.builder === c.builder; }); }
var homesP = {};
function homesFor(c, all) {
  if (!homesP[c.id]) {
    var k = 5, f = { lpLocation: { boundingBox: { topLeftLat: c.lat + k / 111, topLeftLon: c.lng - k / 83, bottomRightLat: c.lat - k / 111, bottomRightLon: c.lng + k / 83 } }, feedIds: ["mlsgrid_mred"], lpSaleLease: "SALE", lpListingStatus: ["ACTIVE", "COMING_SOON"], lpYearBuilt: { gte: new Date().getFullYear() - 1 } };
    homesP[c.id] = fetch(SEARCH_URL, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ query: HOMES_Q, variables: { filter: f, p: { page: 1, limit: 200 }, s: [{ field: "listPrice", order: "ASC" }], o: { collapseBy: "UNIQUE_ADDRESS" } } }) })
      .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
      .then(function (j) { if (!j.data || !j.data.mlsListings) throw new Error("search"); return matchHomes(c, j.data.mlsListings.items, all); });
    homesP[c.id].catch(function () { delete homesP[c.id]; });
  }
  return homesP[c.id];
}
function searchLink(c, homes) {
  var subs = [], k = 6, n = c.lat + k / 111, s = c.lat - k / 111, e = c.lng + k / 83, w = c.lng - k / 83;
  homes.forEach(function (x) { if (subs.indexOf(x.subdivisionName) < 0) subs.push(x.subdivisionName); });
  return "/home-search/listings?center=" + encodeURIComponent(JSON.stringify({ lat: c.lat, lng: c.lng })) + "&boundary=" + encodeURIComponent(JSON.stringify([[[n, w], [n, e], [s, e], [s, w], [n, w]]])) + "&dynamicFilters=" + encodeURIComponent(JSON.stringify({ subdivisionName: { value: subs, matchAll: false } })) +
    (homeStyle(c) ? "&propertyType=" + encodeURIComponent(JSON.stringify(homeStyle(c) === "sf" ? ["HOUSE"] : ["TOWNHOUSE", "CONDO", "MULTI_FAMILY"])) : "");
}
function homesHtml(c, homes) {
  if (!homes.length) return c.soon ? "" : '<div class=hs><p class=hn>No ' + ({ sf: "single-family homes", th: "townhomes" }[homeStyle(c)] || "homes") + ' from this community are on the MLS right now. Ask us what the builder has available.</p></div>';
  var place = homes.every(function (x) { return x.subdivisionName === homes[0].subdivisionName; }) ? homes[0].subdivisionName : c.name;
  return '<div class=hs><div class=hh><span class="k gold">' + ({ sf: "Single-family homes for sale", th: "Townhomes for sale" }[homeStyle(c)] || "For sale here now") + '</span><span class=hc>' + homes.length + (homes.length === 1 ? " home" : " homes") + '</span></div>' +
    homes.slice(0, 3).map(function (x) {
      var ph = x.lpPrimaryPhoto && (x.lpPrimaryPhoto.smallUrl || x.lpPrimaryPhoto.photoUrl), bits = [];
      if (x.bedroomsTotal) bits.push(x.bedroomsTotal + " bd"); if (x.lpTotalDecimalBath) bits.push(x.lpTotalDecimalBath + " ba"); if (x.lpSqft) bits.push(Number(x.lpSqft).toLocaleString("en-US") + " sqft");
      return '<a class=hm target=_blank rel=noopener href="/home-search/listings/' + esc(encodeURIComponent(x.lpListingSlug)) + '"><span class=hp>' + (ph ? '<img loading=lazy alt="" src="' + esc(ph) + '">' : "") + '</span><span class=hd><b>$' + Number(x.listPrice).toLocaleString("en-US") + '</b><span>' + esc(bits.join(" \u00b7 ")) + '</span><span>' + esc(x.lpShowAddress === false ? x.city : x.lpDisplayAddress) + '</span><small>Listed by ' + esc(x.listOfficeName) + ' \u00b7 MLS # ' + esc(x.listingId) + ' <img class=br alt="Broker Reciprocity" src="https://res.cloudinary.com/luxuryp/images/f_auto,q_auto/naxb72lsnxoqc6sje06l/broker-reciprocity2"></small></span></a>';
    }).join("") +
    '<a class="link ha" target=_blank rel=noopener href="' + esc(searchLink(c, homes)) + '">See all ' + ({ sf: "single-family homes", th: "townhomes" }[homeStyle(c)] || "homes") + ' in ' + esc(place) + ' \u2192</a></div>';
}

// ---------- community map ----------
function mapWidget(root, host, d) {
  var s = { region: "all", type: "all", price: "any", builder: "all", soon: true, sel: host.getAttribute("data-select") || null };
  var body = root.querySelector(".body");
  var pillRow = function (key, label, opts) {
    return '<div class=frow><span class=k>' + label + '</span><div class=pills>' + opts.map(function (o) { return '<button type=button class=pill data-k="' + key + '" data-v="' + o[0] + '" aria-pressed="' + (s[key] === o[0]) + '">' + esc(o[1]) + '</button>'; }).join("") + (key === "price" ? '<button type=button class=pill data-k=soon aria-pressed="' + s.soon + '" style="margin-left:8px">+ Coming soon</button>' : "") + '</div></div>';
  };
  function priceOk(p) { return s.price === "any" || (p > 0 && ((s.price === "u450" && p < 450000) || (s.price === "m" && p >= 450000 && p < 650000) || (s.price === "o650" && p >= 650000))); }
  function shown() {
    return d.list.filter(function (c) { return (s.region === "all" || c.region === s.region) && (s.type === "all" || c.types.indexOf(s.type) >= 0) && priceOk(c.price || 0) && (s.builder === "all" || c.builder === s.builder) && (s.soon || !c.soon); });
  }
  function render() {
    var items = shown(), sel = items.filter(function (c) { return c.id === s.sel; })[0] || null;
    var pins = items.map(function (c) {
      return '<button type=button class="pin' + (c.soon ? " soon" : "") + (c.id === s.sel ? " on" : "") + (c.py < 6 ? " low" : "") + '" data-id="' + c.id + '" style="left:calc(' + c.px.toFixed(2) + '% + ' + c.dx + 'px);top:calc(' + c.py.toFixed(2) + '% + ' + c.dy + 'px)" aria-label="' + esc(c.name + ", " + c.town + ", " + c.builder + (c.soon ? ", coming soon" : ", from " + c.priceLabel)) + '" aria-pressed="' + (c.id === s.sel) + '"><span class=dot></span><span class=tip>' + esc(c.name) + '</span></button>';
    }).join("");
    var rows = items.slice().sort(function (a, b) { return (a.soon - b.soon) || a.region.localeCompare(b.region) || a.town.localeCompare(b.town) || a.name.localeCompare(b.name); }).map(function (c) {
      return '<button type=button class=row data-id="' + c.id + '" aria-pressed="' + (c.id === s.sel) + '"><span style="min-width:0"><b>' + esc(c.name) + '</b><small>' + esc(c.town + " · " + c.builder) + '</small></span><i>' + esc(c.soon ? "Coming soon" : c.priceLabel) + '</i></button>';
    }).join("");
    var detail = sel ? (
      '<article class=card><div style="display:flex;justify-content:space-between;align-items:center;gap:10px"><span class="k gold">' + esc(sel.builder) + '</span><span style="display:flex;align-items:center;gap:8px"><span class="badge' + (sel.soon ? " soon" : sel.status === "now_selling" ? " now" : "") + '">' + esc(sel.statusLabel) + '</span><button type=button class=x data-act=close aria-label="Close details">✕</button></span></div>' +
      '<h3>' + esc(sel.name) + '</h3><div style="font-size:14px;color:#5B6670">' + esc(sel.town + " · " + (R[sel.region] || "")) + '</div>' +
      '<div class=price><span class=k>' + (sel.soon && !sel.price ? "EXPECTED" : "FROM") + '</span><b>' + esc(sel.priceLabel) + '</b></div>' +
      '<div class=chips>' + sel.types.map(function (t) { return "<span>" + esc(T[t] || t) + "</span>"; }).join("") + '</div>' +
      (sel.models ? '<div style="font-size:14px;color:#33414C"><b style="font-weight:600">Models:</b> ' + esc(sel.models) + '</div>' : "") +
      '<p>' + esc(sel.note) + '</p>' +
      '<div data-homes="' + sel.id + '"><div class=hs><p class=hn>Checking for homes for sale\u2026</p></div></div>' +
      '<div class=ctas><button type=button class=btn data-act=info>' + (sel.soon ? "GET ON THE INTEREST LIST" : "GET INCENTIVES &amp; LOT MAP") + '</button>' + (sel.page ? '<a class=link href="' + esc(sel.page) + '">See models &amp; pricing</a>' : '<button type=button class=link data-act=tour>Tour with us</button>') + '</div></article>'
    ) : '<div class=hint><b>Tap any pin to see the details</b><p>Or pick a community from the list. Every pin is a community we can tour with you.</p></div>';
    body.innerHTML =
      '<div class=top>Showing ' + items.length + ' of ' + d.list.length + '</div>' +
      '<div class=filters>' +
      pillRow("builder", "Builder", [["all", "All builders"]].concat(d.builders.map(function (b) { return [b.name, b.name]; }))) +
      pillRow("region", "Region", [["all", "All regions"], ["west", "Western"], ["sw", "Southwest"], ["fox", "Fox Valley"], ["nw", "Northwest"], ["north", "North & North Shore"], ["south", "South"]]) +
      pillRow("type", "Home style", [["all", "Any style"], ["sf", "Single-family"], ["th", "Townhomes"], ["ranch", "Ranch & villas"], ["a55", "55+"], ["custom", "Custom build"]]) +
      pillRow("price", "Starting", [["any", "Any price"], ["u450", "Under $450K"], ["m", "$450K–$650K"], ["o650", "$650K+"]]) +
      '</div><div class=wrap><div class=mapcol><div class=map>' + BASEMAP + pins +
      '<div class=legend><span><i class=lg></i>Now selling</span><span><i class="lg o"></i>Coming soon</span><span style="color:#5B6670">A few pins show the town, not the exact site</span></div></div></div>' +
      '<aside>' + detail + '<div class=list><div class=scroll>' + (rows || '<div class=none>Nothing matches that mix yet. Join the watchlist below and we\'ll tell you when something does.</div>') + '</div><div class="fade' + (items.length < 8 ? " hide" : "") + '">SCROLL FOR MORE ↓</div></div></aside></div>' +
      '<p class=fine>Community details come straight from each builder\'s website and are checked every week (last checked ' + esc(fmtDate(d.updated)) + '). Prices are starting prices before lot premiums and options, and incentives change often, so ask us for today\'s numbers. Map: U.S. Census Bureau county outlines, Natural Earth highways.</p>' +
      '<p class=fine>Homes for sale: the data relating to real estate for sale on this website comes in part from the Broker Reciprocity\u2120 Program of Midwest Real Estate Data LLC (MRED). Listings held by brokerage firms other than Chris Grano Home Specialists are marked with the Broker Reciprocity\u2120 logo, and detailed information about them includes the name of the listing brokers. Based on information submitted to MRED as of ' + esc(new Date().toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })) + '. All data is obtained from various sources and has not been, and will not be, verified by broker or MRED. All information should be independently reviewed and verified for accuracy. Properties may or may not be listed by the office/agent presenting the information. IDX information is provided exclusively for consumers\u2019 personal, non-commercial use and may not be used for any purpose other than to identify prospective properties consumers may be interested in purchasing. Data is deemed reliable but is not guaranteed by MRED.</p>';
    if (sel) fillHomes(sel);
  }
  function fillHomes(c) {
    var put = function (h) { var el = body.querySelector('[data-homes="' + c.id + '"]'); if (el) el.innerHTML = h; };
    homesFor(c, d.list).then(function (homes) { put(homesHtml(c, homes)); }, function () { put(""); });
  }
  body.addEventListener("click", function (e) {
    var b = e.target.closest("button,a"); if (!b) return;
    if (b.dataset.k) { if (b.dataset.k === "soon") s.soon = !s.soon; else s[b.dataset.k] = b.dataset.v; render(); return; }
    if (b.dataset.id) { s.sel = s.sel === b.dataset.id ? null : b.dataset.id; render(); return; }
    var act = b.dataset.act, c = d.list.filter(function (x) { return x.id === s.sel; })[0];
    if (act === "close") { s.sel = null; render(); }
    else if (act === "clearb") { s.builder = "all"; render(); }
    else if (act === "info" && c) openForm(root, host, { intent: c.soon ? "interest-list" : "incentives", community: c.name, builder: c.builder, town: c.town, kicker: c.builder + " · " + c.town, title: c.soon ? "Get on the " + c.name + " interest list" : "Incentives & lot map for " + c.name, text: c.soon ? "We'll tell you when pricing and lots are released, before the model opens." : "We'll send today's pricing, incentives and the available lots, plus what we'd negotiate.", button: "SEND IT TO ME" });
    else if (act === "tour" && c) openForm(root, host, { intent: "tour", community: c.name, builder: c.builder, town: c.town, kicker: c.builder + " · " + c.town, title: "Tour " + c.name + " with us", text: "Pick a time that works and we'll register you with the builder and meet you there.", button: "REQUEST A TOUR" });
  });
  window.addEventListener("nc:builder", function (e) { s.builder = e.detail; s.region = "all"; s.type = "all"; s.price = "any"; s.soon = true; s.sel = null; render(); host.scrollIntoView({ behavior: "smooth", block: "start" }); });
  render();
}
function fmtDate(iso) { var m = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"], p = (iso || "").split("-"); return p.length === 3 ? m[+p[1] - 1] + " " + (+p[2]) + ", " + p[0] : iso; }

// ---------- coming soon ----------
function comingWidget(root, host, d) {
  var list = d.list.filter(function (c) { return c.soon; }).sort(function (a, b) { return a.region.localeCompare(b.region) || a.town.localeCompare(b.town); });
  var items = list.map(function (c) {
    var st = c.status === "pre_sales" ? "PRE-SALES" : c.builder === "Builder TBA" ? "APPROVED" : "COMING SOON";
    var note = c.builder === "Builder TBA" ? c.note : /^pricing\b|tb[ad]/i.test(c.priceLabel) ? "Pricing not yet released." : c.priceLabel.charAt(0) === "$" ? "Expected from " + c.priceLabel + "." : "Expected from the " + c.priceLabel.toLowerCase() + ".";
    return '<div class=ci><div><span class=st>' + st + '</span></div><div><b>' + esc(c.name) + '</b><small>' + esc(c.town + " · " + c.builder) + '<br>' + esc(note) + '</small></div></div>';
  }).join("");
  var ep = endpointFor(host);
  root.querySelector(".body").innerHTML = '<section class=cs><div class=l><div class=k>COMING SOON</div><h2>Get in before the model opens</h2><p class=sub>Early buyers usually get the best lot choice, and sometimes pre-construction pricing. These are the ' + list.length + ' communities we\'re watching.</p><div class=cl>' + items + '</div></div>' +
    '<form class=wl novalidate><div class=t>Join the New Construction Watchlist</div><p>First word on new communities, price releases and builder incentives in the towns you pick. About twice a month.</p>' +
    (ep ? '<input name=website tabindex=-1 autocomplete=off aria-hidden=true style="position:absolute;left:-9999px;width:1px;height:1px;opacity:0">' + '<label>Name<input name=name autocomplete=name></label><label>Email<input name=email type=email autocomplete=email></label><label>Phone<input name=phone type=tel autocomplete=tel></label><label>Towns you\'re considering<input name=towns placeholder="e.g. Naperville, Oswego, Plainfield"></label><label>When are you hoping to move?<select name=timeframe><option>Within 6 months</option><option>6–12 months</option><option>1–2 years</option><option>Just exploring</option></select></label><div class=msg></div><button class=go type=submit>ADD ME TO THE WATCHLIST</button><span class=small>By joining you agree that Chris Grano Home Specialists may call, text or email you about new construction. Unsubscribe anytime.</span>'
      : '<p>Call or text Chris at <a href="tel:' + TEL + '"><b>' + PHONE + '</b></a> to get on the list.</p>') + '</form></section>';
  var f = root.querySelector("form.wl");
  if (ep) f.addEventListener("submit", function (e) {
    e.preventDefault();
    var v = {}; [].forEach.call(f.elements, function (x) { if (x.name) v[x.name] = x.value.trim(); });
    var msg = f.querySelector(".msg");
    if (!v.name || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v.email || "") || (v.phone || "").replace(/\D/g, "").length < 10) { msg.innerHTML = '<div class=err>Please add your name, email and a 10-digit phone number.</div>'; return; }
    var btn = f.querySelector(".go"); btn.disabled = true; btn.textContent = "ADDING…";
    post(ep, { kind: "new-construction", intent: "watchlist", name: v.name, email: v.email, phone: v.phone, towns: v.towns, timeframe: v.timeframe, website: v.website || "", page: location.href })
      .then(function (r) { if (!r.ok) throw new Error(r.status); f.innerHTML = '<div class=t>You\'re on the list.</div><p>We\'ll be in touch before the next model opens in the towns you picked.</p>'; })
      .catch(function () { btn.disabled = false; btn.textContent = "ADD ME TO THE WATCHLIST"; msg.innerHTML = '<div class=err>That didn\'t go through. Please call or text <a href="tel:' + TEL + '">' + PHONE + '</a>.</div>'; });
  });
}

// ---------- builders ----------
function buildersWidget(root, host, d) {
  var html = d.builders.map(function (b) {
    var n = d.list.filter(function (c) { return c.builder === b.name; }).length;
    return '<button type=button class=bc data-b="' + esc(b.name) + '"><b>' + esc(b.name) + '</b><span>' + esc(b.blurb) + '</span><em><span>' + n + (n === 1 ? " COMMUNITY" : " COMMUNITIES") + '</span><span>SEE ON THE MAP →</span></em></button>';
  }).join("");
  var body = root.querySelector(".body");
  body.innerHTML = '<div class=bg>' + html + '</div>';
  body.addEventListener("click", function (e) { var b = e.target.closest("[data-b]"); if (b) window.dispatchEvent(new CustomEvent("nc:builder", { detail: b.getAttribute("data-b") })); });
}

function counts(d) {
  var v = { communities: d.list.length, builders: d.builders.length, soon: d.list.filter(function (c) { return c.soon; }).length };
  document.querySelectorAll("[data-nc-count]").forEach(function (el) { var k = el.getAttribute("data-nc-count"); if (v[k] != null) el.textContent = v[k]; });
}
function init() {
  var els = document.querySelectorAll("[data-nc]:not([data-nc-ready])");
  if (!els.length && !document.querySelector("[data-nc-count]")) return;
  addFonts();
  els.forEach(function (el) { el.setAttribute("data-nc-ready", "1"); shadow(el); var ep = endpointFor(el); if (ep) wake(ep); });
  load().then(function (d) {
    counts(d);
    els.forEach(function (el) {
      var m = el.getAttribute("data-nc"), root = el.shadowRoot;
      try { (m === "map" ? mapWidget : m === "coming" ? comingWidget : m === "builders" ? buildersWidget : function () { })(root, el, d); }
      catch (err) { console.error("new-construction widget", m, err); }
    });
  }).catch(function (err) {
    console.error("new-construction data", err);
    els.forEach(function (el) { el.shadowRoot.querySelector(".body").innerHTML = '<p style="font-size:15px">The community map is taking a moment. Call or text Chris at <a href="tel:' + TEL + '">' + PHONE + '</a> for the latest list.</p>'; });
  });
}
window.NC_INIT = init;
if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
setTimeout(init, 1500);
