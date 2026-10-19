'use client';
import {useEffect,useRef,useState,type ReactNode,type PointerEvent} from 'react';
import {ArrowUpRight,Maximize2,Minus,Plus,RotateCcw,X} from 'lucide-react';
import {local,productDetailImagePath,productPhotoNote,t,type Lang,type Product} from '../lib/content';
import {clampZoom,pinchDistance,zoomScrollOffset} from '../lib/image-zoom';
import {lockModalScroll} from '../lib/modal-scroll';

/** Lazy native-dialog viewer: contained focus, Escape close, zoom and touch panning. */
export function ImageZoom({product,lang,children,className='product-zoom-trigger',duplicate=false,tabIndex}:{product:Product;lang:Lang;children:ReactNode;className?:string;duplicate?:boolean;tabIndex?:number}){
 const dialog=useRef<HTMLDialogElement>(null),viewport=useRef<HTMLDivElement>(null);
 const pointers=useRef(new Map<number,{x:number;y:number}>());
 const gesture=useRef<{distance:number;scale:number;lastX:number;lastY:number}>({distance:0,scale:1,lastX:0,lastY:0});
 const [open,setOpen]=useState(false),[scale,setScale]=useState(1);
 const scaleRef=useRef(1),focusBefore=useRef<HTMLElement|null>(null);
 const changeScale=(value:number)=>{
  const next=clampZoom(value),before=scaleRef.current,stage=viewport.current;
  const left=stage?zoomScrollOffset(stage.scrollLeft,stage.clientWidth,before,next):0;
  const top=stage?zoomScrollOffset(stage.scrollTop,stage.clientHeight,before,next):0;
  scaleRef.current=next;setScale(next);
  if(stage)requestAnimationFrame(()=>{if(!stage.isConnected)return;stage.scrollLeft=next===1?0:left;stage.scrollTop=next===1?0:top;});
 };
 const reset=()=>{changeScale(1);pointers.current.clear();if(viewport.current){viewport.current.scrollLeft=0;viewport.current.scrollTop=0;}};
 useEffect(()=>{
  if(!open)return;
  const modal=dialog.current;focusBefore.current=document.activeElement as HTMLElement;
  const unlock=lockModalScroll();
  modal?.showModal();
  return ()=>{modal?.close();unlock();focusBefore.current?.focus();};
 },[open]);
 useEffect(()=>{
  if(scale===1&&viewport.current){viewport.current.scrollLeft=0;viewport.current.scrollTop=0;}
 },[scale]);
 function pointerDown(e:PointerEvent<HTMLDivElement>){
  if(e.pointerType==='mouse'&&e.button!==0)return;
  e.currentTarget.setPointerCapture(e.pointerId);
  pointers.current.set(e.pointerId,{x:e.clientX,y:e.clientY});
  gesture.current={distance:pinchDistance([...pointers.current.values()]),scale:scaleRef.current,lastX:e.clientX,lastY:e.clientY};
 }
 function pointerMove(e:PointerEvent<HTMLDivElement>){
  if(!pointers.current.has(e.pointerId))return;
  pointers.current.set(e.pointerId,{x:e.clientX,y:e.clientY});
  if(pointers.current.size===2){
   const distance=pinchDistance([...pointers.current.values()]);
   if(gesture.current.distance>0)changeScale(gesture.current.scale*distance/gesture.current.distance);
  }else if(pointers.current.size===1&&scaleRef.current>1){
   e.currentTarget.scrollLeft-=e.clientX-gesture.current.lastX;
   e.currentTarget.scrollTop-=e.clientY-gesture.current.lastY;
  }
  gesture.current.lastX=e.clientX;gesture.current.lastY=e.clientY;
 }
 function pointerEnd(e:PointerEvent<HTMLDivElement>){
  pointers.current.delete(e.pointerId);
  if(e.currentTarget.hasPointerCapture(e.pointerId))e.currentTarget.releasePointerCapture(e.pointerId);
  const next=[...pointers.current.values()][0];
  gesture.current={distance:pinchDistance([...pointers.current.values()]),scale:scaleRef.current,lastX:next?.x??0,lastY:next?.y??0};
 }
 return <><button type="button" className={className} tabIndex={tabIndex} aria-hidden={duplicate?true:undefined} aria-haspopup="dialog" aria-label={`${t(lang,'Enlarge image of','Förstora bild av')} ${local(lang,product.name)}`} onClick={()=>{reset();setOpen(true);}}>{children}<span className="image-zoom-hint"><Maximize2 size={16}/><span>{t(lang,'View details','Se detaljer')}</span></span></button><dialog ref={dialog} className="image-viewer" aria-label={`${local(lang,product.name)} — ${t(lang,'image viewer','bildvisare')}`} onClose={()=>setOpen(false)} onClick={e=>{if(e.target===e.currentTarget)dialog.current?.close();}}>{open&&<div className="image-viewer-content"><header className="image-viewer-header"><div><p className="eyebrow">{t(lang,'A CLOSER LOOK','EN NÄRMARE TITT')}</p><h2>{local(lang,product.name)}</h2></div><button autoFocus className="viewer-icon" type="button" aria-label={t(lang,'Close image viewer','Stäng bildvisaren')} onClick={()=>dialog.current?.close()}><X size={23}/></button></header><div className="image-viewer-tools"><div className="viewer-zoom-controls" role="group" aria-label={t(lang,'Image zoom','Bildzoom')}><button type="button" className="viewer-icon" aria-label={t(lang,'Zoom out','Zooma ut')} disabled={scale<=1} onClick={()=>changeScale(scale-.25)}><Minus size={18}/></button><output aria-live="polite">{Math.round(scale*100)}%</output><button type="button" className="viewer-icon" aria-label={t(lang,'Zoom in','Zooma in')} disabled={scale>=3} onClick={()=>changeScale(scale+.25)}><Plus size={18}/></button><button type="button" className="viewer-reset" onClick={reset}><RotateCcw size={16}/>{t(lang,'Reset','Återställ')}</button></div></div><div ref={viewport} tabIndex={0} className={`image-zoom-viewport ${scale>1?'is-zoomed':''}`} aria-label={t(lang,'Zoomed product image. Drag or scroll to inspect; use plus and minus to zoom.','Förstorad produktbild. Dra eller skrolla för att granska; använd plus och minus för att zooma.')} onPointerDown={pointerDown} onPointerMove={pointerMove} onPointerUp={pointerEnd} onPointerCancel={pointerEnd} onLostPointerCapture={e=>pointers.current.delete(e.pointerId)} onDoubleClick={()=>changeScale(scaleRef.current>1?1:2)}><div className="image-zoom-canvas" style={{width:`${scale*100}%`,height:`${scale*100}%`}}><img src={productDetailImagePath(product)} alt={`${local(lang,product.name)} — ${t(lang,'product presentation','produktpresentation')}`} width={product.photoWidth??1254} height={product.photoHeight??1254} draggable={false} decoding="async"/></div></div><footer className="image-viewer-footer"><p>{t(lang,'Pinch or use + / − to zoom. Drag to explore. Double-click to zoom or reset.','Nyp eller använd + / − för att zooma. Dra för att granska. Dubbelklicka för att zooma eller återställa.')}</p><p className="viewer-photo-note">{productPhotoNote(lang,product)}</p><a className="text-link" href={`/${lang}/products/${product.id}`}>{t(lang,'Full product details','Alla produktuppgifter')}<ArrowUpRight size={16}/></a></footer></div>}</dialog></>;
}
