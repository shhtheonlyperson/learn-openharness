import { cookies, headers } from "next/headers";
import { PreferenceControls } from "@/components/preference-controls";
import { getStudyContent } from "@/lib/study-content";
import {
  getLocalePreference,
  getThemePreference,
  resolveLocalePreference,
  LOCALE_COOKIE_NAME,
  THEME_COOKIE_NAME,
} from "@/lib/preferences";

function SectionHeader({
  index,
  title,
  summary,
  sectionLabel,
}: {
  index: string;
  title: string;
  summary: string;
  sectionLabel: string;
}) {
  return (
    <div className="grid gap-5 lg:grid-cols-[92px_minmax(0,1fr)] lg:items-start">
      <div className="number-badge w-fit">{index}</div>
      <div className="space-y-3">
        <p className="study-label">{sectionLabel}</p>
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

export default async function Home() {
  const requestHeaders = await headers();
  const cookieStore = await cookies();
  const localePreference = getLocalePreference(
    cookieStore.get(LOCALE_COOKIE_NAME)?.value,
  );
  const themePreference = getThemePreference(
    cookieStore.get(THEME_COOKIE_NAME)?.value,
  );
  const locale = resolveLocalePreference(
    localePreference,
    requestHeaders.get("accept-language"),
  );
  const content = getStudyContent(locale);

  return (
    <main className="mx-auto w-full max-w-[1600px] px-4 py-4 sm:px-6 sm:py-6 lg:px-10">
      <div className="grid gap-8 xl:grid-cols-[minmax(0,1fr)_290px]">
        <div className="space-y-10">
          <section className="section-shell overflow-hidden px-5 py-8 sm:px-8 sm:py-10 lg:px-10 lg:py-12">
            <div className="mb-5 flex justify-end lg:absolute lg:right-10 lg:top-8 lg:z-20 lg:mb-0">
              <PreferenceControls
                labels={content.preferences}
                initialThemePreference={themePreference}
                initialLocalePreference={localePreference}
              />
            </div>

            <div className="grid gap-8 lg:grid-cols-[minmax(0,1.18fr)_minmax(280px,0.82fr)]">
              <div className="space-y-8">
                <div className="flex flex-wrap items-center gap-3">
                  {content.hero.badges.map((badge) => (
                    <span key={badge} className="chip">
                      {badge}
                    </span>
                  ))}
                </div>

                <div className="space-y-5">
                  <p className="study-label">{content.hero.eyebrow}</p>
                  <h1 className="font-heading max-w-5xl text-5xl leading-[0.9] tracking-[-0.06em] text-balance sm:text-6xl lg:text-7xl xl:text-[6.4rem]">
                    {content.hero.title}
                  </h1>
                  <p className="max-w-3xl text-lg leading-8 text-[var(--text-soft)] sm:text-xl sm:leading-9">
                    {content.hero.descriptionBeforeCode}
                    {" "}
                    <code className="font-mono text-sm text-[var(--accent)]">oh</code>
                    {" "}
                    {content.hero.descriptionAfterCode}
                  </p>
                </div>

                <div className="flex flex-wrap gap-4">
                  <a className="button-primary" href="#thesis">
                    {content.hero.primaryCta}
                  </a>
                  <a
                    className="button-secondary"
                    href="https://github.com/HKUDS/OpenHarness"
                    target="_blank"
                    rel="noreferrer"
                  >
                    {content.hero.repoCta}
                  </a>
                  <a
                    className="button-secondary"
                    href="https://ccunpacked.dev"
                    target="_blank"
                    rel="noreferrer"
                  >
                    {content.hero.referenceCta}
                  </a>
                </div>

                <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                  {content.hero.stats.map((stat, index) => (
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
                  <p className="study-label">{content.hero.matterLabel}</p>
                  <p className="font-heading text-3xl leading-none tracking-[-0.05em]">
                    {content.hero.matterTitle}
                  </p>
                  <p className="text-base leading-8 text-[var(--text-soft)]">
                    {content.hero.matterBody}
                  </p>
                </div>

                <div className="space-y-3">
                  <p className="study-label">{content.hero.lensLabel}</p>
                  <div className="grid gap-3">
                    {content.hero.lensItems.map((item) => (
                      <div
                        key={item}
                        className="surface-card px-4 py-3 text-sm leading-7 text-[var(--text-soft)]"
                      >
                        {item}
                      </div>
                    ))}
                  </div>
                </div>

                <div className="panel-note">
                  <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-[var(--accent)]">
                    {content.hero.releaseLabel}
                  </p>
                  <p className="mt-2 text-sm leading-7 text-[var(--text-soft)]">
                    {content.hero.releaseBodyBefore}
                    {" "}
                    <span className="text-[var(--text)]">{content.hero.releaseDate}</span>
                    {content.hero.releaseBodyAfter}
                  </p>
                </div>
              </aside>
            </div>
          </section>

          <section id="thesis" className="section-shell px-5 py-8 sm:px-8 sm:py-10 lg:px-10">
            <SectionHeader
              index={content.thesis.index}
              title={content.thesis.title}
              summary={content.thesis.summary}
              sectionLabel={content.sectionLabel}
            />

            <div className="mt-10 grid gap-6 lg:grid-cols-[minmax(0,1.1fr)_minmax(320px,0.9fr)]">
              <article className="surface-card p-6 sm:p-8">
                <p className="study-label">{content.thesis.coreLabel}</p>
                <p className="mt-4 font-heading text-3xl leading-tight tracking-[-0.04em] sm:text-4xl">
                  {content.thesis.coreTitle}
                </p>
                <div className="mt-8 grid gap-4 sm:grid-cols-2">
                  {content.thesis.coreCards.map((item) => (
                    <div key={item.title} className="surface-card px-5 py-4">
                      <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-[var(--accent)]">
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
                  <p className="study-label">{content.thesis.equationLabel}</p>
                  <div className="mt-4 space-y-4 text-sm leading-7 text-[var(--text-soft)] sm:text-base">
                    {content.thesis.equationBody.map((paragraph) => (
                      <p key={paragraph}>{paragraph}</p>
                    ))}
                  </div>
                  <div className="mt-6 rounded-[24px] border border-[var(--line)] bg-[var(--code-bg)] px-5 py-5 font-heading text-2xl leading-tight tracking-[-0.04em] sm:text-3xl">
                    {content.thesis.equation}
                  </div>
                </article>

                <article className="surface-card p-6 sm:p-8">
                  <p className="study-label">{content.thesis.postureLabel}</p>
                  <div className="mt-4 flex flex-wrap gap-3">
                    {content.thesis.postureChips.map((item) => (
                      <span key={item} className="chip">
                        {item}
                      </span>
                    ))}
                  </div>
                  <p className="mt-5 text-sm leading-7 text-[var(--text-soft)]">
                    {content.thesis.postureBody}
                  </p>
                </article>
              </div>
            </div>
          </section>

          <section id="loop" className="section-shell px-5 py-8 sm:px-8 sm:py-10 lg:px-10">
            <SectionHeader
              index={content.loop.index}
              title={content.loop.title}
              summary={content.loop.summary}
              sectionLabel={content.sectionLabel}
            />

            <div className="mt-10 grid gap-6 xl:grid-cols-[minmax(0,1fr)_minmax(320px,0.9fr)]">
              <div className="grid gap-4">
                {content.loop.steps.map((step, index) => (
                  <article
                    key={step.step}
                    className="surface-card fade-up p-5 sm:p-6"
                    style={{ animationDelay: `${index * 70}ms` }}
                  >
                    <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                      <div>
                        <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-[var(--accent)]">
                          {content.loop.stepLabel} {step.step}
                        </p>
                        <h3 className="mt-2 font-heading text-2xl leading-none tracking-[-0.04em]">
                          {step.title}
                        </h3>
                      </div>
                      <span className="chip w-fit">{content.loop.stepChip}</span>
                    </div>
                    <p className="mt-4 max-w-3xl text-sm leading-7 text-[var(--text-soft)] sm:text-base">
                      {step.detail}
                    </p>
                  </article>
                ))}
              </div>

              <div className="grid gap-6">
                <article className="surface-card p-6 sm:p-8">
                  <p className="study-label">{content.loop.codeLabel}</p>
                  <pre className="code-block mt-5 overflow-x-auto">
                    <code>{content.shared.loopSnippet}</code>
                  </pre>
                </article>

                <article className="surface-card p-6 sm:p-8">
                  <p className="study-label">{content.loop.takeawayLabel}</p>
                  <div className="mt-4 space-y-4 text-sm leading-7 text-[var(--text-soft)]">
                    {content.loop.takeawayBody.map((paragraph) => (
                      <p key={paragraph}>{paragraph}</p>
                    ))}
                  </div>
                </article>
              </div>
            </div>

            <article className="surface-card mt-6 p-6 sm:p-8">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <p className="study-label">{content.loop.mapLabel}</p>
                  <h3 className="mt-2 font-heading text-3xl leading-none tracking-[-0.04em] sm:text-4xl">
                    {content.loop.mapTitle}
                  </h3>
                </div>
                <p className="max-w-xl text-sm leading-7 text-[var(--text-soft)]">
                  {content.loop.mapBody}
                </p>
              </div>

              <div className="flow-grid mt-8">
                {content.loop.flowNodes.map((node) => (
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
              index={content.systems.index}
              title={content.systems.title}
              summary={content.systems.summary}
              sectionLabel={content.sectionLabel}
            />

            <div className="mt-10 grid gap-4 md:grid-cols-2 2xl:grid-cols-3">
              {content.systems.subsystems.map((item, index) => (
                <article
                  key={item.name}
                  className="surface-card fade-up p-5 sm:p-6"
                  style={{ animationDelay: `${index * 55}ms` }}
                >
                  <div className="subsystem-rule mb-5 h-1 w-16 rounded-full" />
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
                  <p className="study-label">{content.systems.toolFamiliesLabel}</p>
                  <h3 className="mt-2 font-heading text-3xl leading-none tracking-[-0.04em] sm:text-4xl">
                    {content.systems.toolFamiliesTitle}
                  </h3>
                </div>
                <p className="max-w-xl text-sm leading-7 text-[var(--text-soft)]">
                  {content.systems.toolFamiliesBody}
                </p>
              </div>

              <div className="mt-8 grid gap-4 md:grid-cols-2">
                {content.systems.toolFamilies.map((family) => (
                  <article key={family.label} className="surface-card px-5 py-5">
                    <div className="subsystem-rule mb-4 h-1 w-14 rounded-full" />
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
              index={content.tracks.index}
              title={content.tracks.title}
              summary={content.tracks.summary}
              sectionLabel={content.sectionLabel}
            />

            <div className="mt-10 grid gap-5 xl:grid-cols-3">
              {content.tracks.items.map((track, index) => (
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
                      <div
                        key={bullet}
                        className="rounded-[20px] border border-[var(--line)] bg-[var(--surface-elevated)] px-4 py-3 text-sm leading-7 text-[var(--text-soft)]"
                      >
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
              index={content.launch.index}
              title={content.launch.title}
              summary={content.launch.summary}
              sectionLabel={content.sectionLabel}
            />

            <div className="mt-10 grid gap-6 xl:grid-cols-[minmax(0,0.94fr)_minmax(360px,1.06fr)]">
              <div className="grid gap-6">
                <article className="surface-card p-6 sm:p-8">
                  <p className="study-label">{content.launch.installLabel}</p>
                  <pre className="code-block mt-5 overflow-x-auto">
                    <code>{content.shared.installCommand}</code>
                  </pre>
                </article>

                <article className="surface-card p-6 sm:p-8">
                  <p className="study-label">{content.launch.demoLabel}</p>
                  <pre className="code-block mt-5 overflow-x-auto whitespace-pre-wrap">
                    <code>{content.shared.demoCommand}</code>
                  </pre>
                </article>
              </div>

              <div className="grid gap-6">
                <article className="surface-card p-6 sm:p-8">
                  <p className="study-label">{content.launch.sequenceLabel}</p>
                  <div className="mt-5 grid gap-4">
                    {content.launch.sequence.map((step, index) => (
                      <div
                        key={step}
                        className="flex gap-4 rounded-[22px] border border-[var(--line)] bg-[var(--surface-elevated)] px-4 py-4"
                      >
                        <span className="font-mono text-sm text-[var(--accent)]">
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
                  <p className="study-label">{content.launch.providersLabel}</p>
                  <div className="mt-5 grid gap-4">
                    {content.launch.providers.map((provider) => (
                      <div
                        key={provider.label}
                        className="rounded-[22px] border border-[var(--line)] bg-[var(--surface-elevated)] px-4 py-4"
                      >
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
              index={content.signals.index}
              title={content.signals.title}
              summary={content.signals.summary}
              sectionLabel={content.sectionLabel}
            />

            <div className="mt-10 grid gap-6 lg:grid-cols-[minmax(0,1.02fr)_minmax(320px,0.98fr)]">
              <div className="grid gap-4 sm:grid-cols-2">
                {content.signals.cards.map((card, index) => (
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
                  <p className="study-label">{content.signals.readsLabel}</p>
                  <div className="mt-5 space-y-4 text-sm leading-7 text-[var(--text-soft)] sm:text-base">
                    {content.signals.reads.map((paragraph) => (
                      <p key={paragraph}>{paragraph}</p>
                    ))}
                  </div>
                </article>

                <article className="surface-card p-6 sm:p-8">
                  <p className="study-label">{content.signals.sourcesLabel}</p>
                  <div className="mt-5 flex flex-wrap gap-3">
                    <a
                      className="anchor-link"
                      href="https://github.com/HKUDS/OpenHarness"
                      target="_blank"
                      rel="noreferrer"
                    >
                      {content.signals.sourceRepo}
                    </a>
                    <a
                      className="anchor-link"
                      href="https://github.com/HKUDS/OpenHarness/blob/main/README.md"
                      target="_blank"
                      rel="noreferrer"
                    >
                      {content.signals.sourceReadme}
                    </a>
                    <a
                      className="anchor-link"
                      href="https://ccunpacked.dev"
                      target="_blank"
                      rel="noreferrer"
                    >
                      {content.signals.sourceReference}
                    </a>
                  </div>
                  <p className="mt-5 text-sm leading-7 text-[var(--text-soft)]">
                    {content.signals.note}
                  </p>
                </article>
              </div>
            </div>
          </section>
        </div>

        <aside className="section-shell h-fit px-5 py-6 sm:px-6 xl:sticky xl:top-6">
          <p className="study-label">{content.aside.mapLabel}</p>
          <nav className="mt-5 grid gap-3">
            {content.studyMap.map((item) => (
              <a key={item.id} className="anchor-link" href={`#${item.id}`}>
                <span className="font-mono text-[11px] uppercase tracking-[0.24em] text-[var(--accent)]">
                  {item.index}
                </span>
                <span className="font-heading text-xl leading-none tracking-[-0.03em]">
                  {item.label}
                </span>
              </a>
            ))}
          </nav>

          <div className="mt-8 border-t border-[var(--line)] pt-6">
            <p className="study-label">{content.aside.factsLabel}</p>
            <div className="mt-4 grid gap-3">
              {content.aside.facts.map((item) => (
                <div
                  key={item}
                  className="rounded-[18px] border border-[var(--line)] bg-[var(--surface-elevated)] px-4 py-3 text-sm leading-7 text-[var(--text-soft)]"
                >
                  {item}
                </div>
              ))}
            </div>
          </div>
        </aside>
      </div>

      <footer className="px-2 pb-8 pt-10 text-center sm:px-0">
        <p className="study-label">{content.footer.label}</p>
        <p className="mt-3 font-heading text-2xl tracking-[-0.04em]">
          {content.footer.title}
        </p>
        <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-[var(--text-soft)]">
          {content.footer.body}
        </p>
      </footer>
    </main>
  );
}
