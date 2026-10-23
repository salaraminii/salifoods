'use client';
import {useEffect,useRef,useState,type ReactNode} from 'react';
import {Check,Leaf,Plus,Search,X} from 'lucide-react';
import {categories,cat,local,products,productImagePath,productPhotoNote,t,type Lang,type CategoryId,type Product} from '../lib/content';
import {useEnquiry} from './EnquiryProvider';
import {ImageZoom} from './ImageZoom';
import {lockModalScroll} from '../lib/modal-scroll';

export function CategoryImage({id,lang='en',className='',priority=false}:{id:CategoryId;lang?:Lang;className?:string;priority?:boolean}){
 const product=products.find(p=>p.id===cat(id).image)!;
 return <ProductImage product={product} lang={lang} className={className} priority={priority}/>;
}
export function ProductImage({product,lang='en',className='',priority=false}:{product:Product;lang?:Lang;className?:string;priority?:boolean}){
 const note=product.imageKind==='generated'?t(lang,'illustrative date presentation','illustrativ dadelpresentation'):product.imageKind==='reference'?t(lang,'real variety reference photograph','verkligt referensfoto av sorten'):product.imageKind==='illustrative'?t(lang,'illustrative mango image','illustrativ mangobild'):t(lang,'product catalogue image','bild från produktkatalogen');
 return <img src={productImagePath(product,640)} srcSet={`${productImagePath(product,320)} 320w, ${productImagePath(product,640)} 640w, ${productImagePath(product,960)} 960w`} sizes={priority?'(max-width:700px) calc(100vw - 40px), 50vw':'(max-width:700px) 50vw, (max-width:1100px) 33vw, 400px'} width="960" height={Math.round(960*(product.photoHeight??960)/(product.photoWidth??960))} alt={`${local(lang,product.name)} — ${t(lang,'product presentation','produktpresentation')} · ${note}`} loading={priority?'eager':'lazy'} decoding="async" className={`category-image product-image studio-product-photo bowl-product-photo ${className}`}/>;
}
export function AddProduct({id,lang}:{id:string;lang:Lang}){
 const {items,add,ready}=useEnquiry();const selected=items.some(x=>x.id===id);
 return selected?<a className="button outline added" href={`/${lang}/quote`}><Check size={16}/>{t(lang,'Added · view enquiry','Tillagd · visa förfrågan')}</a>:<button type="button" className="button outline" disabled={!ready} onClick={()=>add(id)}><Plus size={16}/>{t(lang,'Add to enquiry','Lägg till i förfrågan')}</button>;
}

/** Native modal provides focus containment, Escape dismissal and focus return. */
export function ProductPreview({product:p,lang,children,className='',tabIndex,duplicate=false}:{product:Product;lang:Lang;children?:ReactNode;className?:string;tabIndex?:number;duplicate?:boolean}){
 const ref=useRef<HTMLDialogElement>(null);const [shown,setShown]=useState(false);
 useEffect(()=>{
  if(!shown)return;
  const modal=ref.current;const unlock=lockModalScroll();
  modal?.showModal();
  return ()=>{modal?.close();unlock();};
 },[shown]);
 return <><button type="button" className={className||'quick-view'} tabIndex={tabIndex} aria-hidden={duplicate?true:undefined} aria-haspopup="dialog" aria-label={`${t(lang,'Preview','Förhandsvisa')} ${local(lang,p.name)}`} onClick={()=>setShown(true)}>{children||t(lang,'Quick view','Snabbvy')}</button><dialog ref={ref} className="product-preview" aria-label={local(lang,p.name)} onClose={()=>setShown(false)} onClick={e=>{if(e.target===e.currentTarget)ref.current?.close();}}>{shown&&<div className="preview-content"><button autoFocus type="button" className="preview-close" aria-label={t(lang,'Close product preview','Stäng produktvy')} onClick={()=>ref.current?.close()}><X size={20}/></button><div className="preview-visual"><ImageZoom product={p} lang={lang}><ProductImage product={p} lang={lang}/></ImageZoom></div><div className="preview-copy"><p className="eyebrow">{local(lang,cat(p.category).name)}</p><h2>{local(lang,p.name)}</h2><p>{local(lang,p.description)}</p><dl><dt>{t(lang,'Format','Form')}</dt><dd>{local(lang,p.form)}</dd><dt>{t(lang,'Applications','Användningsområden')}</dt><dd>{local(lang,p.use)}</dd></dl><p className="preview-note">{productPhotoNote(lang,p)}</p><div className="preview-actions"><AddProduct id={p.id} lang={lang}/><a className="text-link" href={`/${lang}/products/${p.id}`}>{t(lang,'Full product details','Alla produktuppgifter')}</a></div></div></div>}</dialog></>;
}
/** Infographic-style card: cut-out photo, spaced serif name, two short traits. */
export function ProductCard({product:p,lang,action=true}:{product:Product;lang:Lang;action?:boolean}){
 const href=`/${lang}/products/${p.id}`;
 return <article className="product-card"><a className="product-photo" href={href} tabIndex={-1} aria-hidden="true"><ProductImage product={p} lang={lang}/></a><h3><a href={href}><span>{local(lang,p.name)}</span></a></h3><p className="product-traits">{p.traits.map(x=><span key={x[0]}>{local(lang,x)}</span>)}</p><Leaf className="product-mark" size={14} aria-hidden="true"/>{action&&<div className="product-card-actions"><AddProduct id={p.id} lang={lang}/></div>}</article>;
}
export function Catalogue({lang,category}:{lang:Lang;category?:CategoryId}){
 const [filter,setFilter]=useState<CategoryId|'all'>(category||'all');const [search,setSearch]=useState('');
 const matches=products.filter(p=>(filter==='all'||p.category===filter)&&(local(lang,p.name)+' '+local(lang,p.description)).toLowerCase().includes(search.toLowerCase().trim()));
 return <><div className="catalogue-tools"><div className="filters" aria-label={t(lang,'Filter products','Filtrera produkter')}>{!category&&<><button aria-pressed={filter==='all'} className={filter==='all'?'selected':''} onClick={()=>setFilter('all')}>{t(lang,'All products','Alla produkter')}</button>{categories.map(c=><button key={c.id} aria-pressed={filter===c.id} className={filter===c.id?'selected':''} onClick={()=>setFilter(c.id)}>{local(lang,c.name)}</button>)}</>}{category&&<a href={`/${lang}/catalogue`}>{t(lang,'All product families','Alla produktgrupper')}</a>}</div><label className="search"><Search size={18}/><input aria-label={t(lang,'Search products','Sök produkter')} placeholder={t(lang,'Find an ingredient…','Hitta en råvara…')} value={search} onChange={e=>setSearch(e.target.value)}/></label></div><p className="results" role="status">{matches.length} {t(lang,'products to explore','produkter att utforska')}</p><div className="products-grid">{matches.map(p=><ProductCard key={p.id} product={p} lang={lang}/>)}</div>{matches.length===0&&<div className="empty"><Search size={28}/><h2>{t(lang,'No matching ingredients','Inga matchande råvaror')}</h2><p>{t(lang,'Try a different search or tell us what you need.','Prova en annan sökning eller berätta vad du behöver.')}</p><button className="button outline" onClick={()=>{setSearch('');setFilter(category||'all');}}>{t(lang,'Clear search','Rensa sökning')}</button></div>}</>;
}
