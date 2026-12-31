const $=i=>document.getElementById(i),zap=t=>'https://wa.me/553799547906?text='+encodeURIComponent(t);
const precos={};
const tipos={maios:'Maiôs',biquinis:'Biquínis',saidas:'Saídas',croche:'Crochê',fitness:'Fitness'};
const tons={terracota:['Terracota','#8e2a22'],marrom:['Marrom','#5b3420'],areia:['Areia e branco','#e6dac6'],amarelo:['Amarelo','#efd57a'],verde:['Verde','#1f3b34'],azul:['Azul','#6f95d6'],rosa:['Rosa','#d8267f'],preto:['Preto','#17161a']};
const cl='Bojo com aro estruturado, duas camadas de forro, alta compressão e proteção UV50+. Usa como maiô ou body.',so='Decote quadrado, com sol dourado nas alças.',ma='Frente única com recorte e várias formas de amarração.',co='Cortininha com laterais de amarrar.';
const pecas=[
['estrelas','Biquíni marrom com estrelas','biquinis','marrom','Cortininha marrom bordado com estrelas e contas.',['img/estrelas.webp','img/z-64.webp']],
['cleia-terracota','Maiô Cléia terracota','maios','terracota',cl,['img/cleia-terracota.webp','img/t-terracota.webp'],'cleia'],
['concha-croche','Top concha de crochê','croche','areia','Crochê em forma de concha, contornado por pérolas.',['img/concha-croche.webp','img/z-29.webp']],
['pareo-estrela','Pareô rosa estrela-do-mar','saidas','rosa','Estampa com estrelas-do-mar. Vai no pescoço, na cintura ou na cabeça.',['img/pareo-estrela.webp','img/pareo-estrela-2.webp','img/saia-midi.webp','img/saia-longa.webp']],
['pedras-verde','Biquíni verde com pedras','biquinis','verde','Verde fechado, contornado por pedras coloridas.',['img/pedras-verde.webp','img/z-13.webp','img/pedras-verde-2.webp'],'pedras'],
['buzios','Maiô búzios','maios','azul','Maiô azul com búzios aplicados no decote e no centro.',['img/buzios.webp','img/z-18.webp']],
['cleia-preto','Maiô Cléia preto','maios','preto',cl,['img/cleia-preto.webp','img/cleia-preto-2.webp'],'cleia'],
['lantejoula-marrom','Conjunto bordado lantejoula marrom','biquinis','marrom','Biquíni marrom com lantejoulas bordadas no busto.',['img/lantejoula-marrom.webp','img/z-62.webp','img/lantejoula-marrom-2.webp']],
['renda-preta','Calça de renda preta','saidas','preto','Renda longa para usar sobre o maiô.',['img/renda-preta.webp','img/renda-preta-2.webp']],
['sol-verde','Maiô quadrado sol verde escuro','maios','verde',so,['img/sol-verde.webp','img/sol-verde-2.webp'],'sol'],
['pedraria-terracota','Conjunto pedraria terracota','biquinis','terracota','Pedraria no centro e nas alças, laterais de amarrar.',['img/pedraria-terracota.webp','img/pedraria-terracota-2.webp']],
['calca-rede','Calça de trama branca','saidas','areia','Calça vazada de cintura alta, para usar sobre o biquíni.',['img/calca-rede.webp','img/calca-rede-2.webp','img/calca-rede-3.webp']],
['maya-azul','Maiô Maya azul','maios','azul',ma,['img/maya-azul.webp'],'maya'],
['conchas-preto','Conjunto bordado preto conchas','biquinis','preto','Biquíni preto com conchas bordadas no contorno do busto.',['img/conchas-preto.webp']],
['vestido-croche','Vestido curto de crochê','croche','areia','Saída de crochê em tom areia, com trama aberta.',['img/vestido-croche.webp','img/vestido-croche-2.webp']],
['flores-azul','Maiô azul com flores','maios','azul','Decote em V e alças bordadas com flores em relevo.',['img/flores-azul.webp']],
['pedras-areia','Biquíni areia com pedras','biquinis','areia','Tom areia com pedras no contorno.',['img/pedras-areia.webp','img/z-15.webp','img/pedras-areia-2.webp'],'pedras'],
['sol-preto','Maiô quadrado sol preto','maios','preto',so,['img/sol-preto.webp','img/sol-preto-2.webp','img/z-43.webp'],'sol'],
['pareo-azul','Pareô azul estrela-do-mar','saidas','azul','Saída estampada com barra azul. Vai no pescoço, na cintura ou na cabeça.',['img/pareo-azul.webp']],
['cleia-marrom','Maiô Cléia marrom','maios','marrom',cl,['img/cleia-marrom.webp','img/cleia-marrom-2.webp'],'cleia'],
['conchas-azul','Biquíni azul com conchas','biquinis','azul','Azul claro com conchas e pedrarias aplicadas.',['img/conchas-azul.webp']],
['v-vermelho','Maiô V vermelho','maios','terracota','Alças largas e recorte em V no decote.',['img/v-vermelho.webp','img/v-vermelho-2.webp']],
['saia-croche','Conjunto de crochê com saia','croche','areia','Top e saia de crochê em tom cru.',['img/saia-croche.webp','img/saia-croche-2.webp']],
['amarracao-terracota','Conjunto bordado amarração terracota','biquinis','terracota','Bordado no contorno e laterais de amarrar.',['img/amarracao-terracota.webp']],
['ombro-solar','Maiô ombro só solar','maios','amarelo','Amarelo manteiga, de um ombro só, com detalhe de sol.',['img/ombro-solar.webp']],
['saida-terracota','Saída terracota','saidas','terracota','Tecido liso que vira vestido cruzado ou saia.',['img/saida-terracota.webp','img/saida-terracota-2.webp']],
['flores-branco','Biquíni branco com flores 3D','biquinis','areia','Flores em relevo aplicadas no busto e laterais de amarrar.',['img/flores-branco.webp']],
['maya-terracota','Maiô Maya terracota','maios','terracota',ma,['img/maya-terracota.webp'],'maya'],
['croche-areia','Biquíni de crochê areia','croche','areia','Crochê em tom areia com contas nas alças.',['img/croche-areia.webp','img/croche-areia-2.webp']],
['saida-conchas','Saída personalizada com conchas','saidas','azul','Usa no pescoço como vestido ou na cintura como saia.',['img/saida-conchas.webp']],
['bojo-verde','Maiô verde com bojo','maios','verde','Verde fechado, com alças largas e bojo.',['img/bojo-verde.webp'],'bojo'],
['amarracao-preto','Conjunto amarração preto','biquinis','preto',co,['img/amarracao-preto.webp','img/amarracao-preto-2.webp'],'amarracao'],
['croche-branco','Top de crochê branco','croche','areia','Frente única de crochê com barra trabalhada.',['img/croche-branco.webp','img/croche-branco-2.webp']],
['quadrado-vermelho','Maiô quadrado vermelho','maios','terracota','Decote quadrado, bojo removível e detalhes banhados a ouro.',['img/quadrado-vermelho.webp']],
['amarracao-azul','Conjunto amarração azul','biquinis','azul',co,['img/amarracao-azul.webp'],'amarracao'],
['calca-manteiga','Calça de trama manteiga','saidas','amarelo','Calça vazada de cintura alta.',['img/calca-manteiga.webp']],
['bojo-azul','Maiô azul com bojo','maios','azul','Azul claro, com alças largas e bojo.',['img/bojo-azul.webp'],'bojo'],
['manteiga','Biquíni amarelo manteiga','biquinis','amarelo','Amarelo claro, combina com a camisa de praia.',['img/manteiga.webp']],
['amarracao-rosa','Conjunto amarração rosa','biquinis','rosa',co,['img/amarracao-rosa.webp'],'amarracao'],
['fit-marinho','Conjunto fitness marinho','fitness','azul','Top de um ombro só e legging de cintura alta.',['img/fit-marinho.webp']],
['fit-pink','Conjunto fitness pink','fitness','rosa','Top e saia-short para quadra e treino.',['img/fit-pink.webp'],'fit'],
['fit-branco','Conjunto fitness branco','fitness','areia','Top e saia-short para quadra e treino.',['img/fit-branco.webp'],'fit']
].map(([id,nome,tipo,tom,txt,fotos,mod])=>({id,nome,tipo,tom,txt,fotos,mod}));
const extras=['Maiô Cléia branco','Maiô quadrado sol marrom','Conjunto solar de um ombro só','Conjunto amarração branco','Conjunto bordado conchas verde menta','Conjunto crochê'].map((nome,i)=>({id:'x'+i,nome}));
const acha=id=>pecas.find(p=>p.id==id)||extras.find(p=>p.id==id);
const tam=['P','M','G','GG'],unico=p=>p.id.startsWith('pareo');
const card=p=>`<article class="pc"><div><a class="ft" href="#peca-${p.id}" aria-label="${p.nome}">${p.fotos.slice(0,2).map((f,i)=>`<img src="${f}" alt="${i?'':p.nome}" loading="lazy">`).join('')}</a><div class="rap" role="group" aria-label="Pôr na sacola">${(unico(p)?['']:tam).map(t=>`<button data-poe="${p.id}" data-t="${t}" aria-label="${p.nome}${t&&', tamanho '+t}, pôr na sacola">${t||'Pôr na sacola'}</button>`).join('')}</div></div><a class="tg" href="#peca-${p.id}" tabindex="-1"><b>${p.nome}</b><span>${precos[p.id]||tons[p.tom][0]}</span></a></article>`;
const cat=[['catalogo','Tudo'],...Object.entries(tipos)];
$('nav').innerHTML=cat.slice(1).map(([h,n])=>`<a href="#${h}">${n}</a>`).join('');
$('gaveta').innerHTML=cat.map(([h,n])=>`<a href="#${h}">${h=='catalogo'?'Toda a coleção':n}</a>`).join('')+'<div><a href="#casa">A casa</a><a href="#loja">A loja</a></div>';
$('ltipos').innerHTML=cat.map(([h,n])=>`<a href="#${h}">${n}</a>`).join('');
$('fc').innerHTML=cat.slice(1).map(([h,n])=>`<li><a href="#${h}">${n}</a></li>`).join('');
$('fita').innerHTML=pecas.slice(0,10).map(card).join('');
$('outras').innerHTML=extras.map(p=>`<li><button data-poe="${p.id}" data-t="">${p.nome}<span>Pôr na sacola</span></button></li>`).join('');
$('nos').innerHTML=[['img/pareo-estrela.webp','Vestido','Cruzado no pescoço.'],['img/saia-longa.webp','Saia longa','Aberto, preso na cintura.'],['img/saia-midi.webp','Saia midi','Ajustado ao corpo.'],['img/lenco.webp','Lenço','Na cabeça, com a saia.']].map(n=>`<li><div><img src="${n[0]}" alt="Pareô usado como ${n[1].toLowerCase()}" loading="lazy"></div><h3>${n[1]}</h3><p>${n[2]}</p></li>`).join('');

