
const menu = document.querySelector('.menu');
const links = document.querySelector('.links');
if(menu) menu.addEventListener('click',()=>links.classList.toggle('open'));
const path = location.pathname.split('/').pop() || 'index.html';
document.querySelectorAll('.links a').forEach(a=>{
  const href=a.getAttribute('href');
  if(href===path || (path==='' && href==='index.html')) a.classList.add('active');
});
