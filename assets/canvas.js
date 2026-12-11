/* Fundo de prancheta: guias, réguas e medidas reais da seleção */
(function(){
  var b=document.body;
  var g=document.createElement('div');g.className='guias';b.appendChild(g);
  var h=document.createElement('div');h.className='regua h';
  var v=document.createElement('div');v.className='regua v';
  b.appendChild(h);b.appendChild(v);
  var mh=document.createElement('i');mh.className='mk2';h.appendChild(mh);
  var mv=document.createElement('i');mv.className='mk2';v.appendChild(mv);
  function numeros(){
    [].slice.call(document.querySelectorAll('.regua span')).forEach(function(s){s.remove()});
    var W=innerWidth,H=document.documentElement.scrollHeight;
    for(var x=100;x<W;x+=100){var s=document.createElement('span');s.style.left=x+'px';s.textContent=x;h.appendChild(s)}
    for(var y=100;y<H-92;y+=100){var t=document.createElement('span');t.style.top=y+'px';t.textContent=y;v.appendChild(t)}
    [].slice.call(document.querySelectorAll('.sel')).forEach(function(el){
      var em=el.querySelector('.bx em');if(em)em.textContent=Math.round(el.offsetWidth)+' × '+Math.round(el.offsetHeight);
    });
  }
  addEventListener('mousemove',function(e){
    h.classList.add('on');v.classList.add('on');
    mh.style.left=e.clientX+'px';mv.style.top=(e.pageY-92)+'px';
  });
  document.addEventListener('mouseleave',function(){h.classList.remove('on');v.classList.remove('on')});
  addEventListener('resize',numeros);addEventListener('load',numeros);
  if(document.fonts&&document.fonts.ready)document.fonts.ready.then(numeros);
  numeros();
})();
