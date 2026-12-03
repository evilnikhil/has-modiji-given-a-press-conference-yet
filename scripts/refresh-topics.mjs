import fs from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
const ROOT=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
export const ALLOWED=['reuters.com','apnews.com','indianexpress.com','thehindu.com','bbc.com','bbc.co.uk','scroll.in','ndtv.com','business-standard.com','pib.gov.in','eci.gov.in'];
export const TOPICS=[
 ['ELECTIONS / VOTER ROLLS','("vote chori" OR "voter fraud" OR "voter rolls" OR "Special Intensive Revision" OR "SIR electoral")'],
 ['DELIMITATION','(delimitation OR redistricting OR "women reservation")'],
 ['CJP / YOUTH PROTESTS','("Cockroach Janta Party" OR "CJP protest" OR "youth protests")'],
 ['EXAMS / EDUCATION','(NEET OR "paper leak" OR "exam irregularities")'],
 ['JOBS / PRICES','(unemployment OR "youth jobs" OR inflation OR "price rise")'],
 ['FUNDING / ACCOUNTABILITY','("electoral bonds" OR Adani OR corruption OR "political funding")'],
 ['RIGHTS / PRESS','("press freedom" OR "journalists detained" OR "minority rights" OR "hate speech")'],
 ['PROTEST / SECURITY','(Manipur OR "farmers MSP" OR "internet shutdown" OR "protest crackdown")'],
 ['PUBLIC SERVICES','("public health" OR pollution OR "railway safety" OR "infrastructure collapse")'],
 ['NEW ACCOUNTABILITY ISSUES','(Modi OR BJP) ("did not respond" OR "no response" OR unanswered OR refuses OR allegations OR controversy OR investigation OR protests OR "government denies")']
];
const domainOK=(url,list=ALLOWED)=>{try{const u=new URL(url);return u.protocol==='https:'&&list.some(d=>u.hostname===d||u.hostname.endsWith('.'+d))}catch{return false}};
function decode(s){return s.replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g,'$1').replace(/&#(x[0-9a-f]+|[0-9]+);/gi,(_,n)=>{const c=n[0].toLowerCase()==='x'?parseInt(n.slice(1),16):parseInt(n,10);return c>0&&c<=0x10ffff?String.fromCodePoint(c):''}).replace(/&(amp|lt|gt|quot|apos);/g,(_,n)=>({amp:'&',lt:'<',gt:'>',quot:'"',apos:"'"})[n])}
const clean=s=>decode(s||'').replace(/<[^>]*>/g,' ').replace(/[\u0000-\u001f]/g,' ').replace(/\s+/g,' ').trim();
function tag(xml,name){return xml.match(new RegExp('<'+name+'(?:\\s[^>]*)?>([\\s\\S]*?)<\\/'+name+'>','i'))?.[1]||''}
export function parseFeed(xml,category,now=new Date()){
 if(typeof xml!=='string'||Buffer.byteLength(xml)>2_000_000||!/<rss\b/i.test(xml))throw Error('Invalid or oversized RSS response');
 const out=[];
 for(const item of xml.matchAll(/<item\b[^>]*>([\s\S]*?)<\/item>/gi)){
  const chunk=item[1],sourceMatch=chunk.match(/<source\b[^>]*\burl=["']([^"']+)["'][^>]*>([\s\S]*?)<\/source>/i);if(!sourceMatch)continue;
  const publisherURL=decode(sourceMatch[1]),publisher=clean(sourceMatch[2]),url=clean(tag(chunk,'link')),stamp=new Date(clean(tag(chunk,'pubDate')));
  if(!domainOK(publisherURL)||!domainOK(url,['news.google.com',...ALLOWED])||!Number.isFinite(+stamp)||+stamp>+now+300000||+now-+stamp>35*86400000)continue;
  let headline=clean(tag(chunk,'title'));if(headline.endsWith(' - '+publisher))headline=headline.slice(0,-publisher.length-3).trim();
  if(headline.length<18||!/(modi|bjp|india|indian|lok sabha|rajya sabha|neet|manipur|cockroach janta|electoral|delimitation)/i.test(headline))continue;
  const excerpt=headline.split(/\s+/).slice(0,22).join(' ')+(headline.split(/\s+/).length>22?'…':'');
  out.push({id:headline.toLowerCase().replace(/[^a-z0-9]/g,''),category:'LATEST / '+category,date:stamp.toLocaleDateString('en-GB',{day:'2-digit',month:'short',year:'numeric',timeZone:'Asia/Kolkata'}).toUpperCase(),published:stamp.toISOString(),title:excerpt,copy:`${publisher} reports this story. Open the source for its evidence, context and any response.`,source:`${publisher} · automatically collected headline`,url,note:'Automatic headline discovery, not an independently verified summary or evidence that Modi personally refused to answer. Allegations and denials remain those of the linked report. Google News may redirect to the publisher.',live:true,publisherURL});
 }
 return out;
}
export function select(items,max=30){
 const seen=new Set(),byCategory=new Map();for(const item of [...items].sort((a,b)=>b.published.localeCompare(a.published))){if(seen.has(item.id))continue;seen.add(item.id);if(!byCategory.has(item.category))byCategory.set(item.category,[]);byCategory.get(item.category).push(item)}
 const chosen=[];for(let round=0;round<3;round++)for(const group of byCategory.values()){if(group[round])chosen.push(group[round])}return chosen.sort((a,b)=>b.published.localeCompare(a.published)).slice(0,max);
}
export async function refresh({fetcher=fetch,now=new Date(),output=path.join(ROOT,'data/topics.json')}={}){
 const siteFilter='('+ALLOWED.map(d=>'site:'+d).join(' OR ')+')',all=[],failures=[];let succeeded=0;
 for(let i=0;i<TOPICS.length;i+=3){await Promise.all(TOPICS.slice(i,i+3).map(async([category,query])=>{try{const q=`(India OR Modi OR BJP) ${query} when:30d ${siteFilter}`,u=new URL('https://news.google.com/rss/search');u.search=new URLSearchParams({q,hl:'en-IN',gl:'IN',ceid:'IN:en'}).toString();const res=await fetcher(u,{signal:AbortSignal.timeout(20000),headers:{'User-Agent':'PressroomTopicIndex/1.0 (+public RSS; headline links only)'}});if(!res.ok)throw Error('HTTP '+res.status);all.push(...parseFeed(await res.text(),category,now));succeeded++}catch(e){failures.push(category+': '+e.message)}}))}
 const stories=select(all);if(succeeded<3||stories.length<3)throw Error('Feed coverage too low; last successful feed retained. '+failures.join('; '));
 const payload={schemaVersion:1,collectedAt:now.toISOString(),disclaimer:'Automated headline collection; not a finding that Modi refused to answer.',feedsSucceeded:succeeded,feedErrors:failures,stories};await fs.mkdir(path.dirname(output),{recursive:true});const temp=output+'.tmp';await fs.writeFile(temp,JSON.stringify(payload,null,2)+'\n');await fs.rename(temp,output);return payload;
}
if(process.argv[1]&&path.resolve(process.argv[1])===fileURLToPath(import.meta.url))refresh().then(p=>console.log(`Collected ${p.stories.length} headlines from ${p.feedsSucceeded} feeds`)).catch(e=>{console.error(e.message);process.exitCode=1});
