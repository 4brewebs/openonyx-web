// Textos de la landing. Fuente: README.md / README_es.md, CHANGELOG.md y release v0.2.1 @ dbfc837def39aec0c6b6d28a152c1f8f38d2ad64.
// Las cadenas con <code>, <kbd> o <strong> son HTML estático de confianza (se renderizan con set:html en build).

export type Lang = 'es' | 'en';

export const RELEASE = {
  version: '0.2.1',
  tag: 'v0.2.1',
} as const;

export const LINKS = {
  repo: 'https://github.com/4brewebs/curIA',
  releases: 'https://github.com/4brewebs/curIA/releases/tag/v0.2.1',
  downloadBase: 'https://github.com/4brewebs/curIA/releases/download/v0.2.1/',
  crate: 'https://crates.io/crates/open-curia',
  // Hoy el manual vive en la raíz de Pages. Si la landing pasa a la raíz, el manual iría a /curIA/manual/.
  manual: 'https://4brewebs.github.io/curIA/',
  readmeEs: 'https://github.com/4brewebs/curIA/blob/main/README_es.md',
  readmeEn: 'https://github.com/4brewebs/curIA/blob/main/README.md',
  changelog: 'https://github.com/4brewebs/curIA/blob/main/CHANGELOG.md',
  releaseYml: 'https://github.com/4brewebs/curIA/blob/main/.github/workflows/release.yml',
  ch04Es: 'https://github.com/4brewebs/curIA/blob/main/docs/manual/04-time-travel-snapshots-y-forking.md',
  ch04En: 'https://github.com/4brewebs/curIA/blob/main/docs/manual/04-time-travel-snapshots-and-forking.md',
};

export const COMMANDS = {
  cargo: 'cargo install open-curia',
  run: 'opencuria serve',
  chat: 'opencuria chat --auto-save',
  sourceSh: 'git clone --branch v0.2.1 --depth 1 https://github.com/4brewebs/curIA && cd curIA\ncargo install --path open-curia --locked',
  sourcePs: 'git clone --branch v0.2.1 --depth 1 https://github.com/4brewebs/curIA; cd curIA\ncargo install --path open-curia --locked',
  verifyLinux: 'sha256sum -c opencuria-v0.2.1-x86_64-unknown-linux-gnu.tar.gz.sha256',
  verifyWindows: 'Get-FileHash .\\opencuria-v0.2.1-x86_64-pc-windows-msvc.zip -Algorithm SHA256',
};

// Ejemplo para la demo esquemática. No son datos reales de ninguna sesión.
export const DEMO = { present: 30, milestones: [0, 4, 9, 15, 22, 27], initial: 17 };

export const SECTIONS = ['linea', 'rebobina', 'porque', 'miralo', 'seguridad', 'arquitectura', 'descargar'] as const;

