/* Teléfono que se abre, nombres en vivo y hora del día. Los nombres no salen del navegador. */
(function(){
  const quieto=matchMedia('(prefers-reduced-motion: reduce)');
  const el=(h)=>{const t=document.createElement('template');t.innerHTML=h.trim();return t.content.firstElementChild};
  const suave=x=>{x=Math.min(1,Math.max(0,x));return x*x*(3-2*x)};
  const boton=(que)=>`<button class="abre" type="button" aria-label="Open ${que}"><span>Tap to open</span></button>`;

  document.querySelectorAll('[data-estate]').forEach(c=>{
    const lazy=c.hasAttribute('data-lejos')?'loading="lazy"':'';
    const hoja=l=>`<div class="hoja ${l}"><div><img src="img/estate-cover.webp" alt="" width="720" height="1560" ${lazy}><span class="nombres" data-nombres></span></div></div>`;
    c.append(el(`<div class="pant"><div class="escena" role="img" aria-label="Watercolour of a country estate set for a wedding, from morning to night">
      <img src="img/estate-1.webp" alt="" ${lazy}><img class="f2" src="img/estate-2.webp" alt="" loading="lazy"><img class="f3" src="img/estate-3.webp" alt="" loading="lazy"><img class="f4" src="img/estate-4.webp" alt="" loading="lazy"></div>
      <p class="saludo"><span class="nombres" data-nombres></span>Saturday 12 June 2027</p>${hoja('izq')}${hoja('der')}${boton('The Estate')}</div>`));
    const b=c.querySelector('.abre');
    b.addEventListener('click',()=>alternar(c,b,'The Estate'));
  });
  document.querySelectorAll('[data-porcelain]').forEach(c=>{
    c.classList.add('por');
    c.append(el(`<div class="pant"><img src="img/porcelain-cover.webp" alt="White porcelain envelope with raised blossoms and a cobalt edge" loading="lazy"><video src="img/porcelain-open.mp4" muted playsinline preload="none" width="720" height="1560" aria-hidden="true" tabindex="-1"></video><img class="dentro" src="img/porcelain-inside.webp" alt="" loading="lazy">${boton('Porcelain')}</div>`));
    const b=c.querySelector('.abre'),v=c.querySelector('video');
    v.addEventListener('ended',()=>{if(c.classList.contains('abierta'))c.classList.add('pintada')});
    b.addEventListener('click',()=>{
      const s=alternar(c,b,'Porcelain'); c.classList.remove('pintada');
      if(!s){v.pause();return}
      if(quieto.matches){c.classList.add('pintada');return}
      v.currentTime=0; v.play().catch(()=>c.classList.add('pintada'));
    });
  });
  function alternar(c,b,n){
    const s=c.classList.toggle('abierta');
    b.setAttribute('aria-label',(s?'Close ':'Open ')+n); b.firstElementChild.textContent=s?'Close':'Tap to open';
    c.dispatchEvent(new CustomEvent('abrir',{bubbles:true,detail:s})); return s;
  }
  /* nombres */
  const c1=document.querySelector('[data-n1]'),c2=document.querySelector('[data-n2]');
  function nombres(){
    const t=(c1.value.trim()||'Clara')+' & '+(c2.value.trim()||'Hugo');
    document.querySelectorAll('[data-nombres]').forEach(n=>{n.textContent=t;n.style.setProperty('--ajuste',Math.min(1,15/t.length))});
  }
  [c1,c2].forEach(i=>i.addEventListener('input',nombres)); nombres();
  /* hora del día: cada fase se queda quieta y se funde con la siguiente */
  const FASES=['Morning','The ceremony','Dinner at sunset','Dancing at night'];
  document.querySelectorAll('.dia').forEach(r=>{
    const zona=r.closest('[data-dia]');
    const pinta=()=>{
      const t=r.value/100; zona.style.setProperty('--t',t);
      [zona,...zona.querySelectorAll('.tel')].forEach(z=>[1,2,3].forEach(k=>z.style.setProperty('--f'+(k+1),suave((t-(k-1)/3-.03)/(1/3-.06)).toFixed(3))));
      const f=FASES[Math.min(3,Math.round(t*3))]; r.setAttribute('aria-valuetext',f);
      zona.querySelectorAll('[data-fase]').forEach(x=>x.textContent=f);
    };
    r.addEventListener('input',e=>{const p=e.isTrusted&&zona.querySelector('[data-estate]');if(p&&!p.classList.contains('abierta'))p.querySelector('.abre').click();pinta()}); pinta();
  });
})();
