/* Portada de F1, F2 y F3. Un solo reloj (T, en segundos) coloca todas las piezas, así se puede saltar o repetir.
   window.MESA = { tono:'marfil'|'crudo'|'salvia', paso:'difumina'|'convierte'|'jardin' } */
(function(){
  const O=window.MESA,S=window.SOBRE,$=(s,e=document)=>e.querySelector(s),quieto=matchMedia('(prefers-reduced-motion: reduce)');
  const lim=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),mez=(a,b,x)=>a+(b-a)*x,sua=(a,b,x)=>{x=lim((x-a)/(b-a));return x*x*x*(x*(6*x-15)+10)};
  const port=$('.portada'),r=$('.dia'),esc=$('.esc'),tel=$('.tel',esc),pant=$('.pant',tel),abre=$('.abre',tel),carta=$('.carta'),vent=$('.vent'),saca=$('.saca'),boton=$('.otra'),frase=$('[data-frase]');
  /* ---- luz ---- */
  const capas=[...document.querySelectorAll('.lino i')],forma=matchMedia('(max-aspect-ratio: 1/1)');
  const url=i=>`url(img/lino/${O.tono}-${forma.matches?'alto':'ancho'}-${i}.avif)`;
  const viste=()=>capas.forEach((c,i)=>c.style.backgroundImage=url(i));
  capas[0].style.backgroundImage=url(0); addEventListener('load',viste); forma.addEventListener('change',viste);
  const FR=['The cloth is ironed. Nobody has cried yet.','Everyone stands up at once.','The sun goes down behind the speeches.','The candles are lit, and nobody is going home.'];
  function luz(){
    const t=r.value/100,n=t>.8?1:0;                 // la noche cae de una vez: nunca queda texto a medio contraste
    [0,sua(0,.26,t),sua(.22,.46,t),sua(.42,.68,t),n].forEach((o,i)=>{if(i)capas[i].style.opacity=o.toFixed(3)});
    port.style.setProperty('--n',n);port.style.setProperty('--sx',mez(20,-20,t).toFixed(1)+'px');port.style.setProperty('--sy',mez(20,8,Math.sin(Math.PI*t)).toFixed(1)+'px');
    document.body.classList.toggle('noche',!!n);
    const f=FR[Math.min(3,Math.round(t*3))];if(frase.textContent!==f)frase.textContent=f;
  }
  r.addEventListener('input',e=>{luz();if(e.isTrusted){port.classList.add('movido');if(!esc.classList.contains('fin'))termina()}});luz();
  /* ---- sobre ---- */
  const at=$('canvas.at'),fr=$('canvas.fr'),im={detras:[],delante:[]};
  [at,fr].forEach(c=>{c.width=S.ancho;c.height=S.alto});
  const trae=(c,k)=>im[c][k]||(im[c][k]=new Promise(ok=>{const i=new Image();i.onload=()=>{i.ok=1;im[c][k].img=i;ok()};i.onerror=ok;i.src='img/sobre/'+S[c].archivos[k].a}));
  const ult={};
  function cuadro(c,lienzo,i){const k=S[c].indice[i],a=S[c].archivos[k],p=im[c][k];if(ult[c]===k||!p||!p.img)return;ult[c]=k;const g=lienzo.getContext('2d');g.clearRect(0,0,S.ancho,S.alto);g.drawImage(p.img,a.x,a.y,a.w,a.h)}
  /* ---- medidas ---- */
  let M={},T=0,corre=0;
  function mide(){
    const W=esc.clientWidth,H=esc.clientHeight,w=Math.min(H/2.14,W*.7,340),h=w*(.056+.944*19.5/9),E=Math.min(W*.97,H*.86,620),k=E/S.sobre.w;
    M={W,H,w,h,E,k,sx:(W-E)/2,sy:H-E*S.sobre.h/S.sobre.w-6,sh:E*S.sobre.h/S.sobre.w,tx:(W-w)/2,ty:(H-h)/2};
    tel.style.setProperty('--w',w+'px');
    if(carta){M.cw=E*.93;M.ch=E*.63;carta.style.setProperty('--c',M.cw+'px');carta.style.width=M.cw+'px';carta.style.height=M.ch+'px'}
    pon(T);
  }
  const N=S.cuadros-1,AB=.35,FA=AB+N/30;               // la solapa se abre entre AB y FA
  function sobre(dx,dy,z,o,blur=0){
    [at,fr].forEach(c=>{c.style.transform=`translate(${M.sx+dx-S.sobre.x*M.k}px,${M.sy+dy-S.sobre.y*M.k}px) scale(${M.k})`;c.style.opacity=o;c.style.visibility=o<.01?'hidden':'';
      if(z!==1)c.style.transform+=` translate(${S.sobre.x+S.sobre.w/2}px,${S.sobre.y}px) scale(${z}) translate(${-S.sobre.x-S.sobre.w/2}px,${-S.sobre.y}px)`});
  }
  const muestra=(e,o)=>{e.style.opacity=o;e.style.visibility=o<.01?'hidden':'';};
  const POSES={
    /* F1: la carta sale, se difumina y en su lugar aparece el teléfono */
    difumina(T){
      const s=sua(FA-.35,FA+.95,T),b=sua(FA+.7,FA+1.6,T),d=sua(FA+1.5,FA+2.4,T),q=sua(FA+1.75,FA+2.65,T);
      sobre(0,b*M.H*.4,1,1-b);
      const y0=M.sy+M.sh*.055,y1=M.sy-M.ch*.86,yc=(M.H-M.ch)/2,x=(M.W-M.cw)/2;
      carta.style.transform=`translate(${x}px,${mez(mez(y0,y1,s),yc,b)}px) scale(${1+.05*b+.06*d})`;
      carta.style.filter=d>0&&d<1?`blur(${(d*16).toFixed(1)}px)`:'';muestra(carta,1-d);
      tel.style.transform=`translate(${M.tx}px,${M.ty}px) scale(${mez(.94,1,q)})`;tel.style.filter=q>0&&q<1?`blur(${((1-q)*16).toFixed(1)}px)`:'';tel.style.opacity=q;
      return FA+2.65;
    },
    /* F2: la carta es la portada de la invitación; al salir le crece el marco y ya es el teléfono */
    convierte(T){
      const s=sua(FA-.35,FA+1.25,T),b=sua(FA+.55,FA+1.6,T),m=sua(FA+1.45,FA+2.3,T),z0=M.E*.47/M.w;
      sobre(0,b*M.H*.55,1,1-sua(FA+.9,FA+1.6,T));
      const z=mez(z0,1,s),yT=M.sy+M.sh*.07-M.h*.028+M.h*(z0-1)/2;
      tel.style.transform=`translate(${M.tx}px,${mez(yT,M.ty,s)}px) scale(${z})`;tel.style.setProperty('--m',m.toFixed(3));
      saca.style.clipPath=b<1?`inset(-60% -60% ${M.H-(M.sy+M.sh*.97)-b*M.H*.55}px -60%)`:'';tel.style.opacity=T<AB+.4?0:1;
      return FA+2.3;
    },
    /* F3: la vista entra en el jardín del forro, que toma la forma del teléfono */
    jardin(T){
      const e=sua(FA-.1,FA+.2,T),c=sua(FA+.05,FA+1.45,T),d=sua(FA+1.35,FA+2.25,T),f=sua(FA+.95,FA+1.4,T);
      sobre(0,mez(0,M.H*.5-M.sy,c),1+1.1*c,1-sua(FA+.2,FA+1.05,T));
      const cx=M.W/2,cm=M.sh/12.6,x0=M.sx,y0=M.sy-7.05*cm,bw=M.E,bh=14.1*cm*1.0,w=M.w*.944,h=w*19.5/9,R=M.w*.125,tx=cx,ty=M.H/2,dy=mez(M.sy,ty,c);
      const P=[];for(let i=0;i<120;i++){const a=i/120*2*Math.PI,ca=Math.cos(a),sa=Math.sin(a);
        /* rombo, óvalo y rectángulo: una sola curva que cambia de exponente, y al final calza con la pantalla */
        const p=mez(1,7,c*c),A=mez(M.E*.462,w/2,c),B0=mez((sa<0?6.15:5.9)*cm,h/2,c),re=Math.pow(Math.pow(Math.abs(ca)/A,p)+Math.pow(Math.abs(sa)/B0,p),-1/p);
        let q=Math.min(w/2/Math.max(1e-6,Math.abs(ca)),h/2/Math.max(1e-6,Math.abs(sa)));const ex=Math.abs(ca*q)-(w/2-R),ey=Math.abs(sa*q)-(h/2-R);
        if(ex>0&&ey>0){const X=w/2-R,Y=h/2-R,B=Math.abs(ca)*X+Math.abs(sa)*Y;q=B+Math.sqrt(Math.max(0,B*B-(X*X+Y*Y-R*R)))}
        const g=mez(re,q,sua(.7,1,c));
        P.push((ca*g+cx).toFixed(1)+'px '+(sa*g+dy).toFixed(1)+'px')}
      const z=mez(1,h/bh*1.62,c);vent.style.backgroundSize=`${bw*z}px ${bh*z}px`;vent.style.backgroundPosition=`${cx-bw*z*mez(.5,.505,c)}px ${mez(y0,ty-bh*z*.59,c)}px`;
      vent.style.clipPath='polygon('+P.join()+')';muestra(vent,e*(1-d));
      tel.style.transform=`translate(${M.tx}px,${M.ty}px)`;tel.style.opacity=f;
      return FA+2.25;
    }
  };
  function pon(x){T=x;const i=Math.round(lim((T-AB)*30,0,N));cuadro('detras',at,i);cuadro('delante',fr,i);return POSES[O.paso](T)}
  const FIN=60;                                         // cualquier tiempo pasado el final
  const puertas=s=>{if(tel.classList.contains('abierta')!==s)abre.click()};
  let espera=0;
  function termina(){cancelAnimationFrame(corre);clearTimeout(espera);corre=0;pon(FIN);esc.classList.add('fin');puertas(true);boton.textContent='Play it again';espera=setTimeout(()=>port.classList.add('lista'),quieto.matches?0:1500)}
  function empieza(){
    cancelAnimationFrame(corre);clearTimeout(espera);port.classList.remove('lista');esc.classList.remove('fin');puertas(false);boton.textContent='Skip';
    let c0=0;const fin=pon(0);corre=requestAnimationFrame(function f(c){c0=c0||c;const x=(c-c0)/1000;if(x>=fin+.35){termina();return}pon(x);corre=requestAnimationFrame(f)});
  }
  boton.addEventListener('click',()=>corre?termina():empieza());
  new ResizeObserver(mide).observe(esc);mide();
  if(quieto.matches){termina();carga()}
  else{const p=[trae('detras',0),trae('delante',0)];Promise.all(p).then(()=>{if(!T)pon(0)});const lista=carga();
    /* empieza sola cuando la escena está a la vista y sus cuadros ya llegaron */
    new IntersectionObserver((e,o)=>{if(!e.at(-1).isIntersecting)return;o.disconnect();lista.then(()=>setTimeout(()=>{if(!corre&&!esc.classList.contains('fin'))empieza()},400))},{threshold:.45}).observe(esc)}
  function carga(){return Promise.all(['detras','delante'].flatMap(c=>S[c].archivos.map((_,k)=>trae(c,k))))}
  window.PRUEBA={pon:x=>{cancelAnimationFrame(corre);clearTimeout(espera);corre=0;esc.classList.remove('fin');port.classList.remove('lista');pon(x)},FA};
})();
