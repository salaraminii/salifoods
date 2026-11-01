/**
 * Original illustrated fruit cross-sections (no photos). Each fruit is drawn in a 100×100 box
 * centred on (0,0) from -50 to 50, so it can be placed with a transform.
 * Palette: rind and flesh colours of the real fruit, with a thin gold engraving line.
 */
import type {ReactNode} from 'react';

const ink='#2a251e', gold='#b08744';

function Seeds({n,r,rx=1.6,ry=3.2,fill,offset=0}:{n:number;r:number;rx?:number;ry?:number;fill:string;offset?:number}){
 return <>{Array.from({length:n},(_,i)=>{const a=(i/n)*360+offset;return <ellipse key={i} cx={0} cy={-r} rx={rx} ry={ry} fill={fill} transform={`rotate(${a})`}/>;})}</>;
}

export const fruits:Record<string,{label:string;draw:()=>ReactNode}>={
 orange:{label:'orange slice',draw:()=><g>
  <circle r="46" fill="#d8641f"/><circle r="42" fill="#f4e6c4"/><circle r="38.5" fill="#f19a35"/>
  {Array.from({length:11},(_,i)=><path key={i} d="M0 -3 L-6.6 -35 Q0 -38 6.6 -35 Z" fill="#f7b552" transform={`rotate(${i*360/11})`}/>)}
  {Array.from({length:11},(_,i)=><line key={i} x1="0" y1="-3" x2="0" y2="-38" stroke="#f4e6c4" strokeWidth="1.6" transform={`rotate(${i*360/11+16.4})`}/>)}
  <circle r="4.5" fill="#f4e6c4"/>
  <circle r="46" fill="none" stroke={gold} strokeWidth=".8" strokeDasharray="1.5 3"/>
 </g>},
 fig:{label:'fig half',draw:()=><g>
  <path d="M0 -46 C9 -46 11 -36 16 -28 C30 -16 38 -2 38 14 C38 34 22 47 0 47 C-22 47 -38 34 -38 14 C-38 -2 -30 -16 -16 -28 C-11 -36 -9 -46 0 -46Z" fill="#6b4f39"/>
  <path d="M0 -38 C6 -37 8 -30 12 -24 C25 -13 32 0 32 14 C32 30 18 41 0 41 C-18 41 -32 30 -32 14 C-32 0 -25 -13 -12 -24 C-8 -30 -6 -37 0 -38Z" fill="#efe1b7"/>
  <path d="M0 -30 C5 -26 8 -20 14 -14 C22 -5 26 4 26 14 C26 27 15 35 0 35 C-15 35 -26 27 -26 14 C-26 4 -22 -5 -14 -14 C-8 -20 -5 -26 0 -30Z" fill="#b53246"/>
  {Array.from({length:46},(_,i)=>{const a=i*2.4,rr=4+(i%9)*2.3;return <ellipse key={i} cx={Math.cos(a)*rr*0.9} cy={14+Math.sin(a)*rr*0.95} rx="1.1" ry="1.9" fill="#f3d3a1" transform={`rotate(${(a*57)%180} ${Math.cos(a)*rr*0.9} ${14+Math.sin(a)*rr*0.95})`}/>;})}
  <path d="M0 -46 L0 -54" stroke="#6b4f39" strokeWidth="3" strokeLinecap="round"/>
 </g>},
 apple:{label:'apple ring',draw:()=><g>
  <circle r="45" fill="#a8322b"/><circle r="42.5" fill="#f2dca6"/>
  <circle r="42.5" fill="none" stroke="#e9c987" strokeWidth="5" strokeDasharray="2 5"/>
  <circle r="15" fill="#f4eee3"/><circle r="15" fill="none" stroke="#d9b56f" strokeWidth="2"/>
  {[0,72,144,216,288].map(a=><path key={a} d="M0 -17 Q3 -22 0 -26 Q-3 -22 0 -17Z" fill="#7a4a24" transform={`rotate(${a})`}/>)}
  <circle r="45" fill="none" stroke={gold} strokeWidth=".8"/>
 </g>},
 date:{label:'date',draw:()=><g transform="rotate(-28)">
  <ellipse rx="22" ry="45" fill="#4f2a1c"/>
  <ellipse rx="18" ry="41" fill="#6e3b24"/>
  {[-30,-18,-6,6,18,30].map((y,i)=><path key={y} d={`M${-15+(i%2)*3} ${y} Q0 ${y+(i%2?5:-5)} ${15-(i%2)*3} ${y}`} stroke="#3c1f15" strokeWidth="1.4" fill="none" strokeLinecap="round"/>)}
  <path d="M-4 -40 Q-10 -10 -6 30" stroke="#a46a43" strokeWidth="2.4" fill="none" strokeLinecap="round" opacity=".7"/>
  <ellipse cy="-44" rx="6" ry="3" fill="#c9a061"/>
 </g>},
 strawberry:{label:'strawberry half',draw:()=><g>
  <path d="M0 46 C-26 34 -42 10 -40 -12 C-38 -32 -20 -40 0 -36 C20 -40 38 -32 40 -12 C42 10 26 34 0 46Z" fill="#c42c3a"/>
  <path d="M0 38 C-20 28 -33 9 -32 -10 C-31 -26 -16 -32 0 -28 C16 -32 31 -26 32 -10 C33 9 20 28 0 38Z" fill="#ef8f8a"/>
  <path d="M0 28 C-9 18 -14 6 -12 -8 C-10 -20 -4 -24 0 -24 C4 -24 10 -20 12 -8 C14 6 9 18 0 28Z" fill="#fbe0d6"/>
  {Array.from({length:14},(_,i)=>{const a=(i/14)*Math.PI*2;return <ellipse key={i} cx={Math.cos(a)*27} cy={Math.sin(a)*27+2} rx="1.2" ry="2.2" fill="#fff3ea" transform={`rotate(${a*57.3+90} ${Math.cos(a)*27} ${Math.sin(a)*27+2})`}/>;})}
  <path d="M-22 -38 Q-8 -30 0 -40 Q8 -30 22 -38 Q12 -46 0 -44 Q-12 -46 -22 -38Z" fill="#3f6b3a"/>
 </g>},
 mango:{label:'mango strip',draw:()=><g transform="rotate(-24)">
  <path d="M-12 -46 C8 -42 16 -18 14 4 C12 26 4 42 -6 47 C-14 34 -16 14 -16 -4 C-16 -22 -18 -38 -12 -46Z" fill="#e88d12"/>
  <path d="M-9 -40 C6 -36 10 -16 9 4 C8 22 2 36 -5 41 C-10 30 -11 12 -11 -4 C-11 -20 -13 -34 -9 -40Z" fill="#f7b334"/>
  {[-28,-16,-4,8,20,32].map(y=><path key={y} d={`M-10 ${y} Q-2 ${y-3} 9 ${y-6}`} stroke="#fcd27a" strokeWidth="1.3" fill="none"/>)}
 </g>},
 mulberry:{label:'white mulberry',draw:()=><g transform="rotate(-18)">
  <path d="M0 -40 C14 -40 20 -24 20 -6 C20 16 12 38 0 44 C-12 38 -20 16 -20 -6 C-20 -24 -14 -40 0 -40Z" fill="#b8925c"/>
  {Array.from({length:7},(_,row)=>{const y=-32+row*11,w=[10,15,17,17,15,12,7][row],n=[2,3,4,4,3,3,2][row];return Array.from({length:n},(_,k)=>{const x=n===1?0:-w+k*(2*w/(n-1));return <g key={`${row}-${k}`}><circle cx={x} cy={y+(k%2)*2} r="6.2" fill="#d8b98a"/><circle cx={x-1.6} cy={y-1.8+(k%2)*2} r="2.6" fill="#f0dcb4"/></g>;});})}
  <path d="M0 -40 Q3 -50 10 -56" stroke="#6b7a3e" strokeWidth="3" fill="none" strokeLinecap="round"/>
 </g>},
 coconut:{label:'coconut ring',draw:()=><g>
  <circle r="45" fill="#5c3b22"/><circle r="40" fill="#fbf6ea"/>
  <circle r="20" fill="#f4eee3"/><circle r="20" fill="none" stroke="#e6dcc6" strokeWidth="3"/>
  <circle r="31" fill="none" stroke="#efe6d3" strokeWidth="1.2" strokeDasharray="3 4"/>
  <circle r="45" fill="none" stroke="#3f2816" strokeWidth="2" strokeDasharray="1 3"/>
 </g>},
 banana:{label:'banana slice',draw:()=><g>
  <circle r="44" fill="#d9b25c"/><circle r="40" fill="#f6e4a8"/>
  <circle r="40" fill="none" stroke="#ecd38b" strokeWidth="3" strokeDasharray="1 4"/>
  {[0,120,240].map(a=><path key={a} d="M0 0 L0 -13" stroke="#b08a3e" strokeWidth="2.4" strokeLinecap="round" transform={`rotate(${a})`}/>)}
  <Seeds n={9} r={20} rx={1.4} ry={2.4} fill="#7a5a2a"/>
 </g>},
 persimmon:{label:'persimmon slice',draw:()=><g>
  <circle r="45" fill="#cf5a1c"/><circle r="41" fill="#f08a2b"/>
  {Array.from({length:8},(_,i)=><path key={i} d="M0 0 C6 -10 6 -24 0 -30 C-6 -24 -6 -10 0 0Z" fill="#f9c46b" transform={`rotate(${i*45})`}/>)}
  <circle r="4" fill="#cf5a1c"/>
 </g>},
 pear:{label:'pear slice',draw:()=><g>
  <path d="M0 -46 C10 -46 14 -34 16 -24 C30 -16 40 0 40 16 C40 36 22 47 0 47 C-22 47 -40 36 -40 16 C-40 0 -30 -16 -16 -24 C-14 -34 -10 -46 0 -46Z" fill="#c69a3b"/>
  <path d="M0 -40 C7 -40 10 -30 12 -21 C25 -13 34 1 34 16 C34 32 19 41 0 41 C-19 41 -34 32 -34 16 C-34 1 -25 -13 -12 -21 C-10 -30 -7 -40 0 -40Z" fill="#f6ebc6"/>
  <path d="M0 2 C8 6 10 16 6 24 C3 28 -3 28 -6 24 C-10 16 -8 6 0 2Z" fill="#eed9a3"/>
  <ellipse cx="-3" cy="15" rx="1.8" ry="3.8" fill="#4a2e1a" transform="rotate(14 -3 15)"/><ellipse cx="3" cy="15" rx="1.8" ry="3.8" fill="#4a2e1a" transform="rotate(-14 3 15)"/>
  <path d="M0 -46 C0 -52 3 -56 6 -58" stroke="#5a3a20" strokeWidth="2.6" fill="none" strokeLinecap="round"/>
 </g>},
 plum:{label:'plum ring',draw:()=><g>
  <circle r="45" fill="#5a2340"/><circle r="40" fill="#e4a33d"/>
  <circle r="40" fill="none" stroke="#c9562c" strokeWidth="6" opacity=".55"/>
  <circle r="14" fill="#f4eee3"/>
 </g>},
 starfig:{label:'fig star cut',draw:()=><g>
  <path d={Array.from({length:16},(_,i)=>{const r=i%2?22:46,a=(i/16)*Math.PI*2-Math.PI/2;return `${i?'L':'M'}${(Math.cos(a)*r).toFixed(1)} ${(Math.sin(a)*r).toFixed(1)}`;}).join(' ')+'Z'} fill="#7a3a2c"/>
  <path d={Array.from({length:16},(_,i)=>{const r=i%2?16:38,a=(i/16)*Math.PI*2-Math.PI/2;return `${i?'L':'M'}${(Math.cos(a)*r).toFixed(1)} ${(Math.sin(a)*r).toFixed(1)}`;}).join(' ')+'Z'} fill="#b53246"/>
  <circle r="12" fill="#e7c48a"/>
  <Seeds n={14} r={20} rx={1} ry={1.8} fill="#f3d3a1"/>
 </g>},
};
export type FruitName=keyof typeof fruits;

