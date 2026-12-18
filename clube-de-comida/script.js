/* clube de comida — dados, menu, router, carrossel e formulário */
/* ========== DADOS (conteúdo de exemplo) ========== */
const MENU=[
 {c:'Entradas',n:'Pastéis de bacalhau',d:'Crocantes por fora, cremosos por dentro, com bacalhau e salsa. Para começar bem.',p:'1.800 Kz',img:'img/pasteis-de-bacalhau.jpg',alt:'Pastéis de bacalhau crocantes, um deles aberto a mostrar o recheio cremoso'},
 {c:'Entradas',n:'Salada de manga e camarão',d:'Camarão crocante, manga madura, abacate, rúcula e cebola roxa.',p:'2.400 Kz',img:'img/salada-de-manga-e-camarao.jpg',alt:'Salada de rúcula com camarão crocante, manga, abacate e cebola roxa'},
 {c:'Pratos principais',n:'Funge com calulu',d:'Carne e quiabos cozinhados devagar com folhas verdes e óleo de palma, servidos com funge macio.',p:'4.200 Kz',img:'img/funge-com-calulu.jpg',alt:'Prato de funge com guisado de carne, quiabos e folhas verdes'},
 {c:'Pratos principais',n:'Mufete',d:'Peixe grelhado com feijão de óleo de palma, mandioca, banana-pão frita, salada e arroz.',p:'5.600 Kz',img:'img/mufete.jpg',alt:'Mufete com peixe grelhado, feijão, mandioca, banana-pão frita e arroz'},
 {c:'Pratos principais',n:'Arroz de marisco',d:'Malandrinho, com camarão, amêijoas e caranguejo do dia.',p:'6.800 Kz',img:'img/arroz-de-marisco.jpg',alt:'Arroz malandrinho de marisco com camarão grande, amêijoas e caranguejo'},
 {c:'Pratos principais',n:'Arroz de pato',d:'Arroz bem temperado com pato cozinhado devagar, ervilhas e cenoura, com salada fresca.',p:'4.800 Kz',img:'img/arroz-de-pato.jpg',alt:'Prato de arroz de pato com ervilhas, cenoura e salada de tomate e cebola'},
 {c:'Sobremesas',n:'Mousse de maracujá',d:'Leve, fresca e com a acidez certa.',p:'1.600 Kz',img:'img/mousse-de-maracuja.jpg',alt:'Taça de mousse de maracujá com uma colher a servir'},
 {c:'Sobremesas',n:'Bolo de ginguba',d:'Bolo em forma de coroa coberto de ginguba caramelizada. Doce, crocante e viciante.',p:'1.900 Kz',img:'img/bolo-de-ginguba.jpg',alt:'Bolo de ginguba caramelizada servido num prato'}
];
const TEAM=[
 {n:'Madalena Laurindo',r:'Chef executiva',b:'Cresceu entre panelas de calulu e hoje reinventa os clássicos.'},
 {n:'Mariano Margalhães',r:'Sous-chef',b:'Mestre das brasas. Se cheira bem lá atrás, foi ele.'},
 {n:'Marcelo Lourenço',r:'Gerente de sala',b:'Garante que ninguém sai daqui sem um sorriso.'},
 {n:'Celson Pinto',r:'Chefe de bar',b:'Cocktails com maracujá, gengibre e muita imaginação.'},
 {n:'Albino',r:'Empregado de mesa',b:'Simpatia à primeira vista e sempre com a sugestão certa.'}
];
const QUOTES=[
 ['A muamba mais bonita que já comi, e o ambiente é de outro nível.','Helena M., Talatona'],
 ['Fomos celebrar um aniversário e a equipa tratou-nos como família.','Carlos & Ana, Miramar'],
 ['Pratos generosos, sabor a sério e sobremesas que não perdoam. Voltamos já!','Josefina R., Maianga']
];
const $=(s,r=document)=>r.querySelector(s);
const hues=['#2a2400','#242000','#2e2700','#211d00']; /* fundos amarelo-escuro dos cartões */

