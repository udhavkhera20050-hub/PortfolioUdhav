const imgs=["https://portfolio-udhav.vercel.app/asset/images/Chhatrapati%20shivaji%20maharaj.jpg", "https://portfolio-udhav.vercel.app/asset/images/Happy%20Navratri.png", "https://portfolio-udhav.vercel.app/asset/images/JASPRIT%20BUMRAH.jpg", "https://portfolio-udhav.vercel.app/asset/images/happy%20ganesh%20chaturthi.png", "https://portfolio-udhav.vercel.app/asset/images/happy%20navartri.jpg", "https://portfolio-udhav.vercel.app/asset/images/it%20time%20for%20better%20frames.jpg", "https://portfolio-udhav.vercel.app/asset/images/sanju%20samson%20player%20of%20the%20tournament.jpg", "https://portfolio-udhav.vercel.app/asset/images/sanjusamson.jpg", "https://portfolio-udhav.vercel.app/asset/images/video%20editing%20services.jpg"];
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
