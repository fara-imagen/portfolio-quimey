(()=>{'use strict';
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const raiz=document.documentElement,quieto=matchMedia('(prefers-reduced-motion:reduce)').matches;
const lim=(v,a,b)=>Math.min(b,Math.max(a,v));
if(matchMedia('(hover:none)').matches)raiz.classList.add('tactil');

/* ---------- idioma ---------- */
const EN={salto:'Skip to work',nav:'Sections',idi:'Language',menu:'Menu',n1:'Work',n2:'About',n3:'Services',n4:'Contact',n5:'Experience',rol:'Graphic designer',mouse:'I illustrate with a mouse. Move yours and see.',dedo:'I illustrate with a mouse. Try it with your finger.',ver:'See my work',abrir:'Open',cerrar:'Close',sig:'Next',
t1:'Brand <br>identity',t2:'Social <br>media',t3:'Business <br>brochure',t5:'Illustration',
b0:'I’ve worked all around the agency. <em>Design is where I stayed.</em>',b1:'I talked to clients, ran projects and planned content before I moved fully into design. So when a brief reaches me, I know where it comes from.',b2:'I studied Graphic Design for two years at Universidad de Morón. Then I kept going on my own: I learned to build WordPress sites by practising and making them for clients.',b3:'I feel most at home with social media, web graphics and product content.',b4:'In my free time I illustrate faces and animals from photos, layer by layer, in vectors.',
s1:'Social media',s1d:'Posts, stories and carousels. I also schedule them in Meta Business Suite.',s2:'Brand identity',s2d:'Logo and visual system, ready to use everywhere.',s3:'Web',s3d:'Banners, landing pages and sites in WordPress or Tiendanube.',s4:'E-commerce',s4d:'Product infographics and short videos for Mercado Libre.',s5:'Short video',s5d:'Reels and shorts edited in CapCut.',s6:'Print',s6d:'Signage, stationery, brochures and trade show stands.',s7:'Illustration',s7d:'Portraits, animals and characters in vectors.',h0:'My tools',
e1:'<strong>Graphic designer</strong>In charge of 10 to 15 brands. Social media and web graphics, short videos, brand identities, signage, stationery and trade show stands.',e2:'<strong>Content creator and Project Manager</strong>Up to 10 clients in my care, dealing with them directly. Later, content ideas and strategy for social media, and their design.',e3:'<strong>Content creator and graphic designer</strong>Social media content, Meta Ads campaigns, website maintenance and a brochure with the business proposal.',e4a:'since 2018',e4:'<strong>Graphic designer</strong>Logos, brand identities, social media content, WordPress sites and vector illustrations, from the idea to delivery.',
hv:'Let’s talk',c1:'Send me an email',c2:'Opens the chat directly',f1:'Buenos Aires, Argentina',f2:'Back to top',
d1:'Logos for brands in home decor, accessories, psychology, insurance, art and more.',d2:'Carousels, posts and profile grids. Each brand in its own voice.',fr:'Dried fruit',ck:'CK, engagement rings',vd:'Victoria Depetris, psychologist',d3:'Business proposal for Modo Automático: who they are, what they do and how they work, in pages that are easy to present.',d4:'A site built from scratch in WordPress for a marketing agency. I brought them several ideas, they picked one and I made it: banners and images in Illustrator, and the whole build in WordPress.',d5:'Faces, animals and characters in flat layers, all in vectors and drawn with a mouse.',
titulo:'Quimey Munilla | Graphic designer in Buenos Aires',desc:'Portfolio of Quimey Munilla, graphic designer: brand identity, social media, brochures, websites and vector illustration.'};
const ES={titulo:document.title,desc:$('meta[name=description]').content};
$$('[data-t]').forEach(e=>ES[e.dataset.t]??=e.innerHTML);$$('[data-ta]').forEach(e=>ES[e.dataset.ta]??=e.getAttribute('aria-label'));$$('img[data-en]').forEach(e=>e.dataset.es=e.alt);
let idioma='es';
function ponerIdioma(l){idioma=l;const D=l==='en'?EN:ES;raiz.lang=l;document.title=D.titulo;$('meta[name=description]').content=D.desc;
 $$('[data-t]').forEach(e=>{e.innerHTML=D[e.dataset.t]});$$('[data-ta]').forEach(e=>e.setAttribute('aria-label',D[e.dataset.ta]));$$('img[data-en]').forEach(e=>e.alt=e.dataset[l]);
 $$('.idi button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.l===l));
 $('#wa').href='https://wa.me/5491122513878?text='+encodeURIComponent(l==='en'?'Hi Quimey, I saw your portfolio':'Hola Quimey, vi tu portfolio');
 $('#mail').href='mailto:quim.crewcreative@gmail.com?subject='+encodeURIComponent(l==='en'?'Hi Quimey':'Hola Quimey');
 try{localStorage.setItem('idioma',l)}catch(e){} letras.forEach(v=>v.armar())}

/* ---------- motor: un solo ciclo, se apaga cuando todo está quieto ---------- */
const raton={x:0,y:0,hay:false},piezas=[];let girando=false,antes=0;
function ciclo(t){const dt=Math.min(.033,(t-antes)/1000||.016);antes=t;let vivo=false;for(const p of piezas)if(p(dt,t))vivo=true;if(vivo)requestAnimationFrame(ciclo);else girando=false}
function despertar(){if(!girando&&!quieto){girando=true;antes=performance.now();requestAnimationFrame(ciclo)}}
function resorte(o,meta,k,c,dt){o.v+=((meta-o.x)*k-o.v*c)*dt;o.x+=o.v*dt;return Math.abs(o.v)>.004||Math.abs(meta-o.x)>.004}

/* ---------- A. letras que engordan cerca del mouse ---------- */
class Letras{
 constructor(e){this.e=e;this.vista=false;this.onda=-1;this.armar();
  new IntersectionObserver(([i])=>{const entra=i.isIntersecting&&!this.vista;this.vista=i.isIntersecting;if(entra&&!quieto&&!e.dataset.radio){this.onda=0;despertar()}},{threshold:.4}).observe(e);
  piezas.push((dt)=>this.paso(dt))}
 armar(){const tx=(idioma==='en'&&this.e.dataset.varEn)||this.e.dataset.var;this.e.innerHTML='';
  this.li=tx.split('|').map(p=>{const s=document.createElement('span');s.className='li';const ls=[...p].map(c=>{const b=document.createElement('span');b.textContent=c;s.append(b);return{b,t:0,x:0,y:0}});this.e.append(s);return ls});this.medir();despertar()}
 medir(){const o=this.e.getBoundingClientRect();this.fs=parseFloat(getComputedStyle(this.e).fontSize);this.w=o.width;this.li.flat().forEach(l=>{l.b.style.fontVariationSettings=''});
  this.li.flat().forEach(l=>{const r=l.b.getBoundingClientRect();l.x=r.left+r.width/2-o.left;l.y=r.top+r.height/2-o.top})}
 paso(dt){if(!this.vista)return false;const o=this.e.getBoundingClientRect(),R=this.fs*(this.e.dataset.radio||.95);let vivo=false,mx=raton.x-o.left,my=raton.y-o.top,on=raton.hay;
  let ox=null;if(this.onda>=0){this.onda+=dt/1.25;if(this.onda>1)this.onda=-1;else{ox=-R+(this.w+2*R)*this.onda;vivo=true}}
  for(const ls of this.li){let m=0;for(const l of ls){let g=on?Math.exp(-((l.x-mx)**2+((l.y-my)*.8)**2)/(R*R)):0;if(ox!==null)g=Math.max(g,Math.exp(-((l.x-ox)**2)/(R*R)));
    const d=g-l.t;l.t+=d*(1-Math.exp(-dt*11));if(Math.abs(d)>.003)vivo=true;m+=l.t}
   m/=ls.length;for(const l of ls){const u=l.t-m;const wd=lim(112+u*(u>0?30:58),75,125),wg=lim(780+u*(u>0?230:1050),260,900);l.b.style.fontVariationSettings=`"wdth" ${wd.toFixed(1)},"wght" ${wg.toFixed(0)}`}}
  return vivo}
}
const letras=[];

/* ---------- B. flechas que apuntan al cursor ---------- */
class Flecha{constructor(e){this.e=e;this.a={x:0,v:0};this.meta=0;this.v=false;new IntersectionObserver(([i])=>{this.v=i.isIntersecting;despertar()}).observe(e);piezas.push(dt=>this.paso(dt))}
 paso(dt){if(!this.v)return false;if(raton.hay){const r=this.e.parentElement.getBoundingClientRect();const s=this.e;let cx=r.left+r.width/2,cy=r.top+r.height/2;if(s.closest('.habla')){cx=r.right-r.width*.1}
   const dx=raton.x-cx,dy=raton.y-cy;if(dx*dx+dy*dy>300)this.apuntar(Math.atan2(dy,dx)*180/Math.PI+45)}else this.apuntar(0);
  const vivo=resorte(this.a,this.meta,130,13,dt);this.e.style.transform=`rotate(${this.a.x.toFixed(2)}deg)`;return vivo}
 apuntar(g){this.meta+=((g-this.meta)%360+540)%360-180}}

/* ---------- C. gelatina sobre las imágenes (un solo lienzo WebGL compartido) ---------- */
const SUAVE=.55; /* fuerza del rebote en las imágenes: 1 = original */
const gel=(()=>{if(quieto)return null;const c=document.createElement('canvas');c.className='jel';const g=c.getContext('webgl',{alpha:false,antialias:false});if(!g)return null;
 const V='attribute vec2 a;varying vec2 u;void main(){u=vec2(a.x*.5+.5,.5-a.y*.5);gl_Position=vec4(a,0.,1.);}';
 const F=`precision highp float;varying vec2 u;uniform sampler2D t;uniform vec2 S,I,m,o,P;uniform float R,A;
 void main(){vec2 p=u*S,d=p-m;float g=exp(-dot(d,d)/(R*R));p-=o*g;p-=d*g*.09*A;p=(p-S*.5)*(1.-.02*A)+S*.5;
 float e=max(S.x/I.x,S.y/I.y);vec2 f=I*e;gl_FragColor=texture2D(t,(p+(f-S)*P)/f);}`;
 const pr=g.createProgram();for(const[t,s]of[[g.VERTEX_SHADER,V],[g.FRAGMENT_SHADER,F]]){const h=g.createShader(t);g.shaderSource(h,s);g.compileShader(h);g.attachShader(pr,h)}g.linkProgram(pr);if(!g.getProgramParameter(pr,g.LINK_STATUS))return null;g.useProgram(pr);
 g.bindBuffer(g.ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),g.STATIC_DRAW);const al=g.getAttribLocation(pr,'a');g.enableVertexAttribArray(al);g.vertexAttribPointer(al,2,g.FLOAT,false,0,0);
 const U={};for(const n of['S','I','m','o','P','R','A'])U[n]=g.getUniformLocation(pr,n);
 const cache=new Map();let caja=null,img=null,dentro=false,w=0,h=0,pos=[0,0],perdido=false;const q=[{x:0,v:0},{x:0,v:0}],am={x:0,v:0},ce=[{x:0,v:0},{x:0,v:0}];
 c.addEventListener('webglcontextlost',()=>{perdido=true;c.remove()});
 function textura(im){let t=cache.get(im);if(t){cache.delete(im);cache.set(im,t);g.bindTexture(g.TEXTURE_2D,t);return}
  if(cache.size>5){const[k,v]=cache.entries().next().value;g.deleteTexture(v);cache.delete(k)}
  t=g.createTexture();g.bindTexture(g.TEXTURE_2D,t);g.texImage2D(g.TEXTURE_2D,0,g.RGB,g.RGB,g.UNSIGNED_BYTE,im);for(const[k,v]of[[g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE],[g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE],[g.TEXTURE_MIN_FILTER,g.LINEAR],[g.TEXTURE_MAG_FILTER,g.LINEAR]])g.texParameteri(g.TEXTURE_2D,k,v);cache.set(im,t)}
 function entrar(el,x,y){const im=$('img',el);if(perdido||!im.complete||!im.naturalWidth)return;if(caja!==el){caja=el;img=im;textura(im);w=el.clientWidth;h=el.clientHeight;const d=Math.min(devicePixelRatio||1,2);c.width=Math.round(w*d);c.height=Math.round(h*d);g.viewport(0,0,c.width,c.height);
   pos=getComputedStyle(im).objectPosition.split(' ').map(v=>parseFloat(v)/100);am.x=am.v=0;q[0].x=ce[0].x=x;q[1].x=ce[1].x=y;q[0].v=q[1].v=0;dibujar();el.append(c)}
  if(!dentro){q[0].x=ce[0].x=x;q[1].x=ce[1].x=y}dentro=true;meta=[x,y];despertar()}
 let meta=[0,0];
 function dibujar(){g.uniform2f(U.S,w,h);g.uniform2f(U.I,img.naturalWidth,img.naturalHeight);g.uniform2f(U.P,pos[0],pos[1]);g.uniform2f(U.m,ce[0].x,ce[1].x);const L=Math.min(w,h)*.27;let ox=ce[0].x-q[0].x,oy=ce[1].x-q[1].x;const n=Math.hypot(ox,oy)||1,k=L*Math.tanh(n/L)/n;g.uniform2f(U.o,ox*k*SUAVE,oy*k*SUAVE);g.uniform1f(U.R,Math.min(w,h)*.52);g.uniform1f(U.A,am.x);g.drawArrays(g.TRIANGLES,0,3)}
 piezas.push(dt=>{if(!caja)return false;let v=resorte(am,dentro?1:0,90,14,dt);for(let i=0;i<2;i++){ce[i].x+=(meta[i]-ce[i].x)*(1-Math.exp(-dt*22));if(resorte(q[i],ce[i].x,170,12.500,dt)||Math.abs(meta[i]-ce[i].x)>.1)v=true}
  dibujar();if(!v&&!dentro){c.remove();caja=null}return v});
 return{entrar,salir(){dentro=false;despertar()},empuje(dy){q[1].v+=dy},get caja(){return caja}}})();

function gelEn(el,cx,cy){const r=el.getBoundingClientRect();gel.entrar(el,(cx-r.left)*el.clientWidth/r.width,(cy-r.top)*el.clientHeight/r.height)}

/* tarjetas que se inclinan + cartelito que sigue al cursor */
const cur=$('.cur'),cp=[{x:0,v:0},{x:0,v:0}];let curOn=false;
const incl=$$('.tar').map(e=>{const o={e,rx:{x:0,v:0},ry:{x:0,v:0},mx:0,my:0,on:false};
 piezas.push(dt=>{const a=resorte(o.rx,o.mx,140,14,dt),b=resorte(o.ry,o.my,140,14,dt);if(a||b||o.on)e.style.transform=`rotateX(${o.rx.x.toFixed(3)}deg) rotateY(${o.ry.x.toFixed(3)}deg)`;return a||b});return o});
piezas.push(dt=>{if(!curOn)return false;const a=resorte(cp[0],raton.x+18,420,34,dt),b=resorte(cp[1],raton.y+18,420,34,dt);cur.style.transform=`translate(${Math.min(cp[0].x,innerWidth-110).toFixed(1)}px,${cp[1].x.toFixed(1)}px)`;return a||b});

function apuntar(x,y,obj){raton.x=x;raton.y=y;raton.hay=true;const j=gel&&obj?.closest?.('[data-jelly]')||(gel&&obj?.closest?.('.tar')?.querySelector('[data-jelly]'));if(gel){if(j)gelEn(j,x,y);else if(gel.caja)gel.salir()}despertar()}
if(!quieto){
 $$('[data-var]').forEach(e=>letras.push(new Letras(e)));$$('[data-flecha]').forEach(e=>new Flecha(e));
 addEventListener('pointermove',e=>{if(e.pointerType==='touch')return;raiz.classList.remove('tactil');apuntar(e.clientX,e.clientY,e.target);
  const t=e.target.closest?.('.tar');for(const o of incl){o.on=o.e===t;if(o.on){const r=o.e.getBoundingClientRect(),f=r.width>700?1.500:3;o.my=lim((e.clientX-r.left)/r.width-.5,-.5,.5)*2*f;o.mx=-lim((e.clientY-r.top)/r.height-.5,-.5,.5)*2*f}else o.mx=o.my=0}
  if(!!t!==curOn){curOn=!!t;cur.classList.toggle('on',curOn);if(t){cp[0].x=e.clientX+18;cp[1].x=e.clientY+18;cp[0].v=cp[1].v=0}}},{passive:true});
 raiz.addEventListener('pointerleave',()=>{raton.hay=false;gel?.salir();curOn=false;cur.classList.remove('on');incl.forEach(o=>o.mx=o.my=0);despertar()});
 const dedo=e=>{const t=e.touches[0];apuntar(t.clientX,t.clientY,document.elementFromPoint(t.clientX,t.clientY))};
 addEventListener('touchstart',dedo,{passive:true});addEventListener('touchmove',dedo,{passive:true});addEventListener('touchend',()=>{raton.hay=false;gel?.salir();despertar()},{passive:true});
 /* celular: al deslizar, la portada que pasa por el centro tiembla */
 let sy=scrollY,ult;addEventListener('scroll',()=>{const d=scrollY-sy;sy=scrollY;if(curOn){curOn=false;cur.classList.remove('on')}despertar();if(!gel||!raiz.classList.contains('tactil'))return;
  let mejor=null,dist=innerHeight*.3;for(const e of $$('.trab [data-jelly]')){const r=e.getBoundingClientRect(),k=Math.abs(r.top+r.height/2-innerHeight/2);if(k<dist){dist=k;mejor=e}}
  if(mejor){const r=mejor.getBoundingClientRect();gelEn(mejor,r.left+r.width/2,r.top+r.height/2);gel.empuje(lim(-d*15,-500,500));clearTimeout(ult);ult=setTimeout(()=>gel.salir(),160)}},{passive:true});
 let rt;addEventListener('resize',()=>{clearTimeout(rt);rt=setTimeout(()=>letras.forEach(v=>{v.medir();despertar()}),120)});
 document.fonts?.ready.then(()=>letras.forEach(v=>v.medir()));
}else $$('[data-var]').forEach(e=>{const v={armar(){e.innerHTML=((idioma==='en'&&e.dataset.varEn)||e.dataset.var).split('|').map(p=>`<span class="li">${p}</span>`).join('')}};v.armar();letras.push(v)});

/* ---------- entradas al bajar ---------- */
if('IntersectionObserver'in window&&!quieto){const io=new IntersectionObserver(l=>l.forEach(i=>{if(i.isIntersecting){i.target.classList.add('ya');io.unobserve(i.target)}}),{rootMargin:'0px 0px -8% 0px'});$$('.ent').forEach(e=>io.observe(e))}else $$('.ent').forEach(e=>e.classList.add('ya'));

/* ---------- menú y anclas ---------- */
const menu=$('.menu'),enl=$('#enl'),velo=$('.velo'),angosta=matchMedia('(max-width:900px)');
$$('a',enl).forEach((a,i)=>a.style.setProperty('--n',i));
const abrirMenu=si=>{enl.classList.toggle('abi',si);velo.classList.toggle('on',si);menu.setAttribute('aria-expanded',si);if(angosta.matches||!si)raiz.style.overflow=si?'hidden':''};
const cerrarMenu=()=>{if(enl.classList.contains('abi'))abrirMenu(false)};
menu.onclick=()=>abrirMenu(!enl.classList.contains('abi'));velo.onclick=cerrarMenu;
addEventListener('keydown',e=>{if(e.key==='Escape'&&enl.classList.contains('abi')){cerrarMenu();menu.focus()}});
angosta.addEventListener('change',cerrarMenu);
$$('a[href^="#"]').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();cerrarMenu();const d=$(a.getAttribute('href'));if(d.id==='arriba')scrollTo({top:0});else{d.scrollIntoView();d.tabIndex=-1;d.style.outline='none';d.focus({preventScroll:true})}}));
$$('.idi button').forEach(b=>b.onclick=()=>ponerIdioma(b.dataset.l));

