const io=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting&&e.target.classList.add('in')),{threshold:.15});document.querySelectorAll('.reveal').forEach(el=>io.observe(el));
const warmed=new Set();
async function warmPage(link){
 if(warmed.has(link.href))return;
 warmed.add(link.href);
 try{const html=await(await fetch(link.href)).text();const doc=new DOMParser().parseFromString(html,'text/html');doc.querySelectorAll('.masonry img').forEach((img,i)=>{if(i<6){const photo=new Image();photo.src=img.getAttribute('src');}});}catch{}
}
document.querySelectorAll('.wcard').forEach(link=>{link.addEventListener('pointerenter',()=>warmPage(link));link.addEventListener('focus',()=>warmPage(link));link.addEventListener('pointerdown',()=>warmPage(link));});