/* ========== ILUSTRAÇÕES DOS PRATOS (SVG inline, estilo linha verde) ==========
   Cada prato tem o seu desenho. Para usar fotos reais, troca art(i.n) por <img src="img/ficheiro.jpg" alt="..."> */
const F='fill="currentColor" fill-opacity=".16"';
const ART={
 'Pastéis de bacalhau':`<ellipse cx="38" cy="42" rx="11" ry="7" transform="rotate(-25 38 42)" ${F}/><ellipse cx="61" cy="40" rx="11" ry="7" transform="rotate(20 61 40)" ${F}/><ellipse cx="48" cy="60" rx="11" ry="7" transform="rotate(-5 48 60)" ${F}/><circle cx="72" cy="62" r="6"/><path d="M33 40l4 2M58 38l4 3M44 58l4 2" opacity=".7"/>`,
 'Salada de manga e camarão':`<path d="M28 56q6-18 20-12q-4 16-20 12z" ${F}/><path d="M52 42q14-8 20 8q-14 8-20-8z" ${F}/><path d="M40 34q8-8 18 0q-8 5-18 0z"/><path d="M36 66q14 10 28-2q4-8-4-10"/><circle cx="60" cy="54" r="1.4" fill="currentColor"/>`,
 'Calulu de peixe':`<ellipse cx="46" cy="44" rx="18" ry="9" ${F}/><path d="M64 44l10-8v16z"/><circle cx="36" cy="42" r="1.6" fill="currentColor"/><path d="M44 38q4 6 0 12M52 38q4 6 0 12" opacity=".6"/><circle cx="40" cy="68" r="8" ${F}/><path d="M58 64q10-6 14 4q-10 4-14-4z" ${F}/>`,
 'Bife do clube':`<path d="M28 42q4-10 20-8q16 0 20 10q2 14-14 18q-22 4-26-20z" ${F}/><path d="M36 42l10 14M46 40l10 14M56 42l8 10" opacity=".7"/><circle cx="72" cy="68" r="5"/><circle cx="60" cy="72" r="4"/>`,
 'Arroz de marisco':`<path d="M30 52q10-18 30-8q6 8-2 14" ${F}/><path d="M52 70a10 10 0 0 1 20 0z" ${F}/><path d="M62 70v-8M57 70l-3-6M67 70l3-6" opacity=".7"/><circle cx="36" cy="66" r="1.3" fill="currentColor"/><circle cx="42" cy="70" r="1.3" fill="currentColor"/><circle cx="32" cy="72" r="1.3" fill="currentColor"/><circle cx="46" cy="62" r="1.3" fill="currentColor"/>`,
 'Risotto de cogumelos':`<path d="M30 52a13 11 0 0 1 26 0z" ${F}/><path d="M39 52v10h8V52"/><path d="M56 66a9 7 0 0 1 18 0z" ${F}/><path d="M62 66v5h6v-5"/><circle cx="38" cy="34" r="1.4" fill="currentColor"/><circle cx="64" cy="38" r="1.4" fill="currentColor"/><circle cx="70" cy="50" r="1.4" fill="currentColor"/>`,
 'Mousse de maracujá':`<path d="M34 28h32l-6 38H40z" ${F}/><path d="M36 40h28M38 54h24" opacity=".6"/><path d="M50 66v8M40 76h20"/><circle cx="74" cy="66" r="9"/><circle cx="74" cy="66" r="5" opacity=".6"/>`,
 'Bolo de ginguba quente':`<rect x="26" y="46" width="32" height="20" rx="3" ${F}/><path d="M26 54h32" opacity=".6"/><circle cx="68" cy="46" r="10" ${F}/><path d="M60 54q8 6 16 0"/><circle cx="34" cy="40" r="1.6" fill="currentColor"/><circle cx="44" cy="38" r="1.6" fill="currentColor"/>`,
 'Muamba':`<path d="M24 50h52a26 22 0 0 1-52 0z" ${F}/><path d="M38 46q6-14 20-10q4 10-8 14z"/><path d="M58 36l9-7"/><circle cx="70" cy="27" r="3"/><circle cx="32" cy="64" r="4"/><circle cx="44" cy="70" r="4"/>`
};
/* Devolve o SVG do prato (usa o prato simples se o nome não existir) */
/* Desenhos das bebidas (sem prato por baixo) */
const DART={
 'Sumo de maracujá':`<path d="M32 24h36l-4 56H36z" ${F}/><path d="M34 42h32" opacity=".6"/><path d="M58 10l-6 32"/><circle cx="72" cy="28" r="9"/><path d="M72 22v12M66 28h12" opacity=".6"/>`,
 'Sumo de manga':`<path d="M32 24h36l-4 56H36z" ${F}/><path d="M34 42h32" opacity=".6"/><path d="M58 10l-6 32"/><path d="M64 22q10-6 16 6q-10 6-16-6z" ${F}/>`,
 'Caipirinha de maracujá':`<path d="M24 28h52l-26 26z" ${F}/><path d="M50 54v22M36 78h28"/><circle cx="70" cy="24" r="6"/><path d="M64 30l-8 8"/>`,
 'Mojito do clube':`<path d="M34 24h32l-3 56H37z" ${F}/><path d="M42 12q6-8 12 0q-6 6-12 0zM52 14q6-8 12 0q-6 6-12 0z"/><rect x="42" y="40" width="8" height="8" rx="1.5" opacity=".7"/><rect x="52" y="52" width="8" height="8" rx="1.5" opacity=".7"/>`,
 'Cerveja gelada':`<path d="M28 32h36v46H28z" ${F}/><path d="M64 40h10a6 6 0 0 1 6 6v14a6 6 0 0 1-6 6H64"/><path d="M28 32q2-10 10-8q6-8 14-2q8-2 12 10"/>`,
 'Vinho da casa':`<path d="M34 20h32q2 26-16 32q-18-6-16-32z" ${F}/><path d="M50 52v24M38 80h24"/><path d="M36 36h28" opacity=".6"/>`,
 'Café expresso':`<path d="M26 46h40v18a14 14 0 0 1-14 14H40a14 14 0 0 1-14-14z" ${F}/><path d="M66 52h6a8 8 0 0 1 0 16h-6"/><path d="M38 26q-4 6 0 12M50 24q-4 6 0 12M62 26q-4 6 0 12" opacity=".7"/>`,
 'Chá de gengibre e limão':`<path d="M24 48h44l-4 22a12 12 0 0 1-12 10H40a12 12 0 0 1-12-10z" ${F}/><path d="M68 54h4a7 7 0 0 1 0 14h-6"/><circle cx="46" cy="32" r="8"/><path d="M46 24v16M38 32h16" opacity=".6"/>`
};
/* Devolve o SVG do prato/bebida */
function art(n){
  const base=DART[n]?'':'<circle cx="50" cy="50" r="43"/><circle cx="50" cy="50" r="34" opacity=".45"/>';
  return `<svg viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${base}${DART[n]||ART[n]||''}</svg>`;
}

