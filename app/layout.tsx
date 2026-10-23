import type {Metadata} from 'next';
import {headers} from 'next/headers';
import {brand,origin} from './lib/content';
import '@fontsource-variable/fraunces/opsz.css';
import '@fontsource-variable/fraunces/opsz-italic.css';
import '@fontsource-variable/figtree/index.css';
import './globals.css';
import './studio-theme.css';
import './cream-theme.css';
export const metadata:Metadata={title:brand,description:'Wholesale dried fruits and Iranian dates for food businesses.',metadataBase:new URL(origin),icons:{icon:[{url:'/favicon.ico',sizes:'48x48'},{url:'/favicon.svg',type:'image/svg+xml'},{url:'/icon-192.png',sizes:'192x192',type:'image/png'}],apple:'/apple-touch-icon.png'},manifest:'/manifest.webmanifest'};
export default async function RootLayout({children}:{children:React.ReactNode}){const h=await headers();return <html lang={h.get('x-site-language')==='sv'?'sv':'en'}><body>{children}</body></html>;}
