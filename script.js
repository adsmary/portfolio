const SWAN="Cisne%20Lunar%20no%20Lago%20Lil%C3%A1s.webp";
const J="https://adsmary.github.io/";
const P={
"biblioteca-meia-luz":{n:"Biblioteca Meia-Luz",en:"Half-Light Library",cat:"Digital Product · Product Management",url:J+"Biblioteca-a-meia-luz/"},
"ensaio":{n:"Ensaio",en:"Career preparation platform",cat:"Digital Product · AI · Employability",url:J+"Ensaio/"},
"elowish":{n:"Elowish",en:"Every wish has a story",cat:"Digital Product · Product Management",url:J+"Elowish/"}};
const esc=s=>s.replace(/&/g,"&amp;").replace(/</g,"&lt;");
function md(t){let h="",l=0,tb=0;const cl=()=>{if(l){h+="</ul>";l=0}if(tb){h+="</table></div>";tb=0}};
 t.split("\n").forEach(r=>{r=esc(r);
 if(r.startsWith("- ")){if(!l){cl();h+="<ul>";l=1}h+="<li>"+r.slice(2)+"</li>";return}
 if(r.startsWith("|")){if(/^\|[-| ]+\|$/.test(r))return;const c=r.split("|").slice(1,-1);if(!tb){cl();h+='<div class="ov"><table>';tb=1;h+="<tr>"+c.map(x=>"<th>"+x+"</th>").join("")+"</tr>";return}h+="<tr>"+c.map(x=>"<td>"+x+"</td>").join("")+"</tr>";return}
 cl();
 if(r.startsWith("## "))h+="<h2>"+r.slice(3)+"</h2>";
 else if(r.startsWith("&gt; "))h+='<div class="call">'+r.slice(5)+"</div>";
 else if(r.trim())h+="<p>"+r+"</p>"});cl();return h}
function route(){const h=location.hash.slice(1)||"home";const a=document.getElementById("app");let o;
 let m=h.match(/^(biblioteca-meia-luz|ensaio|elowish)-(preview|docs)(?:-(.+))?$/);
 if(m){o=m[2]==="preview"?preview(m[1]):docs2(m[1],m[3])}
 else if(h==="about")o=about2();else if(h==="projects")o=projects2();else if(h==="skills")o=skills2();else if(h==="contact")o=contact2();
 else o=home2()+about2()+projects2()+skills2()+contact2();
 a.style.animation="none";a.offsetHeight;a.style.animation="";a.innerHTML=o;
 if(m)scrollTo(0,0);else if(h==="home")scrollTo(0,0);else{const e=document.querySelector("section h2");scrollTo(0,0)}}
