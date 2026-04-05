const studyMap = [
  { id: "thesis", index: "01", label: "Harness Thesis" },
  { id: "loop", index: "02", label: "Agent Loop" },
  { id: "systems", index: "03", label: "Architecture Explorer" },
  { id: "tracks", index: "04", label: "Study Tracks" },
  { id: "launch", index: "05", label: "Quick Start" },
  { id: "signals", index: "06", label: "Evidence and Takeaways" },
] as const;

const heroStats = [
  {
    value: "43+",
    label: "Tools",
    note: "File I/O, shell, search, web, MCP, task control",
  },
  {
    value: "54",
    label: "Commands",
    note: "Slash-command surface for planning, resume, auth, plugins",
  },
  {
    value: "114",
    label: "Passing Tests",
    note: "Unit, integration, E2E, real skills, and UI coverage",
  },
  {
    value: "3",
    label: "API Formats",
    note: "Anthropic, OpenAI-compatible, and GitHub Copilot",
  },
] as const;

const loopSteps = [
  {
    step: "01",
    title: "Prompt enters the harness",
    detail:
      "The user arrives through the CLI or the React/Ink terminal UI, where runtime settings and session context are already in play.",
  },
  {
    step: "02",
    title: "Context gets assembled",
    detail:
      "Prompts, CLAUDE-style docs, loaded skills, config layers, and memory are stitched into one model-facing bundle.",
  },
  {
    step: "03",
    title: "Streaming response begins",
    detail:
      "The provider client streams tokens and tool intents instead of blocking on one final response.",
  },
  {
    step: "04",
    title: "Permission and hooks fire",
    detail:
      "Every tool call passes through permission mode, path rules, command deny lists, and lifecycle hooks before execution.",
  },
  {
    step: "05",
    title: "The world gets touched",
    detail:
      "Files, shell, web, MCP servers, tasks, and subagents all sit behind the same harness boundary.",
  },
  {
    step: "06",
    title: "Results return to the model",
    detail:
      "Tool outputs are appended, the model re-reasons over new evidence, and the loop continues until it stops asking for tools.",
  },
] as const;

const subsystems = [
  {
    name: "engine/",
    role: "Loop runtime",
    detail: "Streams responses, detects tool_use, and keeps the execution cycle composable.",
    accent: "#8dc2b6",
  },
  {
    name: "tools/",
    role: "Action surface",
    detail: "Forty-three plus tools cover file work, shell access, search, web fetch, MCP, and task orchestration.",
    accent: "#d59669",
  },
  {
    name: "skills/",
    role: "On-demand knowledge",
    detail: "Markdown skills load only when needed so the harness can stay lightweight until specialization is required.",
    accent: "#c3cb72",
  },
  {
    name: "plugins/",
    role: "Extension layer",
    detail: "Commands, hooks, agents, and MCP servers keep Claude-style extensions portable.",
    accent: "#bca6d4",
  },
  {
    name: "permissions/",
    role: "Safety fence",
    detail: "Modes, path rules, and denied commands form the guardrails between intent and execution.",
    accent: "#f0c36a",
  },
  {
    name: "hooks/",
    role: "Lifecycle intercepts",
    detail: "PreToolUse and PostToolUse events let the runtime observe or shape behavior around execution.",
    accent: "#7eb5e3",
  },
  {
    name: "memory/",
    role: "Cross-session recall",
    detail: "Persistent memory and session resume preserve working context across interactions.",
    accent: "#9bb4ff",
  },
  {
    name: "tasks/",
    role: "Background work",
    detail: "Task lifecycle primitives keep long-running or delegated work visible and queryable.",
    accent: "#ed8f9d",
  },
  {
    name: "coordinator/",
    role: "Multi-agent control",
    detail: "Subagent spawning and team coordination make the harness more than a single loop.",
    accent: "#f2e39f",
  },
  {
    name: "ui/",
    role: "Terminal experience",
    detail: "The React/Ink TUI gives the system a conversational shell with permission dialogs and command picking.",
    accent: "#8fe4d7",
  },
] as const;

