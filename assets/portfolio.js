(function(){
  var P=JSON.parse(document.getElementById('projetos').textContent);
  var mo=document.querySelector('.mo');document.body.appendChild(mo);var box=mo.querySelector('.mo-c'),ultimo=null;
  function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
  function tags(p){return '<div class="fiz">'+p.fiz.map(function(t){return '<span>'+esc(t)+'</span>'}).join('')+'</div>'}
  // filtros
  document.querySelectorAll('.filtros button').forEach(function(b){b.addEventListener('click',function(){
    document.querySelectorAll('.filtros button').forEach(function(x){x.classList.toggle('on',x===b)});
    document.querySelectorAll('.pc').forEach(function(c){c.hidden=!(b.dataset.f==='todos'||c.dataset.tipo===b.dataset.f||c.dataset.tipo==='todos')});
  })});
  function abrir(id,semHash){
    var p=P.find(function(x){return x.id===id});if(!p)return;
    if(p.tipo==='sites'){
      box.innerHTML='<div class="ms"><div class="pc-im"><div class="jan"><div class="bar"><i></i><i></i><i></i></div><img src="assets/portfolio/'+p.img+'-desktop.jpg" alt="'+esc(p.tit)+' no computador"></div><div class="tel"><img src="assets/portfolio/'+p.img+'-celular.jpg" alt="'+esc(p.tit)+' no celular"></div></div>'+
        '<div><span class="meta">'+p.meta+'</span><h2>'+esc(p.tit)+'</h2><p>'+esc(p.txt)+'</p>'+tags(p)+'<div class="acoes">'+
        (p.url?'<a class="btn" href="'+p.url+'" target="_blank" rel="noopener">Ver site no ar →</a>':'<span class="breve-t">Em breve: acesso ao site disponível</span>')+'</div></div></div>';
    }else{
      var s='',m='',d='';
      for(var i=1;i<=p.n;i++){var src='assets/portfolio/carrosseis/'+p.slug+'-'+(i<10?'0':'')+i+'.jpg';
        s+='<img src="'+src+'" alt="'+esc(p.tit)+', slide '+i+' de '+p.n+'" draggable="false">';
        m+='<button type="button" data-i="'+(i-1)+'" aria-label="Slide '+i+'"><img src="'+src+'" alt=""></button>';
        d+='<button type="button" data-i="'+(i-1)+'" aria-label="Slide '+i+'"></button>';}
      box.innerHTML='<div class="mc"><div class="mc-palco"><div class="mc-trilho"><div class="mc-fita">'+s+'</div></div>'+
        (p.n>1?'<button class="mc-seta ant" type="button" aria-label="Anterior">←</button><button class="mc-seta prox" type="button" aria-label="Próximo">→</button><div class="mc-pontos">'+d+'</div>':'')+'</div>'+
        '<div class="mc-info"><span class="meta">'+p.meta+'</span><h2>'+esc(p.tit)+'</h2><p>'+esc(p.txt)+'</p>'+tags(p)+
        (p.n>1?'<span class="mc-cont"></span><div class="mc-minis">'+m+'</div>':'')+'</div></div>';
      if(p.n>1)carrossel(p.n);
    }
    ultimo=document.activeElement;
    mo.hidden=false;document.body.classList.add('travado');mo.querySelector('.mo-x').focus();
    if(!semHash)history.replaceState(null,'','#'+id);
  }
  var atual=0,total=0;
  function ir(i){
    atual=Math.max(0,Math.min(total-1,i));
    box.querySelector('.mc-fita').style.transform='translateX('+(-100*atual)+'%)';
    box.querySelectorAll('.mc-pontos button,.mc-minis button').forEach(function(b){b.classList.toggle('on',+b.dataset.i===atual)});
    box.querySelector('.mc-cont').textContent=(atual+1)+' de '+total;
    box.querySelector('.ant').disabled=atual===0;box.querySelector('.prox').disabled=atual===total-1;
  }
  function carrossel(n){
    total=n;atual=0;
    box.querySelector('.ant').onclick=function(){ir(atual-1)};
    box.querySelector('.prox').onclick=function(){ir(atual+1)};
    box.querySelectorAll('.mc-pontos button,.mc-minis button').forEach(function(b){b.onclick=function(){ir(+b.dataset.i)}});
    var t=box.querySelector('.mc-trilho'),x0=null,y0=0;
    t.addEventListener('pointerdown',function(e){x0=e.clientX;y0=e.clientY});
    t.addEventListener('pointerup',function(e){if(x0===null)return;var dx=e.clientX-x0,dy=e.clientY-y0;x0=null;
      if(Math.abs(dx)>40&&Math.abs(dx)>Math.abs(dy))ir(atual+(dx<0?1:-1));else if(Math.abs(dx)<6){var r=t.getBoundingClientRect();ir(atual+(e.clientX>r.left+r.width/2?1:-1))}});
    ir(0);
  }
  function fechar(){mo.hidden=true;box.innerHTML='';total=0;document.body.classList.remove('travado');history.replaceState(null,'',location.pathname);if(ultimo)ultimo.focus()}
  document.querySelectorAll('button.pc').forEach(function(c){c.addEventListener('click',function(){abrir(c.dataset.id)})});
  mo.querySelector('.mo-x').addEventListener('click',fechar);
  mo.querySelector('.mo-bg').addEventListener('click',fechar);
  addEventListener('keydown',function(e){if(mo.hidden)return;
    if(e.key==='Escape')fechar();else if(total&&e.key==='ArrowRight')ir(atual+1);else if(total&&e.key==='ArrowLeft')ir(atual-1)});
  var q=new URLSearchParams(location.search).get('p');if(q){history.replaceState(null,'',location.pathname+'#'+q);abrir(q,true)}else if(location.hash.length>1)abrir(location.hash.slice(1),true);
})();