/* Foto do prato (se existir "img") ou ilustração SVG como alternativa */
function pic(i){
  if(i.img) return `<img src="${i.img}" alt="${i.alt||i.n}" loading="lazy" width="600" height="400">`;
  return art(i.n).replace('aria-hidden="true"','role="img" aria-label="Ilustração de '+i.n+'"');
}

/* ========== RENDER: menu, equipa ========== */
function renderMenu(cat){
  const list=cat==='Todos'?MENU:MENU.filter(i=>i.c===cat);
  $('#menu-grid').innerHTML=list.map((i,k)=>`
   <article class="card"><div class="pic" style="background:${hues[k%4]}">${pic(i)}</div>
   <div class="body"><span class="tag">${i.c}</span><h3>${i.n}</h3><p>${i.d}</p><span class="price">${i.p}</span><button class="btn small" type="button" data-prato="${i.n}" aria-label="Pedir ${i.n}">Pedir este prato</button></div></article>`).join('');
}
const cats=['Todos',...new Set(MENU.map(i=>i.c))];
$('#chips').innerHTML=cats.map((c,k)=>`<button class="chip" aria-pressed="${k===0}">${c}</button>`).join('');
$('#chips').addEventListener('click',e=>{
  const b=e.target.closest('.chip'); if(!b)return;
  document.querySelectorAll('.chip').forEach(x=>x.setAttribute('aria-pressed',x===b));
  renderMenu(b.textContent);
});
renderMenu('Todos');
/* Botão "Pedir este prato": leva ao formulário de contacto com o prato já indicado na mensagem */
document.addEventListener('click',e=>{ /* vale para menu, bebidas e qualquer botão com data-prato */
  const b=e.target.closest('[data-prato]');if(!b)return;
  $('#msg').value='Olá! Gostava de pedir/reservar: '+b.dataset.prato+'.';pratoPedido=b.dataset.prato;
  location.hash='contacto';
  setTimeout(()=>$('#msg').focus(),100);
});
$('#team-grid').innerHTML=TEAM.map((t,k)=>`
  <article class="card reveal" style="--d:${k*.08}s"><div class="avatar" aria-hidden="true">${t.n.split(' ').map(w=>w[0]).join('')}</div>
  <div class="body"><h3>${t.n}</h3><span class="mono">${t.r}</span><p style="margin-top:.7rem">${t.b}</p></div></article>`).join('');