/** One fruit as a standalone, decorative SVG. */
export function Fruit({name,size=96,className}:{name:FruitName;size?:number;className?:string}){
 return <svg className={className} width={size} height={size} viewBox="-60 -60 120 120" aria-hidden="true" focusable="false">{fruits[name].draw()}</svg>;
}

/** Hero composition: a market tray of cut fruit arranged in a circle, with one orchestrated load-in. */
const tray:[FruitName,number,number,number,number][]=[
 // name, x, y, scale, rotation
 ['orange',-6,-4,1.45,8],
 ['fig',-128,-104,1.12,-16],['apple',118,-112,1.12,0],['strawberry',150,24,1.0,22],['date',90,134,1.05,10],
 ['mango',-20,150,1.05,-8],['coconut',-130,92,0.98,0],['starfig',-170,-4,0.88,10],['mulberry',-8,-160,0.82,0],
 ['persimmon',190,-40,0.6,0],['banana',30,-178,0.48,0],['pear',196,104,0.66,-24],['plum',-196,-118,0.55,0],
];
const trayStyle=`.tray-item{transform-box:fill-box;transform-origin:center;animation:tray-in .75s cubic-bezier(.2,.8,.25,1) both}@keyframes tray-in{from{opacity:0;transform:scale(.55) rotate(-25deg)}to{opacity:1;transform:none}}@media(prefers-reduced-motion:reduce){.tray-item{animation:none}}`;
export function FruitTray(){
 return <svg xmlns="http://www.w3.org/2000/svg" className="fruit-tray" viewBox="-260 -230 520 460" width="520" height="460" aria-hidden="true" focusable="false">
  <style>{trayStyle}</style>
  <circle r="212" fill="#1f4636"/>
  <circle r="200" fill="none" stroke={gold} strokeWidth="1" strokeDasharray="2 6"/>
  <circle r="150" fill="none" stroke="#2c5a46" strokeWidth="60" opacity=".35"/>
  <defs><filter id="tray-shadow" x="-30%" y="-30%" width="160%" height="160%"><feDropShadow dx="0" dy="5" stdDeviation="4" floodColor="#0b1f17" floodOpacity=".45"/></filter></defs>
  {tray.map(([n,x,y,s,r],i)=><g key={n} transform={`translate(${x} ${y})`}><g className="tray-item" style={{animationDelay:`${150+i*65}ms`}}><g transform={`rotate(${r}) scale(${s})`} filter="url(#tray-shadow)">{fruits[n].draw()}</g></g></g>)}
 </svg>;
}

