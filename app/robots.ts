import type {MetadataRoute} from 'next';
export const revalidate=3600;
import {origin} from './lib/content';
export default function robots():MetadataRoute.Robots{return {rules:{userAgent:'*',allow:'/',disallow:['/admin','/api/']},sitemap:`${origin}/sitemap.xml`};}
