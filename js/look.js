/* 옷 갈아입기 : 'ink'(지금 옷) ↔ 'soft'(새 옷). 전체를 새 옷으로 바꾸려면 BASE 값을 'soft'로 */
(function(){var BASE='ink',CSS='css/soft.css?v=1223a',H=document.documentElement,K='menpd:look';
function norm(v){return v==='soft'||v==='ink'?v:null}
var q=norm((location.search.match(/[?&]look=(\w+)/)||[])[1]),s=null;
try{if(q)localStorage.setItem(K,q);s=norm(localStorage.getItem(K))}catch(e){}
var now=q||s||BASE;
var FONT='https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css';
function font(){if(document.querySelector('link[href*="pretendardvariable"]'))return;var f=document.createElement('link');f.rel='stylesheet';f.href=FONT;document.head.appendChild(f)}
function link(cb){font();var l=document.getElementById('softcss');if(l){cb&&cb();return}l=document.createElement('link');l.id='softcss';l.rel='stylesheet';l.href=CSS;l.onload=l.onerror=function(){cb&&cb()};document.head.appendChild(l)}
if(now==='soft'){document.write('<link id="softcss" rel="stylesheet" href="'+CSS+'">');H.setAttribute('data-look','soft');document.addEventListener('DOMContentLoaded',font)}
function paint(){[].forEach.call(document.querySelectorAll('[data-look-set]'),function(b){b.setAttribute('aria-pressed',b.getAttribute('data-look-set')===now)})}
window.menpdLook=function(v){now=v;try{localStorage.setItem(K,v)}catch(e){}if(v==='soft')link(function(){H.setAttribute('data-look','soft')});else H.removeAttribute('data-look');paint()};
document.addEventListener('DOMContentLoaded',function(){paint();document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('[data-look-set]');if(!b)return;var y=b.getBoundingClientRect().top;menpdLook(b.getAttribute('data-look-set'));var n=0,t=setInterval(function(){scrollBy({top:b.getBoundingClientRect().top-y,behavior:'instant'});if(++n>10)clearInterval(t)},50)})})})();
