'use strict';
const data=window.NEXUS;
const pl=window.NEXUS_PL;
let language="en";
const t=value=>language==="pl"?(pl.terms[value]||value):value;
const localized=(category,i,item)=>language==="pl"?{...item,...pl[category][i]}:item;
const $=id=>document.getElementById(id);
function el(tag,cls,text){const node=document.createElement(tag);if(cls)node.className=cls;if(text!==undefined)node.textContent=text;return node;}
function empty(parent,title,description){const box=el('div','empty');box.append(el('strong','',title),el('span','',description));parent.append(box);}
function links(parent,items){if(!items)return;const box=el('div','links');for(const [label,url] of Object.entries(items)){try{const u=new URL(url,location.href);if(!['http:','https:'].includes(u.protocol))continue;const a=el('a','',label+' ↗');a.href=u.href;box.append(a);}catch{}}if(box.children.length)parent.append(box);}
function renderResearch(){
$("research-list").replaceChildren();$("project-list").replaceChildren();
for(const [i,item] of data.research.entries()){const r=localized("research",i,item);const c=el('article','research-card');c.append(el('span','index',String(i+1).padStart(2,'0')+' /'),el('h3','',r.title),el('p','',r.description));$('research-list').append(c);}
for(const [i,item] of (data.projects||[]).entries()){const p=localized("projects",i,item);const c=el('article','publication');c.append(el('div','meta',p.meta),el('h3','',p.title),el('p','',p.description));if(p.outcome)c.append(el('p','',p.outcome));$('project-list').append(c);}
}
const yearNumber=y=>parseInt(y,10);
let limit=10;
const years=[...new Set(data.publications.map(p=>String(p.year)))].sort((a,b)=>yearNumber(b)-yearNumber(a));for(const y of years){const o=el('option','',y);o.value=y;$('year').append(o);}
function renderPublications(){const parent=$('publication-list');parent.replaceChildren();const q=$('search').value.trim().toLocaleLowerCase();const year=$('year').value;const filtered=data.publications.filter(p=>(!year||String(p.year)===year)&&[p.title,(p.authors||[]).join(' '),p.venue,p.type,t(p.type)].join(' ').toLocaleLowerCase().includes(q)).sort((a,b)=>yearNumber(b.year)-yearNumber(a.year));$('more-publications').hidden=filtered.length<=limit;if(!filtered.length){empty(parent,t(data.publications.length?'No matching publications.':'Publication list coming soon.'),t(data.publications.length?'Try a different search or year.':'Our research bibliography will be added here.'));return;}for(const p of filtered.slice(0,limit)){const c=el('article','publication');c.append(el('div','meta',[p.year,t(p.type)].filter(Boolean).join(' · ')),el('h3','',p.title),el('p','',(p.authors||[]).join(', ')),el('p','',p.venue||''));links(c,p.links);parent.append(c);}}
function resetPublications(){limit=10;renderPublications();}$('search').addEventListener('input',resetPublications);$('year').addEventListener('change',resetPublications);$('more-publications').addEventListener('click',()=>{limit+=10;renderPublications();});
function renderPeople(){ $("people-list").replaceChildren();
const groups=['Scientific Supervisor','Executive Board','Research community','Alumni'];if(!data.people.length)empty($('people-list'),t('Team directory coming soon.'),t('Profiles will be added once the public member list is confirmed.'));else{for(const group of [...new Set([...groups,...data.people.map(p=>p.group||'Members')])]){const members=data.people.filter(p=>(p.group||'Members')===group);if(!members.length)continue;$('people-list').append(el('h3','',t(group)));const grid=el('div','people-grid');for(const p of members){const c=el('article','person');let avatar;if(p.photo){avatar=el('img','avatar');avatar.src=p.photo;avatar.alt='';avatar.loading='lazy';}else avatar=el('div','avatar',p.name.split(/\s+/).slice(0,2).map(s=>s[0]).join(''));c.append(avatar,el('h3','',p.name),el('div','meta',t(p.role||'')),el('p','',p.interests||''));links(c,p.links);grid.append(c);}$('people-list').append(grid);}}
}
function renderNews(){ $('news-list').replaceChildren();
if(!data.news.length)empty($('news-list'),t('Updates coming soon.'),t('Seminar announcements and research news will appear here.'));else for(const item of [...data.news].sort((a,b)=>b.date.localeCompare(a.date))){const n=localized('news',data.news.indexOf(item),item);const c=el('article','news-item');const date=new Date(n.date.length===7?n.date+'-01T00:00:00':n.date+'T00:00:00');c.append(el('div','meta',[Number.isNaN(date.getTime())?n.date:date.toLocaleDateString(language==='pl'?'pl-PL':'en-GB',n.date.length===7?{month:'long',year:'numeric'}:{day:'numeric',month:'long',year:'numeric'}),n.type].filter(Boolean).join(' · ')),el('h3','',n.title),el('p','',n.description||''));links(c,n.links);$('news-list').append(c);}
}
const menu=document.querySelector('.menu'),nav=$('navigation');function closeMenu(){nav.classList.remove('open');menu.setAttribute('aria-expanded','false');}menu.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));});nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMenu));document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu();});$('copyright-year').textContent=new Date().getFullYear();
if('IntersectionObserver' in window){const obs=new IntersectionObserver(entries=>{for(const entry of entries){if(entry.isIntersecting){nav.querySelectorAll('a').forEach(a=>a.classList.toggle('active',a.hash==='#'+entry.target.id));}}},{rootMargin:'-20% 0px -55% 0px'});document.querySelectorAll('main section[id]').forEach(s=>obs.observe(s));}

pl.terms['Research contribution']='Praca naukowa';
function setLanguage(next){
 language=next; document.documentElement.lang=next;
 document.title=next==='pl'?'KNISI Nexus | Politechnika Warszawska':'KNISI Nexus | Warsaw University of Technology';
 document.querySelectorAll('[data-i18n]').forEach(node=>{node.innerHTML=pl.static[node.dataset.i18n][next];});
 $('language').textContent=next==='pl'?'EN':'PL'; $('language').setAttribute('aria-label',next==='pl'?'Switch to English':'Przełącz na język polski');
 $('search').placeholder=next==='pl'?'Tytuł, autor, konferencja…':'Title, author, venue…'; $('year').options[0].textContent=t('All years');
 menu.setAttribute('aria-label',next==='pl'?'Otwórz lub zamknij menu':'Toggle navigation'); nav.setAttribute('aria-label',next==='pl'?'Menu główne':'Main navigation');
 renderResearch();renderPublications();renderPeople();renderNews();
 try{localStorage.setItem('nexus-language',next);}catch{}
 const url=new URL(location.href);url.searchParams.set('lang',next);try{history.replaceState(null,'',url);}catch{}
}
$('language').addEventListener('click',()=>setLanguage(language==='en'?'pl':'en'));
let initial=new URLSearchParams(location.search).get('lang');if(!['en','pl'].includes(initial)){try{initial=localStorage.getItem('nexus-language');}catch{}}
setLanguage(initial==='pl'?'pl':'en');