/* ========== PRATO DO DIA (muda conforme o dia da semana) ==========
   Índice = dia da semana (0 = domingo ... 6 = sábado).
   "m" = nome de um prato do MENU (usa a foto dele); "img" = foto própria deste prato do dia. */
const SEMANA=['Domingo','Segunda-feira','Terça-feira','Quarta-feira','Quinta-feira','Sexta-feira','Sábado'];
const DIA=[
 {m:'Funge com calulu',n:'Funge com calulu',d:'Quiabos, folhas e carne cozinhados devagar, com funge macio. Domingo em família.'},
 {img:'img/sopa-de-legumes.jpg',alt:'Taça de sopa de legumes com milho, feijão-verde, cenoura e tomate',n:'Sopa de legumes',d:'Quentinha e bem temperada, cheia de legumes frescos. Para começar a semana com calor.'},
 {m:'Arroz de pato',n:'Arroz de pato',d:'Arroz bem temperado com pato cozinhado devagar, ervilhas e cenoura, com salada fresca.'},
 {img:'img/cozido.jpg',alt:'Prato de cozido de frango com batata, cenoura e arroz branco',n:'Cozido à clube',d:'Frango, batata e cenoura cozinhados devagar, servidos com arroz branco. Comida de panela, como deve ser.'},
 {img:'img/funge-com-fumbua.jpg',alt:'Travessa de funge com fumbua, catato e makayabo com cebola',n:'Funge com fumbua, catato e makayabo',d:'Fumbua bem apurada, catato e makayabo guisado com cebola, com funge. Uma travessa angolana de verdade.'},
 {img:'img/bitoque-de-frango.jpg',alt:'Bitoque de frango com batatas fritas, arroz com feijão e salada',n:'Bitoque de frango',d:'Frango grelhado com batatas fritas, arroz com feijão e salada. Simples e sempre a acertar.'},
 {img:'img/churrasco-da-casa.jpg',alt:'Travessa de churrasco com carnes grelhadas, enchidos, queijo e cogumelos',n:'Churrasco da casa',d:'Travessa de carnes grelhadas na brasa, com enchidos, queijo e cogumelos. Para partilhar.'}
];
function renderDia(){
  const d=new Date().getDay(),p=DIA[d];
  const m=p.m&&MENU.find(x=>x.n===p.m);
  const img=p.img||(m&&m.img),alt=p.alt||(m&&m.alt);
  $('#dia').innerHTML=`<div class="pic">${pic({img,alt,n:p.k||p.n})}</div>
   <div class="body"><span class="tag">Hoje · ${SEMANA[d]}</span><h3>${p.n}</h3><p>${p.d}</p>
   <span class="price">${p.p||'4.500 Kz · inclui bebida'}</span>
   <p style="margin-top:1rem"><a class="btn" href="#contacto">Reservar mesa</a></p></div>`;
}
renderDia();

