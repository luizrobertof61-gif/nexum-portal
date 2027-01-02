const modules=[
{id:1,title:"Fundamentos & progressão",category:"progress",icon:"⌁",summary:"Base de evolução do personagem: níveis, prioridades e planejamento de jornada.",status:"A VALIDAR",goals:["Organizar a progressão por etapa e faixa de nível.","Conferir XP, requisitos e mudanças de sistemas antes de publicar rotas.","Separar recomendações para iniciantes, intermediários e jogadores avançados."],check:["Revisar valores de XP e configurações atuais do jogo.","Validar pré-requisitos e desbloqueios em fontes atuais.","Montar rotas alternativas sem apresentar estimativas como garantias."]},
{id:2,title:"Classes & builds",category:"combat",icon:"⚔",summary:"Referência de classes, funções, equipamentos, encantamentos e composições.",status:"A VALIDAR",goals:["Catalogar classes por função: solo, farm, suporte e grupo.","Documentar builds com classe, arma, enhancements e contexto de uso.","Explicar alternativas acessíveis quando uma opção exigir farm longo."],check:["Testar ou confirmar cada build em conteúdo compatível.","Registrar versão/data da verificação e limitações.","Revisar balanceamento e mudanças recentes de classes."]},
{id:3,title:"Ultra Bosses",category:"combat",icon:"✧",summary:"Preparação para chefes Ultra: mecânicas, funções de equipe e coordenação.",status:"A VALIDAR",goals:["Organizar cada encontro por mecânica e condição de entrada.","Descrever papéis, composição e comunicação do grupo.","Destacar erros comuns e condições de falha."],check:["Confirmar mecânicas e requisitos de cada Ultra.","Validar estratégias com fontes atuais e experiência de grupo.","Não publicar rotações ou composições sem confirmação."]},
{id:4,title:"Farms & equipamentos",category:"progress",icon:"⚒",summary:"Planejamento de farms, drops, moedas, equipamentos e prioridades.",status:"A VALIDAR",goals:["Catalogar objetivo, local, NPC, item e moeda envolvidos.","Separar farms diários, semanais, repetíveis e de evento.","Indicar pré-requisitos e alternativas quando existirem."],check:["Verificar localização, drop, taxa e requisito de cada farm.","Diferenciar taxa oficial conhecida de estimativa comunitária.","Revisar disponibilidade temporal e itens sazonais."]},
{id:5,title:"Reputações",category:"systems",icon:"♜",summary:"Guia de facções, desbloqueios, reputação e recompensas.",status:"A VALIDAR",goals:["Organizar reputações por facção e finalidade.","Relacionar quests, requisitos e recompensas relevantes.","Identificar reputações necessárias para classes e itens."],check:["Confirmar níveis exigidos e recompensas atuais.","Revisar quests disponíveis e eventuais mudanças.","Marcar reputações que dependem de evento ou acesso especial."]},
{id:6,title:"Sagas & histórias",category:"progress",icon:"❖",summary:"Organização de sagas, capítulos, mapas e sequência narrativa.",status:"A VALIDAR",goals:["Criar sequência de progressão por saga e capítulo.","Indicar mapas, NPCs e pré-requisitos entre etapas.","Separar ordem narrativa de ordem eficiente de desbloqueio."],check:["Conferir rotas e requisitos de cada capítulo.","Identificar conteúdo removido, alterado ou sazonal.","Validar ligações entre sagas antes de fechar a sequência."]},
{id:7,title:"Combate avançado",category:"combat",icon:"⌖",summary:"Fundamentos avançados de combate, sinergia, timing e execução.",status:"A VALIDAR",goals:["Explicar funções, posicionamento e coordenação em grupo.","Documentar conceitos de rotação sem assumir uma única build universal.","Relacionar preparação, sobrevivência e execução."],check:["Conferir interações e efeitos de habilidades.","Separar recomendações por classe e tipo de encontro.","Validar qualquer número, cooldown ou multiplicador citado."]},
{id:8,title:"PvP & GVG",category:"combat",icon:"♛",summary:"Preparação competitiva, formatos, organização e estratégia entre guildas.",status:"A VALIDAR",goals:["Organizar formatos e regras de cada modalidade.","Definir preparação de equipe, comunicação e funções.","Registrar resultados apenas quando houver fonte ou registro confiável."],check:["Confirmar regras vigentes do formato e do evento.","Separar conteúdo de PvP individual de GVG entre guildas.","Não misturar este guia com o bot de desafios da NEXUM."]},
{id:9,title:"Eventos",category:"systems",icon:"✺",summary:"Calendário e referência de eventos, conteúdos temporários e recompensas.",status:"A VALIDAR",goals:["Separar eventos recorrentes, sazonais e especiais.","Registrar período, acesso, moeda e recompensas.","Apontar o que pode deixar de estar disponível."],check:["Verificar datas e disponibilidade antes de cada atualização.","Evitar apresentar calendário antigo como atual.","Registrar data da última conferência."]},
{id:10,title:"Economia & recursos",category:"systems",icon:"◈",summary:"Planejamento de moedas, recursos, inventário e prioridades de gasto.",status:"A VALIDAR",goals:["Catalogar moedas e recursos por origem e uso.","Ajudar a priorizar gastos de acordo com objetivos do jogador.","Distinguir recursos comuns, limitados e de evento."],check:["Confirmar fontes, limites e usos atuais de cada recurso.","Revisar custos e requisitos antes de recomendar gastos.","Não assumir taxas de drop ou conversões não confirmadas."]},
{id:11,title:"Conta, segurança & acesso",category:"systems",icon:"⌑",summary:"Boas práticas de conta, segurança, acesso e ferramentas relacionadas.",status:"A VALIDAR",goals:["Orientar proteção de conta e recuperação por canais oficiais.","Diferenciar cliente oficial, ferramentas auxiliares e serviços de terceiros.","Explicar riscos de compartilhamento de credenciais."],check:["Revisar orientações oficiais de segurança e suporte.","Separar launcher oficial de ferramentas de terceiros.","Não solicitar senha, token ou código de autenticação."]},
{id:12,title:"Diagnóstico & evolução personalizada",category:"progress",icon:"⌘",summary:"Método para entender objetivos, progresso e próximos passos do aventureiro.",status:"EM ESTRUTURAÇÃO",goals:["Organizar diagnóstico por nível, classes, reputações e objetivos.","Transformar lacunas em uma sequência de tarefas priorizadas.","Adaptar recomendações ao tempo e aos recursos disponíveis."],check:["Definir campos mínimos de diagnóstico sem coletar credenciais.","Testar consistência das recomendações geradas.","Manter separadas preferências do jogador e fatos do jogo."]},
{id:13,title:"Guias completos de quests & farms",category:"progress",icon:"☷",summary:"Guias passo a passo com pré-requisitos, sequência e recompensas.",status:"A VALIDAR",goals:["Padronizar guias com objetivo, requisitos, passos e conclusão.","Incluir desvios, itens necessários e pontos de atenção.","Conectar cada guia aos módulos de progressão e equipamentos."],check:["Conferir cada passo no jogo ou em fonte confiável.","Verificar nomes de NPCs, mapas, itens e quests.","Indicar claramente quando um guia ainda não foi testado."]},
{id:14,title:"Banco de dados de itens, classes & requisitos",category:"systems",icon:"▤",summary:"Estrutura central para relacionar itens, classes, fontes, requisitos e referências.",status:"EM ESTRUTURAÇÃO",goals:["Definir registros consistentes para itens, classes, quests e requisitos.","Relacionar origem, custo, disponibilidade e dependências.","Guardar fonte, data de revisão e nível de confiança."],check:["Definir esquema e identificadores sem duplicidade.","Importar apenas dados com origem rastreável.","Criar rotina de atualização e revisão de registros."]},
{id:15,title:"Manual operacional & inteligência",category:"systems",icon:"⌬",summary:"Padrões editoriais, manutenção, qualidade e operação do NEXUM ADVENTURER.",status:"EM ESTRUTURAÇÃO",goals:["Definir padrão de escrita, validação e atualização.","Estabelecer critérios para fontes e níveis de confiança.","Organizar histórico de mudanças e pendências."],check:["Documentar fluxo de revisão e publicação.","Criar registro de alterações e responsáveis.","Auditar links, navegação, acessibilidade e consistência."]}
];
const grid=document.querySelector('#module-grid'),search=document.querySelector('#search'),count=document.querySelector('#visible-count'),empty=document.querySelector('#empty');
let filter='all';
const categoryNames={progress:'PROGRESSÃO',combat:'COMBATE',systems:'SISTEMAS'};
function render(){const q=search.value.trim().toLocaleLowerCase('pt-BR');const list=modules.filter(m=>(filter==='all'||m.category===filter)&&[m.title,m.summary,...m.goals,...m.check].join(' ').toLocaleLowerCase('pt-BR').includes(q));count.textContent=String(list.length).padStart(2,'0');grid.innerHTML=list.map(m=>`<button class="module-card scene-${m.id}" data-id="${m.id}" aria-label="Abrir módulo ${m.id}: ${m.title}"><span class="module-art"><span class="module-art-symbol">${m.icon}</span><span class="module-art-label">NEXUM FIELD GUIDE · ${String(m.id).padStart(2,'0')}</span><span class="module-art-corner">AQW</span></span><span class="module-card-content"><span class="module-top"><span class="module-no">GUIA ${String(m.id).padStart(2,'0')}</span><span class="module-icon" aria-hidden="true">${m.icon}</span></span><h3>${m.title}</h3><p>${m.summary}</p><span class="module-preview-points"><span>✦ ${m.goals[0]}</span><span>✦ ${m.goals[1]}</span></span><span class="module-bottom"><span class="tag">${categoryNames[m.category]}</span><span class="status">${m.status}</span></span><span class="module-open">ABRIR GUIA <b>↗</b></span></span></button>`).join('');empty.hidden=list.length>0;}
function openModule(id){const m=modules.find(x=>x.id===id);if(!m)return;document.querySelector('#dialog-kicker').textContent='FIELD GUIDE '+String(m.id).padStart(2,'0')+' / '+categoryNames[m.category];document.querySelector('#dialog-title').textContent=m.title;document.querySelector('#dialog-summary').textContent=m.summary;document.querySelector('#dialog-status').textContent='● '+m.status;document.querySelector('#dialog-body').innerHTML='<div class="guide-visual scene-'+m.id+'"><span>'+m.icon+'</span><small>VISUAL DO GUIA · ESPAÇO PARA PRINTS REAIS DO AQW</small></div><div class="guide-columns"><section><span class="guide-kicker">O QUE VOCÊ VAI ENCONTRAR</span><h3>Resumo do guia</h3><ul>'+m.goals.map(x=>'<li>'+x+'</li>').join('')+'</ul></section><section><span class="guide-kicker">ANTES DE PUBLICAR</span><h3>Conferência</h3><ul>'+m.check.map(x=>'<li>'+x+'</li>').join('')+'</ul></section></div><div class="guide-tip"><b>Como usar:</b> consulte somente a parte que corresponde ao seu objetivo. Os guias serão enriquecidos com prints de mapas, NPCs, itens, habilidades e etapas de quests conforme cada conteúdo for verificado.</div><p class="guide-disclaimer"><strong>Critério editorial:</strong> conteúdo específico do jogo só deve ser marcado como verificado após conferência em fonte atual ou validação prática. Este preview apresenta a nova organização visual e o plano editorial; não declara dados ainda não confirmados como fatos.</p>';document.querySelector('#module-dialog').showModal();}
grid.addEventListener('click',e=>{const card=e.target.closest('[data-id]');if(card)openModule(Number(card.dataset.id));});
search.addEventListener('input',render);
document.querySelectorAll('.filter').forEach(btn=>btn.addEventListener('click',()=>{document.querySelectorAll('.filter').forEach(x=>x.classList.toggle('active',x===btn));filter=btn.dataset.filter;render();}));
document.querySelector('#close-dialog').addEventListener('click',()=>document.querySelector('#module-dialog').close());
document.querySelector('#dialog-done').addEventListener('click',()=>document.querySelector('#module-dialog').close());
document.querySelector('#module-dialog').addEventListener('click',e=>{if(e.target===e.currentTarget)e.currentTarget.close();});
document.addEventListener('keydown',e=>{if(e.key==='/'&&document.activeElement!==search&&!['INPUT','TEXTAREA'].includes(document.activeElement.tagName)){e.preventDefault();search.focus();}});
render();


