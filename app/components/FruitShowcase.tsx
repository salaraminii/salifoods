'use client';
import {useEffect,useRef,useState} from 'react';
import {ArrowUpRight,Pause,Play} from 'lucide-react';
import {local,products,productImagePath,t,type Lang} from '../lib/content';
import {ImageZoom} from './ImageZoom';

const selections=[
 {id:'piarom-dates',label:['Piarom dates','Piarom-dadlar'] as const},
 {id:'mazafati-bam-dates',label:['Mazafati Bam','Mazafati Bam'] as const},
 {id:'dried-mango',label:['Mango','Mango'] as const},
 {id:'sliced-figs',label:['Sliced figs','Skivade fikon'] as const},
 {id:'dried-banana',label:['Banana','Banan'] as const},
 {id:'freeze-dried-strawberry',label:['Strawberry','Jordgubbe'] as const},
 {id:'dried-pear-brown-rim',label:['Pear','Päron'] as const},
 {id:'dried-orange',label:['Dried orange','Torkad apelsin'] as const},
 {id:'dried-fig-flower-cut',label:['Fig cuts','Fikonskärningar'] as const},
];

export function FruitShowcase({lang}:{lang:Lang}){
 const ref=useRef<HTMLElement>(null);const [paused,setPaused]=useState(false);const [visible,setVisible]=useState(false);
 useEffect(()=>{
  const observer=new IntersectionObserver(([entry])=>setVisible(entry.isIntersecting),{threshold:.1});
  if(ref.current)observer.observe(ref.current);
  return ()=>observer.disconnect();
 },[]);
 return <section ref={ref} className={`fruit-showcase ${paused||!visible?'fruit-paused':''}`} aria-labelledby="fruit-heading">
  <div className="wrap fruit-intro"><p className="eyebrow">{t(lang,'THE WORLD OF SALI FOODS','SALI FOODS PRODUKTVÄRLD')}</p><h2 id="fruit-heading">{t(lang,'Fruit character.','Fruktens karaktär.')}<br/><span>{t(lang,'Endless possibilities.','Oändliga möjligheter.')}</span></h2><p>{t(lang,'Dried mango, distinctive fig cuts, freeze-dried strawberries and Iranian dates. Explore the textures and flavours of our dried-fruit and date collection.','Torkad mango, olika fikonskärningar, frystorkade jordgubbar och iranska dadlar. Utforska texturer och smaker i vårt sortiment av torkad frukt och dadlar.')}</p></div>
  <div className="fruit-window" onTouchStart={()=>setPaused(true)}><div className="fruit-track">{[0,1].map(copy=><div className="fruit-set" key={copy}>{selections.map(item=>{
   const product=products.find(p=>p.id===item.id)!;
   return <ImageZoom key={item.id} product={product} lang={lang} className="fruit-tile" duplicate={copy===1} tabIndex={copy===1?-1:0}><span className="fruit-orb studio-orb"><img src={productImagePath(product,320)} srcSet={`${productImagePath(product,320)} 320w, ${productImagePath(product,640)} 640w`} sizes="(max-width:700px) 170px, 230px" width="640" height="640" loading="lazy" decoding="async" alt=""/><span className="fruit-open" aria-hidden="true"><ArrowUpRight size={21}/></span></span><span className="fruit-name">{local(lang,item.label)}</span><span className="fruit-type">{t(lang,product.category==='dates'?'Dates':'Dried fruit',product.category==='dates'?'Dadlar':'Torkad frukt')}</span></ImageZoom>;
  })}</div>)}</div></div>
  <div className="wrap fruit-bottom"><div className="fruit-family-links"><a className="text-link" href={`/${lang}/catalogue`}>{t(lang,'Explore all products','Utforska alla produkter')}<ArrowUpRight size={17}/></a><a className="text-link" href={`/${lang}/catalogue/dates`}>{t(lang,'Explore dates','Utforska dadlar')}<ArrowUpRight size={17}/></a></div><button className="fruit-pause" type="button" aria-pressed={paused} onClick={()=>setPaused(p=>!p)}>{paused?<Play size={15}/>:<Pause size={15}/>}<span>{paused?t(lang,'Play fruit carousel','Spela fruktkarusellen'):t(lang,'Pause fruit carousel','Pausa fruktkarusellen')}</span></button></div>
 </section>;
}