let L="en";try{L=localStorage.getItem("lg")==="pt"?"pt":"en"}catch(e){}const T=(a,b)=>L==="pt"?a:b;
function setL(){L=L==="pt"?"en":"pt";try{localStorage.setItem("lg",L)}catch(e){}route()}
const NC=[[["01. Visão Geral do Produto","01. Product Overview"],[["brief","Product Brief","Product Brief"],["vision","Problema, Visão e Missão","Problem, Vision & Mission"],["value","Proposta de Valor e Princípios","Value Proposition & Principles"]]],
[["02. Pesquisa e Descoberta","02. Research & Discovery"],[["audience","Público, Personas e JTBD","Audience, Personas & JTBD"],["journey","Jornada e Hipóteses","Journey & Hypotheses"],["discovery","Product Discovery","Product Discovery"]]],
[["03. Mercado e Estratégia","03. Market & Strategy"],[["positioning","Posicionamento e Direção","Positioning & Direction"]]],
[["04. UX e Design de Produto","04. UX & Product Design"],[["experience","Experience Principles","Experience Principles"],["architecture","Arquitetura Funcional","Functional Architecture"],["requirements","Requisitos","Requirements"],["uxdecisions","UX Decisions","UX Decisions"]]],
[["05. Estratégia de Produto","05. Product Strategy"],[["scope","Product Scope","Product Scope"],["mvp","MVP e Priorização","MVP & Prioritization"],["roadmap","Roadmap","Roadmap"],["metrics","Métricas, OKRs e Riscos","Metrics, OKRs & Risks"]]],
[["06. Desenvolvimento e Iteração","06. Development & Iteration"],[["status","Status, Limitações e Próximos Passos","Status, Limitations & Next Steps"]]]];
const BIB={pt:{
brief:`## O que é
A Biblioteca Meia-Luz é uma plataforma de leitura, escrita e criação literária para organizar e desenvolver histórias e universos narrativos em um só ambiente.
## Por que existe
Escrever vai além dos capítulos: envolve personagens, relações, acontecimentos, cronologias e referências. A proposta é acompanhar as etapas do processo criativo, e não ser apenas um editor de texto.
> Projeto autoral e independente, apresentado como estudo de produto. Não há resultados de uso, pesquisas ou validação com usuários.
## Como ler esta documentação
| Rótulo | Significado |
|---|---|
| Definido | Estabelecido para o projeto |
| Premissa | Pressuposto usado para estruturar a solução |
| Hipótese | Precisa ser investigada |
| Recomendação | Proposta de evolução |
| Implementado | Disponível na demonstração (ver Status) |
| Não validado | Ainda não verificado com usuários reais |`,
vision:`## Problema (Definido)
Escritores de histórias complexas podem precisar de várias ferramentas para organizar capítulos, personagens, referências e cronologias. Essa fragmentação pode atrapalhar a continuidade criativa.
> Como oferecer um ambiente integrado para desenvolver histórias e organizar universos narrativos sem ferramentas desconectadas?
## Visão
Um ambiente dedicado à criação literária, onde ideias viram histórias organizadas e o processo criativo é acompanhado em um único espaço.
## Missão
Simplificar a organização da escrita, conectando criatividade, estrutura narrativa e produtividade.`,
value:`## Proposta de valor
Um espaço centralizado que conecta escrita e planejamento narrativo em uma experiência feita para escritores.
## Princípios de produto
| # | Princípio | Implicação |
|---|---|---|
| 1 | Criatividade sem fragmentação | Módulos compartilham o mesmo projeto |
| 2 | Organização sem complexidade desnecessária | Recursos avançados não bloqueiam o fluxo básico |
| 3 | Liberdade de estilos | Estrutura opcional, não imposta |
| 4 | Personalização | Ambiente adaptável ao autor |
| 5 | Continuidade | Retomar o trabalho de onde parou |
| 6 | Apoio, não substituição | Ferramentas não substituem a criatividade do autor |`,
audience:`## Público (hipóteses de segmentação, não pesquisa)
- Primário: escritores independentes, autores iniciantes, quem escreve por hobby, criadores de universos narrativos complexos.
- Secundário: leitores que descobrem histórias, criadores de personagens, autores com vários projetos.
## Personas hipotéticas
| | Persona A | Persona B |
|---|---|---|
| Perfil | Escritora iniciante que escreve por hobby | Autor independente com saga em vários volumes |
| Objetivo | Terminar a primeira história | Manter coerência entre livros |
| Dificuldade | Notas e capítulos espalhados | Lembrar detalhes de personagens e datas |
| Necessidade | Fluxo simples e organizado | Ficha de personagens, relações e cronologia |
## Jobs to Be Done
- Quando desenvolvo uma história, quero organizar personagens, capítulos e acontecimentos para manter a coerência.
- Quando tenho várias ideias, quero registrá-las para não perder referências.
- Quando construo um universo, quero conectar personagens, locais e eventos.
- Quando escrevo, quero acompanhar meu progresso.`,
journey:`## Jornada conceitual (modelo, não observação)
| Etapa | Ação | Dificuldade possível | Oportunidade |
|---|---|---|---|
| Começar | Criar um projeto literário | Folha em branco | Início guiado e leve |
| Escrever | Redigir capítulos no editor | Perder o fio da trama | Capítulos organizados |
| Estruturar | Cadastrar personagens e eventos | Inconsistências | Fichas e cronologia ligadas |
| Acompanhar | Ver progresso | Desmotivação | Visão simples de avanço |
## Hipóteses a validar (Não validado)
- H1: escritores perdem tempo alternando ferramentas.
- H2: fichas de personagem ligadas aos capítulos reduzem inconsistências.
- H3: acompanhar progresso estimula o retorno.
## Como validar
Entrevistas com escritores, teste de usabilidade do fluxo de criar história e escrever o primeiro capítulo, e observação de uso dos módulos.`,
positioning:`## Posicionamento
Para quem cria histórias e universos, a Biblioteca Meia-Luz é um ambiente de criação literária que une escrita e organização narrativa, em vez de um editor isolado.
## Diferencial pretendido
Conexão entre módulos (capítulos, personagens, relações, cronologia, mapas) dentro de cada projeto.
## Direção estratégica (Recomendação)
- Criar: ferramentas de escrita.
- Organizar: personagens, capítulos, eventos e referências.
- Acompanhar: visão do desenvolvimento dos projetos.
> Desafio central: oferecer profundidade de ferramentas sem comprometer a simplicidade.
## Oportunidades futuras (não são recursos existentes)
Colaboração, publicação, temas personalizados e apoio inteligente à escrita.`,
architecture:`## Módulos
| Módulo | Função |
|---|---|
| Biblioteca | Acessar e organizar conteúdos literários |
| Projetos | Agrupar histórias |
| Editor | Criar e editar textos |
| Capítulos | Organizar partes da narrativa |
| Personagens | Fichas de personagens |
| Relacionamentos | Conexões entre personagens |
| Cronologia | Sequência temporal dos acontecimentos |
| Mapas | Locais e universos |
| Moodboards | Referências visuais |
| Infinite Canvas | Espaço livre de ideias |
| Progresso | Acompanhamento dos projetos |
| Assistente literário | Apoio inteligente (funcionando na demonstração, conforme confirmado) |
## Fluxo em texto (conceitual)
Biblioteca → Projeto → Capítulos e Editor → Personagens, Relacionamentos e Cronologia → Progresso.`,
requirements:`## Funcionais
- Criar e editar projetos literários.
- Organizar histórias e criar capítulos.
- Editar textos.
- Cadastrar personagens e registrar relações.
- Organizar acontecimentos.
- Registrar referências e ideias.
- Acompanhar progresso.
- Futuros: assistente literário, colaboração, publicação.
## Não funcionais (Recomendações)
| Área | Recomendação |
|---|---|
| Usabilidade | Fluxo básico simples, módulos avançados opcionais |
| Acessibilidade | Contraste, navegação por teclado, leitura confortável |
| Responsividade | Escrita e consulta em telas pequenas |
| Segurança e privacidade | Proteção de conteúdos autorais |
| Desempenho | Editor fluido com textos longos |
| Escalabilidade | Muitos projetos, capítulos e personagens |`,
mvp:`## MVP proposto
1. Criação e organização de histórias.
2. Editor de texto.
3. Organização de capítulos.
4. Cadastro básico de personagens.
5. Registro de ideias.
6. Progresso básico.
> Justificativa: cobre o valor central (escrever e organizar em um lugar) com o menor escopo.
## MoSCoW (proposta estratégica, não registro histórico)
MoSCoW é um método de priorização: Must (essencial), Should (importante), Could (desejável) e Won't now (fora do escopo por enquanto).
| Categoria | Itens |
|---|---|
| Must | Projetos, editor, capítulos, personagens básicos, ideias |
| Should | Progresso, relacionamentos, cronologia |
| Could | Mapas, moodboards, Infinite Canvas |
| Won't now | Assistente literário, colaboração, publicação |`,
roadmap:`## Roadmap proposto (sem datas)
| Fase | Foco | Conteúdo |
|---|---|---|
| 1 Fundação | Escrever | Histórias, capítulos, editor |
| 2 Organização | Estruturar | Personagens, cronologias, referências |
| 3 Personalização | Adaptar | Temas e organização visual |
| 4 Expansão | Crescer | Colaboração, publicação, recursos inteligentes possíveis |`,
metrics:`## Métricas sugeridas (sem resultados)
| Métrica | O que ajuda a entender |
|---|---|
| Histórias criadas | Ativação |
| Capítulos escritos | Valor central |
| Frequência do editor | Hábito |
| Retenção e retorno | Continuidade |
| Uso dos módulos | Quais recursos importam |
| Projetos concluídos | Resultado do usuário |
## OKR proposto
OKR (Objectives and Key Results) combina um objetivo qualitativo com resultados-chave (KR) mensuráveis.
- Objetivo: tornar a Biblioteca Meia-Luz parte da rotina de escrita.
- KR1: aumentar capítulos escritos por usuário ativo.
- KR2: aumentar o retorno semanal.
- KR3: aumentar o uso de ao menos um módulo de organização além do editor.
## Riscos
- Complexidade excessiva e curva de aprendizado.
- Excesso de funcionalidades.
- Inconsistência entre módulos.
- Privacidade de conteúdos autorais.
- Viabilidade técnica dos recursos avançados.`,
status:`## Status (Implementado)
Todas as funcionalidades da demonstração publicada estão implementadas e funcionando, conforme confirmado pela autora, incluindo os módulos descritos em Arquitetura Funcional. Roadmap, métricas e OKRs continuam sendo propostas.
## Limitações
- Sem validação com usuários.
- Sem métricas reais.
- Demonstração, sem uso real em escala.
## Dependências
Recursos inteligentes exigiriam serviços de IA e cuidado com privacidade.
## Aprendizados e próximos passos
- Manter a simplicidade é o principal desafio.
- Próximo: validar o fluxo central com escritores e priorizar a Fase 1.
## Resumo
Diferencial: integrar criação e organização narrativa. Desafio: profundidade sem perder simplicidade.`,
discovery:`## Objetivo do discovery (Recomendação)
Entender se e como escritores perdem continuidade ao usar ferramentas separadas, antes de ampliar o produto.
## O que já está definido
- Problema, visão e missão (ver Problema, Visão e Missão).
- Uma demonstração funcional com os módulos descritos em Arquitetura Funcional.
## Perguntas e hipóteses (Hipótese)
| Pergunta | Hipótese | Método sugerido |
|---|---|---|
| Que ferramentas escritores usam hoje para capítulos, personagens e referências? | H1 | Entrevistas |
| Em que momento a organização se perde, por exemplo ao retomar a escrita após uma pausa? | H1 e H2 | Entrevistas e relatos |
| Fichas de personagem ligadas aos capítulos reduzem inconsistências? | H2 | Teste de usabilidade com tarefa de continuidade |
| Acompanhar o progresso estimula o retorno? | H3 | Observação de uso |
## Etapas (Recomendação)
1. Entender o problema: mapear como escritores organizam histórias hoje.
2. Identificar usuários: escritores independentes, iniciantes e autores com vários projetos.
3. Investigar necessidades: entrevistas e tarefas guiadas.
4. Formular hipóteses: refinar H1 a H3.
5. Identificar oportunidades: lacunas entre o que escritores fazem e o que a plataforma cobre.
6. Validar soluções: testar o fluxo de criar um projeto, escrever um capítulo e cadastrar um personagem.
## Critérios de decisão (Recomendação)
- Se alternar entre ferramentas for uma dor frequente, priorizar a conexão entre módulos (Fase 2).
- Se a maioria usar apenas editor e capítulos, manter o foco na Fase 1 e simplificar.
> Não validado: nenhuma entrevista ou teste com usuários foi realizado.`,
experience:`## Do princípio à regra de experiência
Os seis princípios de produto (Definido) foram desdobrados em regras de experiência (Premissa) e sinais de falha a observar (Hipótese).
| Princípio | Regra de experiência | Sinal de falha a observar |
|---|---|---|
| Criatividade sem fragmentação | Escrever, estruturar e consultar sem sair do projeto | Autor recorre a notas externas |
| Organização sem complexidade desnecessária | Fluxo básico simples; módulos avançados opcionais | Abandono antes do primeiro capítulo |
| Liberdade de estilos | Estrutura sugerida, nunca obrigatória | Campos que o autor deixa sempre vazios |
| Personalização | Ambiente adaptável ao autor | Poucos ajustes usados |
| Continuidade | Retomar o trabalho de onde parou | Dificuldade em lembrar onde estava |
| Apoio, não substituição | O assistente sugere e o autor decide | Texto alterado sem o autor perceber |
## Tom e atmosfera
A demonstração adota uma identidade visual escura e noturna, coerente com o nome Meia-Luz (Definido). Que essa atmosfera ajuda na escrita longa é uma hipótese, não validada.
## Perguntas para avaliar novas funcionalidades (Recomendação)
- Ela mantém o autor dentro do projeto?
- Ela pode ser ignorada sem atrapalhar o fluxo básico?
- Ela apoia a criatividade em vez de decidir pelo autor?`,
uxdecisions:`## Registro de decisões
| Decisão | Tipo | Justificativa | Trade-off |
|---|---|---|---|
| Organizar o produto em módulos (Biblioteca, Projetos, Editor, Capítulos, Personagens e demais) | Definido, implementado | Cada tarefa criativa tem um lugar | Risco de excesso de navegação |
| Projeto como unidade central | Premissa | Tudo fica conectado à mesma história | Menos útil para textos avulsos |
| Editor separado da organização de capítulos | Premissa | Escrever sem distração e estruturar depois | Alternar entre telas |
| Moodboards e Infinite Canvas como espaços livres | Definido, implementado | Liberdade de estilos | Pode virar desordem sem estrutura |
| Progresso simples e visível | Premissa | Dar senso de avanço | Pode gerar pressão |
| Assistente literário como apoio | Definido, implementado | O autor decide | Depende de serviços de IA e da privacidade dos textos |
| Interface escura | Definido, implementado | Conforto em sessões longas | Preferência por tema claro não validada |
## Ainda não validado
- Ordem dos módulos na navegação e clareza dos nomes.
- Profundidade ideal de cada módulo para iniciantes.
- Preferência entre tema escuro e claro.
## Recomendações
- Testar quatro tarefas: criar um projeto, escrever um capítulo, cadastrar um personagem e ver o progresso.
- Avaliar um tema claro na Fase 3 (Personalização).`,
scope:`## Escopo da demonstração (Implementado)
Todos os módulos descritos em Arquitetura Funcional estão na demonstração e funcionando, conforme confirmado pela autora: Biblioteca, Projetos, Editor, Capítulos, Personagens, Relacionamentos, Cronologia, Mapas, Moodboards, Infinite Canvas, Progresso e Assistente literário.
## Escopo estratégico: o que priorizar (Recomendação)
A demonstração é mais ampla que o MVP proposto. O MVP é um exercício de priorização: mostra o que seria entregue primeiro se o produto fosse lançado por etapas.
| Módulo | Na demo | No MVP proposto | Roadmap |
|---|---|---|---|
| Projetos, Editor, Capítulos | Sim | Must | Fase 1 |
| Personagens | Sim | Cadastro básico | Fase 2 (completo) |
| Progresso | Sim | Básico | Fase 1 |
| Relacionamentos, Cronologia | Sim | Não | Fase 2 |
| Mapas, Moodboards, Infinite Canvas | Sim | Não | Fases 2 e 3 |
| Assistente literário | Sim | Não | Fase 4 |
## Fora do escopo desta documentação
- Colaboração e publicação (oportunidades futuras).
- Resultados de uso, pesquisas e métricas reais: não existem.
## Premissas de escopo
- O valor central é escrever e organizar em um só lugar (Definido).
- Usuários iniciantes preferem poucos módulos no começo (Hipótese).
## Glossário
MVP: versão mínima que entrega o valor central. MoSCoW: método de priorização (essencial, importante, desejável, fora do escopo agora). OKR: objetivo com resultados-chave mensuráveis.`},
en:{
brief:`## What it is
Half-Light Library is a reading, writing and literary creation platform to organize and develop stories and narrative universes in one place.
## Why it exists
Writing goes beyond chapters: it involves characters, relationships, events, timelines and references. The idea is to follow the stages of the creative process, not to be just a text editor.
> Independent, self-authored project presented as a product study. There are no usage results, research or user validation.
## How to read this documentation
| Label | Meaning |
|---|---|
| Defined | Established for the project |
| Assumption | Premise used to structure the solution |
| Hypothesis | Needs investigation |
| Recommendation | Proposed evolution |
| Implemented | Available in the demo (see Status) |
| Not validated | Not yet verified with real users |`,
vision:`## Problem (Defined)
Writers of complex stories may need several tools to organize chapters, characters, references and timelines. This fragmentation can hurt creative continuity.
> How can we offer an integrated environment to develop stories and organize narrative universes without disconnected tools?
## Vision
An environment dedicated to literary creation, where ideas become organized stories and the creative process is followed in a single space.
## Mission
Simplify writing organization by connecting creativity, narrative structure and productivity.`,
value:`## Value proposition
A centralized space connecting writing and narrative planning in an experience made for writers.
## Product principles
| # | Principle | Implication |
|---|---|---|
| 1 | Creativity without fragmentation | Modules share the same project |
| 2 | Organization without unnecessary complexity | Advanced features never block the basic flow |
| 3 | Freedom of writing styles | Optional structure, never imposed |
| 4 | Personalization | Environment adapts to the author |
| 5 | Continuity | Resume work where you left off |
| 6 | Support, not replacement | Tools never replace the author's creativity |`,
audience:`## Audience (segmentation hypotheses, not research)
- Primary: independent writers, beginner authors, hobby writers, creators of complex narrative universes.
- Secondary: readers discovering stories, character creators, authors with multiple projects.
## Hypothetical personas
| | Persona A | Persona B |
|---|---|---|
| Profile | Beginner hobby writer | Independent author of a multi-volume saga |
| Goal | Finish a first story | Keep consistency across books |
| Difficulty | Scattered notes and chapters | Remembering character details and dates |
| Need | Simple, organized flow | Character sheets, relationships, timeline |
## Jobs to Be Done
- When I develop a story, I want to organize characters, chapters and events to keep coherence.
- When I have many ideas, I want to record them so I don't lose references.
- When I build a universe, I want to connect characters, places and events.
- When I write, I want to track my progress.`,
journey:`## Conceptual journey (a model, not an observation)
| Stage | Action | Possible difficulty | Opportunity |
|---|---|---|---|
| Start | Create a literary project | Blank page | Light guided start |
| Write | Draft chapters in the editor | Losing the plot thread | Organized chapters |
| Structure | Add characters and events | Inconsistencies | Linked sheets and timeline |
| Track | See progress | Loss of motivation | Simple progress view |
## Hypotheses to validate (Not validated)
- H1: writers lose time switching tools.
- H2: character sheets linked to chapters reduce inconsistencies.
- H3: tracking progress encourages return.
## How to validate
Writer interviews, usability tests of the create-story and first-chapter flow, and observation of module usage.`,
positioning:`## Positioning
For people who create stories and universes, Half-Light Library is a literary creation environment that joins writing and narrative organization, instead of an isolated editor.
## Intended differentiation
Connection between modules (chapters, characters, relationships, timeline, maps) inside each project.
## Strategic direction (Recommendation)
- Create: writing tools.
- Organize: characters, chapters, events and references.
- Track: a view of project development.
> Core challenge: offer depth of tools without compromising simplicity.
## Future opportunities (not existing features)
Collaboration, publishing, custom themes and intelligent writing support.`,
architecture:`## Modules
| Module | Function |
|---|---|
| Library | Access and organize literary content |
| Projects | Group stories |
| Editor | Create and edit text |
| Chapters | Organize narrative parts |
| Characters | Character sheets |
| Relationships | Connections between characters |
| Timeline | Temporal order of events |
| Maps | Places and universes |
| Moodboards | Visual references |
| Infinite Canvas | Free space for ideas |
| Progress | Project tracking |
| Literary assistant | Intelligent support (working in the demo, as confirmed) |
## Flow in text (conceptual)
Library → Project → Chapters and Editor → Characters, Relationships and Timeline → Progress.`,
requirements:`## Functional
- Create and edit literary projects.
- Organize stories and create chapters.
- Edit text.
- Add characters and record relationships.
- Organize events.
- Record references and ideas.
- Track progress.
- Future: literary assistant, collaboration, publishing.
## Non-functional (Recommendations)
| Area | Recommendation |
|---|---|
| Usability | Simple basic flow, optional advanced modules |
| Accessibility | Contrast, keyboard navigation, comfortable reading |
| Responsiveness | Writing and consulting on small screens |
| Security & privacy | Protect authored content |
| Performance | Smooth editor with long texts |
| Scalability | Many projects, chapters and characters |`,
mvp:`## Proposed MVP
1. Story creation and organization.
2. Text editor.
3. Chapter organization.
4. Basic character registry.
5. Idea capture.
6. Basic progress tracking.
> Rationale: covers the core value (write and organize in one place) with the smallest scope.
## MoSCoW (strategic proposal, not a historical record)
| Category | Items |
|---|---|
| Must | Projects, editor, chapters, basic characters, ideas |
| Should | Progress, relationships, timeline |
| Could | Maps, moodboards, Infinite Canvas |
| Won't now | Literary assistant, collaboration, publishing |`,
roadmap:`## Proposed roadmap (no dates)
| Phase | Focus | Content |
|---|---|---|
| 1 Foundation | Write | Stories, chapters, editor |
| 2 Organization | Structure | Characters, timelines, references |
| 3 Personalization | Adapt | Themes and visual organization |
| 4 Expansion | Grow | Collaboration, publishing, possible intelligent features |`,
metrics:`## Suggested metrics (no results)
| Metric | What it helps understand |
|---|---|
| Stories created | Activation |
| Chapters written | Core value |
| Editor frequency | Habit |
| Retention and return | Continuity |
| Module usage | Which features matter |
| Completed projects | User outcome |
## Proposed OKR
- Objective: make Half-Light Library part of the writing routine.
- KR1: increase chapters written per active user.
- KR2: increase weekly return.
- KR3: increase use of at least one organization module beyond the editor.
## Risks
- Excess complexity and learning curve.
- Too many features.
- Inconsistency between modules.
- Privacy of authored content.
- Technical feasibility of advanced features.`,
status:`## Status (Implemented)
All features of the published demo are implemented and working, as confirmed by the author, including the modules described in Functional Architecture. Roadmap, metrics and OKRs remain proposals.
## Limitations
- No user validation.
- No real metrics.
- Demo only, no real use at scale.
## Dependencies
Intelligent features would require AI services and privacy care.
## Learnings and next steps
- Keeping simplicity is the main challenge.
- Next: validate the core flow with writers and prioritize Phase 1.
## Summary
Differentiator: integrating creation and narrative organization. Challenge: depth without losing simplicity.`,
discovery:`## Discovery goal (Recommendation)
Understand whether and how writers lose continuity when using separate tools, before expanding the product.
## What is already defined
- Problem, vision and mission (see Problem, Vision & Mission).
- A working demo with the modules described in Functional Architecture.
## Questions and hypotheses (Hypothesis)
| Question | Hypothesis | Suggested method |
|---|---|---|
| Which tools do writers use today for chapters, characters and references? | H1 | Interviews |
| When does organization break down, for example when resuming writing after a break? | H1 and H2 | Interviews and accounts |
| Do character sheets linked to chapters reduce inconsistencies? | H2 | Usability test with a continuity task |
| Does tracking progress encourage return? | H3 | Usage observation |
## Stages (Recommendation)
1. Understand the problem: map how writers organize stories today.
2. Identify users: independent writers, beginners and authors with several projects.
3. Investigate needs: interviews and guided tasks.
4. Form hypotheses: refine H1 to H3.
5. Identify opportunities: gaps between what writers do and what the platform covers.
6. Validate solutions: test the flow of creating a project, writing a chapter and adding a character.
## Decision criteria (Recommendation)
- If switching between tools is a frequent pain, prioritize connecting modules (Phase 2).
- If most users only use the editor and chapters, keep the focus on Phase 1 and simplify.
> Not validated: no interviews or user tests were carried out.`,
experience:`## From principle to experience rule
The six product principles (Defined) were broken down into experience rules (Assumption) and failure signals to watch (Hypothesis).
| Principle | Experience rule | Failure signal to watch |
|---|---|---|
| Creativity without fragmentation | Write, structure and consult without leaving the project | Author falls back on external notes |
| Organization without unnecessary complexity | Simple basic flow; advanced modules optional | Abandonment before the first chapter |
| Freedom of writing styles | Suggested structure, never mandatory | Fields the author always leaves empty |
| Personalization | Environment adaptable to the author | Few adjustments used |
| Continuity | Resume work where you left off | Trouble remembering where they were |
| Support, not replacement | The assistant suggests and the author decides | Text changed without the author noticing |
## Tone and atmosphere
The demo adopts a dark, nocturnal visual identity, consistent with the name Half-Light (Defined). That this atmosphere helps long writing sessions is a hypothesis, not validated.
## Questions to evaluate new features (Recommendation)
- Does it keep the author inside the project?
- Can it be ignored without hurting the basic flow?
- Does it support creativity instead of deciding for the author?`,
uxdecisions:`## Decision log
| Decision | Type | Rationale | Trade-off |
|---|---|---|---|
| Organize the product into modules (Library, Projects, Editor, Chapters, Characters and others) | Defined, implemented | Each creative task has a place | Risk of too much navigation |
| Project as the central unit | Assumption | Everything stays connected to the same story | Less useful for standalone texts |
| Editor separate from chapter organization | Assumption | Write without distraction and structure later | Switching between screens |
| Moodboards and Infinite Canvas as free spaces | Defined, implemented | Freedom of writing styles | Can become messy without structure |
| Simple, visible progress | Assumption | Give a sense of advancement | May create pressure |
| Literary assistant as support | Defined, implemented | The author decides | Depends on AI services and text privacy |
| Dark interface | Defined, implemented | Comfort in long sessions | Light-theme preference not validated |
## Not yet validated
- Order of modules in the navigation and clarity of names.
- Ideal depth of each module for beginners.
- Preference between dark and light theme.
## Recommendations
- Test four tasks: create a project, write a chapter, add a character and view progress.
- Evaluate a light theme in Phase 3 (Personalization).`,
scope:`## Demo scope (Implemented)
All modules described in Functional Architecture are in the demo and working, as confirmed by the author: Library, Projects, Editor, Chapters, Characters, Relationships, Timeline, Maps, Moodboards, Infinite Canvas, Progress and Literary assistant.
## Strategic scope: what to prioritize (Recommendation)
The demo is broader than the proposed MVP. The MVP is a prioritization exercise: it shows what would ship first if the product were launched in stages.
| Module | In the demo | In the proposed MVP | Roadmap |
|---|---|---|---|
| Projects, Editor, Chapters | Yes | Must | Phase 1 |
| Characters | Yes | Basic registry | Phase 2 (full) |
| Progress | Yes | Basic | Phase 1 |
| Relationships, Timeline | Yes | No | Phase 2 |
| Maps, Moodboards, Infinite Canvas | Yes | No | Phases 2 and 3 |
| Literary assistant | Yes | No | Phase 4 |
## Out of scope of this documentation
- Collaboration and publishing (future opportunities).
- Usage results, research and real metrics: none exist.
## Scope assumptions
- The core value is writing and organizing in one place (Defined).
- Beginners prefer few modules at first (Hypothesis).
## Glossary
MVP: minimum version that delivers the core value. MoSCoW: prioritization method (essential, important, desirable, out of scope for now). OKR: objective with measurable key results.`}};
function docs2(s,id){
const D=({elowish:ELO,ensaio:EN2}[s]||BIB)[L],flat=NC.flatMap(c=>c[1].filter(x=>D[x[0]]));let i=flat.findIndex(x=>x[0]===id);if(i<0)i=0;const c=flat[i],ti=T(c[1],c[2]),body=D[c[0]],p=P[s];
const side=NC.map(([t,a])=>`<h4>${T(t[0],t[1])}</h4>${a.filter(z=>D[z[0]]).map(([k,x,y])=>`<a href="#${s}-docs-${k}" class="${k===c[0]?"on":""}">${T(x,y)}</a>`).join("")}`).join("");
const hs=[...body.matchAll(/^## (.+)$/gm)].map(x=>x[1]),pv=flat[i-1],nx=flat[i+1];
return crumb2(s,"d")+`<div class="docs"><div><button class="btn mtoggle" onclick="document.getElementById('sd').classList.toggle('cl')">☰ ${T("Documentos","Documents")}</button><aside class="side cl" id="sd"><a href="#projects">← ${T("Voltar ao projeto","Back to project")}</a>${side}</aside></div><article class="doc"><span class="li" style="font-size:13px">${p.n} — ${T("DOCUMENTAÇÃO DO PRODUTO","PRODUCT DOCUMENTATION")}</span><h1>${ti}</h1><div class="toc">${hs.join(" · ")}</div>${md(body)}<div class="pager"><a class="btn" ${pv?`href="#${s}-docs-${pv[0]}"`:`style="visibility:hidden"`}>← ${pv?T(pv[1],pv[2]):""}</a><a class="btn p" ${nx?`href="#${s}-docs-${nx[0]}"`:`style="visibility:hidden"`}>${nx?T(nx[1],nx[2]):""} →</a></div></article></div>`}
const PX={"biblioteca-meia-luz":{c:["Produto digital · Criação literária","Digital product · Literary creation"],d:["Plataforma de leitura, escrita e criação literária para organizar histórias e universos narrativos em um só ambiente.","Reading, writing and literary creation platform to organize stories and narrative universes in one place."],s:["Demonstração publicada, com todas as funcionalidades em funcionamento.","Published demo with all features working."]},"ensaio":{c:["Produto digital · IA · Empregabilidade","Digital product · AI · Employability"],d:["Plataforma de apoio à empregabilidade com IA: currículo, análise de perfil e prática de entrevistas.","AI-powered employability platform: resume, profile analysis and interview practice."],s:["Em desenvolvimento. A página publicada é a apresentação institucional do produto.","In development. The published page is the product's institutional presentation."]},"elowish":{c:["Protótipo front-end · Organização pessoal","Front-end prototype · Personal organization"],d:["Protótipo de diário digital, wishlist e organização de objetivos, com personalização visual. Every wish has a story.","Prototype of a digital journal, wishlist and goal organizer with visual personalization. Every wish has a story."],s:["Protótipo front-end de demonstração, sem backend, autenticação ou IA funcional no escopo definido. Todas as funcionalidades da demo estão funcionando.","Front-end demo prototype, with no backend, authentication or functional AI in the defined scope. All demo features are working."]}};
const home2=()=>`<section class="hero" style="grid-template-columns:1fr;min-height:60vh"><div><p class="li"><span class="px"></span> ${T("Portfólio de produto","Product portfolio")}</p><h1>${T("Ideias em produtos digitais","Turning ideas into")} <span class="li">${T("com propósito.","meaningful digital products.")}</span></h1><p class="mu" style="max-width:680px">${T("Sou Maryana Cunha. Conecto estratégia, design e tecnologia para transformar problemas reais em produtos digitais intuitivos e centrados no usuário.","I'm Maryana Cunha. I connect strategy, design and technology to turn real problems into intuitive, user-centered digital products.")}</p><div class="acts"><a class="btn p" href="#projects">${T("Ver projetos","View projects")}</a><a class="btn" href="#contact">${T("Contato","Contact")}</a></div></div></section>`;
const CR=[["Design Gráfico","Graphic Design","FIAP"],["User Experience","User Experience","FIAP"],["Inteligência Artificial e Computacional","Artificial and Computational Intelligence","FIAP"],["Business Intelligence","Business Intelligence","FIAP"],["Product Management","Product Management","Santander"],["Gestão de Projetos e Métodos Ágeis","Project Management and Agile Methods","Santander"],["Liderança e Gestão de Equipe","Leadership and Team Management","Escola Virtual Gov"],["Introdução ao Marketing Digital","Introduction to Digital Marketing","EBAC"]];
const about2=()=>`<section><h2>${T("Sobre mim","About Me")}</h2><div class="hero" style="min-height:0"><div class="mu"><p>${T("Graduanda em Gestão da Tecnologia da Informação pela UCB, uno visão de negócio, design e tecnologia para tirar produtos digitais do papel.","I'm studying Information Technology Management at UCB, and I combine business vision, design and technology to bring digital products to life.")}</p><p>${T("Tenho foco em Gestão de Produto, UX/UI Design e desenvolvimento front-end, aplicando discovery, pesquisa e priorização estratégica para garantir que cada decisão seja guiada por evidências e pelas reais necessidades dos usuários.","I focus on Product Management, UX/UI Design and front-end development, applying discovery, research and strategic prioritization so that every decision is guided by evidence and by real user needs.")}</p><p>${T("Combino pensamento analítico e criatividade para colaborar com times multidisciplinares na construção de soluções simples para problemas complexos.","I combine analytical thinking and creativity to collaborate with multidisciplinary teams in building simple solutions to complex problems.")}</p></div><img class="swan" src="${SWAN}" alt="${T("Cisne roxo em pixel art nadando em um lago sob a lua","Purple pixel-art swan swimming in a lake under the moon")}"></div><h2 style="margin-top:50px;font-size:24px">${T("Formação","Education")}</h2><div class="tl"><div class="card"><h3>${T("Gestão da Tecnologia da Informação","Information Technology Management")}</h3><span class="li">${T("Universidade Católica de Brasília (UCB)","Catholic University of Brasília (UCB)")}</span></div></div><h2 style="margin-top:50px;font-size:24px">${T("Cursos complementares","Complementary courses")}</h2><div class="grid">${CR.map(([a,b,c])=>`<div class="card"><h3 style="font-size:16px">${T(a,b)}</h3><span class="li">${c}</span></div>`).join("")}</div></section>`;
const projects2=()=>`<section><h2>${T("Projetos","Projects")}</h2><div class="grid">${Object.entries(P).map(([s,p])=>`<div class="card"><span class="li" style="font-size:13px">${T(...PX[s].c)}</span><h3>${p.n}</h3><p class="mu">${T(...PX[s].d)}</p><div class="acts"><a class="btn p" href="#${s}-preview">${T("Ver prévia","View Preview")}</a><a class="btn" href="#${s}-docs">${T("Ver documentação","View Documentation")}</a></div></div>`).join("")}</div></section>`;
const skills2=()=>`<section><h2>${T("Habilidades e Ferramentas","Skills & Tools")}</h2><div class="grid">${[["Product Management",["Product Discovery","Product Strategy","Product Thinking",T("Priorização","Prioritization"),T("Definição de MVP","MVP Definition")]],["UX & Research",["UX Research","User Personas","User Journey","User-Centered Design","UX/UI Design"]],[T("Design e Pesquisa","Design & Research"),["Figma","Figma Make","Maze","Affinity","Canva"]],[T("Produto e Análise","Product & Analytics"),["Jira","Linear","notion","Asana","Mixpanel","Google Analytics","Amplitude"]],[T("Desenvolvimento","Development"),["VS Code","HTML","CSS","JavaScript","TypeScript","React"]]].map(([t,a])=>`<div class="card"><h3>${t}</h3>${a.map(x=>`<span class="tag" translate="no">${x}</span>`).join("")}</div>`).join("")}</div></section>`;
const contact2=()=>`<section><h2>${T("Contato","Contact")}</h2><div class="card"><p>E-mail: <a class="li" href="mailto:adsmaryy@gmail.com">adsmaryy@gmail.com</a></p><p>LinkedIn: <a class="li" target="_blank" rel="noopener" href="https://www.linkedin.com/in/maryana-cunha-32bb27340/">maryana-cunha</a></p><p>GitHub: <a class="li" target="_blank" rel="noopener" href="https://github.com/adsmary">github.com/adsmary</a></p><p>Instagram: <a class="li" target="_blank" rel="noopener" href="https://instagram.com/_adsmary">@_adsmary</a></p><p>WhatsApp: <a class="li" target="_blank" rel="noopener" href="https://wa.me/5561995336433">+55 61 99533-6433</a></p></div></section>`;
const crumb2=(s,l)=>`<div class="crumb"><a href="#home">Portfólio</a> → <a href="#projects">${T("Projetos","Projects")}</a> → ${l?`<a href="#${s}-preview">${P[s].n}</a> → ${l==="d"?T("Documentação","Documentation"):T("Ver prévia","View Preview")}`:P[s].n}</div>`;
function preview(s){const p=P[s],x=PX[s];return crumb2(s,"p")+`<section style="padding-top:30px"><span class="li">${T(...x.c)}</span><h1>${p.n} — ${T("Prévia","Preview")}</h1><p class="mu">${T(...x.d)}</p><div class="call">${T(...x.s)}</div><p class="mu">${T("A prévia deste projeto é a própria demonstração publicada. Ela abre em outra aba; a documentação continua aqui no portfólio.","This project's preview is its published demo. It opens in another tab; the documentation stays here in the portfolio.")}</p><div class="acts"><a class="btn p" href="${p.url}" target="_blank" rel="noopener">${T("Abrir demo ao vivo ↗","Open live demo ↗")}</a><a class="btn" href="#${s}-docs">${T("Ver documentação","View Documentation")}</a><a class="btn" href="#projects">← ${T("Voltar aos projetos","Back to projects")}</a></div></section>`}
const ELO={pt:{
brief:`## O que é
Elowish é um conceito de produto digital para registro, organização e expressão pessoal. Combina diário virtual, lista de desejos e organização de objetivos. Lema: Every wish has a story.
## Estágio
> Protótipo front-end de demonstração, autoral e independente. Não é um SaaS nem uma plataforma em produção, e não há pesquisa ou validação com usuários.
## Como ler
Definido: estabelecido para o projeto. Premissa: pressuposto de estruturação. Hipótese: a investigar. Recomendação: proposta de evolução. Implementado: só o que existir na demo. Não validado: sem teste com usuários.`,
vision:`## Problema (Definido)
Desejos, objetivos e registros pessoais ficam espalhados em aplicativos diferentes, o que dificulta organizá-los e acompanhá-los.
> Como criar um ambiente digital pessoal que conecte registros, desejos e objetivos de forma organizada, acolhedora e personalizável?
## Visão
Um espaço onde cada pessoa registra desejos, organiza objetivos e constrói uma experiência pessoal em torno do que importa para ela.
## Missão
Transformar desejos e pensamentos em registros organizados, combinando expressão pessoal, personalização e organização.`,
value:`## Proposta de valor
Um espaço pessoal que conecta diário digital, wishlist e organização de desejos, com experiência visual personalizável.
## Princípios
| Princípio | Implicação |
|---|---|
| Expressão pessoal | Registrar com liberdade |
| Simplicidade | Poucas ações centrais |
| Personalização | Visual individual |
| Organização intuitiva | Navegação clara entre módulos |
| Experiência acolhedora | Tom e visual leves |
| Autonomia | O usuário decide o que guardar |`,
audience:`## Público (hipóteses de segmentação)
- Primário: quem gosta de registrar objetivos, usa diários digitais ou wishlists e se interessa por organização pessoal.
- Secundário: quem valoriza personalização, guarda referências e acompanha metas.
## Personas hipotéticas
| | Persona A | Persona B |
|---|---|---|
| Perfil | Pessoa que mantém um diário e listas soltas | Pessoa que coleciona referências e desejos |
| Objetivo | Reunir registros em um só lugar | Acompanhar o que quer comprar ou viver |
| Dificuldade | Registros em apps diferentes | Perder links e ideias |
| Necessidade | Escrita simples e visual próprio | Wishlist organizada com estado de cada item |
## Jobs to Be Done
- Quando tenho um desejo ou objetivo, quero registrá-lo para organizá-lo e revisitá-lo.
- Quando quero guardar um pensamento, quero um espaço pessoal para escrever e personalizar.
- Quando encontro algo que desejo, quero adicioná-lo à wishlist para não perder a referência.
- Quando quero acompanhar objetivos, quero ver o que registrei e organizar próximos passos.`,
journey:`## Jornada conceitual (modelo, não observação)
| Etapa | Ação | Dificuldade possível | Oportunidade |
|---|---|---|---|
| Registrar | Escrever uma entrada ou desejo | Não saber por onde começar | Entrada rápida |
| Organizar | Agrupar desejos e objetivos | Excesso de itens | Organização simples |
| Personalizar | Ajustar tema e elementos | Complexidade | Opções básicas |
| Revisitar | Rever registros e metas | Perder o hábito | Visão clara do que existe |
## Product Discovery (como poderia ser conduzido)
- Entender o problema: como as pessoas guardam desejos e registros hoje.
- Identificar usuários: quem já usa diários e wishlists.
- Hipótese H1: reunir diário e wishlist reduz a dispersão. H2: personalização aumenta o apego ao produto.
- Validar: entrevistas curtas e teste de usabilidade do protótipo. Nada disso foi realizado.`,
positioning:`## Posicionamento
Para quem registra desejos e pensamentos, Elowish é um espaço pessoal que une diário e wishlist, em vez de ferramentas separadas.
## Estratégia
- Registrar: pensamentos e desejos.
- Organizar: conectar registros, wishlist e objetivos.
- Personalizar: tornar a experiência individual.
## Oportunidades (não são recursos existentes)
Categorias, acompanhamento de objetivos, temas extras e, se houver backend, contas e sincronização.`,
architecture:`## Módulos
| Módulo | Função | Situação |
|---|---|---|
| Diário virtual | Entradas, fotos, stickers, personalização de páginas, escrita por teclado ou manual | Implementado |
| Wishlist | Itens, descrição, links, estado de cada item | Implementado |
| Objetivos pessoais | Registrar sonhos e acompanhar | Implementado |
| Personalização | Temas e elementos visuais | Implementado |
| Pulseira personalizável | Elemento de personalização | Implementado (detalhes não descritos aqui) |
## Fluxo em texto (conceitual)
Navegar entre módulos → registrar → organizar → personalizar.`,
requirements:`## Funcionais (implementados na demo)
- Criar, editar e excluir registros do diário.
- Cadastrar e editar itens da wishlist.
- Organizar desejos.
- Personalizar temas e elementos visuais.
- Navegar entre módulos.
## Não funcionais (Recomendações)
| Área | Recomendação |
|---|---|
| Responsividade | Uso confortável no celular |
| Usabilidade | Ações centrais em poucos toques |
| Acessibilidade | Contraste e leitura |
| Desempenho | Protótipo leve |
| Privacidade | Registros pessoais tratados com cuidado |
| Navegação | Clareza entre módulos |`,
mvp:`## MVP demonstrável
1. Diário digital.
2. Cadastro de desejos.
3. Organização da wishlist.
4. Personalização básica.
5. Navegação entre módulos.
> Prioriza as ações centrais: registrar e organizar.
## MoSCoW (proposta, não registro histórico)
MoSCoW é um método de priorização: Must (essencial), Should (importante), Could (desejável) e Won't now (fora do escopo por enquanto).
| Categoria | Itens |
|---|---|
| Must | Diário, desejos, wishlist, navegação |
| Should | Personalização básica, objetivos |
| Could | Stickers, fotos, pulseira |
| Won't now | Contas, sincronização, IA |`,
roadmap:`## Roadmap proposto (sem datas)
| Fase | Foco | Conteúdo |
|---|---|---|
| 1 Fundação | Registrar | Diário e wishlist |
| 2 Organização | Organizar | Categorias, objetivos e acompanhamento |
| 3 Personalização | Personalizar | Temas e elementos personalizados |
| 4 Evolução | Expandir | Sincronização, contas e recursos extras, se houver backend |`,
metrics:`## Métricas sugeridas (para uma futura versão instrumentada)
- Registros criados, desejos adicionados.
- Frequência de retorno.
- Uso do diário e da wishlist.
- Frequência de personalização.
- Conclusão de objetivos.
## OKR proposto
OKR (Objectives and Key Results) combina um objetivo qualitativo com resultados-chave (KR) mensuráveis.
- Objetivo: tornar o Elowish um hábito de registro pessoal.
- KR1: aumentar registros por usuário ativo.
- KR2: aumentar o retorno semanal.
- KR3: aumentar o uso conjunto de diário e wishlist.
## Riscos
- Excesso de funcionalidades e perda de simplicidade.
- Privacidade de registros pessoais.
- Perda de dados sem sincronização.
- Complexidade de personalização.`,
status:`## Escopo técnico (Definido)
Protótipo front-end. Fora do escopo: backend, banco de dados remoto, autenticação, integração com Supabase, APIs externas e IA funcional. Pode usar dados fictícios e armazenamento local do navegador, se implementado.
## Status
Todas as funcionalidades da demo publicada estão implementadas e funcionando, conforme confirmado pela autora.
## Limitações
- Sem backend, autenticação ou banco remoto.
- Persistência depende do navegador.
- Sem IA funcional.
## Resumo
Elowish explora a conexão entre expressão pessoal, organização de desejos e personalização. Manter o protótipo front-end evita ampliar a complexidade além do objetivo da demonstração.`},
en:{
brief:`## What it is
Elowish is a digital product concept for personal recording, organization and expression. It combines a virtual journal, a wishlist and goal organization. Tagline: Every wish has a story.
## Stage
> Self-authored, independent front-end demo prototype. It is not a SaaS or a production platform, and there is no user research or validation.
## How to read
Defined: established for the project. Assumption: structuring premise. Hypothesis: to investigate. Recommendation: proposed evolution. Implemented: only what exists in the demo. Not validated: not tested with users.`,
vision:`## Problem (Defined)
Wishes, goals and personal records end up scattered across different apps, making them harder to organize and follow.
> How can we create a personal digital space connecting records, wishes and goals in an organized, welcoming and customizable way?
## Vision
A space where each person records wishes, organizes goals and builds a personal experience around what matters to them.
## Mission
Turn wishes and thoughts into organized records, combining personal expression, personalization and organization.`,
value:`## Value proposition
A personal space connecting a digital journal, a wishlist and wish organization, with a customizable visual experience.
## Principles
| Principle | Implication |
|---|---|
| Personal expression | Record freely |
| Simplicity | Few core actions |
| Personalization | Individual look |
| Intuitive organization | Clear navigation between modules |
| Welcoming experience | Light tone and visuals |
| Autonomy | Users decide what to keep |`,
audience:`## Audience (segmentation hypotheses)
- Primary: people who like recording goals, use digital journals or wishlists and care about personal organization.
- Secondary: people who value personalization, save references and track goals.
## Hypothetical personas
| | Persona A | Persona B |
|---|---|---|
| Profile | Person keeping a journal and loose lists | Person collecting references and wishes |
| Goal | Bring records into one place | Track what they want to buy or live |
| Difficulty | Records across different apps | Losing links and ideas |
| Need | Simple writing and own look | Organized wishlist with item status |
## Jobs to Be Done
- When I have a wish or goal, I want to record it to organize and revisit it.
- When I want to keep a thought, I want a personal space to write and customize.
- When I find something I want, I want to add it to my wishlist so I don't lose the reference.
- When I want to track goals, I want to see what I recorded and organize next steps.`,
journey:`## Conceptual journey (a model, not an observation)
| Stage | Action | Possible difficulty | Opportunity |
|---|---|---|---|
| Record | Write an entry or wish | Not knowing where to start | Quick entry |
| Organize | Group wishes and goals | Too many items | Simple organization |
| Personalize | Adjust theme and elements | Complexity | Basic options |
| Revisit | Review records and goals | Losing the habit | Clear view of what exists |
## Product Discovery (how it could be conducted)
- Understand the problem: how people keep wishes and records today.
- Identify users: people who already use journals and wishlists.
- Hypothesis H1: joining journal and wishlist reduces scattering. H2: personalization increases attachment.
- Validate: short interviews and usability tests of the prototype. None of this was carried out.`,
positioning:`## Positioning
For people who record wishes and thoughts, Elowish is a personal space joining journal and wishlist, instead of separate tools.
## Strategy
- Record: thoughts and wishes.
- Organize: connect records, wishlist and goals.
- Personalize: make the experience individual.
## Opportunities (not existing features)
Categories, goal tracking, extra themes and, with a backend, accounts and sync.`,
architecture:`## Modules
| Module | Function | Status |
|---|---|---|
| Virtual journal | Entries, photos, stickers, page customization, keyboard or handwriting input | Implemented |
| Wishlist | Items, description, links, item status | Implemented |
| Personal goals | Record dreams and track them | Implemented |
| Personalization | Themes and visual elements | Implemented |
| Customizable bracelet | Personalization element | Implemented (details not described here) |
## Flow in text (conceptual)
Navigate between modules → record → organize → personalize.`,
requirements:`## Functional (implemented in the demo)
- Create, edit and delete journal entries.
- Add and edit wishlist items.
- Organize wishes.
- Customize themes and visual elements.
- Navigate between modules.
## Non-functional (Recommendations)
| Area | Recommendation |
|---|---|
| Responsiveness | Comfortable on mobile |
| Usability | Core actions in a few taps |
| Accessibility | Contrast and readability |
| Performance | Lightweight prototype |
| Privacy | Personal records handled with care |
| Navigation | Clarity between modules |`,
mvp:`## Demonstrable MVP
1. Digital journal.
2. Wish registration.
3. Wishlist organization.
4. Basic personalization.
5. Navigation between modules.
> Prioritizes the core actions: record and organize.
## MoSCoW (proposal, not a historical record)
| Category | Items |
|---|---|
| Must | Journal, wishes, wishlist, navigation |
| Should | Basic personalization, goals |
| Could | Stickers, photos, bracelet |
| Won't now | Accounts, sync, AI |`,
roadmap:`## Proposed roadmap (no dates)
| Phase | Focus | Content |
|---|---|---|
| 1 Foundation | Record | Journal and wishlist |
| 2 Organization | Organize | Categories, goals and tracking |
| 3 Personalization | Personalize | Themes and custom elements |
| 4 Evolution | Expand | Sync, accounts and extras, if a backend is added |`,
metrics:`## Suggested metrics (for a future instrumented version)
- Entries created, wishes added.
- Return frequency.
- Journal and wishlist usage.
- Personalization frequency.
- Goal completion.
## Proposed OKR
- Objective: make Elowish a personal recording habit.
- KR1: increase entries per active user.
- KR2: increase weekly return.
- KR3: increase combined journal and wishlist use.
## Risks
- Too many features and lost simplicity.
- Privacy of personal records.
- Data loss without sync.
- Personalization complexity.`,
status:`## Technical scope (Defined)
Front-end prototype. Out of scope: backend, remote database, authentication, Supabase integration, external APIs and functional AI. May use fictional data and browser local storage, if implemented.
## Status
All features of the published demo are implemented and working, as confirmed by the author.
## Limitations
- No backend, authentication or remote database.
- Persistence depends on the browser.
- No functional AI.
## Summary
Elowish explores the link between personal expression, wish organization and personalization. Keeping it a front-end prototype avoids growing complexity beyond the demo's goal.`}};
const EN2={pt:{
brief:`## O que é
Plataforma de apoio à empregabilidade com IA que reúne currículo, análise de perfil e prática de entrevistas em uma experiência integrada. Headline: “Your next opportunity starts with preparation.”
## Recursos apresentados (Definido)
- Resume Builder: transforma experiências simples em descrições claras, sem inventar o que não foi informado; exporta em PDF.
- Resume Analyzer: aceita PDF ou DOCX e explica cada ponto da avaliação.
- Job Match Intelligence: compara currículo e vaga; cada ajuste é aprovado pelo usuário.
- Ensaio AI: assistente de carreira que lembra o contexto da conversa.
- Entrevista por voz: entrevistador virtual com feedback.
- Desenvolvimento profissional: competências atuais, lacunas e projetos para ganhar experiência.
- Histórico e evolução: comparação de entrevistas e progresso por competência.
> Projeto autoral e independente. O aplicativo está em desenvolvimento; a página publicada é a apresentação institucional, com cadastro em breve. Não há pesquisa nem validação com usuários.`,
vision:`## Problema (Definido)
Pessoas em busca de oportunidades podem ter dificuldade para preparar currículos, apresentar competências e ganhar confiança para entrevistas, em etapas que costumam exigir ferramentas diferentes.
> Como reunir recursos de preparação profissional em uma experiência integrada, ajudando candidatos a organizar candidaturas e praticar entrevistas?
## Visão
Ajudar pessoas a se prepararem melhor para oportunidades profissionais com ferramentas que apoiam currículo, compreensão de competências e prática de entrevistas.
## Missão
Tornar a preparação profissional mais organizada, acessível e orientada às necessidades de cada candidato.`,
value:`## Proposta de valor
O Ensaio conecta ferramentas de preparação em uma só experiência, do currículo à prática de entrevistas.
## Princípios
| Princípio | Implicação |
|---|---|
| Preparação acessível | Começar sem barreiras |
| Orientações claras | Cada ponto da avaliação é explicado |
| Personalização contextual | Ferramentas compartilham o contexto, com autorização |
| Autonomia do candidato | O usuário aprova cada mudança |
| Transparência | A IA sugere e explica |
| Veracidade | Nada é inventado sobre a experiência da pessoa |`,
audience:`## Público (hipóteses, não pesquisa)
- Primário: quem busca o primeiro emprego, candidatos em processos seletivos, profissionais em transição, quem quer melhorar o currículo.
- Secundário: quem quer treinar entrevistas, apresentar melhor suas competências ou se organizar na preparação.
## Personas hipotéticas
| | Persona A | Persona B |
|---|---|---|
| Perfil | Pessoa em busca do primeiro emprego | Profissional em transição de carreira |
| Objetivo | Montar um currículo claro | Mostrar experiências transferíveis |
| Dificuldade | Não sabe como descrever o que já fez | Não sabe como se encaixa nos requisitos da vaga |
| Necessidade | Orientação passo a passo | Comparar perfil e vaga com explicações |
## Jobs to Be Done
- Ao encontrar uma oportunidade, quero adaptar meu currículo de forma relevante.
- Ao preparar uma candidatura, quero entender como minhas competências se relacionam com a vaga.
- Ao ter uma entrevista, quero praticar perguntas e respostas.
- Quando não sei apresentar minhas experiências, quero orientações para organizá-las.`,
journey:`## Jornada de 5 etapas (conteúdo real da página)
| Etapa | O que a página descreve | Dificuldade possível (hipótese) |
|---|---|---|
| 1. Conheça seu perfil | Registre formação, competências e objetivos | Saber o que informar |
| 2. Prepare seu currículo | Crie ou analise um currículo existente | Estrutura e clareza |
| 3. Encontre vagas compatíveis | Veja onde se encaixa e o que ajustar | Medir compatibilidade |
| 4. Treine entrevistas | Pratique por texto ou por voz | Insegurança |
| 5. Evolua | Acompanhe resultados e repita | Manter a constância |
> Cada etapa alimenta a próxima.
## Product Discovery (como poderia ser conduzido)
- Entender o problema: como candidatos se preparam hoje.
- H1: reunir currículo, vaga e entrevista reduz a fragmentação. H2: explicar cada avaliação aumenta a confiança. H3: praticar por voz ajuda mais que só por texto.
- Validar com entrevistas e testes de usabilidade. Nada disso foi realizado.`,
positioning:`## Posicionamento
Para quem se prepara para oportunidades, o Ensaio integra currículo, análise de perfil e treino de entrevistas, em vez de ferramentas isoladas.
## Estratégia em três momentos (Recomendação)
- Preparar: estruturar informações e currículos.
- Compreender: analisar competências e lacunas.
- Praticar: simular entrevistas.
## Considerações éticas
- Não prometer emprego nem aprovação.
- Sugestões não devem incentivar a fabricação de experiências ou qualificações.
- A pontuação é orientação, não verdade absoluta; o candidato mantém a autonomia.`,
architecture:`## Três pilares
| Pilar | Conteúdo |
|---|---|
| Currículo | Criar, organizar experiências, apresentar competências, adaptar a vagas |
| Análise de perfil | Competências, pontos fortes, lacunas, comparação com a vaga (nunca avaliação definitiva) |
| Entrevista | Simulação de perguntas, entrevista por voz, prática, orientações |
## Fluxo em texto (conceitual)
Perfil → Currículo → Vagas compatíveis → Entrevista → Evolução.`,
requirements:`## Funcionais
- Criar e editar currículo; adaptá-lo a uma oportunidade.
- Organizar informações profissionais.
- Analisar competências.
- Iniciar simulação de entrevista e, quando disponível, entrevista por voz.
- Consultar orientações.
## Não funcionais (Recomendações)
| Área | Recomendação |
|---|---|
| Privacidade e segurança | Acesso por conta, armazenamento privado, atenção à LGPD |
| Clareza | Recomendações explicadas |
| Confiabilidade | Respostas automatizadas tratadas como apoio |
| Acessibilidade e responsividade | Uso em qualquer tela |
| Desempenho | Respostas ágeis |`,
mvp:`## MVP proposto
1. Organização das informações profissionais.
2. Criação de currículo.
3. Adaptação para oportunidades.
4. Análise básica de perfil.
5. Simulação de entrevista.
> Cobre o ciclo mínimo: preparar informações e praticar uma entrevista.
## MoSCoW (proposta, não registro histórico)
MoSCoW é um método de priorização: Must (essencial), Should (importante), Could (desejável) e Won't now (fora do escopo por enquanto).
| Categoria | Itens |
|---|---|
| Must | Informações profissionais, currículo, adaptação à vaga, simulação por texto |
| Should | Análise de perfil, feedback de entrevista |
| Could | Entrevista por voz, histórico e evolução |
| Won't now | Planos pagos, recursos de terceiros |`,
roadmap:`## Roadmap proposto (sem datas)
| Fase | Foco | Conteúdo |
|---|---|---|
| 1 Preparação | Organizar | Informações e criação de currículos |
| 2 Personalização | Adaptar | Adaptação contextual e análise de perfil |
| 3 Prática | Treinar | Simulação de entrevistas e voz |
| 4 Evolução | Melhorar | Acompanhamento e melhorias com feedback |`,
metrics:`## Métricas por funil (sem resultados)
| Etapa | Métricas |
|---|---|
| Aquisição | Novos usuários, origem dos acessos |
| Ativação | Início do currículo, primeira atividade concluída, primeira simulação |
| Engajamento | Currículos criados, adaptações, simulações, frequência |
| Retenção | Retorno, reutilização das ferramentas |
| Qualidade | Utilidade percebida, clareza, satisfação |
## OKR proposto
OKR (Objectives and Key Results) combina um objetivo qualitativo com resultados-chave (KR) mensuráveis.
- Objetivo: ajudar candidatos a chegarem mais preparados às oportunidades.
- KR1: aumentar a conclusão da primeira atividade.
- KR2: aumentar o início da primeira simulação.
- KR3: aumentar a utilidade percebida das orientações.
## Riscos
- Recomendações incorretas ou excesso de confiança na IA.
- Informações profissionais imprecisas.
- Privacidade dos dados.
- Dependência de serviços de IA.
- Expectativas irreais de aprovação.`,
status:`## Status
Em desenvolvimento. A página publicada é a apresentação institucional; o cadastro está marcado como em breve e os planos ainda estão em definição, sem valores. Não há indicadores ou depoimentos.
## Dependências
A entrevista por voz depende de serviços de transcrição e síntese de voz. Sem eles, o produto informa a indisponibilidade e oferece simulação por texto.
## Decisões visíveis
- IA sugere e explica; o usuário decide.
- Não inventar experiências.
- Planos e preços em aberto, sem valores fictícios.
## Resumo
O Ensaio busca tornar a preparação mais integrada, conectando currículo, análise de perfil e treino de entrevistas.`},
en:{
brief:`## What it is
An AI-powered employability platform joining resume, profile analysis and interview practice in one experience. Headline: “Your next opportunity starts with preparation.”
## Presented features (Defined)
- Resume Builder: turns simple experiences into clear descriptions without inventing anything not provided; exports to PDF.
- Resume Analyzer: accepts PDF or DOCX and explains each point of the evaluation.
- Job Match Intelligence: compares resume and job; every adjustment is approved by the user.
- Ensaio AI: career assistant that remembers the conversation context.
- Voice interview: virtual interviewer with feedback.
- Professional development: current skills, gaps and projects to gain experience.
- History and progress: compare interviews and track progress by skill.
> Independent, self-authored project. The app is in development; the published page is the institutional presentation, with sign-up coming soon. There is no research or user validation.`,
vision:`## Problem (Defined)
People seeking opportunities may struggle to prepare resumes, present skills and build interview confidence, in steps that usually need different tools.
> How can we bring professional preparation resources into one integrated experience, helping candidates organize applications and practice interviews?
## Vision
Help people prepare better for professional opportunities with tools that support resumes, understanding skills and interview practice.
## Mission
Make professional preparation more organized, accessible and oriented to each candidate's needs.`,
value:`## Value proposition
Ensaio connects preparation tools in one experience, from resume to interview practice.
## Principles
| Principle | Implication |
|---|---|
| Accessible preparation | Start without barriers |
| Clear guidance | Each evaluation point is explained |
| Contextual personalization | Tools share context, with permission |
| Candidate autonomy | Users approve every change |
| Transparency | The AI suggests and explains |
| Truthfulness | Nothing is invented about the person's experience |`,
audience:`## Audience (hypotheses, not research)
- Primary: first-job seekers, candidates in hiring processes, career changers, people improving their resumes.
- Secondary: people wanting to practice interviews, present skills better or organize their preparation.
## Hypothetical personas
| | Persona A | Persona B |
|---|---|---|
| Profile | Person looking for a first job | Professional changing careers |
| Goal | Build a clear resume | Show transferable experience |
| Difficulty | Doesn't know how to describe past work | Doesn't know how they fit job requirements |
| Need | Step-by-step guidance | Compare profile and job with explanations |
## Jobs to Be Done
- When I find an opportunity, I want to adapt my resume in a relevant way.
- When I prepare an application, I want to understand how my skills relate to the job.
- When I have an interview, I want to practice questions and answers.
- When I don't know how to present my experience, I want guidance to organize it.`,
journey:`## 5-step journey (real content from the page)
| Step | What the page describes | Possible difficulty (hypothesis) |
|---|---|---|
| 1. Know your profile | Record education, skills and goals | Knowing what to enter |
| 2. Prepare your resume | Create or analyze an existing resume | Structure and clarity |
| 3. Find matching jobs | See where you fit and what to adjust | Measuring fit |
| 4. Practice interviews | Practice by text or voice | Insecurity |
| 5. Improve | Track results and repeat | Staying consistent |
> Each step feeds the next.
## Product Discovery (how it could be conducted)
- Understand the problem: how candidates prepare today.
- H1: joining resume, job and interview reduces fragmentation. H2: explaining each evaluation builds confidence. H3: voice practice helps more than text only.
- Validate with interviews and usability tests. None of this was carried out.`,
positioning:`## Positioning
For people preparing for opportunities, Ensaio integrates resume, profile analysis and interview practice, instead of isolated tools.
## Three-moment strategy (Recommendation)
- Prepare: structure information and resumes.
- Understand: analyze skills and gaps.
- Practice: simulate interviews.
## Ethical considerations
- Do not promise jobs or approval.
- Suggestions must not encourage fabricating experience or qualifications.
- The score is guidance, not absolute truth; the candidate keeps autonomy.`,
architecture:`## Three pillars
| Pillar | Content |
|---|---|
| Resume | Create, organize experience, present skills, adapt to jobs |
| Profile analysis | Skills, strengths, gaps, comparison with the job (never a definitive evaluation) |
| Interview | Question simulation, voice interview, practice, guidance |
## Flow in text (conceptual)
Profile → Resume → Matching jobs → Interview → Progress.`,
requirements:`## Functional
- Create and edit a resume; adapt it to an opportunity.
- Organize professional information.
- Analyze skills.
- Start an interview simulation and, when available, a voice interview.
- Consult guidance.
## Non-functional (Recommendations)
| Area | Recommendation |
|---|---|
| Privacy & security | Account access, private storage, LGPD attention |
| Clarity | Explained recommendations |
| Reliability | Automated answers treated as support |
| Accessibility & responsiveness | Works on any screen |
| Performance | Quick responses |`,
mvp:`## Proposed MVP
1. Organization of professional information.
2. Resume creation.
3. Adaptation to opportunities.
4. Basic profile analysis.
5. Interview simulation.
> Covers the minimum cycle: prepare information and practice an interview.
## MoSCoW (proposal, not a historical record)
| Category | Items |
|---|---|
| Must | Professional information, resume, job adaptation, text simulation |
| Should | Profile analysis, interview feedback |
| Could | Voice interview, history and progress |
| Won't now | Paid plans, third-party features |`,
roadmap:`## Proposed roadmap (no dates)
| Phase | Focus | Content |
|---|---|---|
| 1 Preparation | Organize | Information and resume creation |
| 2 Personalization | Adapt | Contextual adaptation and profile analysis |
| 3 Practice | Train | Interview simulation and voice |
| 4 Evolution | Improve | Tracking and feedback-based improvements |`,
metrics:`## Funnel metrics (no results)
| Stage | Metrics |
|---|---|
| Acquisition | New users, traffic source |
| Activation | Resume started, first activity completed, first simulation |
| Engagement | Resumes created, adaptations, simulations, frequency |
| Retention | Return, tool reuse |
| Quality | Perceived usefulness, clarity, satisfaction |
## Proposed OKR
- Objective: help candidates arrive better prepared for opportunities.
- KR1: increase first-activity completion.
- KR2: increase first-simulation starts.
- KR3: increase perceived usefulness of guidance.
## Risks
- Incorrect recommendations or overreliance on AI.
- Inaccurate professional information.
- Data privacy.
- Dependence on AI services.
- Unrealistic expectations of approval.`,
status:`## Status
In development. The published page is the institutional presentation; sign-up is marked as coming soon and plans are still being defined, with no prices. There are no indicators or testimonials.
## Dependencies
The voice interview depends on transcription and speech-synthesis services. Without them, the product reports unavailability and offers text simulation.
## Visible decisions
- The AI suggests and explains; the user decides.
- Never invent experience.
- Plans and prices left open, with no fictional values.
## Summary
Ensaio aims to make preparation more integrated, connecting resume, profile analysis and interview practice.`}};
function nav(){const a=document.querySelectorAll(".nav nav a"),n=[["Início","Home"],["Sobre","About"],["Projetos","Projects"],["Habilidades","Skills"],["Contato","Contact"]];n.forEach((x,i)=>a[i].textContent=T(...x));document.getElementById("lg").textContent=L==="pt"?"PT-BR | EN":"EN | PT-BR";document.documentElement.lang=L==="pt"?"pt-BR":"en";document.querySelector("footer").textContent=T("© Maryana Cunha · Portfólio de Product Management","© Maryana Cunha · Product Management Portfolio")}
const _r=route;route=function(){_r();nav()};
addEventListener("hashchange",route);route();