const cc=[['terracota','cleia-terracota'],['preto','cleia-preto'],['marrom','cleia-marrom']];
$('ccor').innerHTML=cc.map(([t],i)=>`<button aria-pressed="${!i}" aria-label="${tons[t][0]}" style="--c:${tons[t][1]}"><i></i></button>`).join('');
[...$('ccor').children].forEach((b,i)=>b.onclick=()=>{[...$('ccor').children].forEach((x,j)=>x.setAttribute('aria-pressed',i==j));[...$('cfoto').children].forEach((x,j)=>x.classList.toggle('v',i==j));$('cver').href='#peca-'+cc[i][1]});
const calmo=matchMedia('(prefers-reduced-motion:reduce)').matches;
new IntersectionObserver(e=>e.forEach(x=>x.target.classList.toggle('on',x.isIntersecting))).observe(document.querySelector('.vento'));
const anda=d=>$('fita').scrollBy({left:d*$('fita').clientWidth*.75,behavior:calmo?'auto':'smooth'});
document.querySelectorAll('[data-s]').forEach(b=>b.onclick=()=>anda(+b.dataset.s));
$('fita').onkeydown=e=>{const d={ArrowLeft:-1,ArrowRight:1}[e.key];if(d&&e.target==$('fita')){e.preventDefault();anda(d)}};

