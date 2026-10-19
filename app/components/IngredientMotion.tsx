'use client';
import {useEffect,useRef,useState} from 'react';
import {Pause,Play} from 'lucide-react';
import {t,type Lang} from '../lib/content';

/** Full-bleed artwork is separate from live HTML copy and links. */
export function IngredientMotion({lang}:{lang:Lang}){
 const ref=useRef<HTMLElement>(null);const [paused,setPaused]=useState(false);const [visible,setVisible]=useState(false);
 useEffect(()=>{
  const observer=new IntersectionObserver(([entry])=>setVisible(entry.isIntersecting),{threshold:.1});
  if(ref.current)observer.observe(ref.current);
  return ()=>observer.disconnect();
 },[]);
 return <figure ref={ref} className={`ingredient-motion full-bleed-art ${paused||!visible?'motion-paused':''}`}>
  <picture><source media="(max-width:700px)" srcSet="/assets/home/fruit-border-960.webp"/><img className="hero-studio-photo" src="/assets/home/fruit-border-1672.webp" srcSet="/assets/home/fruit-border-1280.webp 1280w, /assets/home/fruit-border-1672.webp 1672w" sizes="100vw" width="1672" height="940" fetchPriority="high" loading="eager" decoding="async" alt={t(lang,'Dried fruit arranged around a forest-green surface, inspired by the Sali Foods catalogue cover.','Torkad frukt arrangerad runt en skogsgrön yta, inspirerad av Sali Foods katalogomslag.')}/></picture>
  <button type="button" className="motion-control" onClick={()=>setPaused(p=>!p)} aria-pressed={paused} aria-label={paused?t(lang,'Play homepage animation','Spela animation på startsidan'):t(lang,'Pause homepage animation','Pausa animation på startsidan')}>{paused?<Play size={14}/>:<Pause size={14}/>}<span>{paused?t(lang,'Play','Spela'):t(lang,'Pause','Pausa')}</span></button>
  <figcaption className="hero-art-caption">{t(lang,'Illustrative fruit composition inspired by our catalogue cover.','Illustrativ fruktkomposition inspirerad av vårt katalogomslag.')}</figcaption>
 </figure>;
}
