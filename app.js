'use strict';
const articles=[
{id:1,category:'Tanzania',symbol:'TZ',title:'A new generation takes the training ground',summary:'Why structured coaching and long-term feedback are crucial to developing young players.',body:['A youth academy’s most important work often happens away from matchday. Well-structured training allows young players to practise first touch, positional understanding and teamwork.','A coach can build a more complete picture of a player by combining observation with regular feedback. Long-term development matters more than isolated results.']},
{id:2,category:'Africa',symbol:'AF',title:'Across borders: scouting beyond the usual map',summary:'How clubs could discover overlooked talent in emerging regional competitions.',body:['A scouting network needs a common framework for comparing talent across regional leagues. Consistent evaluation can help explain a player’s strengths more accurately than a single highlight reel.','Independent reporting can provide additional context, from coaching methods to development opportunities, while protecting confidential sources.']},
{id:3,category:'Global',symbol:'90+',title:'A changing game: football’s evolving rhythm',summary:'Pressing, recovery and space in modern football.',body:['An aggressive press can recover the ball high up the pitch, but it can also leave space for the opponent to attack. The balance between pressure and coverage is central to the approach.','How quickly players reorganize after losing the ball can be just as important as their ability to create chances.']},
{id:4,category:'Transfers',symbol:'↔',title:'The anatomy of a transfer rumour',summary:'What separates an anonymous tip from confirmed information.',body:['A transfer tip is not the same thing as a completed deal. Corroboration, precise language and editorial scrutiny all matter before a report reaches readers.','A newsroom should distinguish an initial enquiry from a negotiation, an agreement and a signed contract. Protecting a source does not remove the need to verify the information.']},
{id:5,category:'Analysis',symbol:'XI',title:'Breaking the low block: a tactical notebook',summary:'Three ways to find space against a compact defensive shape.',body:['Against a compact defensive block, width can stretch the opposition’s shape. Timing a third-player run can create space in areas that direct passes cannot reach.','Controlled tempo lets an attacking side move opponents before attempting a decisive pass. The aim is to create higher-quality chances rather than force a shot.']},
{id:6,category:'Tanzania',symbol:'11',title:'Football culture beyond the ninety minutes',summary:'The people and community networks that make local football possible.',body:['Community football relies on the efforts of volunteers, coaches and supporters. Local tournaments can give young players opportunities to compete and learn.','Reporting on those perspectives expands the football conversation beyond results and standings.']},
];
const state={category:'All',query:'',saved:new Set(),active:null,step:0};
const byId=id=>document.getElementById(id);
const elem=(tag,className,text)=>{const n=document.createElement(tag);if(className)n.className=className;if(text!==undefined)n.textContent=text;return n};
function card(a){
 const c=elem('article','card');
 const content=elem('div','card-content');content.append(elem('div','tag',a.category),elem('h3','',a.title),elem('p','',a.summary));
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
 state.active=a.id;byId('articleCategory').textContent=a.category;byId('articleTitle').textContent=a.title;byId('articleBody').replaceChildren(...a.body.map(p=>elem('p','',p)));byId('dialogSave').textContent=state.saved.has(a.id)?'Remove saved story':'Save story';byId('articleDialog').showModal();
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
byId('featuredStory').addEventListener('click',()=>openArticle(articles.find(a=>a.id===1)));
document.querySelectorAll('[data-feature]').forEach(b=>b.addEventListener('click',()=>openArticle(articles.find(a=>a.id===Number(b.dataset.feature)))));
if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
 const observer=new IntersectionObserver(items=>{for(const item of items)if(item.isIntersecting){item.target.classList.remove('reveal-pending');item.target.classList.add('reveal-done');observer.unobserve(item.target)}},{threshold:.1});
 document.querySelectorAll('.metrics, .section-heading').forEach(el=>{el.classList.add('reveal-pending');observer.observe(el)});
}
