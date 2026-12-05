// One-off (Dec 2026): adds Crystal Lake, Woodstock, Elburn, Manhattan and Minooka.
// Outlines come from the Census-based outlines on chrisgrano.com's old Explore map,
// fitted onto this map's coordinates with a least-squares affine fit (median error 0.3 map units).
const fs=require("fs"),path=require("path");
const D=path.join(__dirname,"../src/data/");
const R=JSON.parse(fs.readFileSync(D+"regions.json")),G=JSON.parse(fs.readFileSync(D+"geo.json"));
const outlines=JSON.parse(fs.readFileSync(process.argv[2]));
const towns={
 "fox-valley":[
  {after:"Elgin",k:1,t:{n:"Crystal Lake",t:"McHenry County's biggest town, built around a spring-fed lake",p:"~$370K",
   h:"1920s to 1950s homes near downtown and the lake, 1970s to 1990s subdivisions, newer builds on the edges, plus townhomes.",
   s:"Crystal Lake District 47 for most of town. Crystal Lake Central, Crystal Lake South and Prairie Ridge high schools (District 155).",
   k:"Main Beach and West Beach on Crystal Lake, Veteran Acres and Sterne's Woods, the Prairie Trail.",
   e:"Downtown Crystal Lake around Williams Street, plus Route 14 shopping.",
   l:"The Raue Center for the Arts downtown.",
   m:"Union Pacific Northwest from Crystal Lake and Pingree Road, about 65 to 75 min."}},
  {after:"St. Charles",k:1,t:{n:"Woodstock",t:"Victorian square town and the McHenry County seat",p:"~$350K",
   h:"Victorian and early-1900s homes around the Square, mid-century ranches, and 1990s to 2000s subdivisions.",
   s:"Woodstock District 200, with Woodstock High School and Woodstock North High School.",
   k:"Emricson Park, Ryder's Woods, and Glacial Park a short drive north.",
   e:"Shops and restaurants on the historic Square.",
   l:"The Woodstock Opera House and the Square where Groundhog Day was filmed.",
   m:"Union Pacific Northwest, about 1 hr 30 min."}},
  {after:"North Aurora",k:2,t:{n:"Elburn",t:"Small-town Kane County at the end of the Metra line",p:"~$455K",
   a:"A small downtown on Main Street surrounded by newer subdivisions like Blackberry Creek and Elburn Station, with farmland on every side.",
   s:"Kaneland District 302. Kaneland High School in Maple Park.",
   m:"Union Pacific West, from the end of the line, about 1 hr 20 min."}}],
 "southwest":[
  {after:"Shorewood",k:2,t:{n:"Minooka",t:"Growing village where Grundy, Kendall and Will counties meet",p:"~$335K",
   a:"Mostly 1990s-and-newer subdivisions with a lot of house for the money, close to I-80 and I-55.",
   s:"Minooka District 201. Minooka Community High School (District 111).",
   m:"No station. Drive to Joliet for the Rock Island or Heritage Corridor lines."}},
  {after:"Minooka",k:2,t:{n:"Manhattan",t:"Fast-growing village south of New Lenox",p:"~$425K",
   a:"Newer subdivisions around a small village center, with bigger lots and open land nearby, including Midewin National Tallgrass Prairie.",
   s:"Manhattan District 114. Lincoln-Way West High School (District 210).",
   m:"SouthWest Service from Manhattan (limited trains), about 1 hr 15 min."}}]
};
const cen=pts=>{let A=0,cx=0,cy=0;for(let i=0;i<pts.length;i++){const[x0,y0]=pts[i],[x1,y1]=pts[(i+1)%pts.length];const f=x0*y1-x1*y0;A+=f;cx+=(x0+x1)*f;cy+=(y0+y1)*f;}A/=2;return[cx/6/A,cy/6/A];};
const f1=v=>Math.round(v*10)/10;
for(const rid in towns){
  const reg=R.find(r=>r.id===rid),g=G.regions[rid];
  for(const {after,k,t} of towns[rid]){
    if(reg.towns.some(x=>x.n===t.n))continue;
    reg.towns.splice(reg.towns.findIndex(x=>x.n===after)+1,0,t);
    const pts=outlines[t.n],[cx,cy]=cen(pts);
    g.towns.push({n:t.n,d:"M"+pts.map(p=>f1(p[0])+","+f1(p[1])).join(" ")+"Z",x:f1(cx),y:f1(cy),k});
    let [bx,by,bw,bh]=g.bbox;const xs=pts.map(p=>p[0]),ys=pts.map(p=>p[1]);
    const x0=Math.min(bx,...xs),y0=Math.min(by,...ys),x1=Math.max(bx+bw,...xs),y1=Math.max(by+bh,...ys);
    g.bbox=[f1(x0),f1(y0),f1(x1-x0),f1(y1-y0)];
  }
}
fs.writeFileSync(D+"regions.json",JSON.stringify(R));fs.writeFileSync(D+"geo.json",JSON.stringify(G));
console.log(R.map(r=>r.id+":"+r.towns.length).join(" "),G.regions["fox-valley"].bbox,G.regions.southwest.bbox);