/* ========== BEBIDAS ========== */
const BEBIDAS=[
 {c:'Sumos naturais',n:'Sumo de maracujá',d:'Feito na hora, com polpa fresca e pouco açúcar.',p:'900 Kz'},
 {c:'Sumos naturais',n:'Sumo de manga',d:'Manga madura batida com gelo. Doce e refrescante.',p:'900 Kz'},
 {c:'Cocktails',n:'Caipirinha de maracujá',d:'Maracujá, lima e gelo, com o toque da casa.',p:'2.200 Kz'},
 {c:'Cocktails',n:'Mojito do clube',d:'Hortelã fresca, lima e soda. Leve e viciante.',p:'2.400 Kz'},
 {c:'Cervejas e vinhos',n:'Cerveja gelada',d:'Bem fresquinha, para acompanhar qualquer prato.',p:'800 Kz'},
 {c:'Cervejas e vinhos',n:'Vinho da casa',d:'Taça de tinto ou branco, escolhido pela nossa equipa.',p:'1.800 Kz'},
 {c:'Bebidas quentes',n:'Café expresso',d:'Curto, forte e cheiroso. O fecho perfeito.',p:'400 Kz'},
 {c:'Bebidas quentes',n:'Chá de gengibre e limão',d:'Quentinho e reconfortante, com mel a gosto.',p:'700 Kz'}
];
let bk=0;
$('#bebidas-box').innerHTML=[...new Set(BEBIDAS.map(b=>b.c))].map(c=>`
  <h2 class="sub reveal">${c}</h2>
  <div class="grid">${BEBIDAS.filter(b=>b.c===c).map(b=>`
   <article class="card"><div class="pic" style="background:${hues[bk++%4]}">${pic(b)}</div>
   <div class="body"><span class="tag">${b.c}</span><h3>${b.n}</h3><p>${b.d}</p><span class="price">${b.p}</span>
   <button class="btn small" type="button" data-prato="${b.n}" aria-label="Pedir ${b.n}">Pedir esta bebida</button></div></article>`).join('')}</div>`).join('');

/* ========== HAMBURGER ========== */
const burger=$('#burger'),panel=$('#menu-panel');
function toggleMenu(open){
  panel.classList.toggle('open',open);
  burger.setAttribute('aria-expanded',open);
  burger.setAttribute('aria-label',open?'Fechar menu':'Abrir menu');
  document.body.style.overflow=open?'hidden':'';
  panel.inert=!open;
}
panel.inert=true;
burger.addEventListener('click',()=>toggleMenu(!panel.classList.contains('open')));
panel.addEventListener('click',e=>{if(e.target.closest('a'))toggleMenu(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&panel.classList.contains('open')){toggleMenu(false);burger.focus()}});

/* ========== ROUTER por hash (multi-página) ========== */
const ROUTES={inicio:'inicio',menu:'menu',bebidas:'bebidas',equipa:'equipa',contacto:'contacto',prato:'inicio'};
function route(){
  const h=(location.hash||'#inicio').slice(1), page=ROUTES[h]||'inicio';
  document.querySelectorAll('.page').forEach(p=>p.classList.toggle('active',p.id==='p-'+page));
  document.querySelectorAll('#menu-panel a').forEach(a=>{
    a.getAttribute('href')==='#'+page?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current')});
  document.title=(page==='inicio'?'':page[0].toUpperCase()+page.slice(1)+' — ')+'clube de comida';
  observe();
  // Âncora interna ("prato") faz scroll suave; restantes vão ao topo
  if(h==='prato')setTimeout(()=>$('#prato').scrollIntoView({behavior:'smooth'}),50);
  else window.scrollTo({top:0,behavior:'auto'});
}
addEventListener('hashchange',route);

/* ========== FADE-IN ao scroll ========== */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12});
function observe(){document.querySelectorAll('.page.active .reveal:not(.in)').forEach(el=>io.observe(el))}

