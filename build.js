// Builds dist/suburbs-map.js: one file both websites load.
//   node build.js
// Embed on a page:
//   <div data-suburbs-map data-brand="cghs"></div>          (or data-brand="shcl")
//   <script src="https://cdn.jsdelivr.net/gh/chrisgrano/suburbs-map@main/dist/suburbs-map.js"></script>
//   Add data-map-only to show just the tabs, map and region list (no notes, call box or fine print).
// The old Sweet Home Chicagoland host <div id="cghs-suburbs-guide"> also works (defaults to the SHCL look).
const fs = require("fs"), path = require("path");
const S = p => fs.readFileSync(path.join(__dirname, "src", p), "utf8");
const J = p => JSON.stringify(JSON.parse(S(p)));

const base = S("base.css");
const BRANDS = {
  shcl: {
    fonts: "https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,600;12..96,700;12..96,800&family=Inter:wght@400;500;600;700&display=swap",
    docFonts: "https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@500;600&family=Lobster&family=Montserrat:wght@500;600;700&family=Open+Sans:wght@400;600&display=swap",
    css: base + "\n" + S("themes/shcl.css"),
    pill: { fill: "#C8102E", shadow: "rgba(19,35,63,.35)" },
    contact: {
      contactTitle: "Moving to the Chicago area?",
      contactText: "Let a true insider walk you through how to decide which suburb is best for you.",
      tel: "+16308645554", telLabel: "630-864-5554",
      telSub: "Call or Text to connect with a member of our team"
    },
    guides: null
  },
  cghs: {
    fonts: "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@500;600;700&family=Montserrat:wght@500;600;700&family=Open+Sans:wght@400;600&display=swap",
    docFonts: null,
    css: base + "\n" + S("themes/cghs.css"),
    pill: { fill: "#8A6A35", shadow: "rgba(30,42,51,.35)" },
    contact: {
      contactTitle: "Not sure which suburb fits?",
      contactText: "Tell me your commute, budget and school priorities, and I'll point you to the few towns worth touring first.",
      tel: "+16308646449", telLabel: "(630) 864-6449",
      telSub: "Call or text Chris"
    },
    guides: JSON.parse(S("brands/cghs-guides.json"))
  }
};

