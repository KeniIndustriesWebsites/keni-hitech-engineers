
const menu = document.querySelector('.menu');
const links = document.querySelector('.links');
if(menu) menu.addEventListener('click',()=>links.classList.toggle('open'));
const path = location.pathname.split('/').pop() || 'index.html';
document.querySelectorAll('.links a').forEach(a=>{
  const href=a.getAttribute('href');
  if(href===path || (path==='' && href==='index.html')) a.classList.add('active');
});

// Product photo slots: until a real photo is dropped into assets/products/,
// show the blueprint placeholder instead of a broken image.
document.querySelectorAll('.product-image img').forEach(img=>{
  const fail = () => img.parentElement.classList.add('is-empty');
  img.addEventListener('error', fail);
  if(img.complete && img.naturalWidth === 0) fail();
});
