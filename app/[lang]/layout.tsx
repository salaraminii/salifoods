import {notFound} from 'next/navigation';
import {isLang} from '../lib/content';
import {EnquiryProvider} from '../components/EnquiryProvider';
import {BackToTop} from '../components/BackToTop';
import {Header,Footer} from '../components/Shell';
import {WhatsAppFloat} from '../components/WhatsApp';
export default async function LocaleLayout({children,params}:{children:React.ReactNode;params:Promise<{lang:string}>}){const {lang}=await params;if(!isLang(lang))notFound();return <EnquiryProvider><Header lang={lang}/>{children}<Footer lang={lang}/><WhatsAppFloat lang={lang}/><BackToTop lang={lang}/></EnquiryProvider>;}
