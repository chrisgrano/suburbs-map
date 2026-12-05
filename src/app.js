const COLORS={"north-shore":"#78a8c0","north":"#4b6fa0","northwest":"#937e58","fox-valley":"#6d8f6b","west":"#243c54","southwest":"#c8695f","south":"#4f7f8b"};
const LABELS=[["Homes","h"],["Schools","s"],["Parks","k"],["Eat & shop","e"],["Landmarks","l"],["Train","m"]];
const esc=s=>String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;");
const slug=s=>"t-"+s.toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/-$/,"");
const $=id=>ROOT.getElementById(id);
const GUIDES=BRAND.guides||null; // CGHS: only towns with a chrisgrano.com guide page open a card
const hasGuide=t=>!GUIDES||!!GUIDES[t.n];
const guideTowns=r=>r.towns.filter(hasGuide);
const regOf=id=>REGIONS.find(r=>r.id===id);
const short=p=>p.replace(/ (for|across).*/,"");
const state={region:null,town:null};
const svg=$("map");
const reduce=window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches;
let vb=[0,0,GEO.w,GEO.h],anim=0;

function buildMap(){
  let s='<defs><pattern id="trees" width="13" height="13" patternUnits="userSpaceOnUse"><rect width="13" height="13" fill="#2f5d46"/><path d="M3.5,2 L6,6.6 H1 Z M3.5,6.6 V8.4" fill="#5c9a70" stroke="#5c9a70" stroke-width=".7"/><path d="M10,7.6 L12.2,11.6 H7.8 Z M10,11.6 V13" fill="#4a8560" stroke="#4a8560" stroke-width=".7"/></pattern></defs>'+
    '<rect x="-3000" y="-3000" width="7000" height="7000" fill="var(--land)"/><path class="lakep" d="'+GEO.lake+'"/>';
  s+=GEO.counties.map(d=>'<path class="county" d="'+d+'"/>').join("");
  s+='<path class="chi" d="'+GEO.chicago+'"/>';
  REGIONS.forEach(r=>{
    const g=GEO.regions[r.id];
    s+='<g class="reg" data-id="'+r.id+'" style="--c:'+COLORS[r.id]+'">'+
      g.towns.map(t=>'<path class="town'+(hasGuide(t)?'':' noguide')+'" data-t="'+slug(t.n)+'" d="'+t.d+'"><title>'+esc(t.n)+'</title></path>').join("")+
'</g>';
  });
  s+='<g class="over">'+GEO.hw.map(h=>'<path class="hwc" d="'+h.d+'"/>').join("")+GEO.hw.map(h=>'<path class="hw" d="'+h.d+'"/>').join("")+
     GEO.rail.map(r=>'<path class="railc" d="'+r.d+'"/><path class="rail" d="'+r.d+'"/>').join("")+
     GEO.hw.filter(h=>h.x).map(h=>'<text class="hwl" x="'+h.x+'" y="'+h.y+'">'+h.n.replace("-"," ")+'</text>').join("")+
     GEO.air.map(a=>'<g class="air" data-x="'+a.x+'" data-y="'+a.y+'" transform="translate('+a.x+' '+a.y+')"><circle r="7"/><path d="M0,-4.6 V4.4 M-4.6,1.2 L0,-1.4 L4.6,1.2 M-2,4.6 L0,3.6 L2,4.6"/></g><text class="airl" data-y="'+a.y+'" x="'+a.x+'" y="'+(a.y+15)+'">'+esc(a.n)+'</text>').join("")+'</g>';
  REGIONS.forEach(r=>{const g=GEO.regions[r.id];
    s+='<g class="lab" data-id="'+r.id+'" style="--c:'+COLORS[r.id]+'">'+g.towns.map(t=>'<text class="tlabel'+(hasGuide(t)?'':' noguide')+'" data-k="'+t.k+'" data-t="'+slug(t.n)+'" x="'+t.x+'" y="'+t.y+'" dy=".35em">'+esc(t.n)+'</text>').join("")+'<text class="rlabel" x="'+g.cx+'" y="'+g.cy+'">'+esc(r.name)+'</text></g>';});
  s+='<text class="ctx city" x="'+GEO.chicagoPt[0]+'" y="'+GEO.chicagoPt[1]+'">Chicago</text><text class="ctx lake" x="566" y="330">Lake Michigan</text>';
  svg.innerHTML=s;
  svg.setAttribute("viewBox",vb.join(" "));
}
function fit(b){ // expand a box to the svg element's aspect ratio, with padding
  const r=svg.getBoundingClientRect(),ar=(r.width||600)/(r.height||706);
  let [x,y,w,h]=b;const pad=Math.max(w,h)*(state.region?0.05:0.01);x-=pad;y-=pad;w+=2*pad;h+=2*pad;
  if(w/h<ar){const nw=h*ar;x-=(nw-w)/2;w=nw;}else{const nh=w/ar;y-=(nh-h)/2;h=nh;}
  return [x,y,w,h];
}
function sizeText(v){
  const px=(svg.getBoundingClientRect().width||600)/v[2]; // screen px per map unit
  const set=(sel,target,halo)=>svg.querySelectorAll(sel).forEach(t=>{t.style.fontSize=(target/px)+"px";t.style.strokeWidth=(halo/px)+"px";});
  set(".rlabel",state.region?11:14,4);set(".hwl",8.5,3);set(".airl",10,3);svg.querySelectorAll(".air").forEach(g=>g.setAttribute("transform","translate("+g.dataset.x+" "+g.dataset.y+") scale("+(1.35/px)+")"));svg.querySelectorAll(".airl").forEach(l=>l.setAttribute("y",+l.dataset.y+21/px));set(".tlabel",11.5,3.5);set(".ctx",11,0);
  return px;
}
function zoomLevel(){return 300/vb[2];} // same label detail at the same zoom, whichever region you're in
function declutter(px){ // well-known towns first; smaller ones appear as you zoom in; never let two labels collide
  const z=zoomLevel(),tier=z>=2.3?3:z>=1.5?2:1,placed=[],pad=2/px;
  const rank=el=>el.classList.contains("sel")?0:el.parentNode.classList.contains("active")?1:2;
  const els=[...svg.querySelectorAll(".lab .tlabel")].sort((a,b)=>rank(a)-rank(b));
  els.forEach(el=>{
    const sel=el.classList.contains("sel");
    if(!sel&&+el.dataset.k>tier){el.style.display="none";return;}
    el.style.display="block";const b=el.getBBox();
    const off=b.x>vb[0]+vb[2]||b.x+b.width<vb[0]||b.y>vb[1]+vb[3]||b.y+b.height<vb[1];
    const hit=placed.some(p=>b.x-pad<p.x+p.width&&p.x-pad<b.x+b.width&&b.y-pad<p.y+p.height&&p.y-pad<b.y+b.height);
    if(off||(hit&&!sel))el.style.display="none";else placed.push(b);
  });
}
function zoomTo(target){
  cancelAnimationFrame(anim);
  const from=vb.slice(),t0=performance.now(),dur=reduce?0:520;
  const done=()=>{vb=target;svg.setAttribute("viewBox",vb.join(" "));const px=sizeText(vb);if(state.region)declutter(px);};
  if(!dur||from.every((v,i)=>Math.abs(v-target[i])<.5)){done();return;}
  const step=now=>{
    let p=Math.min(1,(now-t0)/dur);p=p<.5?2*p*p:1-Math.pow(-2*p+2,2)/2;
    const cur=from.map((v,i)=>v+(target[i]-v)*p);svg.setAttribute("viewBox",cur.join(" "));sizeText(cur);
    if(p<1)anim=requestAnimationFrame(step);else done();
  };
  anim=requestAnimationFrame(step);
}
function focusBox(){return state.region?GEO.regions[state.region].bbox:[0,0,GEO.w,GEO.h];}
let shownRegion,shownTown;
function setView(v){ // manual pan and zoom anywhere on the map
  const base=fit([0,0,GEO.w,GEO.h]),ar=v[3]/v[2];
  let w=Math.max(base[2]/30,Math.min(base[2],v[2])),h=w*ar,cx=v[0]+v[2]/2,cy=v[1]+v[3]/2;
  cx=Math.max(base[0]+w*.3,Math.min(base[0]+base[2]-w*.3,cx));cy=Math.max(base[1]+h*.3,Math.min(base[1]+base[3]-h*.3,cy));
  cancelAnimationFrame(anim);vb=[cx-w/2,cy-h/2,w,h];svg.setAttribute("viewBox",vb.join(" "));declutter(sizeText(vb));
}
function zoomBy(f,sx,sy){ // f>1 zooms in; sx,sy = screen point to hold still (defaults to the centre)
  if(!state.region)return;
  const r=svg.getBoundingClientRect(),fx=sx==null?.5:(sx-r.left)/r.width,fy=sy==null?.5:(sy-r.top)/r.height;
  const base=fit([0,0,GEO.w,GEO.h]),w=Math.max(base[2]/30,Math.min(base[2],vb[2]/f)),h=w*vb[3]/vb[2],mx=vb[0]+fx*vb[2],my=vb[1]+fy*vb[3];
  setView([mx-fx*w,my-fy*h,w,h]);
}
function renderMap(){
  svg.classList.toggle("zoomed",!!state.region);
  svg.querySelectorAll(".reg,.lab").forEach(g=>g.classList.toggle("active",g.dataset.id===state.region));
  svg.querySelectorAll(".town,.tlabel").forEach(p=>p.classList.toggle("sel",!!state.town&&p.dataset.t===state.town));svg.querySelectorAll(".tlabel").forEach(t=>t.style.display="");
  const act=svg.querySelector(".reg.active");if(act)svg.appendChild(act),svg.appendChild(svg.querySelector(".over")),svg.querySelectorAll(".lab").forEach(l=>svg.appendChild(l)),svg.appendChild(svg.querySelector(".lab.active")),svg.appendChild(svg.querySelector(".ctx.city")),svg.appendChild(svg.querySelector(".ctx.lake"));
  $("mapback").hidden=!state.region;$("zoomctl").hidden=!state.region;$("legend").classList.toggle("z",!!state.region);
  $("maphint").textContent=state.region?"Drag to move, pinch or scroll to zoom":"Tap a region to zoom in";
  if(shownRegion!==state.region||(state.town&&shownTown!==state.town)){shownRegion=state.region;shownTown=state.town;zoomTo(fit(focusBox()));return;} // a new region or town: frame its whole region
  const el=state.town&&svg.querySelector('.town[data-t="'+state.town+'"]');
  if(el){const b=el.getBBox(),cx=b.x+b.width/2,cy=b.y+b.height/2; // bring a town picked from the list into view
    if(cx<vb[0]||cx>vb[0]+vb[2]||cy<vb[1]||cy>vb[1]+vb[3]){zoomTo([cx-vb[2]/2,cy-vb[3]/2,vb[2],vb[3]]);return;}}
  declutter(sizeText(vb));
}
function renderPanel(){
  ROOT.querySelectorAll(".tab").forEach(t=>t.setAttribute("aria-selected",String(t.dataset.id===(state.region||"all"))));
  if(!state.region){
    $("phead").innerHTML="";
    $("plist").innerHTML='<h3>Seven regions</h3><ul class="rows">'+REGIONS.map(r=>'<li><button class="row" data-region="'+r.id+'" style="--c:'+COLORS[r.id]+'"><span class="dot"></span><span class="nm">'+esc(r.label)+'<small>'+esc(r.intro.split(". ")[0])+'.</small></span><span class="val">'+guideTowns(r).length+' towns</span></button></li>').join("")+'</ul>';
    return;
  }
  const r=regOf(state.region);
  $("phead").innerHTML='<button class="backlink" data-region="all">&larr; All regions</button><p class="eyebrow">Region '+(REGIONS.indexOf(r)+1)+' of 7</p><h2>'+esc(r.label)+'</h2><p class="lede">'+esc(r.intro)+'</p>';
  $("plist").innerHTML='<h3>'+guideTowns(r).length+(GUIDES?' town guides':' towns')+' and typical house price</h3><ul class="rows towns">'+guideTowns(r).map(t=>'<li><button class="row'+(slug(t.n)===state.town?" on":"")+'" data-town="'+slug(t.n)+'"><span class="nm">'+esc(t.n)+'</span><span class="val">'+esc(short(t.p))+'</span></button></li>').join("")+'</ul>';
}
function renderDetail(){
  const el=$("detail");
  if(!state.region){el.innerHTML="";return;}
  const r=regOf(state.region),list=guideTowns(r),i=list.findIndex(t=>slug(t.n)===state.town);
  if(i<0){el.innerHTML='<p class="hint">Choose a town on the map or from the list to see what homes cost, which schools serve it and how the train works. The larger towns also cover home ages, parks, places to eat and shop, and landmarks.</p>';return;}
  const t=list[i],prev=list[(i+list.length-1)%list.length],next=list[(i+1)%list.length];
  const guide=GUIDES&&GUIDES[t.n];
  const ph=PHOTOS[slug(t.n)];
  el.innerHTML='<article class="card">'+(ph?'<figure class="photo"><img loading="lazy" src="https://cdn.lofty.com/image/fs/web/'+LOFTY[slug(t.n)]+'.jpeg" alt="'+esc(t.n)+', Illinois">'+(ph.u?'<figcaption>Photo: '+esc(ph.a||"Unknown author")+', <a href="'+esc(ph.u)+'" rel="noopener">'+esc(ph.l)+', via Wikimedia Commons</a></figcaption>':'')+'</figure>':'')+'<header><div><p class="eyebrow">'+esc(r.label)+'</p>'+(guide?'<h2><a href="'+esc(guide)+'">'+esc(t.n)+'</a></h2>':'<h2>'+esc(t.n)+'</h2>')+'<p class="tag">'+esc(t.t)+'</p></div><div class="price"><b>'+esc(short(t.p))+'</b><span>'+(/ (for|across) /.test(t.p)?esc(t.p.replace(/^.*? (for|across) /,"$1 ")):"typical house")+(t.x?", estimate":"")+'</span></div></header>'+
    (t.r?'<p class="range"><b>Typical range</b> '+esc(t.r)+'</p>':'')+'<dl'+(t.a?' class="short"':'')+'>'+(t.a?[["About","a"],["Schools","s"],["Train","m"]]:LABELS).map(([lab,key])=>'<div><dt>'+lab+'</dt><dd>'+esc(t[key])+'</dd></div>').join("")+'</dl>'+
    (guide?'<a class="guidecta" href="'+esc(guide)+'">Read the full '+esc(t.n)+' guide <span aria-hidden="true">&rarr;</span></a>':'')+
    '<div class="pager"><button data-town="'+slug(prev.n)+'">&larr; '+esc(prev.n)+'</button><button data-town="'+slug(next.n)+'">'+esc(next.n)+' &rarr;</button></div></article>';
}
function setHash(){
  const h=state.town||state.region||"";
  
}
function siteHeaderH(){
  let m=0;
  for(const el of document.querySelectorAll("body *")){
    if(el===HOST||HOST.contains(el))continue;
    const cs=getComputedStyle(el);
    if(cs.position!=="fixed"&&cs.position!=="sticky")continue;
    if(cs.display==="none"||cs.visibility==="hidden")continue;
    const r=el.getBoundingClientRect();
    if(r.top<=2&&r.bottom>m&&r.height>0&&r.height<innerHeight/2&&r.width>innerWidth/2)m=r.bottom;
  }
  return m;
}
function go(region,town,opts){
  opts=opts||{};
  state.region=region&&region!=="all"?region:null;state.town=state.region?town||null:null;
  renderPanel();renderDetail();renderMap();if(!opts.keepHash)setHash();
  if(opts.reveal&&state.town){
    const c=$("detail"),r=c.getBoundingClientRect(),bar=siteHeaderH()+ROOT.querySelector(".tabsbar").offsetHeight+12;
    if(r.top<bar||r.bottom>innerHeight){
      const top=r.top-bar,fitAll=r.bottom-innerHeight+16;
      window.scrollBy({top:r.height+bar+16<=innerHeight?Math.min(top,Math.max(fitAll,0))||fitAll:top,behavior:reduce?"auto":"smooth"});
    }
  }
}
function fromHash(){
  const h=location.hash.slice(1);
  if(regOf(h))return go(h,null,{keepHash:true});
  for(const r of REGIONS)if(guideTowns(r).some(t=>slug(t.n)===h))return go(r.id,h,{keepHash:true});
  go(null,null,{keepHash:true});
}
ROOT.addEventListener("click",e=>{
  const b=e.target.closest("[data-region],[data-town],#mapback,.tab");
  if(b){
    if(b.id==="mapback")return go(null);
    if(b.classList.contains("tab"))return go(b.dataset.id);
    if(b.dataset.town)return go(state.region,b.dataset.town,{reveal:true});
    return go(b.dataset.region);
  }
  const zb=e.target.closest("#zoomctl button");
  if(zb)return zoomBy(zb.dataset.z==="in"?1.6:1/1.6);
  const g=e.target.closest("#map .reg");
  if(!g||dragged)return;
  const town=e.target.closest(".town");
  if(town&&town.classList.contains("noguide")&&g.dataset.id===state.region)return;
  if(g.dataset.id===state.region){if(town)go(state.region,town.dataset.t,{reveal:true});}
  else go(g.dataset.id);
});

