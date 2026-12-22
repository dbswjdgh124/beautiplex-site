(function(){
  var t=document.querySelector('.nav-toggle'),m=document.getElementById('nav-menu');
  if(t&&m){
    t.addEventListener('click',function(){var o=t.getAttribute('aria-expanded')==='true';t.setAttribute('aria-expanded',String(!o));m.classList.toggle('open',!o);});
    m.addEventListener('click',function(e){if(e.target.closest('a')){t.setAttribute('aria-expanded','false');m.classList.remove('open');}});
    document.addEventListener('keydown',function(e){if(e.key==='Escape'&&m.classList.contains('open')){t.setAttribute('aria-expanded','false');m.classList.remove('open');t.focus();}});
  }
  var items=document.querySelectorAll('.faq details');
  items.forEach(function(d){d.addEventListener('toggle',function(){if(d.open){items.forEach(function(o){if(o!==d)o.open=false;});}});});
})();