let sac=[];try{sac=(JSON.parse(localStorage.getItem('sereias-sacola'))||[]).filter(i=>acha(i.id)&&i.q>0)}catch{}
const pinta=()=>{const n=sac.reduce((s,i)=>s+i.q,0);$('conta').textContent=n;$('vazia').hidden=n>0;$('itens').hidden=$('fim').hidden=!n;
$('itens').innerHTML=sac.map((i,k)=>{const p=acha(i.id);return `<li><div class="mi">${p.fotos?`<img src="${p.fotos[0]}" alt="">`:'<svg aria-hidden="true"><use href="#co"/></svg>'}</div><div><b>${p.nome}</b><span>${i.t?'Tamanho '+i.t:'Tamanho a combinar'}</span></div><div class="qt"><button data-k="${k}" data-d="-1" aria-label="Tirar uma ${p.nome}">−</button><i>${i.q}</i><button data-k="${k}" data-d="1" aria-label="Mais uma ${p.nome}">+</button></div></li>`}).join('');
$('envia').href=zap('Olá! Montei esta sacola no site da Porto das Sereias:\n\n'+sac.map(i=>`• ${i.q}x ${acha(i.id).nome} (${i.t?'tamanho '+i.t:'tamanho a combinar'})`).join('\n')+'\n\nPode me passar os valores e a disponibilidade?');
try{localStorage.setItem('sereias-sacola',JSON.stringify(sac))}catch{}};
const abre=()=>{$('sacola').showModal();document.body.classList.add('trava')};
const soma=(id,t)=>{const i=sac.find(i=>i.id==id&&i.t==t);i?i.q++:sac.push({id,t,q:1});pinta();abre()};
$('abre').onclick=abre;$('sacola').addEventListener('close',()=>document.body.classList.remove('trava'));
$('sacola').onclick=e=>{if(e.target==$('sacola')||e.target.closest('[data-fecha]'))$('sacola').close()};
$('itens').onclick=e=>{const b=e.target.closest('[data-k]');if(!b)return;const k=+b.dataset.k;sac[k].q+=+b.dataset.d;if(sac[k].q<1)sac.splice(k,1);pinta();($('itens').querySelector(`[data-k="${Math.min(k,sac.length-1)}"]`)||$('sacola').querySelector('.fx')).focus()};
document.addEventListener('click',e=>{const b=e.target.closest('[data-poe]');if(b)soma(b.dataset.poe,b.dataset.t)});