const tracks = [
  {
    title: "For researchers",
    focus: "Study how a practical agent harness separates model intelligence from operational scaffolding.",
    bullets: [
      "Trace where the model decides what to do.",
      "Trace where the harness decides how it is allowed to do it.",
      "Compare loop control against other agent runtimes.",
    ],
  },
  {
    title: "For builders",
    focus: "Use OpenHarness as a blueprint for tools, skills, plugins, and permissioned execution.",
    bullets: [
      "Lift the tool contract pattern and JSON schema design.",
      "Borrow the CLAUDE-style skill and plugin portability story.",
      "Prototype task and subagent workflows without building everything from zero.",
    ],
  },
  {
    title: "For operators",
    focus: "Treat it as an inspectable local runtime that can be scripted, resumed, and tested.",
    bullets: [
      "Run headless with text, JSON, or stream-json outputs.",
      "Swap providers through environment variables or CLI flags.",
      "Lean on tests and permission modes before widening trust.",
    ],
  },
] as const;

const providers = [
  {
    label: "Anthropic format",
    detail:
      "Default Claude-oriented path. Also supports Anthropic-compatible gateways such as Moonshot, Vertex-style, and Bedrock-style endpoints.",
  },
  {
    label: "OpenAI-compatible",
    detail:
      "Works with OpenAI, DashScope, DeepSeek, GitHub Models, SiliconFlow, Groq, Ollama, and more through /v1/chat/completions.",
  },
  {
    label: "GitHub Copilot",
    detail:
      "Uses GitHub OAuth device flow, stores session auth, and avoids direct API key setup for the backend.",
  },
] as const;

const evidenceCards = [
  {
    value: "6",
    label: "CLI flags E2E",
    note: "Real-model coverage for command-line behavior and options.",
  },
  {
    value: "9",
    label: "Harness E2E",
    note: "Retry, skills, permissions, and parallel execution are explicitly exercised.",
  },
  {
    value: "7",
    label: "TUI suites",
    note: "Welcome flow, conversation flow, status, commands, shortcuts, and permission interactions.",
  },
  {
    value: "12",
    label: "Real extensions",
    note: "Skills and plugin compatibility are tested against actual external packages.",
  },
] as const;

const installCommand = `curl -fsSL https://raw.githubusercontent.com/HKUDS/OpenHarness/main/scripts/install.sh | bash`;

const demoCommand = `ANTHROPIC_API_KEY=your_key uv run oh -p "Inspect this repository and list the top 3 refactors"`;

const loopSnippet = `while True:
    response = await api.stream(messages, tools)

    if response.stop_reason != "tool_use":
        break

    for tool_call in response.tool_uses:
        result = await harness.execute_tool(tool_call)

    messages.append(tool_results)`;

const flowNodes = [
  {
    title: "User prompt",
    body: "A request starts in the CLI or the terminal UI with runtime config already attached.",
  },
  {
    title: "Prompt assembly",
    body: "System prompt, CLAUDE-style docs, skills, memory, and settings are merged.",
  },
  {
    title: "Provider stream",
    body: "The backend streams text and tool intents instead of waiting for one final blob.",
  },
  {
    title: "Permission gate",
    body: "Modes, path rules, and denied commands decide what is allowed to execute.",
  },
  {
    title: "Tool runtime",
    body: "Files, shell, web, MCP, tasks, and subagents are invoked behind one contract.",
  },
  {
    title: "Observed result",
    body: "Hooks fire, results return to the model, and the loop continues or stops.",
  },
] as const;

const toolFamilies = [
  {
    label: "File I/O",
    tools: "Bash, Read, Write, Edit, Glob, Grep",
    accent: "var(--teal)",
  },
  {
    label: "Search",
    tools: "WebFetch, WebSearch, ToolSearch, LSP",
    accent: "var(--copper)",
  },
  {
    label: "Agents and Tasks",
    tools: "Agent, SendMessage, TeamCreate, TaskCreate, TaskList, TaskStop",
    accent: "var(--olive)",
  },
  {
    label: "MCP and Modes",
    tools: "MCPTool, ListMcpResources, ReadMcpResource, EnterPlanMode, Worktree",
    accent: "#9bb4ff",
  },
] as const;