// drag to pan, pinch or wheel to zoom (only once a region is open)
const ptrs=new Map();let dragged=false,pinch=0;
svg.addEventListener("pointerdown",e=>{if(!state.region)return;ptrs.set(e.pointerId,{x:e.clientX,y:e.clientY,x0:e.clientX,y0:e.clientY});if(ptrs.size===1)dragged=false;pinch=0;});
svg.addEventListener("pointermove",e=>{
  const p=ptrs.get(e.pointerId);if(!p||!state.region)return;
  const r=svg.getBoundingClientRect(),k=vb[2]/r.width;
  if(ptrs.size===1){
    if(!dragged&&Math.hypot(e.clientX-p.x0,e.clientY-p.y0)<6)return;
    if(!dragged){dragged=true;try{svg.setPointerCapture(e.pointerId);}catch(_){}}
    setView([vb[0]-(e.clientX-p.x)*k,vb[1]-(e.clientY-p.y)*k,vb[2],vb[3]]);p.x=e.clientX;p.y=e.clientY;
  }else if(ptrs.size===2){
    p.x=e.clientX;p.y=e.clientY;const [a,b]=[...ptrs.values()],d=Math.hypot(a.x-b.x,a.y-b.y);
    if(pinch&&d>0)zoomBy(d/pinch,(a.x+b.x)/2,(a.y+b.y)/2);pinch=d;dragged=true;
  }
});
const endPtr=e=>{ptrs.delete(e.pointerId);pinch=0;if(dragged)setTimeout(()=>{dragged=false;},0);};
svg.addEventListener("pointerup",endPtr);svg.addEventListener("pointercancel",endPtr);svg.addEventListener("pointerleave",e=>{if(e.pointerType==="mouse")endPtr(e);});
svg.addEventListener("wheel",e=>{if(!state.region)return;e.preventDefault();zoomBy(Math.exp(-e.deltaY*0.0022),e.clientX,e.clientY);},{passive:false});
let rz=0;window.addEventListener("resize",()=>{clearTimeout(rz);rz=setTimeout(()=>{vb=fit(focusBox());svg.setAttribute("viewBox",vb.join(" "));const px=sizeText(vb);if(state.region)declutter(px);},150);});
$("tabs").innerHTML='<button class="tab" role="tab" data-id="all">All regions</button>'+REGIONS.map(r=>'<button class="tab" role="tab" data-id="'+r.id+'">'+r.name+'</button>').join("");
buildMap();fromHash();

