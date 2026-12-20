const imgs=["https://portfolio-udhav.vercel.app/asset/images/pe%20ratio.png", "https://portfolio-udhav.vercel.app/asset/images/pe%20ration.png", "https://portfolio-udhav.vercel.app/asset/images/stock%20market.png", "https://portfolio-udhav.vercel.app/asset/images/what%20are%20stocks%20.....png", "https://portfolio-udhav.vercel.app/asset/images/what%20are%20stocks%20..png", "https://portfolio-udhav.vercel.app/asset/images/what%20are%20stocks.png", "https://portfolio-udhav.vercel.app/asset/images/what%20is%20dividend...png", "https://portfolio-udhav.vercel.app/asset/images/what%20is%20dividend.png", "https://portfolio-udhav.vercel.app/asset/images/what%20is%20stock%20market....png", "https://portfolio-udhav.vercel.app/asset/images/what%20is%20stock%20market..2.png"];
let cur=-1,start=null,suppressClick=false;
const lb=document.getElementById('lb'),li=document.getElementById('lbi');
function show(i){cur=i;li.src=imgs[i];li.alt=document.querySelector('header h1').textContent+' '+(i+1);lb.classList.add('on');document.body.style.overflow='hidden'}
function hide(){cur=-1;lb.classList.remove('on');document.body.style.overflow=''}
function nav(d){if(cur>=0&&imgs.length)show((cur+d+imgs.length)%imgs.length)}
addEventListener('keydown',e=>{if(cur<0){if(e.key==='Escape')location.href='index.html#work';return}if(e.key==='Escape')hide();if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();nav(e.key==='ArrowRight'?1:-1)}});
lb.addEventListener('touchstart',e=>{suppressClick=false;const t=e.touches[0];start=t?{x:t.clientX,y:t.clientY}:null},{passive:true});
lb.addEventListener('touchend',e=>{const t=e.changedTouches[0],s=start;start=null;if(!s||!t)return;const dx=t.clientX-s.x,dy=t.clientY-s.y;if(Math.abs(dx)>=50&&Math.abs(dx)>Math.abs(dy)*1.5){suppressClick=true;nav(dx<0?1:-1)}},{passive:true});
lb.addEventListener('touchcancel',()=>{start=null});
lb.addEventListener('click',e=>{if(suppressClick){suppressClick=false;return}if(e.target===lb)hide()});