function SectionHeader({
  index,
  title,
  summary,
}: {
  index: string;
  title: string;
  summary: string;
}) {
  return (
    <div className="grid gap-5 lg:grid-cols-[92px_minmax(0,1fr)] lg:items-start">
      <div className="number-badge w-fit">{index}</div>
      <div className="space-y-3">
        <p className="study-label">Study section</p>
        <h2 className="font-heading text-3xl leading-none tracking-[-0.04em] text-balance sm:text-4xl lg:text-5xl">
          {title}
        </h2>
        <p className="max-w-3xl text-lg leading-8 text-[var(--text-soft)]">
          {summary}
        </p>
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <main className="mx-auto w-full max-w-[1600px] px-4 py-4 sm:px-6 sm:py-6 lg:px-10">
      <div className="grid gap-8 xl:grid-cols-[minmax(0,1fr)_290px]">
        <div className="space-y-10">
          <section className="section-shell overflow-hidden px-5 py-8 sm:px-8 sm:py-10 lg:px-10 lg:py-12">
            <div className="grid gap-8 lg:grid-cols-[minmax(0,1.18fr)_minmax(280px,0.82fr)]">
              <div className="space-y-8">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="chip">OpenHarness study website</span>
                  <span className="chip">Inspired by ccunpacked.dev</span>
                  <span className="chip">Analysis date: 2026-04-05</span>
                </div>

                <div className="space-y-5">
                  <p className="study-label">Open agent harness, mapped as a reading experience</p>
                  <h1 className="font-heading max-w-5xl text-5xl leading-[0.9] tracking-[-0.06em] text-balance sm:text-6xl lg:text-7xl xl:text-[6.4rem]">
                    OpenHarness, unpacked for people building agent systems.
                  </h1>
                  <p className="max-w-3xl text-lg leading-8 text-[var(--text-soft)] sm:text-xl sm:leading-9">
                    A long-form study page that reframes the
                    {" "}
                    <code className="font-mono text-sm text-[var(--teal)]">oh</code>
                    {" "}
                    runtime as a sequence of decisions: what the model decides,
                    what the harness executes, and where safety, memory, and
                    coordination sit in between.
                  </p>
                </div>

                <div className="flex flex-wrap gap-4">
                  <a className="button-primary" href="#thesis">
                    Start exploring
                  </a>
                  <a
                    className="button-secondary"
                    href="https://github.com/HKUDS/OpenHarness"
                    target="_blank"
                    rel="noreferrer"
                  >
                    View repository
                  </a>
                  <a
                    className="button-secondary"
                    href="https://ccunpacked.dev"
                    target="_blank"
                    rel="noreferrer"
                  >
                    Reference site
                  </a>
                </div>

                <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                  {heroStats.map((stat, index) => (
                    <article
                      key={stat.label}
                      className="surface-card fade-up stat-card"
                      style={{ animationDelay: `${index * 90}ms` }}
                    >
                      <p className="font-heading text-4xl tracking-[-0.05em]">
                        {stat.value}
                      </p>
                      <p className="mt-3 font-mono text-xs uppercase tracking-[0.24em] text-[var(--text-soft)]">
                        {stat.label}
                      </p>
                      <p className="mt-4 text-sm leading-7 text-[var(--text-soft)]">
                        {stat.note}
                      </p>
                    </article>
                  ))}
                </div>
              </div>

              <aside className="surface-card flex flex-col gap-6 p-6 sm:p-7">
                <div className="space-y-3">
                  <p className="study-label">Why this repo matters</p>
                  <p className="font-heading text-3xl leading-none tracking-[-0.05em]">
                    The model is the agent. The code is the harness.
                  </p>
                  <p className="text-base leading-8 text-[var(--text-soft)]">
                    OpenHarness turns that sentence into infrastructure:
                    tool-use, skill loading, memory, plugins, permissions,
                    tasks, and multi-agent coordination wrapped around a single
                    reasoning loop.
                  </p>
                </div>

                <div className="space-y-3">
                  <p className="study-label">Study lens</p>
                  <div className="grid gap-3">
                    {[
                      "Hands: tools, tasks, shell, file edits, and MCP access.",
                      "Eyes: observability through hooks, testing, and streaming.",
                      "Memory: session resume, persistent knowledge, and prompt assembly.",
                      "Boundaries: permission modes, path rules, and denied commands.",
                    ].map((item) => (
                      <div key={item} className="surface-card px-4 py-3 text-sm leading-7 text-[var(--text-soft)]">
                        {item}
                      </div>
                    ))}
                  </div>
                </div>

                <div className="panel-note">
                  <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-[var(--teal)]">
                    Release signal
                  </p>
                  <p className="mt-2 text-sm leading-7 text-[var(--text-soft)]">
                    README notes the initial open-source release as
                    {" "}
                    <span className="text-[var(--text)]">2026-04-01 / v0.1.0</span>
                    .
                  </p>
                </div>
              </aside>
            </div>
          </section>

          <section id="thesis" className="section-shell px-5 py-8 sm:px-8 sm:py-10 lg:px-10">
            <SectionHeader
              index="01"
              title="The Harness Thesis"
              summary="OpenHarness presents the harness not as UI sugar around a model, but as the operational layer that gives an LLM tools, observation, memory, and enforceable boundaries."
            />

            <div className="mt-10 grid gap-6 lg:grid-cols-[minmax(0,1.1fr)_minmax(320px,0.9fr)]">
              <article className="surface-card p-6 sm:p-8">
                <p className="study-label">Core framing</p>
                <p className="mt-4 font-heading text-3xl leading-tight tracking-[-0.04em] sm:text-4xl">
                  OpenHarness is positioned as lightweight agent infrastructure
                  for researchers, builders, and the wider open-agent
                  community.
                </p>
                <div className="mt-8 grid gap-4 sm:grid-cols-2">
                  {[
                    {
                      title: "Understand",
                      text: "Inspect how a production-flavored agent runtime is stitched together from simple parts.",
                    },
                    {
                      title: "Experiment",
                      text: "Swap providers, extend tools, and prototype coordination patterns without hiding the runtime.",
                    },
                    {
                      title: "Extend",
                      text: "Add custom plugins, custom skills, and custom tools without abandoning familiar conventions.",
                    },
                    {
                      title: "Operate",
                      text: "Run it interactively in the TUI or script it through text, JSON, and stream-json outputs.",
                    },
                  ].map((item) => (
                    <div key={item.title} className="surface-card px-5 py-4">
                      <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-[var(--copper)]">
                        {item.title}
                      </p>
                      <p className="mt-3 text-sm leading-7 text-[var(--text-soft)]">
                        {item.text}
                      </p>
                    </div>
                  ))}
                </div>
              </article>

              <div className="grid gap-6">
                <article className="surface-card p-6 sm:p-8">
                  <p className="study-label">Harness equation</p>
                  <div className="mt-4 space-y-4 text-sm leading-7 text-[var(--text-soft)] sm:text-base">
                    <p>
                      The repository explains the harness as everything wrapped
                      around the model so an agent can act safely in the world.
                    </p>
                    <p>
                      Intelligence lives in the model. Execution discipline
                      lives in the runtime.
                    </p>
                  </div>
                  <div className="mt-6 rounded-[24px] border border-white/10 bg-black/20 px-5 py-5 font-heading text-2xl leading-tight tracking-[-0.04em] sm:text-3xl">
                    tools + knowledge + observation + action + permissions
                  </div>
                </article>

                <article className="surface-card p-6 sm:p-8">
                  <p className="study-label">Open source posture</p>
                  <div className="mt-4 flex flex-wrap gap-3">
                    {[
                      "MIT licensed",
                      "Anthropic-style skills compatibility",
                      "Claude-style plugins compatibility",
                      "React/Ink terminal UI",
                    ].map((item) => (
                      <span key={item} className="chip">
                        {item}
                      </span>
                    ))}
                  </div>
                  <p className="mt-5 text-sm leading-7 text-[var(--text-soft)]">
                    This is what makes the project a good study subject: it is
                    opinionated enough to feel real, yet transparent enough to
                    read as architecture rather than product marketing.
                  </p>
                </article>
              </div>
            </div>
          </section>

          <section id="loop" className="section-shell px-5 py-8 sm:px-8 sm:py-10 lg:px-10">
            <SectionHeader
              index="02"
              title="The Agent Loop"
              summary="The heart of the repo is not a one-shot completion call. It is a repeated cycle of streaming, deciding, gating, executing, returning evidence, and asking again."
            />

            <div className="mt-10 grid gap-6 xl:grid-cols-[minmax(0,1fr)_minmax(320px,0.9fr)]">
              <div className="grid gap-4">
                {loopSteps.map((step, index) => (
                  <article
                    key={step.step}
                    className="surface-card fade-up p-5 sm:p-6"
                    style={{ animationDelay: `${index * 70}ms` }}
                  >
                    <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                      <div>
                        <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-[var(--olive)]">
                          Step {step.step}
                        </p>
                        <h3 className="mt-2 font-heading text-2xl leading-none tracking-[-0.04em]">
                          {step.title}
                        </h3>
                      </div>
                      <span className="chip w-fit">loop study</span>
                    </div>
                    <p className="mt-4 max-w-3xl text-sm leading-7 text-[var(--text-soft)] sm:text-base">
                      {step.detail}
                    </p>
                  </article>
                ))}
              </div>

              <div className="grid gap-6">
                <article className="surface-card p-6 sm:p-8">
                  <p className="study-label">Reference pseudocode</p>
                  <pre className="code-block mt-5 overflow-x-auto">
                    <code>{loopSnippet}</code>
                  </pre>
                </article>

                <article className="surface-card p-6 sm:p-8">
                  <p className="study-label">Reading takeaway</p>
                  <div className="mt-4 space-y-4 text-sm leading-7 text-[var(--text-soft)]">
                    <p>
                      The model chooses
                      {" "}
                      <span className="text-[var(--text)]">what</span>
                      {" "}
                      to do next.
                    </p>
                    <p>
                      The harness decides
                      {" "}
                      <span className="text-[var(--text)]">how</span>
                      {" "}
                      that action is validated, observed, executed, and folded
                      back into context.
                    </p>
                    <p>
                      That separation is the main architectural lesson running
                      through the entire repo.
                    </p>
                  </div>
                </article>
              </div>
            </div>

            <article className="surface-card mt-6 p-6 sm:p-8">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <p className="study-label">Execution map</p>
                  <h3 className="mt-2 font-heading text-3xl leading-none tracking-[-0.04em] sm:text-4xl">
                    A readable model of the runtime path.
                  </h3>
                </div>
                <p className="max-w-xl text-sm leading-7 text-[var(--text-soft)]">
                  This is the section that most directly mimics the
                  explanation-first spirit of `ccunpacked.dev`: a visual map
                  that turns architecture into a walkable story.
                </p>
              </div>

              <div className="flow-grid mt-8">
                {flowNodes.map((node) => (
                  <article key={node.title} className="flow-card">
                    <p className="study-label">{node.title}</p>
                    <p className="mt-3 text-sm leading-7 text-[var(--text-soft)] sm:text-base">
                      {node.body}
                    </p>
                  </article>
                ))}
              </div>
            </article>
          </section>

          <section id="systems" className="section-shell px-5 py-8 sm:px-8 sm:py-10 lg:px-10">
            <SectionHeader
              index="03"
              title="Architecture Explorer"
              summary="README describes the project as a harness architecture spread across runtime subsystems. Read them less like folders and more like responsibility boundaries."
            />

            <div className="mt-10 grid gap-4 md:grid-cols-2 2xl:grid-cols-3">
              {subsystems.map((item, index) => (
                <article
                  key={item.name}
                  className="surface-card fade-up p-5 sm:p-6"
                  style={{
                    animationDelay: `${index * 55}ms`,
                    boxShadow: `inset 0 1px 0 rgba(255,255,255,0.04), 0 24px 60px rgba(0,0,0,0.18), 0 0 0 1px ${item.accent}22`,
                  }}
                >
                  <div
                    className="mb-5 h-1 w-16 rounded-full"
                    style={{ backgroundColor: item.accent }}
                  />
                  <p className="font-mono text-[12px] uppercase tracking-[0.24em] text-[var(--text-soft)]">
                    {item.name}
                  </p>
                  <h3 className="mt-3 font-heading text-2xl leading-none tracking-[-0.04em]">
                    {item.role}
                  </h3>
                  <p className="mt-4 text-sm leading-7 text-[var(--text-soft)] sm:text-base">
                    {item.detail}
                  </p>
                </article>
              ))}
            </div>

            <article className="surface-card mt-6 p-6 sm:p-8">
              <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
                <div>
                  <p className="study-label">Tool categories</p>
                  <h3 className="mt-2 font-heading text-3xl leading-none tracking-[-0.04em] sm:text-4xl">
                    The action surface is intentionally broad.
                  </h3>
                </div>
                <p className="max-w-xl text-sm leading-7 text-[var(--text-soft)]">
                  OpenHarness is useful to study because it does not stop at
                  text generation. It wires many execution families through one
                  permissioned interface.
                </p>
              </div>

              <div className="mt-8 grid gap-4 md:grid-cols-2">
                {toolFamilies.map((family) => (
                  <article key={family.label} className="surface-card px-5 py-5">
                    <div
                      className="mb-4 h-1 w-14 rounded-full"
                      style={{ backgroundColor: family.accent }}
                    />
                    <p className="font-heading text-2xl leading-none tracking-[-0.04em]">
                      {family.label}
                    </p>
                    <p className="mt-3 text-sm leading-7 text-[var(--text-soft)]">
                      {family.tools}
                    </p>
                  </article>
                ))}
              </div>
            </article>
          </section>

          <section id="tracks" className="section-shell px-5 py-8 sm:px-8 sm:py-10 lg:px-10">
            <SectionHeader
              index="04"
              title="Study Tracks"
              summary="A good study site should not just show features. It should suggest how to read the project depending on why you opened it."
            />

            <div className="mt-10 grid gap-5 xl:grid-cols-3">
              {tracks.map((track, index) => (
                <article
                  key={track.title}
                  className="surface-card fade-up p-6 sm:p-7"
                  style={{ animationDelay: `${index * 80}ms` }}
                >
                  <p className="study-label">{track.title}</p>
                  <p className="mt-4 font-heading text-3xl leading-tight tracking-[-0.04em]">
                    {track.focus}
                  </p>
                  <div className="mt-6 grid gap-3">
                    {track.bullets.map((bullet) => (
                      <div key={bullet} className="rounded-[20px] border border-white/8 bg-black/15 px-4 py-3 text-sm leading-7 text-[var(--text-soft)]">
                        {bullet}
                      </div>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </section>

          <section id="launch" className="section-shell px-5 py-8 sm:px-8 sm:py-10 lg:px-10">
            <SectionHeader
              index="05"
              title="Quick Start and Provider Surface"
              summary="The repo is intentionally easy to boot: one install command, one demo prompt, then provider switching through either flags or environment variables."
            />

            <div className="mt-10 grid gap-6 xl:grid-cols-[minmax(0,0.94fr)_minmax(360px,1.06fr)]">
              <div className="grid gap-6">
                <article className="surface-card p-6 sm:p-8">
                  <p className="study-label">Install</p>
                  <pre className="code-block mt-5 overflow-x-auto">
                    <code>{installCommand}</code>
                  </pre>
                </article>

                <article className="surface-card p-6 sm:p-8">
                  <p className="study-label">One-command demo</p>
                  <pre className="code-block mt-5 overflow-x-auto whitespace-pre-wrap">
                    <code>{demoCommand}</code>
                  </pre>
                </article>
              </div>

              <div className="grid gap-6">
                <article className="surface-card p-6 sm:p-8">
                  <p className="study-label">Setup sequence</p>
                  <div className="mt-5 grid gap-4">
                    {[
                      "Detect the OS and verify Python plus Node availability.",
                      "Install the Python package and optionally the React TUI dependencies.",
                      "Create the local OpenHarness config directory.",
                      "Launch with a provider profile or environment variables.",
                    ].map((step, index) => (
                      <div key={step} className="flex gap-4 rounded-[22px] border border-white/8 bg-black/15 px-4 py-4">
                        <span className="font-mono text-sm text-[var(--copper)]">
                          0{index + 1}
                        </span>
                        <p className="text-sm leading-7 text-[var(--text-soft)]">
                          {step}
                        </p>
                      </div>
                    ))}
                  </div>
                </article>

                <article className="surface-card p-6 sm:p-8">
                  <p className="study-label">Provider compatibility</p>
                  <div className="mt-5 grid gap-4">
                    {providers.map((provider) => (
                      <div key={provider.label} className="rounded-[22px] border border-white/8 bg-black/15 px-4 py-4">
                        <p className="font-heading text-2xl leading-none tracking-[-0.04em]">
                          {provider.label}
                        </p>
                        <p className="mt-3 text-sm leading-7 text-[var(--text-soft)]">
                          {provider.detail}
                        </p>
                      </div>
                    ))}
                  </div>
                </article>
              </div>
            </div>
          </section>

          <section id="signals" className="section-shell px-5 py-8 sm:px-8 sm:py-10 lg:px-10">
            <SectionHeader
              index="06"
              title="Evidence and Takeaways"
              summary="The strongest signal in the repository is not just breadth. It is the combination of breadth, test scaffolding, extension hooks, and a readable mental model."
            />

            <div className="mt-10 grid gap-6 lg:grid-cols-[minmax(0,1.02fr)_minmax(320px,0.98fr)]">
              <div className="grid gap-4 sm:grid-cols-2">
                {evidenceCards.map((card, index) => (
                  <article
                    key={card.label}
                    className="surface-card fade-up p-6"
                    style={{ animationDelay: `${index * 70}ms` }}
                  >
                    <p className="font-heading text-4xl tracking-[-0.05em]">
                      {card.value}
                    </p>
                    <p className="mt-3 font-mono text-xs uppercase tracking-[0.24em] text-[var(--text-soft)]">
                      {card.label}
                    </p>
                    <p className="mt-4 text-sm leading-7 text-[var(--text-soft)]">
                      {card.note}
                    </p>
                  </article>
                ))}
              </div>

              <div className="grid gap-6">
                <article className="surface-card p-6 sm:p-8">
                  <p className="study-label">Three closing reads</p>
                  <div className="mt-5 space-y-4 text-sm leading-7 text-[var(--text-soft)] sm:text-base">
                    <p>
                      OpenHarness is most interesting when read as a
                      decomposed agent runtime, not just as another CLI tool.
                    </p>
                    <p>
                      Its biggest lesson is that serious agent behavior emerges
                      from many small operational decisions: schemas,
                      permissions, prompts, hooks, lifecycle management, and
                      user-facing affordances.
                    </p>
                    <p>
                      That makes it a strong study target for anyone comparing
                      open harness designs or planning a runtime of their own.
                    </p>
                  </div>
                </article>

                <article className="surface-card p-6 sm:p-8">
                  <p className="study-label">Source notes</p>
                  <div className="mt-5 flex flex-wrap gap-3">
                    <a
                      className="anchor-link"
                      href="https://github.com/HKUDS/OpenHarness"
                      target="_blank"
                      rel="noreferrer"
                    >
                      HKUDS/OpenHarness
                    </a>
                    <a
                      className="anchor-link"
                      href="https://github.com/HKUDS/OpenHarness/blob/main/README.md"
                      target="_blank"
                      rel="noreferrer"
                    >
                      README
                    </a>
                    <a
                      className="anchor-link"
                      href="https://ccunpacked.dev"
                      target="_blank"
                      rel="noreferrer"
                    >
                      ccunpacked.dev
                    </a>
                  </div>
                  <p className="mt-5 text-sm leading-7 text-[var(--text-soft)]">
                    This page is a design-inspired study aid, not an official
                    OpenHarness microsite.
                  </p>
                </article>
              </div>
            </div>
          </section>
        </div>

        <aside className="section-shell h-fit px-5 py-6 sm:px-6 xl:sticky xl:top-6">
          <p className="study-label">Study map</p>
          <nav className="mt-5 grid gap-3">
            {studyMap.map((item) => (
              <a key={item.id} className="anchor-link" href={`#${item.id}`}>
                <span className="font-mono text-[11px] uppercase tracking-[0.24em] text-[var(--teal)]">
                  {item.index}
                </span>
                <span className="font-heading text-xl leading-none tracking-[-0.03em]">
                  {item.label}
                </span>
              </a>
            ))}
          </nav>

          <div className="mt-8 border-t border-white/10 pt-6">
            <p className="study-label">Fast facts</p>
            <div className="mt-4 grid gap-3">
              {[
                "Python >= 3.10",
                "Node.js >= 18 for the TUI",
                "Text / JSON / stream-json output modes",
                "Default / Auto / Plan permission modes",
              ].map((item) => (
                <div key={item} className="rounded-[18px] border border-white/8 bg-black/15 px-4 py-3 text-sm leading-7 text-[var(--text-soft)]">
                  {item}
                </div>
              ))}
            </div>
          </div>
        </aside>
      </div>

      <footer className="px-2 pb-8 pt-10 text-center sm:px-0">
        <p className="study-label">OpenHarness Study</p>
        <p className="mt-3 font-heading text-2xl tracking-[-0.04em]">
          A design-led reading experience for an open agent harness.
        </p>
        <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-[var(--text-soft)]">
          Built from the public OpenHarness repository and shaped with the
          pacing and presentation cues of `ccunpacked.dev`.
        </p>
      </footer>
    </main>
  );
}
