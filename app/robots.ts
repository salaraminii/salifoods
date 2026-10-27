import type {MetadataRoute} from 'next';
export const revalidate=3600;
import {origin} from './lib/content';
/** AI search and assistant crawlers are welcome: the site should appear in AI answers. */
const aiCrawlers=['GPTBot','OAI-SearchBot','ChatGPT-User','ClaudeBot','Claude-SearchBot','Claude-User','PerplexityBot','Perplexity-User','Google-Extended','Applebot-Extended','Bingbot','DuckAssistBot','meta-externalagent','CCBot'];
export default function robots():MetadataRoute.Robots{return {rules:[{userAgent:'*',allow:'/',disallow:['/admin','/api/']},{userAgent:aiCrawlers,allow:'/',disallow:['/admin','/api/']}],sitemap:`${origin}/sitemap.xml`};}
