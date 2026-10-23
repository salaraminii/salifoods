import {siWhatsapp} from 'simple-icons';
import {contact,t,type Lang} from '../lib/content';

/** WhatsApp brand icon (simple-icons, CC0), coloured via currentColor. */
export function WhatsAppIcon({size=24}:{size?:number}){
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false"><path d={siWhatsapp.path}/></svg>;
}

/** Click-to-chat link with a short, language-appropriate opening message. */
export function whatsappLink(lang:Lang){
  const text=t(lang,'Hello Sali Foods, I would like to ask about your products.','Hej Sali Foods, jag vill fråga om era produkter.');
  return `${contact.whatsappHref}?text=${encodeURIComponent(text)}`;
}

export function WhatsAppFloat({lang}:{lang:Lang}){
  const label=t(lang,'Chat with us on WhatsApp','Chatta med oss på WhatsApp');
  return <a className="whatsapp-float" href={whatsappLink(lang)} target="_blank" rel="noopener noreferrer" aria-label={label} title={label}><WhatsAppIcon size={28}/></a>;
}
