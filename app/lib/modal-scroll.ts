let locks=0;
let previousOverflow='';
/** Reference counting keeps the page locked when an image opens over a product dialog. */
export function lockModalScroll(){
 if(locks===0){previousOverflow=document.body.style.overflow;document.body.style.overflow='hidden';}
 locks++;
 let released=false;
 return ()=>{if(released)return;released=true;locks=Math.max(0,locks-1);if(locks===0)document.body.style.overflow=previousOverflow;};
}
