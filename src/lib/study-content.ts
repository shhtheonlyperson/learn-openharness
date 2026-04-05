import type { Locale } from "@/lib/locale";

type StudyContent = {
  meta: {
    title: string;
    description: string;
    socialDescription: string;
  };
  sectionLabel: string;
  studyMap: Array<{
    id: string;
    index: string;
    label: string;
  }>;
  hero: {
    badges: string[];
    eyebrow: string;
    title: string;
    descriptionBeforeCode: string;
    descriptionAfterCode: string;
    primaryCta: string;
    repoCta: string;
    referenceCta: string;
    stats: Array<{
      value: string;
      label: string;
      note: string;
    }>;
    matterLabel: string;
    matterTitle: string;
    matterBody: string;
    lensLabel: string;
    lensItems: string[];
    releaseLabel: string;
    releaseBodyBefore: string;
    releaseDate: string;
    releaseBodyAfter: string;
  };
  preferences: {
    title: string;
    themeLabel: string;
    localeLabel: string;
    options: {
      system: string;
      light: string;
      dark: string;
      auto: string;
      en: string;
      zh_TW: string;
    };
  };
  thesis: {
    index: string;
    title: string;
    summary: string;
    coreLabel: string;
    coreTitle: string;
    coreCards: Array<{
      title: string;
      text: string;
    }>;
    equationLabel: string;
    equationBody: string[];
    equation: string;
    postureLabel: string;
    postureChips: string[];
    postureBody: string;
  };
  loop: {
    index: string;
    title: string;
    summary: string;
    stepLabel: string;
    stepChip: string;
    steps: Array<{
      step: string;
      title: string;
      detail: string;
    }>;
    codeLabel: string;
    takeawayLabel: string;
    takeawayBody: string[];
    mapLabel: string;
    mapTitle: string;
    mapBody: string;
    flowNodes: Array<{
      title: string;
      body: string;
    }>;
  };
  systems: {
    index: string;
    title: string;
    summary: string;
    subsystems: Array<{
      name: string;
      role: string;
      detail: string;
    }>;
    toolFamiliesLabel: string;
    toolFamiliesTitle: string;
    toolFamiliesBody: string;
    toolFamilies: Array<{
      label: string;
      tools: string;
    }>;
  };
  tracks: {
    index: string;
    title: string;
    summary: string;
    items: Array<{
      title: string;
      focus: string;
      bullets: string[];
    }>;
  };
  launch: {
    index: string;
    title: string;
    summary: string;
    installLabel: string;
    demoLabel: string;
    sequenceLabel: string;
    sequence: string[];
    providersLabel: string;
    providers: Array<{
      label: string;
      detail: string;
    }>;
  };
  signals: {
    index: string;
    title: string;
    summary: string;
    cards: Array<{
      value: string;
      label: string;
      note: string;
    }>;
    readsLabel: string;
    reads: string[];
    sourcesLabel: string;
    sourceRepo: string;
    sourceReadme: string;
    sourceReference: string;
    note: string;
  };
  aside: {
    mapLabel: string;
    factsLabel: string;
    facts: string[];
  };
  footer: {
    label: string;
    title: string;
    body: string;
  };
  shared: {
    installCommand: string;
    demoCommand: string;
    loopSnippet: string;
  };
};

const shared = {
  installCommand:
    "curl -fsSL https://raw.githubusercontent.com/HKUDS/OpenHarness/main/scripts/install.sh | bash",
  demoCommand:
    'ANTHROPIC_API_KEY=your_key uv run oh -p "Inspect this repository and list the top 3 refactors"',
  loopSnippet: `while True:
    response = await api.stream(messages, tools)

    if response.stop_reason != "tool_use":
        break

    for tool_call in response.tool_uses:
        result = await harness.execute_tool(tool_call)

    messages.append(tool_results)`,
};

