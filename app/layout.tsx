import type {Metadata} from 'next';
import {headers} from 'next/headers';
import {brand,origin} from './lib/content';
import './fonts.css';
import './globals.css';
import './studio-theme.css';
import './cream-theme.css';
export const metadata:Metadata={title:brand,description:'Wholesale dried fruits and Iranian dates for food businesses.',metadataBase:new URL(origin),icons:{icon:[{url:'/favicon.ico',sizes:'48x48'},{url:'/favicon.svg',type:'image/svg+xml'},{url:'/icon-192.png',sizes:'192x192',type:'image/png'}],apple:'/apple-touch-icon.png'},manifest:'/manifest.webmanifest'};
export default async function RootLayout({children}:{children:React.ReactNode}){const h=await headers();return <html lang={h.get('x-site-language')==='sv'?'sv':'en'}><head><link rel="preload" href="/fonts/figtree.woff2" as="font" type="font/woff2" crossOrigin="anonymous"/><link rel="preload" href="/fonts/fraunces-opsz.woff2" as="font" type="font/woff2" crossOrigin="anonymous"/><meta name="theme-color" content="#f4eee3"/></head><body>{children}</body></html>;}
