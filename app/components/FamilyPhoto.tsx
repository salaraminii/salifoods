/** Natural styled photo for each product family (cream linen, sage leaves, olive fabric). */
import {local,t,type CategoryId,type Lang,categories} from '../lib/content';
const sizes=[360,560,800];
/** Bump when a family photo file changes (assets are cached for 30 days). */
const rev:Record<string,string>={'fig-patterns':'?v=2'};
export function FamilyPhoto({id,lang,priority=false,size='(max-width:700px) 44vw, (max-width:1100px) 30vw, 280px'}:{id:CategoryId;lang:Lang;priority?:boolean;size?:string}){
 const c=categories.find(x=>x.id===id)!;
 const v=rev[id]??'';const set=(ext:string)=>sizes.map(w=>`/assets/families/${id}-${w}.${ext}${v} ${w}w`).join(', ');
 return <picture><source type="image/avif" srcSet={set('avif')} sizes={size}/><img className="family-photo" src={`/assets/families/${id}-560.webp${v}`} srcSet={set('webp')} sizes={size} width="800" height="800" alt={`${local(lang,c.name)} – ${t(lang,'styled product photo','stylad produktbild')}`} loading={priority?'eager':'lazy'} fetchPriority={priority?'high':undefined} decoding="async"/></picture>;
}
