import {Mail,Phone} from 'lucide-react';
import {contact,social,t,type Lang} from '../lib/content';
import {WhatsAppIcon,whatsappLink} from './WhatsApp';
import {LinkedInIcon} from './LinkedIn';

export function Contact({lang,page}:{lang:Lang;page?:boolean}){
  const Heading=page?'h1':'h2';
  return <section id="contact" className="wrap section contact-section" aria-labelledby="contact-heading">
    <div className="contact-intro">
      <p className="eyebrow">{t(lang,'LET’S TALK','LÅT OSS PRATA')}</p>
      <Heading id="contact-heading"><em>{t(lang,'Contact.','Kontakt.')}</em></Heading>
      <p>{t(lang,'Do you have questions about availability, samples or packaging? Contact us and tell us what you need.','Har du frågor om tillgänglighet, prov eller förpackning? Kontakta oss och berätta vad du söker.')}</p>
      <a className="button outline" href={`/${lang}/quote`}>{t(lang,'Request a wholesale quote','Begär en grossistoffert')}</a>
    </div>
    <address className="contact-details">
      <a className="contact-method" href={`mailto:${contact.email}`}><span className="contact-icon"><Mail size={24} strokeWidth={1.4}/></span><span><span className="contact-label">{t(lang,'Email us','Mejla oss')}</span><span className="contact-value">{contact.email}</span></span></a>
      <a className="contact-method" href={`tel:${contact.phoneHref}`}><span className="contact-icon"><Phone size={24} strokeWidth={1.4}/></span><span><span className="contact-label">{t(lang,'Call us','Ring oss')}</span><span className="contact-value">{contact.phone}</span></span></a>
      <a className="contact-method" href={whatsappLink(lang)} target="_blank" rel="noopener noreferrer"><span className="contact-icon whatsapp-icon"><WhatsAppIcon size={24}/></span><span><span className="contact-label">{t(lang,'Chat on WhatsApp','Chatta på WhatsApp')}</span><span className="contact-value">{contact.phone}</span></span></a>
      <a className="contact-method" href={social.linkedin} target="_blank" rel="noopener me"><span className="contact-icon linkedin-icon"><LinkedInIcon size={26}/></span><span><span className="contact-label">{t(lang,'Follow us on LinkedIn','Följ oss på LinkedIn')}</span><span className="contact-value">linkedin.com/company/salifoods</span></span></a>
      <p>{t(lang,'For a quote, tell us the products, the estimated quantities and the delivery destination.','För en offert: ange produkter, uppskattade mängder och leveransdestination.')}</p>
    </address>
  </section>;
}
