// Wellora scripts: beginner-friendly, vanilla JS
// 1. Shadow on navbar after scrolling
const nav=document.querySelector('.wl-nav');
addEventListener('scroll',()=>nav.classList.toggle('scrolled',scrollY>20));
// 2. Reveal elements as they enter the screen
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12});
document.querySelectorAll('.reveal').forEach(el=>io.observe(el));
// 3. Newsletter validation (front-end only)
document.querySelectorAll('.nl-form').forEach(f=>f.addEventListener('submit',e=>{e.preventDefault();
 const inp=f.querySelector('input'),msg=f.querySelector('.nl-msg'),ok=/^[^\\s@]+@[^\\s@]+\\.[^\\s@]{2,}$/.test(inp.value.trim());
 inp.classList.toggle('is-invalid',!ok);msg.classList.toggle('error',!ok);
 if(!ok){msg.textContent='Please enter a valid email address, like name@example.com.';inp.focus();return}
 msg.textContent='Thank you! You are subscribed (demo only, nothing was sent).';f.reset();}));
// 3b. Breathing guide text
const bt=document.getElementById('breathTxt');if(bt){let on=true;setInterval(()=>{on=!on;bt.textContent=on?'Breathe in':'Breathe out'},4000)}
// 4. Close mobile menu after tapping a link
document.querySelectorAll('#mainNav a').forEach(a=>a.addEventListener('click',()=>{const c=document.getElementById('mainNav');
 if(c.classList.contains('show'))bootstrap.Collapse.getOrCreateInstance(c).hide();}));
// 5. Blog: search + category filter + pagination
const grid=document.getElementById('postGrid');
if(grid){
 const cards=[...grid.children],perPage=6,pager=document.getElementById('pager'),input=document.getElementById('blogSearch');
 let cat=new URLSearchParams(location.search).get('cat')||'All',page=1;
 if(!document.querySelector('.pill[data-filter="'+cat+'"]'))cat='All';
 function btn(t,fn,cls,label,dis){const b=document.createElement('button');b.textContent=t;b.className=cls||'';b.disabled=!!dis;b.setAttribute('aria-label',label||'Page '+t);b.onclick=fn;pager.append(b)}
 function render(){
  const q=input.value.trim().toLowerCase();
  const hits=cards.filter(c=>(cat==='All'||c.dataset.cat===cat)&&c.dataset.text.includes(q));
  const n=Math.max(1,Math.ceil(hits.length/perPage));page=Math.min(page,n);
  cards.forEach(c=>c.hidden=true);
  hits.slice((page-1)*perPage,page*perPage).forEach(c=>{c.hidden=false;c.querySelector('.reveal')?.classList.add('in')});
  document.getElementById('noRes').hidden=hits.length>0;
  document.getElementById('resCount').textContent=hits.length+(hits.length===1?' article':' articles')+(cat!=='All'?' in '+cat:'');
  pager.innerHTML='';
  if(n>1){const go=p=>()=>{page=p;render();grid.scrollIntoView({behavior:'smooth',block:'start'})};
   btn('Prev',go(page-1),'nav-b','Previous page',page===1);
   for(let i=1;i<=n;i++)btn(i,go(i),i===page?'active':'');
   btn('Next',go(page+1),'nav-b','Next page',page===n);}
  document.querySelectorAll('.pill').forEach(p=>p.classList.toggle('active',p.dataset.filter===cat));
 }
 document.querySelectorAll('.pill').forEach(p=>p.onclick=()=>{cat=p.dataset.filter;page=1;render()});
 input.addEventListener('input',()=>{page=1;render()});render();
}
// 6. Highlight current section in article table of contents
const toc=[...document.querySelectorAll('.toc a')];
if(toc.length){addEventListener('scroll',()=>{let cur=toc[0];toc.forEach(a=>{const s=document.querySelector(a.getAttribute('href'));if(s&&s.getBoundingClientRect().top<160)cur=a});toc.forEach(a=>a.classList.toggle('on',a===cur))})}
