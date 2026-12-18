
const progress=document.getElementById('progress');
const topBtn=document.getElementById('topBtn');
addEventListener('scroll',()=>{const h=document.documentElement;const max=h.scrollHeight-h.clientHeight;if(progress)progress.style.width=(max>0?(h.scrollTop/max)*100:0)+'%';if(topBtn)topBtn.classList.toggle('show',h.scrollTop>600)},{passive:true});
if(topBtn)topBtn.addEventListener('click',()=>scrollTo({top:0,behavior:'smooth'}));
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');io.unobserve(e.target)}}),{threshold:0,rootMargin:"0px 0px -40px 0px"});
document.querySelectorAll('.reveal').forEach(el=>io.observe(el));
const input=document.getElementById('busca');const cards=[...document.querySelectorAll('[data-search]')];const empty=document.getElementById('sem-resultado');let filter='todos';
function applyFilter(){const q=(input?.value||'').toLowerCase().trim();let visible=0;cards.forEach(c=>{const ok=(filter==='todos'||c.dataset.category===filter)&&(!q||c.dataset.search.toLowerCase().includes(q));c.classList.toggle('hidden',!ok);if(ok)visible++});if(empty)empty.classList.toggle('hidden',visible>0)}
if(input)input.addEventListener('input',applyFilter);
document.querySelectorAll('[data-filter]').forEach(b=>b.addEventListener('click',()=>{document.querySelectorAll('[data-filter]').forEach(x=>x.classList.remove('active'));b.classList.add('active');filter=b.dataset.filter;applyFilter()}));
const typed=document.getElementById('typed');
if(typed){const phrases=['entender IA sem jargão','programar com IA como copiloto','aprender fazendo, um artigo por vez'];let pi=0,ci=0,del=false;const tick=()=>{const p=phrases[pi];typed.textContent=p.slice(0,ci);if(!del){ci++;if(ci>p.length){del=true;return setTimeout(tick,1500)}}else{ci--;if(ci===0){del=false;pi=(pi+1)%phrases.length}}setTimeout(tick,del?34:62)};tick()}