/** A row of small fruits used as a divider or band. */
export function FruitRow({names}:{names:FruitName[]}){
 return <div className="fruit-row" aria-hidden="true">{names.map((n,i)=><Fruit key={i} name={n} size={44}/>)}</div>;
}
export {ink};

/** Illustrated emblem for each product family: three cut fruits on a coloured disc. */
const families:Record<string,{bg:string;items:[FruitName,number,number,number,number][]}>={
 'signature-range':{bg:'#f1d49c',items:[['banana',30,-28,.62,0],['fig',-30,-14,.7,-12],['mango',18,30,.72,40]]},
 'orchard-fruit':{bg:'#dfe6c8',items:[['pear',30,-6,.7,14],['apple',-26,-22,.66,0],['apple',-14,34,.42,0]]},
 'orchard-citrus':{bg:'#f6d2ad',items:[['orange',-22,-12,.74,0],['persimmon',34,22,.56,0],['orange',30,-38,.36,0]]},
 'strawberry-selection':{bg:'#f3cfc9',items:[['strawberry',-20,-8,.72,-14],['mulberry',34,10,.62,10],['strawberry',6,40,.36,20]]},
 'stone-fruit-coconut':{bg:'#e8dcc4',items:[['coconut',-22,-10,.68,0],['plum',30,22,.56,0],['plum',30,-36,.36,0]]},
 'fig-patterns':{bg:'#efcfc6',items:[['starfig',-24,-14,.66,8],['fig',30,14,.66,14],['starfig',8,42,.32,0]]},
 'dates':{bg:'#e6d0b6',items:[['date',-26,0,.72,-6],['date',8,-6,.72,14],['date',36,14,.62,36]]},
};
export const familyIds=Object.keys(families);
export function FamilyArt({id}:{id:string}){
 const f=families[id];if(!f)return null;
 return <svg xmlns="http://www.w3.org/2000/svg" className="family-art" viewBox="-60 -60 120 120" width="240" height="240" aria-hidden="true" focusable="false">
  <circle r="54" fill={f.bg}/><circle r="49" fill="none" stroke={gold} strokeWidth=".6" strokeDasharray="1 3"/>
  {f.items.map(([n,x,y,s,r],i)=><g key={i} transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>{fruits[n].draw()}</g>)}
 </svg>;
}

