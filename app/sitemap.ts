import type {MetadataRoute} from 'next';
export const revalidate=3600;
import {categories,origin,products} from './lib/content';
export default function sitemap():MetadataRoute.Sitemap{const paths=['','/catalogue','/about','/sourcing','/guide','/quote',...categories.map(x=>`/catalogue/${x.id}`),...products.map(x=>`/products/${x.id}`)];return ['en','sv'].flatMap(lang=>paths.map(path=>({url:`${origin}/${lang}${path}`,alternates:{languages:{en:`${origin}/en${path}`,sv:`${origin}/sv${path}`,'x-default':`${origin}/en${path}`}}})));}
