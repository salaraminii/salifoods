'use client';
import {useEffect,useRef,type CSSProperties} from 'react';

/**
 * Decorative motion art behind the home page hero.
 * A slow "sun" (rings + glow, a nod to sun-drying) and dried fruit that floats around the title.
 * Pure CSS animation (transform/opacity only). Pointer parallax on fine pointers.
 * Hidden from assistive technology. Respects prefers-reduced-motion.
 */
const fruits=[
 {id:'piarom-dates',cls:'f1'},
 {id:'dried-orange',cls:'f2 spin'},
 {id:'dried-fig-star-cut',cls:'f3'},
 {id:'freeze-dried-strawberry',cls:'f4'},
 {id:'dried-mango',cls:'f5'},
 {id:'dried-mandarin',cls:'f6 spin'},
 {id:'dried-mulberry',cls:'f7'},
] as const;

export function HeroMotion(){
 const ref=useRef<HTMLDivElement>(null);
 useEffect(()=>{
  const stage=ref.current;if(!stage)return;
  const reduce=window.matchMedia('(prefers-reduced-motion: reduce)');
  const fine=window.matchMedia('(hover: hover) and (pointer: fine)');
  if(reduce.matches||!fine.matches)return;
  let frame=0,x=0,y=0;
  const apply=()=>{frame=0;stage.style.setProperty('--mx',x.toFixed(3));stage.style.setProperty('--my',y.toFixed(3));};
  const move=(e:PointerEvent)=>{x=e.clientX/window.innerWidth-.5;y=e.clientY/window.innerHeight-.5;if(!frame)frame=requestAnimationFrame(apply);};
  window.addEventListener('pointermove',move,{passive:true});
  return ()=>{window.removeEventListener('pointermove',move);if(frame)cancelAnimationFrame(frame);};
 },[]);
 return <div className="hero-motion" ref={ref} aria-hidden="true">
  <div className="hero-sun"><span className="ring r1"/><span className="ring r2"/><span className="ring r3"><i/></span></div>
  {fruits.map((f,i)=><div key={f.id} className={`hero-fruit ${f.cls}`} style={{'--i':i} as CSSProperties}>
   <div className="drift"><img src={`/assets/cutouts/${f.id}-400.webp`} alt="" width={400} height={400} decoding="async" draggable={false}/></div>
  </div>)}
 </div>;
}