/** Journey illustration: producers in the Middle East and Asia → drying → food businesses in Sweden. */
export function OriginRoute(){
 return <svg xmlns="http://www.w3.org/2000/svg" className="origin-route" viewBox="0 0 1000 230" width="1000" height="230" aria-hidden="true" focusable="false">
  <defs>{[167,500,833].map(x=><clipPath key={x} id={`origin-clip-${x}`}><circle cx={x} cy="115" r="78"/></clipPath>)}</defs>
  <path d="M245 100 C 330 20, 410 30, 424 82 M576 148 C 600 210, 720 210, 757 140" fill="none" stroke={gold} strokeWidth="2" strokeDasharray="2 9" strokeLinecap="round"/>
  {/* Middle East & Asia: sun, dunes and a date palm with fruit */}
  <g clipPath="url(#origin-clip-167)">
   <circle cx="167" cy="115" r="78" fill="#f1d49c"/>
   <circle cx="200" cy="78" r="20" fill="#e88d12"/>
   <path d="M80 150 Q130 118 170 138 T 260 132 L260 200 L80 200Z" fill="#d9b25c"/>
   <path d="M80 172 Q140 150 200 168 T 260 160 L260 200 L80 200Z" fill="#c69a3b"/>
   <path d="M150 160 C147 130 151 100 160 78" stroke="#6b4f39" strokeWidth="6" fill="none" strokeLinecap="round"/>
   {[-160,-125,-90,-55,-20].map(a=><path key={a} d="M0 0 Q16 -8 36 4" stroke="#1f4636" strokeWidth="6" fill="none" strokeLinecap="round" transform={`translate(160 78) rotate(${a+90})`}/>)}
   {[-9,0,9].map(x=><circle key={x} cx={158+x} cy={88} r="4.2" fill="#5b3424"/>)}
  </g>
  <circle cx="167" cy="115" r="78" fill="none" stroke={gold} strokeWidth="1"/>
  {/* Drying: sun, warm air and cold on a rack of cut fruit */}
  <g clipPath="url(#origin-clip-500)">
   <circle cx="500" cy="115" r="78" fill="#1f4636"/>
   <g transform="translate(468 66)" stroke="#f1d49c" strokeWidth="2.4" strokeLinecap="round"><circle r="8" fill="#f1d49c" stroke="none"/>{[0,45,90,135,180,225,270,315].map(a=><path key={a} d="M0 -12 V-17" transform={`rotate(${a})`}/>)}</g>
   <g transform="translate(532 66)" stroke="#dfe6c8" strokeWidth="2.2" strokeLinecap="round">{[0,60,120].map(a=><path key={a} d="M0 -11 V11 M-3 -8 L0 -11 L3 -8 M-3 8 L0 11 L3 8" transform={`rotate(${a})`}/>)}</g>
   <g transform="translate(456 112) scale(.36)">{fruits.orange.draw()}</g>
   <g transform="translate(500 112) scale(.36)">{fruits.fig.draw()}</g>
   <g transform="translate(544 112) scale(.36)">{fruits.apple.draw()}</g>
   <path d="M432 136 H568 M432 136 V150 M568 136 V150" stroke={gold} strokeWidth="2.4" strokeLinecap="round"/>
   {[462,500,538].map(x=><path key={x} d={`M${x} 158 q5 5 0 10 q-5 5 0 10`} stroke="#f4e6c4" strokeWidth="2" fill="none" strokeLinecap="round"/>)}
  </g>
  <circle cx="500" cy="115" r="78" fill="none" stroke={gold} strokeWidth="1"/>
  {/* Sweden: pines, snow and a delivery crate */}
  <g clipPath="url(#origin-clip-833)">
   <circle cx="833" cy="115" r="78" fill="#dfe6c8"/>
   <path d="M755 165 Q800 150 840 160 T 915 156 L915 200 L755 200Z" fill="#fbf8f2"/>
   {[[798,128,1],[833,114,1.3],[868,130,.95]].map(([x,y,s2],i)=><g key={i} transform={`translate(${x} ${y}) scale(${s2})`}><path d="M0 -38 L16 -8 L8 -8 L20 14 L-20 14 L-8 -8 L-16 -8Z" fill="#1f4636"/><rect x="-3" y="14" width="6" height="9" fill="#6b4f39"/></g>)}
   <rect x="808" y="150" width="50" height="26" rx="2" fill="#c69a3b"/><path d="M808 163 H858 M824 150 V176 M842 150 V176" stroke="#8a6526" strokeWidth="1.6"/>
   {[[784,72],[880,66],[812,52],[892,104],[772,108]].map(([x,y],i)=><g key={i} transform={`translate(${x} ${y})`} stroke="#fbf8f2" strokeWidth="1.8" strokeLinecap="round"><path d="M-4 0 H4 M0 -4 V4 M-3 -3 L3 3 M3 -3 L-3 3"/></g>)}
  </g>
  <circle cx="833" cy="115" r="78" fill="none" stroke={gold} strokeWidth="1"/>
 </svg>;
}
