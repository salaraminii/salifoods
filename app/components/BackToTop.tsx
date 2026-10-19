'use client';
import {useEffect,useState} from 'react';
import {ArrowUp} from 'lucide-react';
import {t,type Lang} from '../lib/content';

export function BackToTop({lang}:{lang:Lang}){
 const [visible,setVisible]=useState(false);
 useEffect(()=>{
  const update=()=>setVisible(window.scrollY>500);
  update();
  window.addEventListener('scroll',update,{passive:true});
  return ()=>window.removeEventListener('scroll',update);
 },[]);
 function returnToTop(){
  const reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.getElementById('page-top')?.focus({preventScroll:true});
  window.scrollTo({top:0,behavior:reduce?'auto':'smooth'});
 }
 return <button type="button" className="back-to-top" hidden={!visible} onClick={returnToTop} aria-label={t(lang,'Back to top','Till toppen')} title={t(lang,'Back to top','Till toppen')}><ArrowUp size={21} aria-hidden="true"/></button>;
}