const es = {
  lang: 'es',
  dir: 'ltr',
  meta: {
    title: 'openCuria · el agente de programación donde rebobinar es una función',
    description: 'openCuria registra cada lectura, edición, comando y token en un grafo determinista sobre un reloj de ticks. Rebobina, bifurca, congela y reproduce tus sesiones. CLI, TUI y PWA web en un solo binario.',
  },
  skip: 'Saltar al contenido',
  navLabel: 'Secciones',
  railLabel: 'Línea temporal de la página',
  other: { label: 'English', href: 'en/', lang: 'en' },
  nav: ['Línea temporal', 'Rebobinar', 'Por qué', 'Míralo', 'Seguridad', 'Arquitectura', 'Descargar'],
  copy: { label: 'Copiar', done: 'Copiado', fail: 'No se pudo copiar. Selecciónalo y cópialo a mano.' },
  clips: {
    play: 'Reproducir', pause: 'Pausar', desc: 'Descripción del clip',
    note: 'Clip real, sin audio, grabado sobre v0.2.1 con un modelo de prueba guionizado.',
    live: { label: 'Un turno real del agente, de principio a fin (12 s).', badge: 'TURNO REAL · 0.2.1', desc: 'El usuario escribe «Fix the failing test in test_stats.py: average([]) should return None.». El agente actualiza el plan (plan_update), lee los ficheros (fs_read) y propone un fs_edit: aparece el panel de aprobación con el diff unificado y los botones Approve y Deny. Tras aprobarlo, pide ejecutar los tests con shell_exec, que también se aprueba. El turno termina con la respuesta del agente. Cada llamada y cada observación lleva su tick en la línea de tiempo.' },
    rewind: { label: 'Viaje en el tiempo en el Glass-Box Graph (15 s).', badge: 'REWIND', desc: 'En /graph se recorren los hitos t25, t21, t17, t13, t10, t5 y t3 de la tira de hitos; el grafo se redibuja en modo histórico para cada uno. Se elige t10, se pulsa Rewind, aparece el diálogo de confirmación y, al confirmarlo, la sesión vuelve a ese hito.' },
    graph: { label: 'Recorrido por el Glass-Box Graph (15 s).', badge: 'GLASS-BOX', desc: 'En la vista Lanes se seleccionan los nodos plan_update, fs_edit y shell_exec y el Inspector muestra los argumentos y el resultado de cada uno. Después se cambia a la vista List, se vuelve a Lanes y se hace zoom.' },
  },
  marquee: 'Comandos reales de la 0.2.1',
  hero: {
    eyebrow: 'Agente de programación determinista · CLI · TUI · PWA web',
    h1a: 'Rebobinar', h1b: 'es una', h1c: 'función.',
    lede: 'La mayoría de asistentes te recuerdan en un chat mutable que crece, deriva y no se puede deshacer. openCuria registra cada lectura, edición, comando, aprobación y token en un <strong>grafo determinista</strong> sobre un reloj de ticks. Tu sesión no es una conversación: es una <strong>línea de tiempo</strong>.',
    cta: 'Descargar openCuria',
    cta2: 'Ver en GitHub',
    chipCopy: 'el comando cargo install',
    chipNote: 'Instala la 0.2.1 desde crates.io · requiere Rust ≥ 1.85',
    alt: 'PWA web de openCuria: un turno del agente terminado con llamadas plan_update, fs_edit y shell_exec, cada una con su tick, la salida de los tests desplegada y la respuesta del agente',
    caption: 'Captura real de <code>opencuria serve</code> (v0.2.1) con un modelo de prueba guionizado. Cada llamada y observación lleva su tick.',
    present: 'presente',
  },
  story: {
    title: 'La línea de tiempo es el producto.',
    intro: 'Puedes recorrerla, ramificarla, congelarla, examinarla y reproducirla sin conexión: bit a bit, sin red y sin disco.',
    steps: [
      { kicker: 'Viaje en el tiempo', title: 'Vuelve a cualquier hito sin perder nada.', body: 'Snapshots de hito en <code>snapshots.curiapack</code>, <code>/rewind</code>, <code>/fork</code>, <code>chat --resume --tick</code> y un <code>/undo</code> transaccional que nunca mueve <code>HEAD</code> ni tu índice de Git.', img: 'graph-time-travel-dark', alt: 'Glass-Box Graph viendo el hito t10 en modo histórico, con la tira de hitos y los botones Rewind to tick 10 y Fork from tick 10', cap: 'Ver un hito no mueve el cursor de la sesión. Rewind y Fork son explícitos.' },
      { kicker: 'Depurador TimeFreeze', title: 'Congela al agente en cualquier tick.', body: 'Pausa con <kbd>Alt</kbd>+<kbd>←</kbd>/<kbd>→</kbd> o <kbd>Ctrl</kbd>+<kbd>T</kbd> en la TUI, o con el <code>#tick-pill</code> en la web. Avanza ticks sin gastar tokens, ejecuta <code>!cmd</code> en sandbox con el tiempo congelado y opera la memoria del grafo: todo es efímero hasta que confirmas la rama.', img: 'pwa-time-debugger-dark', alt: 'Barra ámbar del Time Debugger congelada en el tick 24 de 30, con Present, Step, Step 1 LLM y Resume, y un aviso de lo que revertiría bifurcar desde el cursor', cap: 'Congela, avanza y recorre los ticks sin gastar tokens.' },
      { kicker: 'Reproducción determinista', title: 'Repite una sesión, bit a bit.', body: 'Los transcripts <code>CURIATR2</code> se reproducen con <strong>0 llamadas de red y 0 escrituras en disco</strong>. <code>opencuria bench --runs</code> compara modelos y harnesses (<code>classic</code>, <code>guided</code>, <code>free</code>) desde el mismo tick.', img: 'graph-lanes-inspector-dark', alt: 'Vista Lanes del Glass-Box Graph: carriles de LLM y de llamadas a herramientas sobre los ticks, con el Inspector mostrando los atributos y vecinos de la llamada fs_edit', cap: 'Vista de solo lectura del estado del propio agente: Lanes, List o Classic.' },
    ],
  },
  demo: {
    title: 'Pruébalo: rebobina.',
    intro: 'Elige el tick al que quieres volver. <code>/rewind</code> restaura el último hito anterior o igual a ese tick, abre una rama nueva y deja la sesión original intacta.',
    note: 'Representación esquemática: la sesión de 30 ticks y sus hitos son de ejemplo. La regla es la del manual,',
    noteLink: 'capítulo 04',
    slider: 'Tick que pides',
    original: 'Sesión original',
    branch: 'Rama nueva',
    restores: 'restaura el hito',
    branchName: 'rama',
    intact: 'La sesión original no se toca.',
    valuetext: 'tick {n}; restaura el hito t{m}',
    legend: { milestone: 'Hito (snapshot)', tick: 'Tick', requested: 'Tick pedido', future: 'Posterior al hito: sigue en la original, no en la rama' },
    continues: 'la sesión sigue aquí',
  },
  why: {
    title: 'Por qué openCuria',
    cards: [
      { t: 'Todo es auditable', b: 'Un registro en grafo apunta cada efecto (archivos, comandos, llamadas externas) con procedencia por tick. Las aprobaciones Scent-Heated muestran el impacto AST de una edición <strong>antes</strong> de que pulses <kbd>y</kbd>.' },
      { t: 'Seguridad que dice la verdad', b: 'Modos <code>PLAN</code> / <code>BUILD</code> / <code>EXPLORE</code>, permisos <code>deny &gt; ask &gt; allow</code>, Workspace Trust con <code>blake3</code> y un sandbox de SO con badges honestos.' },
      { t: 'Multiagente que respeta tu repo', b: 'Los subagentes corren en worktrees Git aislados y vuelven con un merge 3-way. La <code>HEAD</code> y el índice de la raíz no se mueven hasta que <em>tú</em> fusionas.' },
      { t: 'Web sin runtime', b: '<code>opencuria serve</code>: HTTP/1.1 + SSE en <code>std</code> puro, <strong>0 <code>tokio</code></strong>, auth/CSRF/rate-limiting endurecidos, PWA móvil y el Glass-Box Graph.' },
      { t: 'Navegación semántica', b: 'Scent 2.0: índice AST de 7 lenguajes (<code>.curia/scent.idx</code>, recargas de menos de 20 ms) para <code>scent_outline</code>, <code>scent_impact</code> y <code>scent_references</code>.' },
      { t: 'Infraestructura local a mano', b: '<code>sprout.toml</code> orquesta procesos y contenedores (Docker/Podman) con health probes reales, en sandbox y con el mismo modelo de permisos.' },
    ],
  },
  see: {
    title: 'Míralo en el navegador.',
    intro: '<code>opencuria serve</code> escucha en loopback por defecto y genera una API key de sesión aleatoria. El chat vive en <code>/</code> y el Glass-Box Graph en <code>/graph</code>.',
    note: 'Capturas reales de v0.2.1 en Chrome headless, con un modelo de prueba guionizado: es la interfaz real con contenido determinista, no un LLM en vivo.',
    region: 'Galería de capturas',
    prev: 'Captura anterior',
    next: 'Captura siguiente',
    items: [
      { img: 'pwa-approval-dark', alt: 'Panel de aprobación de un fs_edit: línea de impacto con llamadores, saltos y calor, los argumentos y un diff unificado, con los botones Approve y Deny', cap: 'El impacto y el diff aparecen <strong>antes</strong> de aprobar.' },
      { img: 'pwa-session-menu-dark', alt: 'Popover de sesión con el destino LLM, el agente, el tick del depurador, el sandbox, el vault, el uso de contexto, el enlace al Glass-Box Graph, el tema y cerrar sesión', cap: 'Menú de sesión.' },
      { img: 'pwa-panels-dark', alt: 'Columna lateral desplegada con el checklist Live Plan, los archivos On disk seguidos y sin seguir, Services y los contadores de tokens de Telemetry', cap: 'Paneles laterales: plan, On disk y telemetría.' },
      { img: 'pwa-llm-setup-dark', alt: 'Diálogo LLM Setup and Profiles con proveedor, esfuerzo, modelo, endpoint y un campo de API key solo para la sesión', cap: 'Configuración LLM: las claves se quedan en RAM.' },
      { img: 'graph-lanes-inspector-light', alt: 'Vista Lanes del Glass-Box Graph con el Inspector, en el tema claro', cap: 'Glass-Box Graph en tema claro.' },
      { img: 'pwa-mobile-dark', alt: 'Tres pantallas de móvil: el chat con un turno terminado, el cajón de Paneles y la vista List del grafo con la tira de viaje en el tiempo', cap: 'Móvil (390 px): chat, cajón de paneles y vista List del grafo.' },
    ],
  },
  security: {
    title: 'Seguridad, dicha como es.',
    lead: '<code>PLAN</code> es de solo lectura incondicional: ni las reglas <code>allow</code> ni <code>--auto-approve</code> pueden mutar estado.',
    items: [
      { k: 'Modos', v: '<code>PLAN</code> bloquea toda mutación; <code>BUILD</code> es el modo de trabajo; <code>EXPLORE</code> es análisis de solo lectura.' },
      { k: 'Permisos', v: '<code>.curia/config.toml</code> con precedencia <code>deny &gt; ask &gt; allow</code>. Las reglas <code>deny</code> sobreviven a <code>--auto-approve</code>.' },
      { k: 'Workspace Trust', v: 'Las relajaciones de config y <code>sprout.toml</code> dependen de hashes <code>blake3</code> que apruebas con <code>opencuria trust</code>. Una config manipulada se ignora.' },
      { k: 'Sandbox de SO', v: '<code>workspace-write</code> (por defecto; <code>bwrap</code>/<code>sandbox-exec</code> donde haya), <code>strict-container</code> o <code>off</code>. El badge dice lo que el host puede hacer de verdad.' },
      { k: 'Plano de control', v: '<code>.curia/config.toml</code>, <code>.curia/vault/**</code>, <code>.git/hooks/**</code>, <code>.git/config</code> y <code>.env*</code> son de solo lectura para el agente.' },
      { k: 'serve endurecido', v: 'Parser HTTP acotado, rate-limiting de login, guardia CSRF <code>Sec-Fetch-Site</code>, CSP estricta, <code>--cors-origin</code> explícito y <code>--behind-tls</code>.' },
    ],
  },
  arch: {
    title: 'Un microkernel determinista debajo.',
    intro: 'Cinco crates en capas. La de abajo no sabe nada de la de arriba.',
    layers: [
      { n: 'open-curia · opencuria', d: 'CLI · TUI 2.0 (Ratatui) · TimeFreeze · PWA web en std puro y Glass-Box Graph' },
      { n: 'curia-workspace', d: 'Policy · permisos · sandbox de SO · tools · subagentes · Sprout · MCP · Trust' },
      { n: 'curia-soul-agents', d: 'Runtime AgentHost · puentes · replay · bench multimodelo' },
      { n: 'curia-soul · curia-core', d: 'Microkernel determinista · grafo EAV · reloj de ticks · transcripts CURIATR2 sellados' },
    ],
    side: { n: 'curia-scent', d: 'Motor AST multilenguaje Scent 2.0 (7 lenguajes), usado por open-curia y curia-workspace' },
  },
  download: {
    title: 'Descárgalo.',
    intro: 'Elige tu sistema. Binarios precompilados de v0.2.1 con SHA-256 o instalación directa desde crates.io.',
    tabs: 'Sistema operativo',
    os: { linux: 'Linux', macos: 'macOS', windows: 'Windows' },
    readyBadge: 'Disponible · v0.2.1',
    readyTitle: 'Binario listo para v0.2.1.',
    readyBody: 'Compilado en <code>--release</code> y verificado con la suite completa en esta plataforma. Incluye <code>opencuria</code>, <code>README.md</code> y licencias MIT / Apache-2.0.',
    downloadAction: 'Descargar',
    checksumLabel: 'SHA-256',
    verifyLabel: 'Verifica la integridad:',
    macosBadge: 'Solo Cargo en v0.2.1',
    macosTitle: 'macOS: instálalo con Cargo.',
    macosBody: 'La <code>0.2.1</code> ya está publicada en crates.io y compila en macOS con <code>cargo install open-curia</code>. El binario precompilado de Apple Silicon quedó retenido por un test de nombres no-UTF-8 en APFS y llegará en <code>v0.2.2</code>.',
    step1: 'Instálalo con Cargo (crates.io)',
    step1Note: 'Instala la 0.2.1 desde crates.io. Necesitas Rust ≥ 1.85 y git en el PATH.',
    step2: 'Arráncalo',
    step2Note: 'Sin configuración, abre el asistente <code>/llm</code> (TUI, también en <code>Ctrl+K</code>) o el modal LLM (web) con presets, catálogo de modelos en vivo y claves solo en RAM. Cambia de harness con <code>/harness</code>. <code>serve</code> escucha en <code>http://127.0.0.1:8787/</code>.',
    providers: 'Gemini · Anthropic nativo · OpenAI · OpenRouter · OpenCode Go/Console · Ollama · vLLM · LM Studio',
    step3: 'Compilar v0.2.1 desde fuentes (opcional)',
    planned: 'Previsto para v0.2.2:',
    notes: {
      linux: 'En Linux, el sandbox <code>workspace-write</code> usa <code>bwrap</code> cuando está disponible, con límite <code>max_pids</code> por job (cgroup v2 / userns).',
      macos: 'Mac Intel y Apple Silicon pueden instalar la 0.2.1 hoy con Cargo. El binario previsto para v0.2.2 apunta a Apple Silicon.',
      windows: 'En Windows, <code>workspace-write</code> corre como <code>env+job (no-FS)</code>, sin aislamiento de FS del kernel. Por eso <code>--auto-approve</code> se rechaza al arrancar salvo que pases <code>--allow-unconfined-auto-approve</code>.',
    },
    copyRun: 'el comando opencuria serve',
    copyCargo: 'el comando cargo install',
    copySource: 'los comandos para compilar v0.2.1 desde fuentes',
    links: { releases: 'Release v0.2.1 en GitHub', crate: 'open-curia en crates.io', manual: 'Manual de usuario', workflow: 'Ver release.yml' },
  },
  footer: {
    tagline: 'Rebobinar es una función.',
    license: 'Licencia MIT o Apache 2.0, a tu elección.',
    links: { repo: 'GitHub', manual: 'Manual', changelog: 'Changelog', readme: 'README' },
  },
};