// Base factual carregada de JSON separado para facilitar auditoria e atualização.
async function renderKnowledge(){
  const grid=document.querySelector('#knowledge-grid');
  const note=document.querySelector('#knowledge-note');
  const count=document.querySelector('#knowledge-count');
  if(!grid||!note||!count)return;
  try{
    const [factsResponse,sourcesResponse]=await Promise.all([
      fetch('data/verified-facts.json',{cache:'no-store'}),
      fetch('data/sources.json',{cache:'no-store'})
    ]);
    if(!factsResponse.ok||!sourcesResponse.ok)throw new Error('Não foi possível carregar os arquivos da base.');
    const knowledge=await factsResponse.json();
    const registry=await sourcesResponse.json();
    const sourceMap=new Map(registry.sources.map(source=>[source.id,source]));
    count.textContent=knowledge.facts.length+' REGISTROS';
    grid.replaceChildren();
    knowledge.facts.forEach(fact=>{
      const article=document.createElement('article');
      article.className='knowledge-card';
      const heading=document.createElement('h3');heading.textContent=fact.title;
      const status=document.createElement('span');status.className='knowledge-status';status.textContent=fact.status;
      const claim=document.createElement('p');claim.textContent=fact.claim;
      const caveat=document.createElement('p');caveat.className='knowledge-caveat';caveat.textContent='Ressalva: '+fact.caveat;
      const links=document.createElement('div');links.className='knowledge-sources';
      fact.sourceIds.forEach(id=>{
        const source=sourceMap.get(id);if(!source)return;
        const a=document.createElement('a');a.href=source.url;a.target='_blank';a.rel='noopener noreferrer';a.textContent='Fonte: '+source.title;links.append(a);
      });
      article.append(status,heading,claim,caveat,links);grid.append(article);
    });
    note.textContent=knowledge.disclaimer+' Última revisão do arquivo: '+knowledge.lastReviewed+'.';
  }catch(error){
    count.textContent='INDISPONÍVEL';
    note.textContent='Não foi possível carregar a base. Abra o projeto por um servidor estático (por exemplo, GitHub Pages ou Live Server), não diretamente por file://.';
  }
}
renderKnowledge();

// Atalhos por objetivo: abrem o guia indicado sem exigir leitura linear dos 15 módulos.
document.querySelectorAll('[data-jump]').forEach(link=>link.addEventListener('click',()=>{const id=Number(link.dataset.jump);filter='all';document.querySelectorAll('.filter').forEach(x=>x.classList.toggle('active',x.dataset.filter==='all'));search.value='';render();setTimeout(()=>openModule(id),80);}));
