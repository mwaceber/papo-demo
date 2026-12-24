'use strict';
const articles=[
{id:1,category:'Tanzania',symbol:'TZ',title:'A new generation takes the training ground',summary:'A fictional look at how a local academy could build the next wave of talent.',body:['A fictional academy in Dar es Salaam has invited a new group of youth players to a structured development programme. The imagined initiative focuses on first touch, positional understanding and teamwork.','In this sample article, the newsroom explores why regular feedback and long-term coaching matter more than isolated results. No real club or player is involved.']},
{id:2,category:'Africa',symbol:'AF',title:'Across borders: scouting beyond the usual map',summary:'How clubs could discover overlooked talent in emerging regional competitions.',body:['This fictional feature imagines a network of coaches and independent scouts comparing young talent across regional leagues. The emphasis is on consistent evaluation rather than a single highlight reel.','A future reporting platform could connect verified reporters across countries while respecting source confidentiality.']},
{id:3,category:'Global',symbol:'90+',title:'A changing game: football’s evolving rhythm',summary:'An illustrative editorial about pressing, recovery and space in modern football.',body:['A fictional match analysis considers how a high press can leave spaces for counterattacks. The example presents general tactical concepts without attributing them to a real match.','The newsroom format is designed for readable, evidence-aware sports storytelling.']},
{id:4,category:'Transfers',symbol:'↔',title:'The anatomy of a transfer rumour',summary:'A sample feature on separating anonymous tips from confirmed information.',body:['In a fictional transfer window, a report reaches an editor from a verified demo reporter. The editor requests corroboration and checks the language before any publication decision.','This sample stresses the difference between a rumour and confirmed fact. Anonymous publication does not remove the need for editorial scrutiny.']},
{id:5,category:'Analysis',symbol:'XI',title:'Breaking the low block: a tactical notebook',summary:'An example of reader-friendly football analysis with no real match claims.',body:['The imagined tactical scenario places a team against a compact defensive shape. Width, third-player runs and controlled tempo are three ideas a coach might explore.','The article illustrates analytical storytelling planned for PAPO, not an actual match report.']},
{id:6,category:'Tanzania',symbol:'11',title:'Football culture beyond the ninety minutes',summary:'A fictional community story about the people who make local sport possible.',body:['An imagined community tournament brings together volunteers, coaches and supporters. The feature is written as a fictional demonstration of PAPO’s local-first editorial direction.','Community perspectives and verified field reporting are central to the planned platform.']},
];
const state={category:'All',query:'',saved:new Set(),active:null,step:0};
const byId=id=>document.getElementById(id);
const elem=(tag,className,text)=>{const n=document.createElement(tag);if(className)n.className=className;if(text!==undefined)n.textContent=text;return n};
function card(a){
 const c=elem('article','card'),art=elem('div','card-art');art.setAttribute('aria-hidden','true');art.append(elem('span','',a.symbol));c.append(art);
 const content=elem('div','card-content');content.append(elem('div','tag',a.category+' · FICTIONAL'),elem('h3','',a.title),elem('p','',a.summary));
 const actions=elem('div','card-actions'),read=elem('button','','Read story'),save=elem('button','',state.saved.has(a.id)?'Saved ✓':'Save');
 read.addEventListener('click',()=>openArticle(a));save.setAttribute('aria-pressed',String(state.saved.has(a.id)));save.setAttribute('aria-label',(state.saved.has(a.id)?'Remove from saved: ':'Save: ')+a.title);save.addEventListener('click',()=>toggleSave(a.id));actions.append(read,save);content.append(actions);c.append(content);return c;
}
function render(){
 const query=state.query.toLowerCase().trim();
 const filtered=articles.filter(a=>(state.category==='All'||a.category===state.category)&&[a.title,a.summary,a.category].join(' ').toLowerCase().includes(query));
 byId('stories').replaceChildren(...(filtered.length?filtered.map(card):[elem('p','empty','No matching stories. Try another search or category.')]));
 const saved=articles.filter(a=>state.saved.has(a.id));byId('savedStories').replaceChildren(...(saved.length?saved.map(card):[elem('p','empty','No saved stories yet. Save an article in the newsroom.')]));
 byId('savedCount').textContent=state.saved.size;
 if(state.active!==null)byId('dialogSave').textContent=state.saved.has(state.active)?'Remove saved story':'Save story';
}
function toggleSave(id){if(state.saved.has(id))state.saved.delete(id);else state.saved.add(id);render()}
function openArticle(a){
 state.active=a.id;byId('articleCategory').textContent=a.category+' · FICTIONAL DEMO';byId('articleTitle').textContent=a.title;byId('articleBody').replaceChildren(...a.body.map(p=>elem('p','',p)));byId('dialogSave').textContent=state.saved.has(a.id)?'Remove saved story':'Save story';byId('articleDialog').showModal();
}
byId('dialogSave').addEventListener('click',()=>toggleSave(state.active));byId('closeDialog').addEventListener('click',()=>byId('articleDialog').close());byId('articleDialog').addEventListener('close',()=>{state.active=null});
document.querySelectorAll('[data-category]').forEach(b=>b.addEventListener('click',()=>{state.category=b.dataset.category;document.querySelectorAll('[data-category]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));render()}));
byId('search').addEventListener('input',e=>{state.query=e.target.value;render()});
function showView(view){document.querySelectorAll('.view').forEach(s=>s.hidden=s.id!==view);document.querySelectorAll('[data-view]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.view===view)));window.scrollTo({top:0,behavior:'instant'});}
document.querySelectorAll('[data-view]').forEach(b=>b.addEventListener('click',()=>showView(b.dataset.view)));document.querySelectorAll('a[href="#home"]').forEach(a=>a.addEventListener('click',()=>showView('reader')));
function updateWorkflow(){
 byId('verify').disabled=state.step>=1;byId('submitStory').disabled=state.step!==1;byId('approve').disabled=state.step!==2;
 byId('verifiedStatus').textContent=state.step>=1?'Demo reporter verified':'Verification pending';
 byId('submissionStatus').textContent=state.step>=2?'Draft queued for editor review':state.step===1?'Ready to submit':'Waiting for verification';
 byId('approvalStatus').textContent=state.step>=3?'Sample approved':state.step===2?'Ready for review':'Waiting for submission';
 byId('publicationStatus').textContent=state.step>=3?'Approved · public preview':'No story approved yet';byId('publication').hidden=state.step<3;
 for(let i=0;i<4;i++)byId('stage'+i).classList.toggle('done',i<state.step||(i===3&&state.step===3));
}
byId('verify').addEventListener('click',()=>{if(state.step===0)state.step=1;updateWorkflow()});
byId('submitStory').addEventListener('click',()=>{if(state.step===1)state.step=2;updateWorkflow()});
byId('approve').addEventListener('click',()=>{if(state.step===2)state.step=3;updateWorkflow()});
byId('reset').addEventListener('click',()=>{state.step=0;updateWorkflow()});
render();updateWorkflow();
if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
 const observer=new IntersectionObserver(items=>{for(const item of items)if(item.isIntersecting){item.target.classList.remove('reveal-pending');item.target.classList.add('reveal-done');observer.unobserve(item.target)}},{threshold:.1});
 document.querySelectorAll('.metrics, .section-heading').forEach(el=>{el.classList.add('reveal-pending');observer.observe(el)});
}
