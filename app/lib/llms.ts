import {brand,categories,contact,origin,products,social} from './content';
import {dryingMethods,faqs} from '../components/Editorial';
import {guideSections} from './guide';
import {articles} from './articles';

const en=(pair:readonly [string,string])=>pair[0];
const url=(path:string)=>`${origin}/en${path}`;

const summary=`# ${brand}

> ${brand} is a B2B wholesale supplier of dried fruit and dates for food businesses in Sweden: retailers, bakeries, cafés, caterers and food producers. The company works directly with selected producers and supplies 100% natural sun-dried, heat-dried and freeze-dried fruit (no added sugar, no preservatives), plus Piarom and Mazafati dates. Buyers send an enquiry for samples, prices and packaging; there is no online checkout.

Key facts:
- Business type: wholesale (B2B) supplier of dried fruit and dates
- Origin of the products: selected producers in the Middle East and Asia
- Market: Sweden; website in English and Swedish (${origin}/sv)
- Founder: Salar Amini, with several years of experience in the dried fruit and date trade
- Range: ${products.filter(p=>p.category!=='dates').length} dried fruit products and ${products.filter(p=>p.category==='dates').length} date varieties
- Production: 100% natural; no added sugar, no preservatives, no additives, no artificial colours or flavours
- Drying methods: sun-dried, heat-dried (controlled warm air) and freeze-dried
- Samples, prices, minimum order quantities and packaging: on request through the enquiry form
- Contact: ${contact.email}, phone and WhatsApp ${contact.phone}
- LinkedIn: ${social.linkedin}
`;

export function llmsIndex(){
 const lines=[summary,'## Products'];
 for(const c of categories){
  lines.push(`\n### ${en(c.name)}\n${en(c.detail)}\n- [${en(c.name)}: all products](${url(`/catalogue/${c.id}`)})`);
  for(const p of products.filter(x=>x.category===c.id))lines.push(`- [${en(p.name)}](${url(`/products/${p.id}`)}): ${en(p.description)}`);
 }
 lines.push(`\n## Company
- [About us](${url('/about')}): founder, purpose and values
- [How we work](${url('/sourcing')}): from enquiry to quote, drying methods, buyer questions
- [Buyer’s guide](${url('/guide')}): what to ask about varieties, cuts, samples and delivery
- [Articles](${url('/articles')}): practical articles for buyers
${articles.map(a=>`- [${en(a.title)}](${url(`/articles/${a.slug}`)}): ${en(a.description)}`).join('\n')}
- [Contact](${url('/contact')}): email, phone and WhatsApp
- [Request a quote](${url('/quote')}): wholesale enquiry form

## Optional
- [Full text for language models](${origin}/llms-full.txt): all product details, FAQ and guide in one file
- [Swedish website](${origin}/sv)
- [Sitemap](${origin}/sitemap.xml)
`);
 return lines.join('\n');
}

export function llmsFull(){
 const out=[summary,'## Drying methods'];
 for(const m of dryingMethods)out.push(`- **${en(m.name)}:** ${en(m.text)}`);
 out.push('\n## Products');
 for(const c of categories){
  out.push(`\n### ${en(c.name)}\n${en(c.detail)}\nTypical uses: ${en(c.uses)}`);
  for(const p of products.filter(x=>x.category===c.id)){
   out.push(`\n#### ${en(p.name)}\nURL: ${url(`/products/${p.id}`)}\n${en(p.description)}\n- Format: ${en(p.form)}\n- Applications: ${en(p.use)}\n- Character: ${p.traits.map(en).join('; ')}\n- Ask before ordering: ${p.checks.map(en).join('; ')}\n- Price and minimum order: on request`);
  }
 }
 out.push('\n## Frequently asked questions');
 for(const q of faqs)out.push(`\n**${q[0]}**\n${q[2]}`);
 out.push('\n## Buyer’s guide');
 for(const g of guideSections)out.push(`\n**${g[1]}**\n${g[3]}`);
 out.push('\n## Articles');
 for(const a of articles){out.push(`\n### ${en(a.title)}\nURL: ${url(`/articles/${a.slug}`)}\n${en(a.lead)}`);for(const sec of a.sections){out.push(`\n**${en(sec.heading)}**\n${sec.paragraphs.map(en).join('\n')}`);}}
 out.push(`\n## Contact\nEmail: ${contact.email}\nPhone and WhatsApp: ${contact.phone}\nEnquiry form: ${url('/quote')}\n`);
 return out.join('\n');
}
