const root=document.documentElement, theme=document.querySelector('#theme');
function applyTheme(dark){root.classList.toggle('dark',dark);theme.textContent=dark?'Light':'Dark';theme.setAttribute('aria-pressed',String(dark));}
let saved;try{saved=localStorage.getItem('academic-theme');}catch(_){}applyTheme(saved==='dark');
theme.addEventListener('click',()=>{const dark=!root.classList.contains('dark');applyTheme(dark);try{localStorage.setItem('academic-theme',dark?'dark':'light');}catch(_){}});
const menu=document.querySelector('.menu'),nav=document.querySelector('#nav-links');
menu.addEventListener('click',()=>menu.setAttribute('aria-expanded',String(nav.classList.toggle('open'))));
const links=[...nav.querySelectorAll('a')];links.forEach(link=>link.addEventListener('click',()=>{nav.classList.remove('open');menu.setAttribute('aria-expanded','false');}));
function highlight(){let current=links[0];for(const link of links){if(document.querySelector(link.hash).getBoundingClientRect().top<=95)current=link;}links.forEach(link=>{link.classList.toggle('active',link===current);if(link===current)link.setAttribute('aria-current','location');else link.removeAttribute('aria-current');});}
window.addEventListener('scroll',highlight,{passive:true});highlight();

function revealPublication(){const hash=location.hash;if(hash.startsWith('#pub-')){const target=document.getElementById(hash.slice(1));if(target){const parent=target.closest('details.pub-more');if(parent)parent.open=true;target.scrollIntoView({block:'start'});}}}window.addEventListener('hashchange',revealPublication);revealPublication();