const contentByLocale: Record<Locale, StudyContent> = {
  en: {
    meta: {
      title: "OpenHarness Study",
      description:
        "A study website for HKUDS/OpenHarness, designed as a long-form architecture walkthrough inspired by ccunpacked.dev.",
      socialDescription:
        "A long-form study website that maps the OpenHarness runtime, loop, tools, permissions, memory, and coordination model.",
    },
    sectionLabel: "Study section",
    studyMap: [
      { id: "thesis", index: "01", label: "Harness Thesis" },
      { id: "loop", index: "02", label: "Agent Loop" },
      { id: "systems", index: "03", label: "Architecture Explorer" },
      { id: "tracks", index: "04", label: "Study Tracks" },
      { id: "launch", index: "05", label: "Quick Start" },
      { id: "signals", index: "06", label: "Evidence and Takeaways" },
    ],
    hero: {
      badges: [
        "OpenHarness study website",
        "Inspired by ccunpacked.dev",
        "Analysis date: 2026-04-05",
      ],
      eyebrow: "Open agent harness, mapped as a reading experience",
      title: "OpenHarness, unpacked for people building agent systems.",
      descriptionBeforeCode: "A long-form study page that reframes the",
      descriptionAfterCode:
        "runtime as a sequence of decisions: what the model decides, what the harness executes, and where safety, memory, and coordination sit in between.",
      primaryCta: "Start exploring",
      repoCta: "View repository",
      referenceCta: "Reference site",
      stats: [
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
      ],
      matterLabel: "Why this repo matters",
      matterTitle: "The model is the agent. The code is the harness.",
      matterBody:
        "OpenHarness turns that sentence into infrastructure: tool-use, skill loading, memory, plugins, permissions, tasks, and multi-agent coordination wrapped around a single reasoning loop.",
      lensLabel: "Study lens",
      lensItems: [
        "Hands: tools, tasks, shell, file edits, and MCP access.",
        "Eyes: observability through hooks, testing, and streaming.",
        "Memory: session resume, persistent knowledge, and prompt assembly.",
        "Boundaries: permission modes, path rules, and denied commands.",
      ],
      releaseLabel: "Release signal",
      releaseBodyBefore: "README notes the initial open-source release as",
      releaseDate: "2026-04-01 / v0.1.0",
      releaseBodyAfter: ".",
    },
    preferences: {
      title: "View settings",
      themeLabel: "Theme",
      localeLabel: "Locale",
      options: {
        system: "Auto",
        light: "Light",
        dark: "Dark",
        auto: "Browser",
        en: "EN",
        zh_TW: "繁中",
      },
    },
    thesis: {
      index: "01",
      title: "The Harness Thesis",
      summary:
        "OpenHarness presents the harness not as UI sugar around a model, but as the operational layer that gives an LLM tools, observation, memory, and enforceable boundaries.",
      coreLabel: "Core framing",
      coreTitle:
        "OpenHarness is positioned as lightweight agent infrastructure for researchers, builders, and the wider open-agent community.",
      coreCards: [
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
      ],
      equationLabel: "Harness equation",
      equationBody: [
        "The repository explains the harness as everything wrapped around the model so an agent can act safely in the world.",
        "Intelligence lives in the model. Execution discipline lives in the runtime.",
      ],
      equation: "tools + knowledge + observation + action + permissions",
      postureLabel: "Open source posture",
      postureChips: [
        "MIT licensed",
        "Anthropic-style skills compatibility",
        "Claude-style plugins compatibility",
        "React/Ink terminal UI",
      ],
      postureBody:
        "This is what makes the project a good study subject: it is opinionated enough to feel real, yet transparent enough to read as architecture rather than product marketing.",
    },
    loop: {
      index: "02",
      title: "The Agent Loop",
      summary:
        "The heart of the repo is not a one-shot completion call. It is a repeated cycle of streaming, deciding, gating, executing, returning evidence, and asking again.",
      stepLabel: "Step",
      stepChip: "loop study",
      steps: [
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
      ],
      codeLabel: "Reference pseudocode",
      takeawayLabel: "Reading takeaway",
      takeawayBody: [
        "The model chooses what to do next.",
        "The harness decides how that action is validated, observed, executed, and folded back into context.",
        "That separation is the main architectural lesson running through the entire repo.",
      ],
      mapLabel: "Execution map",
      mapTitle: "A readable model of the runtime path.",
      mapBody:
        "This is the section that most directly mimics the explanation-first spirit of ccunpacked.dev: a visual map that turns architecture into a walkable story.",
      flowNodes: [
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
      ],
    },
    systems: {
      index: "03",
      title: "Architecture Explorer",
      summary:
        "README describes the project as a harness architecture spread across runtime subsystems. Read them less like folders and more like responsibility boundaries.",
      subsystems: [
        {
          name: "engine/",
          role: "Loop runtime",
          detail:
            "Streams responses, detects tool_use, and keeps the execution cycle composable.",
        },
        {
          name: "tools/",
          role: "Action surface",
          detail:
            "Forty-three plus tools cover file work, shell access, search, web fetch, MCP, and task orchestration.",
        },
        {
          name: "skills/",
          role: "On-demand knowledge",
          detail:
            "Markdown skills load only when needed so the harness can stay lightweight until specialization is required.",
        },
        {
          name: "plugins/",
          role: "Extension layer",
          detail:
            "Commands, hooks, agents, and MCP servers keep Claude-style extensions portable.",
        },
        {
          name: "permissions/",
          role: "Safety fence",
          detail:
            "Modes, path rules, and denied commands form the guardrails between intent and execution.",
        },
        {
          name: "hooks/",
          role: "Lifecycle intercepts",
          detail:
            "PreToolUse and PostToolUse events let the runtime observe or shape behavior around execution.",
        },
        {
          name: "memory/",
          role: "Cross-session recall",
          detail:
            "Persistent memory and session resume preserve working context across interactions.",
        },
        {
          name: "tasks/",
          role: "Background work",
          detail:
            "Task lifecycle primitives keep long-running or delegated work visible and queryable.",
        },
        {
          name: "coordinator/",
          role: "Multi-agent control",
          detail:
            "Subagent spawning and team coordination make the harness more than a single loop.",
        },
        {
          name: "ui/",
          role: "Terminal experience",
          detail:
            "The React/Ink TUI gives the system a conversational shell with permission dialogs and command picking.",
        },
      ],
      toolFamiliesLabel: "Tool categories",
      toolFamiliesTitle: "The action surface is intentionally broad.",
      toolFamiliesBody:
        "OpenHarness is useful to study because it does not stop at text generation. It wires many execution families through one permissioned interface.",
      toolFamilies: [
        {
          label: "File I/O",
          tools: "Bash, Read, Write, Edit, Glob, Grep",
        },
        {
          label: "Search",
          tools: "WebFetch, WebSearch, ToolSearch, LSP",
        },
        {
          label: "Agents and Tasks",
          tools: "Agent, SendMessage, TeamCreate, TaskCreate, TaskList, TaskStop",
        },
        {
          label: "MCP and Modes",
          tools: "MCPTool, ListMcpResources, ReadMcpResource, EnterPlanMode, Worktree",
        },
      ],
    },
    tracks: {
      index: "04",
      title: "Study Tracks",
      summary:
        "A good study site should not just show features. It should suggest how to read the project depending on why you opened it.",
      items: [
        {
          title: "For researchers",
          focus:
            "Study how a practical agent harness separates model intelligence from operational scaffolding.",
          bullets: [
            "Trace where the model decides what to do.",
            "Trace where the harness decides how it is allowed to do it.",
            "Compare loop control against other agent runtimes.",
          ],
        },
        {
          title: "For builders",
          focus:
            "Use OpenHarness as a blueprint for tools, skills, plugins, and permissioned execution.",
          bullets: [
            "Lift the tool contract pattern and JSON schema design.",
            "Borrow the CLAUDE-style skill and plugin portability story.",
            "Prototype task and subagent workflows without building everything from zero.",
          ],
        },
        {
          title: "For operators",
          focus:
            "Treat it as an inspectable local runtime that can be scripted, resumed, and tested.",
          bullets: [
            "Run headless with text, JSON, or stream-json outputs.",
            "Swap providers through environment variables or CLI flags.",
            "Lean on tests and permission modes before widening trust.",
          ],
        },
      ],
    },
    launch: {
      index: "05",
      title: "Quick Start and Provider Surface",
      summary:
        "The repo is intentionally easy to boot: one install command, one demo prompt, then provider switching through either flags or environment variables.",
      installLabel: "Install",
      demoLabel: "One-command demo",
      sequenceLabel: "Setup sequence",
      sequence: [
        "Detect the OS and verify Python plus Node availability.",
        "Install the Python package and optionally the React TUI dependencies.",
        "Create the local OpenHarness config directory.",
        "Launch with a provider profile or environment variables.",
      ],
      providersLabel: "Provider compatibility",
      providers: [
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
      ],
    },
    signals: {
      index: "06",
      title: "Evidence and Takeaways",
      summary:
        "The strongest signal in the repository is not just breadth. It is the combination of breadth, test scaffolding, extension hooks, and a readable mental model.",
      cards: [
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
      ],
      readsLabel: "Three closing reads",
      reads: [
        "OpenHarness is most interesting when read as a decomposed agent runtime, not just as another CLI tool.",
        "Its biggest lesson is that serious agent behavior emerges from many small operational decisions: schemas, permissions, prompts, hooks, lifecycle management, and user-facing affordances.",
        "That makes it a strong study target for anyone comparing open harness designs or planning a runtime of their own.",
      ],
      sourcesLabel: "Source notes",
      sourceRepo: "HKUDS/OpenHarness",
      sourceReadme: "README",
      sourceReference: "ccunpacked.dev",
      note: "This page is a design-inspired study aid, not an official OpenHarness microsite.",
    },
    aside: {
      mapLabel: "Study map",
      factsLabel: "Fast facts",
      facts: [
        "Python >= 3.10",
        "Node.js >= 18 for the TUI",
        "Text / JSON / stream-json output modes",
        "Default / Auto / Plan permission modes",
      ],
    },
    footer: {
      label: "OpenHarness Study",
      title: "A design-led reading experience for an open agent harness.",
      body:
        "Built from the public OpenHarness repository and shaped with the pacing and presentation cues of ccunpacked.dev.",
    },
    shared,
  },
  zh_TW: {
    meta: {
      title: "OpenHarness 研究站",
      description:
        "以 HKUDS/OpenHarness 為主題的 study website，用長卷式架構導覽重新整理這個 open agent harness，視覺節奏參考 ccunpacked.dev。",
      socialDescription:
        "一個以 OpenHarness 為核心的長卷研究站，聚焦 agent loop、tools、permissions、memory 與 multi-agent coordination。",
    },
    sectionLabel: "研究段落",
    studyMap: [
      { id: "thesis", index: "01", label: "Harness 命題" },
      { id: "loop", index: "02", label: "Agent 迴圈" },
      { id: "systems", index: "03", label: "架構導覽" },
      { id: "tracks", index: "04", label: "研究路徑" },
      { id: "launch", index: "05", label: "快速上手" },
      { id: "signals", index: "06", label: "證據與結論" },
    ],
    hero: {
      badges: [
        "OpenHarness 研究站",
        "視覺節奏參考 ccunpacked.dev",
        "分析日期：2026-04-05",
      ],
      eyebrow: "把 open agent harness 轉成可閱讀的研究現場",
      title: "OpenHarness，拆給正在構建 agent systems 的人看。",
      descriptionBeforeCode: "這是一個長卷 study page，把",
      descriptionAfterCode:
        "runtime 拆成一連串決策：模型決定什麼、harness 執行什麼，以及 safety、memory、coordination 各自落在哪裡。",
      primaryCta: "開始探索",
      repoCta: "查看 repository",
      referenceCta: "參考網站",
      stats: [
        {
          value: "43+",
          label: "工具",
          note: "涵蓋 file I/O、shell、search、web、MCP 與 task control",
        },
        {
          value: "54",
          label: "指令",
          note: "提供規劃、resume、auth、plugins 等 slash command 介面",
        },
        {
          value: "114",
          label: "通過測試",
          note: "包含 unit、integration、E2E、真實 skills 與 UI coverage",
        },
        {
          value: "3",
          label: "API 格式",
          note: "Anthropic、OpenAI-compatible、GitHub Copilot",
        },
      ],
      matterLabel: "為什麼值得研究",
      matterTitle: "模型是 agent。程式碼是 harness。",
      matterBody:
        "OpenHarness 把這句話變成實際基礎設施：tool-use、skill loading、memory、plugins、permissions、tasks，以及包在單一 reasoning loop 外層的 multi-agent coordination。",
      lensLabel: "研究視角",
      lensItems: [
        "Hands：tools、tasks、shell、file edits、MCP access。",
        "Eyes：透過 hooks、testing、streaming 建立可觀察性。",
        "Memory：session resume、persistent knowledge、prompt assembly。",
        "Boundaries：permission modes、path rules、denied commands。",
      ],
      releaseLabel: "版本訊號",
      releaseBodyBefore: "README 把首次開源版本標成",
      releaseDate: "2026-04-01 / v0.1.0",
      releaseBodyAfter: "。",
    },
    preferences: {
      title: "顯示偏好",
      themeLabel: "主題",
      localeLabel: "語言",
      options: {
        system: "跟隨系統",
        light: "淺色",
        dark: "深色",
        auto: "跟隨瀏覽器",
        en: "EN",
        zh_TW: "繁中",
      },
    },
    thesis: {
      index: "01",
      title: "Harness 命題",
      summary:
        "OpenHarness 把 harness 定義成模型之外真正負責運作的那一層，不只是 UI 包裝，而是讓 LLM 擁有 tools、observation、memory 與可執行邊界的操作系統。",
      coreLabel: "核心 framing",
      coreTitle:
        "OpenHarness 把自己定位成面向研究者、開發者與 open-agent 社群的輕量 agent infrastructure。",
      coreCards: [
        {
          title: "理解",
          text: "拆解一個接近 production 心態的 agent runtime 是如何由多個簡單部件拼起來的。",
        },
        {
          title: "實驗",
          text: "切換 providers、擴充 tools，或嘗試新的 coordination patterns，同時保留對 runtime 的可見性。",
        },
        {
          title: "延伸",
          text: "在不丟掉既有習慣的前提下，加入 custom plugins、custom skills、custom tools。",
        },
        {
          title: "操作",
          text: "可以在 TUI 中互動，也可以用 text、JSON、stream-json 模式把它當腳本 runtime。",
        },
      ],
      equationLabel: "Harness 方程式",
      equationBody: [
        "這個 repository 把 harness 說成包在模型外層的整套基礎設施，讓 agent 能安全地觸碰世界。",
        "智慧留在模型裡，執行紀律落在 runtime 裡。",
      ],
      equation: "tools + knowledge + observation + action + permissions",
      postureLabel: "開源姿態",
      postureChips: [
        "MIT 授權",
        "相容 Anthropics-style skills",
        "相容 Claude-style plugins",
        "React/Ink terminal UI",
      ],
      postureBody:
        "這正是它適合被研究的原因：它夠具體、夠像真的 agent runtime，但又保留足夠透明度，讓你能把它當架構來讀，而不是只當產品頁來看。",
    },
    loop: {
      index: "02",
      title: "Agent 迴圈",
      summary:
        "這個 repo 的核心不是一次性的 completion call，而是一個反覆運作的循環：streaming、判斷、gating、執行、回傳證據，再次提問。",
      stepLabel: "步驟",
      stepChip: "loop 研究",
      steps: [
        {
          step: "01",
          title: "Prompt 進入 harness",
          detail:
            "使用者請求從 CLI 或 React/Ink terminal UI 進來，runtime 設定與 session context 會先一步就位。",
        },
        {
          step: "02",
          title: "Context 被組裝",
          detail:
            "Prompts、CLAUDE-style docs、已載入的 skills、config layers 與 memory 會被拼成模型真正看到的 bundle。",
        },
        {
          step: "03",
          title: "開始 streaming response",
          detail:
            "provider client 會串流 token 與 tool intent，而不是等到最後一次回完整塊內容。",
        },
        {
          step: "04",
          title: "Permissions 與 hooks 介入",
          detail:
            "每一次 tool call 都會先通過 permission mode、path rules、denied commands 與 lifecycle hooks。",
        },
        {
          step: "05",
          title: "觸碰外部世界",
          detail:
            "Files、shell、web、MCP servers、tasks、subagents 都位在同一條 harness boundary 後面。",
        },
        {
          step: "06",
          title: "結果回到模型",
          detail:
            "tool outputs 被追加回去，模型重新依據新證據推理，接著繼續循環或停止。",
        },
      ],
      codeLabel: "參考 pseudocode",
      takeawayLabel: "閱讀結論",
      takeawayBody: [
        "模型負責決定下一步要做什麼。",
        "Harness 負責決定那個動作要如何被驗證、觀察、執行，再折回 context。",
        "這種分工，是整個 repo 最值得學的架構觀點。",
      ],
      mapLabel: "執行地圖",
      mapTitle: "把 runtime path 讀成一條清楚的故事線。",
      mapBody:
        "這個區塊最直接呼應 ccunpacked.dev 的長處：先把系統畫成可閱讀的敘事，再讓人回頭理解架構。",
      flowNodes: [
        {
          title: "使用者請求",
          body: "請求從 CLI 或 terminal UI 進來，runtime config 已經預先附著。",
        },
        {
          title: "Prompt 組裝",
          body: "system prompt、CLAUDE-style docs、skills、memory、settings 被合併。",
        },
        {
          title: "Provider stream",
          body: "後端串流文字與 tool intents，而不是等待單一最終回應。",
        },
        {
          title: "權限閘門",
          body: "modes、path rules、denied commands 決定哪些動作可以真的被執行。",
        },
        {
          title: "Tool runtime",
          body: "Files、shell、web、MCP、tasks、subagents 都經過同一套契約。",
        },
        {
          title: "觀察後的結果",
          body: "hooks 觸發，結果回到模型，然後繼續下一輪或結束。",
        },
      ],
    },
    systems: {
      index: "03",
      title: "架構導覽",
      summary:
        "README 把專案拆成一組 runtime subsystems。與其把它們當資料夾名稱，不如把它們讀成責任邊界。",
      subsystems: [
        {
          name: "engine/",
          role: "Loop runtime",
          detail: "負責 streaming responses、偵測 tool_use，並讓整個 execution cycle 可組合。",
        },
        {
          name: "tools/",
          role: "Action surface",
          detail:
            "四十多個工具覆蓋 file work、shell、search、web fetch、MCP、task orchestration。",
        },
        {
          name: "skills/",
          role: "On-demand knowledge",
          detail:
            "Markdown skills 只在需要時載入，讓 harness 在沒有專門知識需求時保持輕量。",
        },
        {
          name: "plugins/",
          role: "Extension layer",
          detail:
            "Commands、hooks、agents、MCP servers 讓 Claude-style extensions 具有可攜性。",
        },
        {
          name: "permissions/",
          role: "Safety fence",
          detail: "Modes、path rules、denied commands 形成 intent 與 execution 之間的護欄。",
        },
        {
          name: "hooks/",
          role: "Lifecycle intercepts",
          detail:
            "PreToolUse 與 PostToolUse 事件讓 runtime 能在執行前後觀察與調整行為。",
        },
        {
          name: "memory/",
          role: "Cross-session recall",
          detail: "Persistent memory 與 session resume 讓工作上下文能跨互動延續。",
        },
        {
          name: "tasks/",
          role: "Background work",
          detail: "Task lifecycle primitives 讓長時間或委派工作保持可見與可查詢。",
        },
        {
          name: "coordinator/",
          role: "Multi-agent control",
          detail: "Subagent spawning 與 team coordination 讓它不只是單一 loop。",
        },
        {
          name: "ui/",
          role: "Terminal experience",
          detail: "React/Ink TUI 提供對話式 shell、permission dialogs 與 command picking。",
        },
      ],
      toolFamiliesLabel: "工具分類",
      toolFamiliesTitle: "這個 action surface 是刻意做得很廣的。",
      toolFamiliesBody:
        "OpenHarness 值得研究的一點，在於它沒有停在文字生成，而是把多種 execution families 都接到同一個 permissioned interface 後面。",
      toolFamilies: [
        {
          label: "File I/O",
          tools: "Bash, Read, Write, Edit, Glob, Grep",
        },
        {
          label: "Search",
          tools: "WebFetch, WebSearch, ToolSearch, LSP",
        },
        {
          label: "Agents 與 Tasks",
          tools: "Agent, SendMessage, TeamCreate, TaskCreate, TaskList, TaskStop",
        },
        {
          label: "MCP 與 Modes",
          tools: "MCPTool, ListMcpResources, ReadMcpResource, EnterPlanMode, Worktree",
        },
      ],
    },
    tracks: {
      index: "04",
      title: "研究路徑",
      summary:
        "好的 study site 不應只展示功能，還要告訴你依照不同目的，應該怎麼讀這個 repo。",
      items: [
        {
          title: "給研究者",
          focus: "研究一個實用 agent harness 如何把模型智慧與操作層清楚分離。",
          bullets: [
            "追模型在哪裡決定下一步。",
            "追 harness 在哪裡決定允許與不允許。",
            "拿它和其他 agent runtimes 的 loop control 做比較。",
          ],
        },
        {
          title: "給開發者",
          focus: "把 OpenHarness 當成 tools、skills、plugins、permissioned execution 的藍圖。",
          bullets: [
            "抽走 tool contract 與 JSON schema 設計模式。",
            "借用 CLAUDE-style skill / plugin 的可攜故事。",
            "在不從零開始的情況下試作 task 與 subagent workflows。",
          ],
        },
        {
          title: "給操作者",
          focus: "把它當成一個可檢查、可腳本化、可 resume、可測試的本地 runtime。",
          bullets: [
            "用 text、JSON、stream-json 跑 headless 模式。",
            "透過 flags 或環境變數切換 providers。",
            "在放大信任前先依賴 tests 與 permission modes。",
          ],
        },
      ],
    },
    launch: {
      index: "05",
      title: "快速上手與 Provider Surface",
      summary:
        "這個 repo 刻意把啟動門檻做低：一條安裝指令、一條 demo prompt，接著就能用 flags 或環境變數切換 providers。",
      installLabel: "安裝",
      demoLabel: "單指令 demo",
      sequenceLabel: "設定流程",
      sequence: [
        "先偵測 OS，並確認 Python 與 Node 的可用性。",
        "安裝 Python package，必要時一併安裝 React TUI 依賴。",
        "建立本地 OpenHarness 設定目錄。",
        "透過 provider profile 或環境變數啟動。",
      ],
      providersLabel: "Provider 相容性",
      providers: [
        {
          label: "Anthropic 格式",
          detail:
            "預設走 Claude 導向的路徑，也支援 Moonshot、Vertex-style、Bedrock-style 等 Anthropic-compatible gateways。",
        },
        {
          label: "OpenAI-compatible",
          detail:
            "可對接 OpenAI、DashScope、DeepSeek、GitHub Models、SiliconFlow、Groq、Ollama 等 `/v1/chat/completions` 介面。",
        },
        {
          label: "GitHub Copilot",
          detail:
            "透過 GitHub OAuth device flow 管理 session auth，不需要直接準備 API key。",
        },
      ],
    },
    signals: {
      index: "06",
      title: "證據與結論",
      summary:
        "這個 repository 最有力的訊號，不只是功能面很廣，而是廣度、測試腳手架、extension hooks 與可閱讀的心智模型同時存在。",
      cards: [
        {
          value: "6",
          label: "CLI flags E2E",
          note: "用真實模型覆蓋 command-line 行為與 options。",
        },
        {
          value: "9",
          label: "Harness E2E",
          note: "明確覆蓋 retry、skills、permissions、parallel execution。",
        },
        {
          value: "7",
          label: "TUI suites",
          note: "涵蓋 welcome flow、conversation、status、commands、shortcuts、permission interactions。",
        },
        {
          value: "12",
          label: "Real extensions",
          note: "以真實外部 packages 驗證 skills 與 plugin compatibility。",
        },
      ],
      readsLabel: "三個收尾觀察",
      reads: [
        "OpenHarness 最值得看的地方，是它作為一個被拆解開來的 agent runtime，而不是另一個 CLI 工具。",
        "它最大的啟發是：嚴肅的 agent 行為，其實來自很多小型操作決策的累積，像是 schemas、permissions、prompts、hooks、lifecycle management 與 user-facing affordances。",
        "這使它非常適合給正在比較 open harness designs，或打算自己做 runtime 的人當研究樣本。",
      ],
      sourcesLabel: "來源說明",
      sourceRepo: "HKUDS/OpenHarness",
      sourceReadme: "README",
      sourceReference: "ccunpacked.dev",
      note: "這個頁面是設計導向的 study aid，不是 OpenHarness 官方 microsite。",
    },
    aside: {
      mapLabel: "導覽索引",
      factsLabel: "快速資訊",
      facts: [
        "Python >= 3.10",
        "TUI 需要 Node.js >= 18",
        "支援 text / JSON / stream-json 輸出",
        "具備 Default / Auto / Plan 權限模式",
      ],
    },
    footer: {
      label: "OpenHarness 研究站",
      title: "一個以設計驅動的 open agent harness 閱讀體驗。",
      body:
        "內容取材自公開的 OpenHarness repository，呈現節奏則借鏡 ccunpacked.dev 的敘事方式。",
    },
    shared,
  },
};

export function getStudyContent(locale: Locale): StudyContent {
  return contentByLocale[locale];
}