/* ========== PARALLAX ========== */
const par=document.querySelectorAll('[data-parallax]');
addEventListener('scroll',()=>{
  if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;
  const y=scrollY; par.forEach(el=>el.style.transform=`translateY(${y*el.dataset.parallax}px)`);
},{passive:true});

/* ========== CARROSSEL ========== */
let cur=0,timer;
$('#slides').innerHTML=QUOTES.map((q,i)=>`<figure class="slide" role="group" aria-roledescription="slide" aria-label="${i+1} de ${QUOTES.length}" style="margin:auto"><blockquote>“${q[0]}”</blockquote><cite>— ${q[1]}</cite></figure>`).join('');
$('#ctrl').innerHTML='<button aria-label="Anterior" data-d="-1">‹</button>'+QUOTES.map((_,i)=>`<button class="dot" aria-label="Ir para testemunho ${i+1}" data-i="${i}"></button>`).join('')+'<button aria-label="Seguinte" data-d="1">›</button>';
function show(i){
  cur=(i+QUOTES.length)%QUOTES.length;
  document.querySelectorAll('.slide').forEach((s,k)=>s.classList.toggle('on',k===cur));
  document.querySelectorAll('.dot').forEach((d,k)=>d.setAttribute('aria-current',k===cur));
}
function auto(){clearInterval(timer);if(!matchMedia('(prefers-reduced-motion:reduce)').matches)timer=setInterval(()=>show(cur+1),6000)}
$('#ctrl').addEventListener('click',e=>{
  const b=e.target.closest('button');if(!b)return;
  show(b.dataset.d?cur+ +b.dataset.d:+b.dataset.i);auto();
});
$('#carousel').addEventListener('mouseenter',()=>clearInterval(timer));
$('#carousel').addEventListener('mouseleave',auto);
show(0);auto();

/* ========== ENVIO DOS PEDIDOS (Opção 2: Google Sheets) ==========
   Cola em ENDPOINT o URL da Web App do Google Apps Script.
   Os campos seguem uma estrutura fixa (id, data, estado...) para migrar
   mais tarde para uma base de dados própria (Opção 3) sem mudar o formulário. */
const ENDPOINT='';
let pratoPedido='';
async function enviarPedido(fd){
  const d={id:'P'+Date.now(),data:new Date().toISOString(),nome:fd.get('nome'),email:fd.get('email'),
    telefone:fd.get('telefone'),prato:pratoPedido,mensagem:fd.get('msg'),estado:'novo'};
  if(!ENDPOINT)return d; // sem endpoint: modo demonstração
  await fetch(ENDPOINT,{method:'POST',mode:'no-cors',headers:{'Content-Type':'text/plain'},body:JSON.stringify(d)});
  return d;
}

/* ========== VALIDAÇÃO DO FORMULÁRIO ========== */
const rules={
  nome:v=>v.trim().length<2?'Diz-nos o teu nome (mínimo 2 letras).':'',
  email:v=>/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)?'':'Escreve um email válido, por exemplo nome@email.com.',
  telefone:v=>v.replace(/\D/g,'').length<9?'Escreve um telefone válido com pelo menos 9 dígitos.':'',
  msg:v=>v.trim().length<10?'A mensagem precisa de pelo menos 10 caracteres.':''
};
function check(id){
  const el=document.getElementById(id),m=rules[id](el.value);
  $('#e-'+id).textContent=m; el.setAttribute('aria-invalid',!!m); return !m;
}
Object.keys(rules).forEach(id=>document.getElementById(id).addEventListener('blur',()=>check(id)));
$('#form').addEventListener('submit',e=>{
  e.preventDefault();
  const results=Object.keys(rules).map(check);
  if(results.includes(false)){document.getElementById(Object.keys(rules)[results.indexOf(false)]).focus();return}
  const form=e.target;
  enviarPedido(new FormData(form)).then(()=>{
    form.reset();pratoPedido='';form.style.display='none';
    const ok=$('#ok');ok.style.display='block';ok.focus();
  }).catch(()=>{$('#e-msg').textContent='Não foi possível enviar agora. Tenta novamente ou liga-nos.'});
  
});

route();
