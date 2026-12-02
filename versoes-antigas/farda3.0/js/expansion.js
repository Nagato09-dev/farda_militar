/* FARDA 3.0 — camada de expansão compatível com os saves da versão 2.x */
(() => {
  const OLD = { menu: window.menu, painel: window.painel, tut: window.tut, norm: window.norm, esc: window.esc, fimSem: window.fimSem, sem: window.sem };
  const EXP_VERSION = 3;
  const SHOP = [
    {id:'kit_higiene',name:'Kit de higiene',price:35,kind:'consumivel',desc:'Sabonete, creme dental e itens básicos.',effect:{sa:2,mo:1}},
    {id:'caderno',name:'Caderno de campanha',price:28,kind:'permanente',desc:'Ajuda a organizar estudos e anotações.',effect:{ds:2}},
    {id:'lanche',name:'Lanche reforçado',price:18,kind:'consumivel',desc:'Uma pausa decente antes da próxima atividade.',effect:{fa:-8,mo:3}},
    {id:'bota',name:'Palmilha confortável',price:65,kind:'permanente',desc:'Reduz o desgaste de uma semana puxada.',effect:{sa:3,fa:-4}},
    {id:'carta',name:'Papel e selo',price:12,kind:'consumivel',desc:'Escreva para alguém que está esperando notícias.',effect:{fm:4,mo:2}},
    {id:'curso',name:'Material de curso',price:90,kind:'permanente',desc:'Apostila para uma oportunidade de formação.',effect:{ds:4}},
    {id:'lembranca',name:'Lembrança para a família',price:55,kind:'narrativo',desc:'Um presente pequeno que chega em boa hora.',effect:{fm:8,mo:4}}
  ];
  const MISSION = {id:'operacao_apoio',title:'Operação Linha de Apoio',place:'Vale do Ribeira (SP)',desc:'Uma equipe precisa organizar doações e atendimento em uma comunidade isolada depois de fortes chuvas.',steps:[
    {title:'Briefing',text:'O mapa mostra três comunidades e o caminhão tem espaço limitado. A prioridade é chegar primeiro onde há pessoas idosas.',opts:[['Organizar por urgência',{ds:3,pe:4,mission:1}],['Carregar sem conferir',{fa:5,mission:0}],['Pedir uma lista atualizada',{es:-2,ds:2,mission:1}]]},
    {title:'Logística',text:'A ponte principal foi interditada. Você precisa escolher uma rota segura e manter o grupo informado.',opts:[['Usar a rota mais longa',{fa:6,pe:3,mission:1}],['Atravessar por uma área proibida',{es:8,mission:-1}],['Dividir a equipe e comunicar a coordenação',{ds:4,pe:5,mission:2}]]},
    {title:'Atendimento',text:'No ponto de apoio, faltam cobertores. A noite vai cair em poucas horas.',opts:[['Distribuir por prioridade',{mo:5,pe:4,mission:1}],['Guardar para evitar falta depois',{ds:2,mo:-3,mission:0}],['Pedir reforço pelo rádio',{es:-3,pe:3,mission:1}]]},
    {title:'Relatório',text:'A operação terminou. O resultado precisa registrar tanto o que funcionou quanto os limites encontrados.',opts:[['Relatório honesto',{ds:4,mo:4,mission:1}],['Omitir os problemas',{ds:-3,mission:0}],['Reconhecer a equipe',{pe:6,mo:3,mission:1}]]}
  ]};
  const EXTRA = [
    ['inspecao','A inspeção do almoxarifado','O inventário não fecha. Há material suficiente, mas as fichas estão em ordem diferente.',[['Conferir item por item',{ds:5,fa:5}],['Assinar e deixar para depois',{ds:-5,es:6}],['Chamar o responsável e dividir a conferência',{pe:4,ds:3}]]],
    ['radio','Mensagem truncada','No rádio, uma palavra se perde no meio da chuva. Duas equipes podem seguir para o mesmo lugar.',[['Repetir a mensagem e confirmar',{ds:4,es:-2}],['Escolher a interpretação mais rápida',{fa:5,es:5}],['Pedir que o operador transcreva',{pe:3,ds:2}]]],
    ['escala','A escala de última hora','Um colega faltou por doença e a escala da madrugada ficou descoberta.',[['Aceitar a troca',{fa:12,pe:3,ds:3}],['Organizar um rodízio justo',{ds:4,pe:5,es:-2}],['Ignorar até alguém decidir',{pe:-5,es:6}]]],
    ['chuva','Treino interrompido','A chuva apertou durante o treinamento. A área ficou escorregadia e o instrutor precisa adaptar o plano.',[['Sugerir uma alternativa segura',{ds:4,pe:4,sa:2}],['Continuar como estava',{sa:-4,fa:8}],['Ajudar a proteger o equipamento',{pe:5,fa:4}]]],
    ['colega','Pedido de conversa','A Soldado Nara pede dez minutos no fim do dia. Ela está pensando em abandonar o curso.',[['Ouvir sem dar sermão',{rel:{nara:8},pe:4,mo:3,chain:'nara'}],['Dizer que é só ter disciplina',{rel:{nara:-4},ds:2}],['Encaminhar para o instrutor',{rel:{nara:3},ds:3,chain:'nara'}]]],
    ['familia','Notícia de casa','Uma conta inesperada chega à família justamente antes do pagamento.',[['Ajudar com parte do soldo',{di:-120,fm:8,mo:3}],['Explicar que não consegue agora',{fm:-3,es:4}],['Procurar uma solução com a assistência social',{fm:4,ds:2,es:-2}]]],
    ['confianca','Erro no relatório','Você percebe que colocou uma data errada num documento que ainda não foi protocolado.',[['Corrigir imediatamente',{ds:4,es:2}],['Apagar e refazer sozinho',{fa:6,ds:1}],['Fingir que não viu',{ds:-7,es:7}]]],
    ['lideranca','Duas equipes, um objetivo','A tarefa é simples no papel, mas os grupos não concordam sobre a ordem das ações.',[['Distribuir responsabilidades',{pe:6,ds:4}],['Escolher sozinho e impor o plano',{ds:3,pe:-4,es:4}],['Deixar que decidam sem você',{pe:-3,fa:-2}]]],
    ['folga','Uma folga possível','A autorização chegou tarde. Ainda dá tempo de ir à cidade, mas você está exausto.',[['Ir ao parque e descansar',{fa:-12,mo:6,di:-18}],['Visitar a família',{fm:8,mo:8,di:-60}],['Ficar e organizar a semana',{fa:-8,ds:3}]]],
    ['curso','Vaga no curso técnico','Uma instituição oferece uma vaga, mas as aulas coincidiriam com parte da folga.',[['Aceitar e montar uma rotina',{ds:4,fa:7,fl:{est:1}}],['Perguntar se há turma noturna',{mo:2,fl:{est:1}}],['Recusar por enquanto',{}]]],
    ['equipamento','Equipamento compartilhado','O rádio reserva está com a bateria quase vazia antes de uma atividade importante.',[['Avisar e solicitar troca',{ds:4,pe:2}],['Usar até acabar',{es:6,ds:-2}],['Revezar e anotar o consumo',{pe:5,ds:3}]]],
    ['reconhecimento','Uma palavra no corredor','O comandante cita seu trabalho na frente da companhia, sem fazer cerimônia.',[['Agradecer e seguir',{mo:5,ds:3}],['Dedicar ao pelotão',{pe:7,mo:3}],['Dizer que não foi nada',{mo:2}]]]
  ].map(([id,t,x,o])=>({id:'x_'+id,f:'r',c:'q',t,x,o}));
  const extraById = Object.fromEntries(EXTRA.map(e=>[e.id,e]));
  extraById.x_nara_follow={id:'x_nara_follow',f:'r',c:'aloj',t:'A escolha da Nara',x:'Duas semanas depois, Nara aparece no fim da instrução. Ela procurou ajuda e quer saber se ainda pode contar com você.',o:[
    ['Acompanhar o primeiro passo',{pe:6,mo:4,rel:{nara:8}}],
    ['Dizer que a decisão é dela',{rel:{nara:2},ds:1}],
    ['Evitar se envolver',{pe:-3,rel:{nara:-5}}]
  ]};
  const $x = s => document.querySelector(s);
  const esc = s => String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  function migrate(){
    if(!G)return;
    OLD.norm();
    G.schema=EXP_VERSION; G.ag=G.ag||[]; G.h=G.h||[]; G.mp=G.mp||[]; G.rel=G.rel||{};
    G.inventory=Array.isArray(G.inventory)?G.inventory:[]; G.ledger=Array.isArray(G.ledger)?G.ledger:[];
    G.chain=G.chain||{}; G.missions=G.missions||{}; G.stats=G.stats||{activities:0,minigames:0,missions:0,spent:0,earned:0};
    G.weekPlan=Array.isArray(G.weekPlan)?G.weekPlan:[]; G.activityIndex=Number.isFinite(G.activityIndex)?G.activityIndex:0;
    G.unlocked=G.unlocked||{}; G.nara=G.nara||0;
  }
  window.norm=()=>migrate();
  function persist(){migrate(); if(typeof save==='function')save()}
  function addEffect(fx){
    let d=''; fx=fx||{};
    for(const k in fx){ if(['mission','chain'].includes(k))continue;
      if(k==='rel'){for(const r in fx.rel){G.rel[r]=clamp((G.rel[r]||40)+fx.rel[r]);d+=`<span class="d ${fx.rel[r]>0?'g':'b'}">${RN[r]||r} ${fx.rel[r]>0?'+':''}${fx.rel[r]}</span>`}continue}
      if(k==='fl'){for(const f in fx.fl)G.fl[f]=(G.fl[f]||0)+fx.fl[f];continue}
      if(k==='ag'){const [id,n]=fx.ag.split(':');G.ag.push({id,w:G.w+ +n});continue}
      if(NM[k]){const v=fx[k];G[k]=k==='di'?G[k]+v:clamp(G[k]+v);d+=`<span class="d ${(INV.includes(k)?v<0:v>0)?'g':'b'}">${NM[k]} ${v>0?'+':''}${v}</span>`}
    }
    return d;
  }
  function renderMenu(){G=null;R(`<h1>FARDA <small class="version">3.0</small></h1><p class="sub">Simulador de vida militar no Brasil</p><p>Agora cada semana tem rotina, decisões, atividades e consequências que continuam depois que a tela muda.</p><div class="col"><button onclick="cont()">Continuar</button><button onclick="modos()">Novo jogo</button><button onclick="tut(1)">Como jogar</button><button onclick="conq()">Conquistas</button><button onclick="cfg()">Salvar e importar</button><button onclick="cred()">Créditos</button></div><p class="sub" style="margin-top:34px;font-size:.85rem">Ficção interativa. Não glorifica a guerra.</p>`)}
  window.menu=renderMenu;
  function buildPlan(){
    const choices=EXTRA.filter(e=>!G.vis.includes(e.id));
    const pending=G.ag.find(a=>a.w<=G.w&&(extraById[a.id]||EV.find(v=>v.id===a.id)));
    const e=pending?(extraById[pending.id]||EV.find(v=>v.id===pending.id)):(choices[(G.w*7+G.pe)%Math.max(1,choices.length)]||EXTRA[G.w%EXTRA.length]);
    if(pending)G.ag.splice(G.ag.indexOf(pending),1);
    const plan=[{type:'event',id:e.id,title:e.t,done:false},{type:'challenge',title:G.w%2?'Desafio de memória':'Desafio de logística',done:false}];
    // O calendário tem sete dias, mas apenas alguns momentos merecem interação.
    // A variação evita a sensação de checklist: há semanas leves, normais e intensas.
    if(G.w%5!==1)plan.push({type:G.w%4===0?'mission':'shop',title:G.w%4===0?'Operação Linha de Apoio':'Cantina e cidade',done:false});
    if(G.w%7===3&&!pending)plan.push({type:'event',id:EXTRA[(G.w+3)%EXTRA.length].id,title:EXTRA[(G.w+3)%EXTRA.length].t,done:false});
    return plan;
  }
  function dashboard(){
    migrate(); persist();
    const plan=G.weekPlan||[];
    const status=plan.length?plan.map((a,i)=>`<div class="activity ${a.done?'done':''}"><b>${i+1}. ${esc(a.title)}</b><span>${a.done?'concluída':'pendente'}</span></div>`).join(''):'<p class="mut">Nenhuma agenda aberta. A próxima semana terá de duas a quatro atividades; os demais dias passam como rotina, descanso ou deslocamento.</p>';
    const bar=k=>`<div class="bar ${INV.includes(k)?'r':''}"><span>${NM[k]}</span><i><s style="width:${G[k]}%"></s></i><b>${G[k]}</b></div>`;
    R(`<div class="top"><span>${rank()} ${esc(G.nome)}</span><span>${data()}</span><span>${UF[G.uf]}</span></div>${flav()}<div class="stats">${['sa','fa','mo','es','pe','ds'].map(bar).join('')}${G.m==='dif'?'<div class="bar"><span>Família</span><b>ninguém</b></div>':bar('fm')}</div><div class="money">Saldo: <b>R$ ${G.di}</b></div><section class="weekly"><h2>Agenda da semana ${G.w+1}</h2>${status}<button onclick="expNext()">${plan.length?'Continuar agenda':'Abrir agenda semanal'}</button></section><div class="quick"><button class="sm" onclick="pelotao()">Pelotão</button><button class="sm" onclick="mapa()">Mapa e missões</button><button class="sm" onclick="expShop()">Lojas</button><button class="sm" onclick="expInventory()">Inventário</button><button class="sm" onclick="diario()">Diário</button><button class="sm" onclick="menu()">Salvar e sair</button></div>`);
  }
  window.painel=dashboard;
  function expNext(){
    migrate();
    if(!G.weekPlan.length){G.weekPlan=buildPlan();G.activityIndex=0;log('Agenda semanal aberta: atividades relevantes distribuídas pela semana.');persist();}
    const a=G.weekPlan[G.activityIndex]; if(!a){closeWeek();return;} if(a.done){G.activityIndex++;return expNext();}
    if(a.type==='event')return showExtra(extraById[a.id]);
    if(a.type==='challenge')return challenge(a.title);
    if(a.type==='mission')return missionStart();
    return expShop(true);
  }
  window.expNext=expNext;
  function finishActivity(){const a=G.weekPlan[G.activityIndex];if(a)a.done=true;G.stats.activities++;G.activityIndex++;persist();if(G.activityIndex>=G.weekPlan.length)return closeWeek();expNext();}
  window.expFinish=finishActivity;
  function closeWeek(){
    G.weekPlan=[];G.activityIndex=0;const old=window.fimSem;window.fimSem=OLD.fimSem;OLD.fimSem();window.fimSem=finishActivity;
  }
  function showExtra(e){CUR=e;if(!G.vis.includes(e.id))G.vis.push(e.id);R(`<div class="scene">${svg(e.c,e.id)}</div><p class="eyebrow">ATIVIDADE ${G.activityIndex+1} DE ${G.weekPlan.length}</p><h2>${esc(e.t)}</h2><p>${esc(e.x)}</p><div class="col">${e.o.map((o,i)=>`<button onclick="expChoice(${i})"><b>${esc(o[0])}</b><br><span class="mut">Escolha com consequência real</span></button>`).join('')}</div>`)}
  window.expChoice=function(i){const o=CUR.o[i],fx=o[2]||{};const d=addEffect(fx);if(fx.chain){G.chain[fx.chain]=(G.chain[fx.chain]||0)+1;G.ag.push({id:fx.chain==='nara'?'x_nara_follow':fx.chain,w:G.w+2});}log(`${CUR.t}: ${o[0]}`);R(`<h2>${esc(CUR.t)}</h2><p class="mut">Você escolheu: ${esc(o[0])}</p><div class="res"><p>${esc(o[1])}</p>${d}</div><button onclick="expFinish()">Próxima atividade</button>`);persist()};
  function challenge(title){
    const memory=G.w%2===1; const seq=Array.from({length:memory?4:0},(_,i)=>(G.w*3+i*7)%9+1);
    if(memory)return R(`<h2>${title}</h2><p>Memorize a sequência por alguns segundos e depois reproduza usando os botões. A dificuldade cresce com a experiência.</p><div class="memory-seq" id="memorySeq">${seq.join(' · ')}</div><button onclick="memoryStart('${seq.join(',')}')">Esconder sequência</button>`);
    const items=['rádio reserva','água','cobertores','lista de nomes','lanterna'];return R(`<h2>${title}</h2><p>O veículo tem espaço para três itens. Escolha os três mais importantes para uma atividade de apoio.</p><div id="logi" class="choices">${items.map((x,i)=>`<button class="pick" data-i="${i}" onclick="this.classList.toggle('selected')">${x}</button>`).join('')}</div><button onclick="logistics(['rádio reserva','água','cobertores'])">Confirmar organização</button>`);
  }
  window.memoryStart=seq=>{const a=seq.split(',').map(Number);$x('#memorySeq').innerHTML='? ? ? ?';R(`<h2>Memorização</h2><p>Escolha a sequência correta.</p><div class="number-grid">${[1,2,3,4,5,6,7,8,9].map(n=>`<button onclick="memoryPick(${n},[${a}])">${n}</button>`).join('')}</div><p id="memoryAnswer" class="mut">Sua resposta: </p>`);G._memory=[]};
  window.memoryPick=(n,ans)=>{G._memory.push(n);$x('#memoryAnswer').textContent='Sua resposta: '+G._memory.join(' · ');if(G._memory.length===ans.length){const ok=G._memory.every((v,i)=>v===ans[i]);G.stats.minigames++;const gain=ok?{ds:5,mo:5,es:-3}:{ds:-1,es:4,fa:4};const d=addEffect(gain);log(`Desafio de memória: ${ok?'sequência correta':'sequência incompleta'}`);R(`<h2>Resultado da memorização</h2><p>${ok?'Você reproduziu tudo corretamente.':'A sequência se perdeu no meio, mas o erro vira treino.'}</p><div class="res">${d}</div><button onclick="expFinish()">Próxima atividade</button>`);persist()}};
  window.logistics=correct=>{const sel=[...document.querySelectorAll('.pick.selected')].map(x=>x.textContent.trim());const ok=sel.length===3&&sel.every(x=>correct.includes(x));G.stats.minigames++;const d=addEffect(ok?{ds:5,pe:5,mo:3}:{ds:-1,fa:5,es:3});log(`Desafio de logística: ${ok?'carga priorizada':'carga mal priorizada'}`);R(`<h2>Resultado da logística</h2><p>Itens escolhidos: ${sel.join(', ')||'nenhum'}.</p><div class="res"><b>${ok?'Desempenho bom':'Desempenho em recuperação'}</b><br>${d}</div><button onclick="expFinish()">Próxima atividade</button>`);persist()};
  function missionStart(){G.missions[MISSION.id]=G.missions[MISSION.id]||{step:0,score:0};const m=G.missions[MISSION.id];if(m.step>=MISSION.steps.length)return missionEnd();const s=MISSION.steps[m.step];R(`<h2>Missão: ${MISSION.title}</h2><p class="eyebrow">${s.title} · etapa ${m.step+1}/${MISSION.steps.length}</p><p>${s.text}</p><div class="col">${s.opts.map((o,i)=>`<button onclick="missionChoice(${i})">${o[0]}</button>`).join('')}</div>`)}
  window.missionChoice=i=>{const m=G.missions[MISSION.id],s=MISSION.steps[m.step],o=s.opts[i];m.score+=o[1].mission||0;const fx={...o[1]};delete fx.mission;const d=addEffect(fx);m.step++;log(`Missão ${MISSION.title}, etapa ${s.title}: ${o[0]}`);R(`<h2>${s.title}</h2><div class="res"><p>${o[0]}</p>${d}</div><button onclick="${m.step>=MISSION.steps.length?'missionEnd()':'missionStart()'}">${m.step>=MISSION.steps.length?'Ver relatório':'Continuar missão'}</button>`);persist()};
  function missionEnd(){const m=G.missions[MISSION.id];G.stats.missions++;if(m.score>=3){G.di+=180;G.mp.push('operacao_apoio');G.ledger.push({w:G.w,type:'missão',value:180,text:MISSION.title});log('Missão concluída com bom desempenho: '+MISSION.title)}else log('Missão concluída com pontos de melhoria: '+MISSION.title);R(`<h2>Relatório da missão</h2><p>${MISSION.title} terminou com <b>${m.score}</b> pontos de decisão.</p><div class="res">${m.score>=3?'A equipe reconheceu sua organização e adaptação.':'O objetivo foi cumprido, mas o relatório recomenda treinamento adicional.'}</div><button onclick="expFinish()">Próxima atividade</button>`);persist()}
  window.missionStart=missionStart;window.missionEnd=missionEnd;
  window.expShop=function(asActivity=false){const back=asActivity?'expFinish()':'dashboard()';R(`<h2>${asActivity?'Atividade: compras e planejamento':'Lojas'}</h2><p>Saldo disponível: <b>R$ ${G.di}</b></p><div class="shop-grid">${SHOP.map(i=>`<div class="card shop-item"><b>${i.name}</b><span>${i.desc}</span><strong>R$ ${i.price}</strong><button onclick="buyItem('${i.id}',${asActivity})" ${G.di<i.price?'disabled':''}>Comprar</button></div>`).join('')}</div><button onclick="${back}">${asActivity?'Encerrar atividade':'Voltar'}</button>`)};
  window.buyItem=(id,activity)=>{const i=SHOP.find(x=>x.id===id);if(!i||G.di<i.price)return;G.di-=i.price;G.inventory.push({id:i.id,name:i.name,kind:i.kind});G.stats.spent+=i.price;G.ledger.push({w:G.w,type:'compra',value:-i.price,text:i.name});log('Comprou '+i.name+' por R$ '+i.price);R(`<h2>Compra registrada</h2><div class="res"><b>${i.name}</b><br>${i.desc}<br>Saldo restante: R$ ${G.di}</div><button onclick="${activity?'expFinish()':'expShop(true)'}">${activity?'Concluir atividade':'Voltar às lojas'}</button>`);persist()};
  window.expInventory=()=>{migrate();R(`<h2>Inventário</h2>${G.inventory.length?G.inventory.map(i=>`<div class="card"><b>${esc(i.name)}</b><br><span class="mut">${i.kind}</span></div>`).join(''):'<p class="mut">Seu inventário está vazio. Alguns itens podem desbloquear diálogos no futuro.</p>'}<button onclick="dashboard()">Voltar</button>`)};
  const oldCfg=window.cfg;
  window.cfg=function(){oldCfg();};
  const oldDiario=window.diario;
  window.diario=function(f){migrate();const ledger=G.ledger.slice().reverse().slice(0,15).map(x=>`<p class="card"><b>${x.type}</b> · semana ${x.w}<br>${esc(x.text)}${x.value?` (${x.value>0?'+':''}R$ ${x.value})`:''}</p>`).join('');R(`<h2>Diário e linha do tempo</h2><div class="card"><b>Atividades concluídas:</b> ${G.stats.activities} · <b>Minigames:</b> ${G.stats.minigames} · <b>Missões:</b> ${G.stats.missions}<br><b>Total gasto:</b> R$ ${G.stats.spent}</div>${ledger||'<p class="mut">As decisões financeiras e missões aparecerão aqui.</p>'}<button onclick="dashboard()">Voltar</button>`) };
  window.tut=function(m){R(`<h2>Como jogar FARDA 3.0</h2><p>Cada semana abre uma agenda variável com duas a quatro atividades relevantes. Os sete dias continuam existindo no calendário, mas não viram sete telas obrigatórias: os intervalos passam como rotina, descanso, deslocamento ou consequências fora de cena.</p><div class="card"><b>Eventos:</b> escolhas podem agendar consequências futuras.<br><b>Minigames:</b> memória e logística geram resultados reais.<br><b>Missões:</b> possuem etapas e relatório final.<br><b>Economia:</b> lojas e inventário dão utilidade ao soldo.<br><b>Compatibilidade:</b> saves antigos recebem os novos campos automaticamente.</div><p class="mut">A fadiga, saúde, moral, estresse, relações e disciplina continuam funcionando. Pedir ajuda não é fraqueza.</p><button onclick="${m?'menu()':'localStorage.setItem(\'farda_tut\',\'1\');dashboard()'}">${m?'Voltar':'Entendi, entrar no quartel'}</button>`)};
  const oldLoad=window.load;
  window.load=function(i){oldLoad(i);migrate();dashboard();};
  const oldIniciar=window.iniciar;
  window.iniciar=function(m){oldIniciar(m);if(G){migrate();dashboard();}};
  window.esc=window.esc;
  window.fimSem=finishActivity;
  migrate();
  renderMenu();
})();
