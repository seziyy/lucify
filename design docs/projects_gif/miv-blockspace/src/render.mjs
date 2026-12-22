import {chromium} from '/Users/omerburaksal/Desktop/demonstra/node_modules/playwright/index.mjs';
import fs from 'fs';
const out=process.argv[2];fs.mkdirSync(out,{recursive:true});
const b=await chromium.launch({executablePath:'/Users/omerburaksal/Library/Caches/ms-playwright/chromium_headless_shell-1260/chrome-headless-shell-mac-arm64/chrome-headless-shell'});
const p=await b.newPage({viewport:{width:960,height:540}});
await p.goto('file://'+process.cwd()+'/anim.html');await p.evaluate(()=>document.fonts.ready);
const FPS=12,T=10.5;let bad=0;
for(let i=0;i<FPS*T;i++){const t=i/FPS;
 await p.evaluate(t=>render(t),t);
 const o=await p.evaluate(()=>[...document.querySelectorAll('.t')].filter(e=>{const r=e.getBoundingClientRect();const op=+e.style.opacity;return op>0.5&&(r.left<0||r.right>960||r.bottom>540)}).map(e=>e.textContent));
 if(o.length){bad++;console.log('overflow',t.toFixed(2),o.join('|'))}
 await p.screenshot({path:`${out}/f${String(i).padStart(3,'0')}.png`})}
await b.close();console.log('done, overflow frames',bad);
