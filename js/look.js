/* 하위 페이지 공통 : 새 디자인(css/shop.css)을 입히고 왼쪽 메뉴를 넣습니다 */
(function(){var H=document.documentElement,D=document;
H.setAttribute('data-look','shop');
D.write('<link rel="stylesheet" href="css/shop.css?v=20270102b">');
if(!D.querySelector('link[href*="pretendard"]'))D.write('<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/pretendard@1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.css">');
var M=[['index.html','홈','<path d="M4 10.5 12 4l8 6.5V20h-5.5v-5h-5v5H4z"/>'],
['prep.html','준비','<path d="M5 4h14v16H5z"/><path d="m8.500 9 1.500 1.500L12.500 8M8.500 15l1.500 1.500 2.500-2.500M15 9.500h1.500M15 15.500h1.500"/>'],
['resources.html','자료실','<path d="M3.500 6.500h6l2 2.500h9v10h-17z"/>'],
['board.html','게시판','<path d="M4 5h16v11H11l-4.500 4v-4H4z"/>'],
['index.html#contact','문의','<path d="M4 12 20 4.500 15.500 20l-3.500-6z"/>']];
D.addEventListener('DOMContentLoaded',function(){
 var page=location.pathname.split('/').pop()||'index.html',cur=page==='resources.html'||page==='board.html'?page:'prep.html';
 var a=D.createElement('aside');a.className='shop-side';
 a.innerHTML='<a class="shop-mark" href="index.html" aria-label="멘피디 첫 화면으로"><img src="images/ycontents-icon-black.svg" alt="" width="28" height="30"></a><nav aria-label="전체 메뉴">'+M.map(function(m){return '<a href="'+m[0]+'"'+(m[0]===cur?' aria-current="true"':'')+'><svg viewBox="0 0 24 24" aria-hidden="true">'+m[2]+'</svg>'+m[1]+'</a>'}).join('')+'</nav>';
 D.body.insertBefore(a,D.body.firstChild)})})();
