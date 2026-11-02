import {social,t,type Lang} from '../lib/content';

const glyph='M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452z';

/** LinkedIn "in" logo: white glyph on LinkedIn blue. */
export function LinkedInIcon({size=24}:{size?:number}){
  return <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" focusable="false"><rect width="24" height="24" rx="3.5" fill="#0A66C2"/><path fill="#fff" d={glyph}/></svg>;
}

export const linkedinLabel=(lang:Lang)=>t(lang,'Follow Sali Foods on LinkedIn','Följ Sali Foods på LinkedIn');

/** Text link with the LinkedIn logo. Opens the Company Page in a new tab. */
export function LinkedInLink({lang,className='linkedin-link',size=22}:{lang:Lang;className?:string;size?:number}){
  return <a className={className} href={social.linkedin} target="_blank" rel="noopener me" aria-label={`${linkedinLabel(lang)} (${t(lang,'opens in a new tab','öppnas i en ny flik')})`}><LinkedInIcon size={size}/><span>LinkedIn</span></a>;
}