const app = S("app.js");
const out = `/*! suburbs-map: shared Chicagoland suburbs map (Sweet Home Chicagoland + CG Home Specialists).
   Source: github.com/chrisgrano/suburbs-map. Built ${new Date().toISOString().slice(0, 10)}. Edit src/, then run node build.js. */
(function(){
"use strict";
var REGIONS=${J("data/regions.json")};
var PHOTOS=${J("data/photos.json")};
var LOFTY=${J("data/lofty.json")};
var GEO=${J("data/geo.json")};
var BRANDS=${JSON.stringify(BRANDS)};
var TEMPLATE=${JSON.stringify(S("template.html"))};

function addFonts(href,key){
  if(!href||document.querySelector('link[data-sm-fonts="'+key+'"]'))return;
  var l=document.createElement("link");l.rel="stylesheet";l.href=href;l.setAttribute("data-sm-fonts",key);document.head.appendChild(l);
}
function fill(t,o){return t.replace(/\\{\\{(\\w+)\\}\\}/g,function(_,k){return String(o[k]==null?"":o[k]).replace(/&/g,"&amp;").replace(/</g,"&lt;");});}

// keeps the region tabs just under a fixed site header
function stickyTabs(HOST){
  function f(){var bar=HOST.shadowRoot&&HOST.shadowRoot.querySelector(".tabsbar");if(!bar)return;var h=0;
    document.querySelectorAll("header,.header,[class*=header]").forEach(function(el){var cs=getComputedStyle(el),r=el.getBoundingClientRect();if((cs.position==="fixed"||cs.position==="sticky")&&r.top<=1&&r.height<260){h=Math.max(h,r.bottom);}});
    bar.style.top=Math.max(0,Math.round(h))+"px";}
  window.addEventListener("scroll",f,{passive:true});window.addEventListener("resize",f);setTimeout(f,400);setTimeout(f,1500);setTimeout(f,4000);
}

// pill backgrounds behind the region names on the overview map
function regionPills(ROOT,pill){
  var m=ROOT.getElementById("map");if(!m||!m.querySelector(".rlabel"))return setTimeout(function(){regionPills(ROOT,pill);},300);
  if(m.dataset.pills)return;m.dataset.pills="1";
  var st=document.createElement("style");
  st.textContent="#map .rlabel{fill:#fff!important;stroke:none!important;font-weight:700!important;letter-spacing:.01em}#map .rpill{fill:"+pill.fill+";filter:drop-shadow(0 2px 3px "+pill.shadow+");pointer-events:none}#map.zoomed .rpill{display:none}";
  ROOT.appendChild(st);
  function pills(){
    m.querySelectorAll(".rpill").forEach(function(p){p.remove();});
    m.querySelectorAll(".rlabel").forEach(function(t){
      if(getComputedStyle(t).display==="none")return;
      var b=t.getBBox();if(!b.width)return;
      var px=b.height*.5,py=b.height*.16,r=document.createElementNS("http://www.w3.org/2000/svg","rect");
      r.setAttribute("class","rpill");r.setAttribute("x",b.x-px);r.setAttribute("y",b.y-py);
      r.setAttribute("width",b.width+px*2);r.setAttribute("height",b.height+py*2);r.setAttribute("rx",(b.height+py*2)/2);
      t.parentNode.insertBefore(r,t);
    });
  }
  pills();
  var tm;function later(){clearTimeout(tm);tm=setTimeout(pills,150);}
  new MutationObserver(function(ms){for(var i=0;i<ms.length;i++){var c=ms[i].target.getAttribute&&ms[i].target.getAttribute("class")||"";if(c.indexOf("rpill")<0){later();return;}}})
    .observe(m,{attributes:true,attributeFilter:["class","style","viewBox"],subtree:true});
  window.addEventListener("resize",later);
}

// optional: data-notes-after="<css selector>" moves the "Four things newcomers ask about" notes and the
// call box out of the map and places them right after that element on the page
function moveNotes(ROOT,sel,BRAND){
  var notes=ROOT.querySelector(".notes");if(!notes)return;
  var tries=0;
  (function place(){
    var tgt=document.querySelector(sel);
    if(!tgt){if(++tries<80)setTimeout(place,100);return;}
    if(tgt.nextElementSibling&&tgt.nextElementSibling.hasAttribute("data-suburbs-map-notes"))return;
    var h=document.createElement("div");h.setAttribute("data-suburbs-map-notes","");h.style.display="block";
    tgt.parentNode.insertBefore(h,tgt.nextSibling);
    var sr=h.attachShadow({mode:"open"});
    sr.innerHTML="<style>@import url(\\""+BRAND.fonts+"\\");\\n"+BRAND.css+"\\n:host{padding:8px 0 72px}.notes{padding-top:56px}</style><main class=\\"wrap\\">"+notes.outerHTML+"</main>";
    notes.remove();
  })();
}

function mount(HOST){
if(HOST.shadowRoot)return;
var brandKey=(HOST.getAttribute("data-brand")||"shcl").toLowerCase();
var BRAND=BRANDS[brandKey]||BRANDS.shcl;
addFonts(BRAND.docFonts,brandKey+"-doc");addFonts(BRAND.fonts,brandKey);
var ROOT=HOST.attachShadow({mode:"open"});
ROOT.innerHTML="<style>@import url(\\""+BRAND.fonts+"\\");\\n"+BRAND.css+"</style>"+fill(TEMPLATE,BRAND.contact);
HOST.setAttribute("data-brand-active",brandKey);
${app}
regionPills(ROOT,BRAND.pill);
stickyTabs(HOST);
// optional: data-map-only leaves off the newcomer notes, the call box and the "About the numbers" fine print
if(HOST.hasAttribute("data-map-only")){var n=ROOT.querySelector(".notes"),f=ROOT.querySelector("footer");if(n)n.remove();if(f)f.remove();ROOT.appendChild(Object.assign(document.createElement("style"),{textContent:"main.wrap{padding-bottom:8px}"}));}
else if(HOST.getAttribute("data-notes-after"))moveNotes(ROOT,HOST.getAttribute("data-notes-after"),BRAND);
}

function boot(){document.querySelectorAll("#cghs-suburbs-guide,[data-suburbs-map]").forEach(function(h){try{mount(h);}catch(e){console.error("suburbs-map",e);}});}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",boot);else boot();
})();
`;
fs.mkdirSync(path.join(__dirname, "dist"), { recursive: true });
fs.writeFileSync(path.join(__dirname, "dist/suburbs-map.js"), out);
console.log("dist/suburbs-map.js", (out.length / 1024).toFixed(0) + " KB");
