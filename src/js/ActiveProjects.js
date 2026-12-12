export class ActiveProjects {
  constructor() {
    this.root = document.querySelector('[data-active-projects]');
    if (!this.root) return;
    this.list = this.root.querySelector('[data-project-list]');
    this.status = this.root.querySelector('[data-project-status]');
    this.count = this.root.querySelector('[data-project-count]');
    this.groups = this.catalog();
    this.projects = this.groups.flatMap(group => group.projects);
  }

  init() {
    if (!this.root) return;
    this.render();
    this.refreshFromGitHub();
  }

  catalog() {
    const groups = [
      { title:'Calcolo scientifico', page:'Science/index.html', projects:[
        { repo:'ScienceSharp', name:'ScienceSharp', area:'Scientific computing / .NET', language:'C#', description:'Una suite nativa .NET 11 per il calcolo scientifico, senza runtime Python, MATLAB o Octave: librerie numeriche, interpreti, flussi e notebook. In anteprima, non ancora pubblicata.', accent:'azure', parts:['MathemaSharp','NDSharp','PlotSharp','PySharp','MatSharp','JupyterSharp','FlowSharp'] },
        { repo:'PySharp', name:'PySharp', area:'Runtime / .NET', language:'C#', description:'Interprete Python 3 scritto da zero in C#, incorporabile come libreria senza runtime CPython nativo. Fa parte di ScienceSharp.', accent:'lime', website:'https://www.pysharp.it/' }
      ]},
      { title:'AI', page:'AI/index.html', projects:[
        { repo:'RalfAI', name:'RalfAI', area:'AI / Developer tools', language:'C#', description:'Un coding agent .NET disponibile come CLI e come RalfAI Studio, applicazione Windows con file tree, editor Monaco e anteprima Markdown.', accent:'azure' },
        { repo:'StoryKit', name:'StoryKit', area:'AI / Storytelling', language:'C#', description:'Da un’idea a una storia illustrata, con l’AI generativa e la persona che decide ogni passo: StoryWords, StoryImages e StoryPoint.', accent:'violet' }
      ]},
      { title:'Retrocomputing', page:'C64/index.html', projects:[
        { repo:'ThingRetro', name:'ThingRetro', area:'Emulazione / C#', language:'C#', description:'Emulatori scritti per essere letti, che ricalcano la scheda madre: Commodore 64 e 65, ThingOS64 e un Atari 7800 in costruzione, con studio per programmare in assembly.', accent:'lime' }
      ]},
      { title:'IoT e industria', page:'IoT/index.html', projects:[
        { repo:'IndustrialSimExperiments', name:'Industrial Sim Experiments', area:'Industrial IoT / Simulation', language:'C#', description:'Piattaforma modulare per simulare processi industriali in tempo reale ed esporli tramite adapter OPC UA, MQTT e dashboard console.', accent:'azure' },
        { repo:'TheIoTThing', name:'TheIoTThing', area:'IoT / Orchestration', language:'C#', description:'Orchestratore di servizi a plugin con host Blazor, API HTTP e flussi dataflow visuali configurabili in YAML.', accent:'azure' },
        { repo:'TheMESThing', name:'TheMESThing', area:'Industry / MES', language:'C#', description:'Piattaforma MES con Azure IoT Hub, produzione, monitoraggio macchine, OEE/KPI e integrazione Microsoft 365.', accent:'violet' },
        { repo:'MicroTalk', name:'MicroTalk', area:'Industrial automation / Compiler', language:'.NET', description:'Compilatore sperimentale per un sottoinsieme incrementale di IEC 61131-3 Structured Text, distribuito come tool globale .NET.', accent:'lime' }
      ]},
      { title:'Dati e modellazione', projects:[
        { repo:'ontly', name:'ontly', area:'Domain modeling / Code generation', language:'C#', description:'Compilatore di contratti YAML domain-first che genera modelli fortemente tipizzati per C# e Python a partire da regole condivise.', accent:'violet' },
        { repo:'BlobBridge', name:'BlobBridge', area:'Data / CLI', language:'C#', description:'CLI per esportare dati SQL Server e PostgreSQL verso Azure Storage, Data Lake, Event Hubs, Service Bus e RabbitMQ.', accent:'azure' }
      ]},
      { title:'Web e community', projects:[
        { repo:'marcoparenzan.it', name:'marcoparenzan.it', area:'Personal web', language:'HTML', description:'Il codice sorgente di questo sito personale: blog, identità, corsi, fumetti, videogiochi e progetti.', accent:'lime' },
        { repo:'orbitavintage', name:'Orbita Vintage', area:'Culture / Web', language:'JavaScript', description:'Trasmissioni dal futuro passato: B-movie, invasioni, esplorazioni spaziali e futuri impossibili raccolti da YouTube.', accent:'violet', website:'https://www.orbitavintage.it' },
        { repo:'communityactivity', name:'Community Activity', area:'Community / Knowledge', language:'Content', description:'Presentazioni, esempi e materiali degli eventi 1nn0va organizzati a Pordenone, con slide e demo degli speaker.', accent:'lime' }
      ]}
    ];
    return groups.map(group => ({ ...group, projects: group.projects.map(project => ({ ...project, url:`https://github.com/marcoparenzan/${project.repo}` })) }));
  }

  escape(value) {
    const node = document.createElement('span');
    node.textContent = value ?? '';
    return node.innerHTML;
  }

  renderProject(project, number) {
    const updated = project.updatedAt ? new Intl.DateTimeFormat('it-IT', {day:'2-digit',month:'short',year:'numeric'}).format(new Date(project.updatedAt)) : 'Dati locali';
    const parts = project.parts ? `<ul class="mt-6 flex flex-wrap gap-x-4 gap-y-2 font-mono text-xs">${project.parts.map(part => `<li><a href="https://github.com/marcoparenzan/${part}" target="_blank" rel="noopener noreferrer" class="text-paper/55 underline decoration-white/20 underline-offset-4 hover:text-azure">${this.escape(part)}</a></li>`).join('')}</ul>` : '';
    return `<article class="group flex min-h-[24rem] flex-col border border-white/15 p-7 transition hover:border-${project.accent}"><div class="flex items-start justify-between gap-4"><div><p class="font-mono text-[10px] uppercase tracking-[.25em] text-${project.accent}">${this.escape(project.area)}</p><h4 class="mt-3 break-words text-3xl font-semibold tracking-tight">${this.escape(project.name)}</h4></div><span class="font-mono text-xs text-paper/20">${String(number).padStart(2,'0')}</span></div><div class="mt-6 flex-1"><p class="text-lg leading-relaxed text-paper/55">${this.escape(project.description)}</p>${parts}</div><div class="mt-8 flex flex-wrap gap-2 font-mono text-[10px] uppercase tracking-widest"><span class="border border-white/15 px-3 py-2">${this.escape(project.language || 'N/D')}</span>${project.license ? `<span class="border border-white/15 px-3 py-2">${this.escape(project.license)}</span>` : ''}<span class="border border-white/15 px-3 py-2 text-paper/45">Agg. ${updated}</span></div><div class="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5 font-mono text-[10px] uppercase tracking-widest"><a href="${project.url}" target="_blank" rel="noopener noreferrer" class="text-${project.accent} hover:text-white">Repository GitHub ↗</a>${project.website ? `<a href="${this.escape(project.website)}" target="_blank" rel="noopener noreferrer" class="text-paper/45 hover:text-white">Sito ↗</a>` : ''}</div></article>`;
  }

  render() {
    if (this.count) this.count.textContent = String(this.projects.length);
    let number = 0;
    this.list.innerHTML = this.groups.map(group => `<section><div class="flex items-baseline justify-between gap-4 border-b border-white/10 pb-3"><h3 class="text-2xl font-semibold">${this.escape(group.title)}</h3>${group.page ? `<a href="${group.page}" class="font-mono text-[10px] uppercase tracking-widest text-paper/45 hover:text-lime">Approfondisci →</a>` : ''}</div><div class="mt-5 grid gap-5 md:grid-cols-2">${group.projects.map(project => this.renderProject(project, ++number)).join('')}</div></section>`).join('');
  }

  async refreshFromGitHub() {
    const results = await Promise.allSettled(this.projects.map(async project => {
      const response = await fetch(`https://api.github.com/repos/marcoparenzan/${project.repo}`, { headers:{ Accept:'application/vnd.github+json' } });
      if (!response.ok) throw new Error(String(response.status));
      const data = await response.json();
      project.updatedAt = data.pushed_at || data.updated_at;
      const license = data.license?.spdx_id;
      project.license = license === 'NOASSERTION' ? undefined : license;
      project.website = data.homepage || project.website;
      project.url = data.html_url;
      return project;
    }));
    const loaded = results.filter(result => result.status === 'fulfilled').length;
    this.render();
    this.status.textContent = loaded === this.projects.length ? 'Dati GitHub aggiornati in tempo reale' : `Dati GitHub: ${loaded}/${this.projects.length} repository aggiornati`;
  }
}
