import {chromium} from '/Users/omerburaksal/Desktop/demonstra/node_modules/playwright/index.mjs';
import fs from 'fs';
const out=process.argv[2];fs.mkdirSync(out,{recursive:true});
const b=await chromium.launch({executablePath:'/Users/omerburaksal/Library/Caches/ms-playwright/chromium_headless_shell-1260/chrome-headless-shell-mac-arm64/chrome-headless-shell'});
const p=await b.newPage({viewport:{width:960,height:540}});
await p.goto('file://'+process.cwd()+'/anim.html');await p.evaluate(()=>document.fonts.ready);
const FPS=12,T=16.2;
const N=Math.round(FPS*T);for(let i=0;i<=N;i++){await p.evaluate(t=>render(t),i==N?T:i/FPS);await p.screenshot({path:`${out}/f${String(i).padStart(3,'0')}.png`})}
await b.close();
