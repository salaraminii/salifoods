'use client';
import {useEffect,useRef} from 'react';
import {ArrowUpRight,ChevronDown} from 'lucide-react';
import {categories,local,products,t,type Lang} from '../lib/content';

export function ProductMenu({lang}:{lang:Lang}){
 const ref=useRef<HTMLDetailsElement>(null);
 useEffect(()=>{
  const dismiss=(event:PointerEvent)=>{if(!ref.current?.contains(event.target as Node)&&ref.current)ref.current.open=false;};
  const escape=(event:KeyboardEvent)=>{if(event.key==='Escape'&&ref.current?.open){ref.current.open=false;ref.current.querySelector('summary')?.focus();}};
  document.addEventListener('pointerdown',dismiss);document.addEventListener('keydown',escape);
  return ()=>{document.removeEventListener('pointerdown',dismiss);document.removeEventListener('keydown',escape);};
 },[]);
 return <details className="product-menu" ref={ref} onBlur={e=>{if(!e.currentTarget.contains(e.relatedTarget as Node))e.currentTarget.open=false;}}><summary>{t(lang,'Our products','Våra produkter')}<ChevronDown size={13}/></summary><div className="product-flyout"><div className="flyout-heading"><div><span>{t(lang,'THE SALI FOODS COLLECTION','SALI FOODS SORTIMENT')}</span><p>{t(lang,'Find your next ingredient.','Hitta din nästa råvara.')}</p></div><a href={`/${lang}/catalogue`}>{t(lang,'View all products','Se alla produkter')}<ArrowUpRight size={16}/></a></div><div className="flyout-columns"><div><h3>{t(lang,'Dried fruit','Torkad frukt')}</h3>{categories.filter(c=>c.id!=='dates').map(c=><a key={c.id} href={`/${lang}/catalogue/${c.id}`}>{local(lang,c.name)}</a>)}</div>{(['dates'] as const).map(id=><div key={id}><h3><a href={`/${lang}/catalogue/${id}`}>{t(lang,'Dates','Dadlar')}<ArrowUpRight size={15}/></a></h3>{products.filter(p=>p.category===id).map(p=><a key={p.id} href={`/${lang}/products/${p.id}`}>{local(lang,p.name)}</a>)}</div>)}</div><div className="flyout-footer">{t(lang,'Choose an ingredient. Tell us your application. Let’s discuss the details.','Välj en råvara. Berätta om användningsområdet. Låt oss prata om detaljerna.')}<a href={`/${lang}/quote`}>{t(lang,'Request a quote','Begär offert')} →</a></div></div></details>;
}
