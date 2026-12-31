// Phone menu
const menu=document.querySelector('.menu'),nav=document.querySelector('#nav');
menu.onclick=()=>menu.setAttribute('aria-expanded',nav.classList.toggle('open'));

// The top bar is clear over the page header and turns white after scrolling
const bar=document.querySelector('.bar'),onScroll=()=>bar.classList.toggle('scrolled',scrollY>40);
addEventListener('scroll',onScroll,{passive:true});onScroll();

// Photo viewer: every link inside a .gal opens here. Without JavaScript the links open the photo itself.
if(document.querySelector('.gal')&&window.HTMLDialogElement){
  const box=document.createElement('dialog');box.className='view';box.setAttribute('aria-label','Photo viewer');
  box.innerHTML='<img alt=""><p></p><div><button type="button">Previous</button><button type="button">Next</button><button type="button">Close</button></div>';
  document.body.append(box);
  const [prev,next,close]=box.querySelectorAll('button');let set=[],i=0;
  const show=n=>{i=(n+set.length)%set.length;const alt=set[i].querySelector('img').alt,im=box.querySelector('img');im.src=set[i].href;im.alt=alt;box.querySelector('p').textContent=alt};
  document.querySelectorAll('.gal').forEach(g=>{const links=[...g.querySelectorAll('a')];links.forEach((a,n)=>a.onclick=e=>{if(e.ctrlKey||e.metaKey||e.shiftKey)return;e.preventDefault();set=links;show(n);box.showModal()})});
  prev.onclick=()=>show(i-1);next.onclick=()=>show(i+1);close.onclick=()=>box.close();
  box.onclick=e=>{if(e.target===box)box.close()};
  box.onkeydown=e=>{if(e.key==='ArrowLeft')show(i-1);if(e.key==='ArrowRight')show(i+1)};
}