/* ---------- experiencia ---------- */
$$('.exp button').forEach(b=>b.onclick=()=>{const a=b.parentElement.classList.toggle('abi');b.setAttribute('aria-expanded',a)});

/* ---------- fichas ---------- */
let abierta=null,empujada=false;const local=/^(https?|file):$/.test(location.protocol);
function transicion(desde,hacia,fn){if(quieto||!document.startViewTransition){fn();return}if(desde)desde.style.viewTransitionName='ficha';
 const t=document.startViewTransition(()=>{if(desde)desde.style.viewTransitionName='';fn();if(hacia)hacia.style.viewTransitionName='ficha'});t.finished.finally(()=>{if(hacia)hacia.style.viewTransitionName=''})}
const tarjeta=id=>$(`.tar[data-abre=${id}]`);
function abrir(id,hist=true){const d=$('#f-'+id),prev=abierta;if(!d||prev===d)return;gel?.salir();curOn=false;cur.classList.remove('on');incl.forEach(o=>{o.mx=o.my=0});
 transicion(prev||tarjeta(id),d,()=>{prev?.close();d.showModal();d.scrollTop=0;raiz.style.overflow='hidden'});abierta=d;
 if(hist&&local)try{if(empujada)history.replaceState({f:id},'','#'+id);else{history.pushState({f:id},'','#'+id);empujada=true}}catch(e){}}
function cerrar(hist=true){const d=abierta;if(!d)return;abierta=null;const t=tarjeta(d.id.slice(2));gel?.salir();transicion(d,t,()=>{d.close();raiz.style.overflow='';t.scrollIntoView({block:'nearest',behavior:'instant'});t.focus({preventScroll:true})});
 if(hist&&empujada){empujada=false;try{history.back()}catch(e){}}}
$$('[data-abre]').forEach(b=>b.addEventListener('click',()=>abrir(b.dataset.abre)));
$$('dialog.fi').forEach(d=>{d.addEventListener('cancel',e=>{e.preventDefault();cerrar()});$('.cie',d).onclick=()=>cerrar();d.addEventListener('click',e=>{if(e.target===d&&e.clientX<d.getBoundingClientRect().left)cerrar()})});
addEventListener('popstate',e=>{if(e.state?.f)abrir(e.state.f,false);else if(abierta){empujada=false;cerrar(false)}});

let guardado='es';try{guardado=localStorage.getItem('idioma')||'es'}catch(e){}if(guardado==='en')ponerIdioma('en');
const h=location.hash.slice(1);if(/^(identidad|redes|brochure|web|ilustracion)$/.test(h))abrir(h,false);
})();