type Dict = typeof es;

const en: Dict = {
  lang: 'en',
  dir: 'ltr',
  meta: {
    title: 'openCuria · the coding agent where rewind is a feature',
    description: 'openCuria records every read, edit, command and token in a deterministic graph over a tick clock. Rewind, fork, freeze and replay your sessions. CLI, TUI and Web PWA in a single binary.',
  },
  skip: 'Skip to content',
  navLabel: 'Sections',
  railLabel: 'Page timeline',
  other: { label: 'Español', href: '', lang: 'es' },
  nav: ['Timeline', 'Rewind', 'Why', 'See it', 'Security', 'Architecture', 'Download'],
  copy: { label: 'Copy', done: 'Copied', fail: 'Could not copy. Select it and copy it by hand.' },
  clips: {
    play: 'Play', pause: 'Pause', desc: 'Clip description',
    note: 'Real clip, no audio, recorded on v0.2.1 with a scripted test model.',
    live: { label: 'A real agent turn, start to finish (12 s).', badge: 'REAL TURN · 0.2.1', desc: 'The user types "Fix the failing test in test_stats.py: average([]) should return None.". The agent updates its plan (plan_update), reads files (fs_read) and proposes an fs_edit: the approval dock appears with the unified diff and Approve and Deny buttons. Once approved, it asks to run the tests with shell_exec, which is approved too. The turn ends with the agent reply. Every call and observation carries its tick on the timeline.' },
    rewind: { label: 'Time travel in the Glass-Box Graph (15 s).', badge: 'REWIND', desc: 'In /graph the milestones t25, t21, t17, t13, t10, t5 and t3 are visited on the milestone strip; the graph redraws in historical mode for each. t10 is chosen, Rewind is pressed, the confirmation dialog appears and, once confirmed, the session returns to that milestone.' },
    graph: { label: 'A tour of the Glass-Box Graph (15 s).', badge: 'GLASS-BOX', desc: 'In the Lanes view the plan_update, fs_edit and shell_exec nodes are selected and the Inspector shows each one\'s arguments and result. Then it switches to the List view, back to Lanes, and zooms.' },
  },
  marquee: 'Real 0.2.1 commands',
  hero: {
    eyebrow: 'Deterministic coding agent · CLI · TUI · Web PWA',
    h1a: 'Rewind', h1b: 'is a', h1c: 'feature.',
    lede: 'Most coding assistants remember you in a mutable chat that grows, drifts, and cannot be undone. openCuria records every read, edit, command, approval, and token in a <strong>deterministic graph</strong> over a tick clock. Your session is not a conversation: it is a <strong>timeline</strong>.',
    cta: 'Download openCuria',
    cta2: 'View on GitHub',
    chipCopy: 'the cargo install command',
    chipNote: 'Installs 0.2.1 from crates.io · requires Rust ≥ 1.85',
    alt: 'openCuria Web PWA: a finished agent turn with plan_update, fs_edit and shell_exec calls, each tagged with its tick, the test output expanded and the agent’s answer',
    caption: 'Real capture of <code>opencuria serve</code> (v0.2.1) with a scripted test model. Every call and observation carries its tick.',
    present: 'present',
  },
  story: {
    title: 'The timeline is the product.',
    intro: 'You can scrub it, branch it, freeze it, inspect it, and replay it offline: bit for bit, zero network, zero disk.',
    steps: [
      { kicker: 'Time travel', title: 'Go back to any milestone and lose nothing.', body: 'Milestone snapshots in <code>snapshots.curiapack</code>, <code>/rewind</code>, <code>/fork</code>, <code>chat --resume --tick</code>, and a transactional <code>/undo</code> that never moves <code>HEAD</code> or your staging index.', img: 'graph-time-travel-dark', alt: 'Glass-Box Graph viewing milestone t10 in historical mode, with the milestone strip, Rewind to tick 10 and Fork from tick 10 buttons', cap: 'Viewing a milestone doesn’t move the session cursor. Rewind and Fork are explicit.' },
      { kicker: 'TimeFreeze debugger', title: 'Freeze the agent at any tick.', body: 'Pause with <kbd>Alt</kbd>+<kbd>←</kbd>/<kbd>→</kbd> or <kbd>Ctrl</kbd>+<kbd>T</kbd> in the TUI, or the <code>#tick-pill</code> in the Web UI. Step through ticks with zero tokens, run sandboxed <code>!cmd</code> while time is frozen, and operate on the frozen graph’s memory: all ephemeral until you confirm the branch.', img: 'pwa-time-debugger-dark', alt: 'Amber Time Debugger bar: frozen at tick 24 of 30, with Present, Step, Step 1 LLM and Resume, and a warning listing what branching from the cursor would revert', cap: 'Freeze, step and scrub ticks without spending tokens.' },
      { kicker: 'Deterministic replay', title: 'Replay a session, bit for bit.', body: '<code>CURIATR2</code> transcripts replay with <strong>0 network calls and 0 disk writes</strong>. <code>opencuria bench --runs</code> compares models and harnesses (<code>classic</code>, <code>guided</code>, <code>free</code>) from the identical tick.', img: 'graph-lanes-inspector-dark', alt: 'Glass-Box Graph Lanes view: LLM and tool-call lanes over ticks, with the Inspector showing the fs_edit call’s attributes and neighbors', cap: 'Read-only view of the agent’s own state: Lanes, List or Classic.' },
    ],
  },
  demo: {
    title: 'Try it: rewind.',
    intro: 'Pick the tick you want to go back to. <code>/rewind</code> restores the nearest milestone at or before that tick, opens a new branch, and leaves the original session untouched.',
    note: 'Schematic representation: the 30-tick session and its milestones are an example. The rule is the one in the manual,',
    noteLink: 'chapter 04',
    slider: 'Tick you ask for',
    original: 'Original session',
    branch: 'New branch',
    restores: 'restores milestone',
    branchName: 'branch',
    intact: 'The original session is untouched.',
    valuetext: 'tick {n}; restores milestone t{m}',
    legend: { milestone: 'Milestone (snapshot)', tick: 'Tick', requested: 'Requested tick', future: 'After the milestone: stays in the original, not in the branch' },
    continues: 'the session continues here',
  },
  why: {
    title: 'Why openCuria',
    cards: [
      { t: 'Everything is auditable', b: 'A graph ledger records every effect (files, commands, external calls) with tick-tagged provenance. Scent-Heated Approvals show the AST impact of an edit <strong>before</strong> you press <kbd>y</kbd>.' },
      { t: 'Security that tells the truth', b: '<code>PLAN</code> / <code>BUILD</code> / <code>EXPLORE</code> modes, <code>deny &gt; ask &gt; allow</code> permissions, <code>blake3</code> Workspace Trust, and an OS sandbox with honest badges.' },
      { t: 'Multi-agent that respects your repo', b: 'Subagents run in isolated Git worktrees and merge back with a 3-way merge. The root <code>HEAD</code> and index never move until <em>you</em> merge.' },
      { t: 'A web surface with zero runtime', b: '<code>opencuria serve</code>: pure-<code>std</code> HTTP/1.1 + SSE, <strong>0 <code>tokio</code></strong>, hardened auth/CSRF/rate limiting, a mobile PWA and the Glass-Box Graph.' },
      { t: 'Semantic code navigation', b: 'Scent 2.0: a 7-language AST index (<code>.curia/scent.idx</code>, sub-20 ms reloads) powering <code>scent_outline</code>, <code>scent_impact</code> and <code>scent_references</code>.' },
      { t: 'Local infrastructure under your hand', b: '<code>sprout.toml</code> orchestrates local processes and containers (Docker/Podman) with real health probes, sandboxed and gated by the same permission model.' },
    ],
  },
  see: {
    title: 'See it in the browser.',
    intro: '<code>opencuria serve</code> binds to loopback by default and generates a random session API key. The chat lives at <code>/</code> and the Glass-Box Graph at <code>/graph</code>.',
    note: 'Real captures of v0.2.1 in headless Chrome, with a scripted test model: the real UI with deterministic content, not a live LLM.',
    region: 'Screenshot gallery',
    prev: 'Previous screenshot',
    next: 'Next screenshot',
    items: [
      { img: 'pwa-approval-dark', alt: 'Approval dock for an fs_edit: impact line with callers, hops and heat, the raw arguments and a unified diff, with Approve and Deny buttons', cap: 'The impact and the diff show up <strong>before</strong> you approve.' },
      { img: 'pwa-session-menu-dark', alt: 'Session popover listing LLM target, agent, time debugger tick, sandbox, vault, context usage, Glass-Box Graph link, theme and sign out', cap: 'Session menu.' },
      { img: 'pwa-panels-dark', alt: 'Expanded side column with Live Plan checklist, On disk tracked and untracked files, Services and Telemetry token counters', cap: 'Side panels: plan, On disk, telemetry.' },
      { img: 'pwa-llm-setup-dark', alt: 'LLM Setup and Profiles dialog with provider, effort, model, endpoint and a session-only API key field', cap: 'LLM setup: keys stay in RAM.' },
      { img: 'graph-lanes-inspector-light', alt: 'Glass-Box Graph Lanes view with the Inspector in the light theme', cap: 'Glass-Box Graph, light theme.' },
      { img: 'pwa-mobile-dark', alt: 'Three phone screens: chat with a finished turn, the Panels drawer, and the Glass-Box Graph List view with the time-travel strip', cap: 'Mobile (390 px): chat, the Panels drawer and the graph’s List view.' },
    ],
  },
  security: {
    title: 'Security, honestly stated.',
    lead: '<code>PLAN</code> is unconditionally read-only: not even <code>allow</code> rules or <code>--auto-approve</code> can mutate state.',
    items: [
      { k: 'Modes', v: '<code>PLAN</code> blocks every mutation; <code>BUILD</code> is the working mode; <code>EXPLORE</code> is read-only analysis.' },
      { k: 'Permissions', v: 'Declarative <code>.curia/config.toml</code> with <code>deny &gt; ask &gt; allow</code>. <code>deny</code> rules survive <code>--auto-approve</code>.' },
      { k: 'Workspace Trust', v: 'Project config relaxations and <code>sprout.toml</code> are gated by <code>blake3</code> hashes you approve with <code>opencuria trust</code>. A tampered config is ignored.' },
      { k: 'OS sandbox', v: '<code>workspace-write</code> (default; <code>bwrap</code>/<code>sandbox-exec</code> where available), <code>strict-container</code>, or <code>off</code>. The badge tells you what the host can actually do.' },
      { k: 'Control plane', v: '<code>.curia/config.toml</code>, <code>.curia/vault/**</code>, <code>.git/hooks/**</code>, <code>.git/config</code> and <code>.env*</code> are read-only for agent effects.' },
      { k: 'Hardened serve', v: 'Bounded HTTP parser, login rate limiting, <code>Sec-Fetch-Site</code> CSRF guard, strict CSP, explicit <code>--cors-origin</code>, and <code>--behind-tls</code>.' },
    ],
  },
  arch: {
    title: 'A deterministic microkernel underneath.',
    intro: 'Five crates in layers. The bottom one knows nothing about the top.',
    layers: [
      { n: 'open-curia · opencuria', d: 'CLI · Ratatui TUI 2.0 · TimeFreeze · pure-std Web PWA and Glass-Box Graph' },
      { n: 'curia-workspace', d: 'Policy · permissions · OS sandbox · tools · subagents · Sprout · MCP · Trust' },
      { n: 'curia-soul-agents', d: 'AgentHost runtime · bridges · replay · multi-model bench' },
      { n: 'curia-soul · curia-core', d: 'Deterministic microkernel · EAV world graph · tick clock · sealed CURIATR2 transcripts' },
    ],
    side: { n: 'curia-scent', d: 'Scent 2.0 multi-language AST engine (7 languages), used by open-curia and curia-workspace' },
  },
  download: {
    title: 'Get it.',
    intro: 'Pick your system. Prebuilt v0.2.1 binaries with SHA-256 or direct install from crates.io.',
    tabs: 'Operating system',
    os: { linux: 'Linux', macos: 'macOS', windows: 'Windows' },
    readyBadge: 'Available · v0.2.1',
    readyTitle: 'v0.2.1 binary ready.',
    readyBody: 'Built in <code>--release</code> mode and verified with the full test suite on this platform. Ships <code>opencuria</code>, <code>README.md</code>, and MIT / Apache-2.0 licenses.',
    downloadAction: 'Download',
    checksumLabel: 'SHA-256',
    verifyLabel: 'Verify integrity:',
    macosBadge: 'Cargo only in v0.2.1',
    macosTitle: 'macOS: install with Cargo.',
    macosBody: '<code>0.2.1</code> is live on crates.io and builds cleanly on macOS via <code>cargo install open-curia</code>. The prebuilt Apple Silicon archive was held back by an APFS non-UTF-8 filename test and is scheduled for <code>v0.2.2</code>.',
    step1: 'Install with Cargo (crates.io)',
    step1Note: 'Installs 0.2.1 from crates.io. You need Rust ≥ 1.85 and git on PATH.',
    step2: 'Start it',
    step2Note: 'With zero config it opens the <code>/llm</code> wizard (TUI, also in <code>Ctrl+K</code>) or the LLM modal (Web) with presets, live model discovery, and RAM-only API keys. Switch harnesses with <code>/harness</code>. <code>serve</code> listens on <code>http://127.0.0.1:8787/</code>.',
    providers: 'Gemini · native Anthropic · OpenAI · OpenRouter · OpenCode Go/Console · Ollama · vLLM · LM Studio',
    step3: 'Build v0.2.1 from source (optional)',
    planned: 'Scheduled for v0.2.2:',
    notes: {
      linux: 'On Linux, the <code>workspace-write</code> sandbox uses <code>bwrap</code> when available, with per-job <code>max_pids</code> enforcement (cgroup v2 / userns).',
      macos: 'Both Apple Silicon and Intel Macs can install 0.2.1 today via Cargo. The v0.2.2 prebuilt binary targets Apple Silicon.',
      windows: 'On Windows, <code>workspace-write</code> runs as <code>env+job (no-FS)</code>, with no kernel FS isolation, so <code>--auto-approve</code> is refused at startup unless you pass <code>--allow-unconfined-auto-approve</code>.',
    },
    copyRun: 'the opencuria serve command',
    copyCargo: 'the cargo install command',
    copySource: 'the commands to build v0.2.1 from source',
    links: { releases: 'v0.2.1 release on GitHub', crate: 'open-curia on crates.io', manual: 'User manual', workflow: 'See release.yml' },
  },
  footer: {
    tagline: 'Rewind is a feature.',
    license: 'Licensed under MIT or Apache 2.0, at your option.',
    links: { repo: 'GitHub', manual: 'Manual', changelog: 'Changelog', readme: 'README' },
  },
};

export const dict = { es, en };
export type { Dict };

export interface BinaryAsset {
  arch: string;
  file: string;
  size: string;
}

export const BINARIES: Record<'linux' | 'macos' | 'windows', BinaryAsset[]> = {
  linux: [
    { arch: 'x86_64', file: 'opencuria-v0.2.1-x86_64-unknown-linux-gnu.tar.gz', size: '5.83 MB' },
    { arch: 'ARM64', file: 'opencuria-v0.2.1-aarch64-unknown-linux-gnu.tar.gz', size: '5.57 MB' },
  ],
  macos: [],
  windows: [
    { arch: 'x86_64', file: 'opencuria-v0.2.1-x86_64-pc-windows-msvc.zip', size: '4.96 MB' },
  ],
};

export const PLANNED_MACOS = ['opencuria-v0.2.2-aarch64-apple-darwin.tar.gz'];