let tipo='catalogo',cor='';
const lista=()=>{const base=pecas.filter(p=>tipo=='catalogo'||p.tipo==tipo),ha=Object.keys(tons).filter(t=>base.some(p=>p.tom==t));if(!ha.includes(cor))cor='';const r=base.filter(p=>!cor||p.tom==cor);
$('lt').textContent=tipo=='catalogo'?'A coleção':tipos[tipo];$('ln').textContent=`${r.length} ${r.length==1?'peça':'peças'}${cor?' em '+tons[cor][0].toLowerCase():''}`;
$('cores').innerHTML=ha.map(t=>`<button data-c="${t}" aria-pressed="${t==cor}" aria-label="${tons[t][0]}" title="${tons[t][0]}" style="--c:${tons[t][1]}"><i></i></button>`).join('');$('grade').innerHTML=r.map(card).join('')};
$('cores').onclick=e=>{const b=e.target.closest('button');if(!b)return;const c=b.dataset.c;cor=cor==c?'':c;lista();$('cores').querySelector(`[data-c="${c}"]`)?.focus()};
const peca=p=>{const irmas=p.mod?pecas.filter(x=>x.mod==p.mod):[],jus=pecas.filter(x=>x.id!=p.id&&x.mod!=(p.mod||0)&&(p.tipo=='fitness'?x.tipo=='fitness':x.tipo!=p.tipo&&x.tipo!='fitness'));
const comb=[...jus.filter(x=>x.tom==p.tom),...jus.filter(x=>x.tom!=p.tom)].slice(0,4);
$('peca').innerHTML=`<div class="pp"><div class="gal${p.fotos.length<2?' um':''}">${p.fotos.map((f,i)=>`<div><img src="${f}" alt="${p.nome}${i?', outra vista':''}"></div>`).join('')}</div><div class="inf"><a class="lk" href="#${p.tipo}">${tipos[p.tipo]}</a><h1 tabindex="-1">${p.nome}</h1>${precos[p.id]?`<p class="pr">${precos[p.id]}</p>`:''}<p>${p.txt}</p>${irmas.length>1?`<div class="am" role="group" aria-label="Outras cores">${irmas.map(x=>`<a href="#peca-${x.id}" aria-label="${tons[x.tom][0]}" title="${tons[x.tom][0]}" ${x==p?'aria-current="true"':''} style="--c:${tons[x.tom][1]}"><i></i></a>`).join('')}</div>`:''}${unico(p)?'<br>':`<fieldset><legend>Tamanho</legend><div class="tam">${[...tam,'Não sei'].map((t,i)=>`<label><input type="radio" name="t" id="t${i}" value="${i<4?t:''}"><span>${t}</span></label>`).join('')}</div></fieldset>`}<button class="bt" id="poe">Colocar na sacola</button><a class="lk" target="_blank" rel="noopener" href="${zap(`Olá! Vi no site a peça ${p.nome} e gostaria de saber valor, cores e tamanhos.`)}">Perguntar sobre esta peça</a><details open><summary>Como comprar</summary><p>Monte a sacola e envie pelo WhatsApp. A loja confirma valor, tamanho e envio.</p></details><details><summary>Provar na loja</summary><p>Divishop, loja 89A, 2º piso. Av. JK, 1200, Divinópolis, MG.</p></details></div></div>${comb.length?`<section class="sec"><div class="cab"><h2>Combina com</h2></div><div class="grade">${comb.map(card).join('')}</div></section>`:''}`;
$('poe').onclick=()=>soma(p.id,document.querySelector('.tam input:checked')?.value||'')};
const pos={};let onde=null;
const menu=v=>{$('gaveta').classList.toggle('v',v);$('menu').setAttribute('aria-expanded',v);$('menu').textContent=v?'Fechar':'Menu';document.body.classList.toggle('trava',v);topo()};
const topo=()=>$('topo').classList.toggle('claro',!$('home').hidden&&scrollY<innerHeight*.7&&!$('gaveta').classList.contains('v'));
let volta=false;addEventListener('popstate',()=>{volta=true});document.addEventListener('click',e=>{if(e.target.closest('a[href^="#"]'))setTimeout(()=>volta=false)},true);
if('scrollRestoration' in history)history.scrollRestoration='manual';
const rota=()=>{const h=location.hash.slice(1),p=h.startsWith('peca-')&&pecas.find(x=>x.id==h.slice(5)),l=h=='catalogo'||tipos[h],prim=onde===null;
menu(false);$('home').hidden=!!(p||l);$('lista').hidden=!l;$('peca').hidden=!p;
if(p)peca(p);else if(l){if(tipo!=h)cor='';tipo=h;lista()}
document.querySelectorAll('header nav a,#ltipos a').forEach(a=>{const at=a.hash=='#'+(p?p.tipo:h);at?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current')});
document.title=p?p.nome+' | Porto das Sereias':l?$('lt').textContent+' | Porto das Sereias':'Porto das Sereias';
onde=h;const el=!p&&!l&&['casa','loja'].includes(h)&&$(h);
if(el)el.scrollIntoView();else scrollTo(0,volta?pos[h]||0:0);
if(!prim&&!volta&&(p||l))(p?$('peca').querySelector('h1'):$('lt')).focus({preventScroll:true});volta=false;topo()};
$('menu').onclick=()=>menu(!$('gaveta').classList.contains('v'));
$('gaveta').onclick=e=>{if(e.target.closest('a'))menu(false)};
addEventListener('keydown',e=>{if(e.key=='Escape')menu(false)});
addEventListener('scroll',()=>{topo();if(onde!==null&&onde==location.hash.slice(1))pos[onde]=scrollY},{passive:true});
addEventListener('hashchange',rota);
document.addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]');if(a&&a.hash==location.hash&&!a.dataset.fecha)rota()});
pinta();rota();
