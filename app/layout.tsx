import type {Metadata} from 'next';
import {headers} from 'next/headers';
import {brand,origin} from './lib/content';
import './globals.css';
import './studio-theme.css';
export const metadata:Metadata={title:brand,description:'Wholesale dried fruits and Iranian dates for food businesses.',metadataBase:new URL(origin),icons:{icon:'/favicon.svg'}};
export default async function RootLayout({children}:{children:React.ReactNode}){const h=await headers();return <html lang={h.get('x-site-language')==='sv'?'sv':'en'}><body>{children}</body></html>;}
