'use client';
import {createContext,useContext,useEffect,useState,type ReactNode} from 'react';
import {products} from '../lib/content';
export type Item={id:string;quantity:string;unit:'kg'|'tonnes'};
const key='salar-foods-enquiry-v1';
const Context=createContext<{items:Item[];ready:boolean;add:(id:string)=>void;remove:(id:string)=>void;update:(id:string,patch:Partial<Item>)=>void;clear:()=>void;notice:string}|null>(null);
export function EnquiryProvider({children}:{children:ReactNode}){
 const [items,setItems]=useState<Item[]>([]);const [ready,setReady]=useState(false);const [notice,setNotice]=useState('');
 useEffect(()=>{try {const raw=JSON.parse(localStorage.getItem(key)||'[]');if(Array.isArray(raw))setItems(Array.from(new Map(raw.filter(x=>x&&products.some(p=>p.id===x.id)&&typeof x.quantity==='string'&&x.quantity.length<=20&&['kg','tonnes'].includes(x.unit)).map(x=>[x.id,x] as const)).values()).slice(0,products.length));}catch{}setReady(true);},[]);
 useEffect(()=>{if(ready)try{localStorage.setItem(key,JSON.stringify(items));}catch{}},[items,ready]);
 useEffect(()=>{if(!notice)return;const timer=setTimeout(()=>setNotice(''),2800);return ()=>clearTimeout(timer);},[notice]);
 return <Context.Provider value={{items,ready,notice,add:id=>{if(!products.some(p=>p.id===id))return;setItems(prev=>prev.some(x=>x.id===id)?prev:[...prev,{id,quantity:'',unit:'kg'}]);setNotice('✓');},remove:id=>setItems(prev=>prev.filter(x=>x.id!==id)),update:(id,patch)=>setItems(prev=>prev.map(x=>x.id===id?{...x,...patch,id}:x)),clear:()=>setItems([])}}>{children}</Context.Provider>;
}
export function useEnquiry(){const c=useContext(Context);if(!c)throw new Error('Missing enquiry provider');return c;}
