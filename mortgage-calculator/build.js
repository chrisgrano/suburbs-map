// Builds dist/mortgage-calculator.js from source.html (the standalone page).
const fs = require('fs'), path = require('path');
const s = fs.readFileSync(path.join(__dirname, 'source.html'), 'utf8');
const font = s.match(/<link href="(https:\/\/fonts[^"]+)"/)[1];
let css = s.match(/<style>([\s\S]*?)<\/style>/)[1];
const html = s.slice(s.indexOf('</style>') + 8, s.indexOf('<script>'))
  .trim().replace(/<\/div>$/, '').trim();
const app = s.slice(s.indexOf('<script>') + 8, s.lastIndexOf('</script>'));
// Luxury Presence: go full width and keep the theme's heading/button styles out.
css += `
section:has(#cgm-root){padding:0!important;max-width:none!important;background:#F7F3EC!important;overflow-x:clip}
section:has(#cgm-root)>div,section:has(#cgm-root) [class*="container"]{max-width:none!important;padding-left:0!important;padding-right:0!important}
#cgm-root{width:100vw;margin-left:calc(50% - 50vw);text-align:left}
.cgm h1,.cgm h2{font-family:'Cormorant Garamond',serif!important;text-transform:none!important;letter-spacing:0!important}
.cgm header h1{color:#fff!important}
.cgm .cta h2{color:#fff!important}
.cgm header,.cgm .cta{text-align:center}
.cgm header{padding-top:104px}
.cgm p{margin-top:0}
.cgm .pills button{width:auto!important}
`;
const out = `window.CGM_INIT=function(){
var root=document.getElementById('cgm-root');
if(!root||root.firstChild)return;
var l=document.createElement('link');l.rel='stylesheet';l.href=${JSON.stringify(font)};document.head.appendChild(l);
root.innerHTML=${JSON.stringify(`<style>${css}</style><div class="cgm">${html}</div>`)};
${app}
};
window.CGM_INIT();
`;
fs.writeFileSync(path.join(__dirname, '..', 'dist', 'mortgage-calculator.js'), out);
