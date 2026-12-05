export default function App() {
  return (
    <div className="min-h-screen bg-bg text-ink">
      <header className="absolute inset-x-0 top-0 z-20">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5 md:px-10">
          <a
            href="#top"
            className="font-display text-xl font-medium tracking-tight text-cream md:text-2xl"
          >
            July
          </a>
          <nav className="flex items-center gap-6 text-sm font-medium text-cream/85">
            <a href="#practice" className="transition-colors hover:text-cream">
              Practice
            </a>
            <a
              href="#start"
              className="border-b border-cream/40 pb-0.5 transition-colors hover:border-cream hover:text-cream"
            >
              Start free
            </a>
          </nav>
        </div>
      </header>

      <main id="top">
        <section className="relative flex min-h-[100svh] items-end overflow-hidden">
          <div className="absolute inset-0">
            <img
              src="/hero.jpg"
              alt="Golden hour light over open summer fields"
              className="animate-drift h-full w-full object-cover"
            />
            <div className="animate-wash absolute inset-0 bg-gradient-to-t from-[#1c1914]/85 via-[#1c1914]/35 to-[#1c1914]/20" />
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,transparent_30%,rgba(28,25,20,0.35)_100%)]" />
          </div>

          <div className="relative z-10 mx-auto w-full max-w-6xl px-6 pb-16 pt-32 md:px-10 md:pb-24">
            <p className="animate-rise font-display text-5xl font-medium tracking-tight text-cream sm:text-6xl md:text-8xl lg:text-9xl">
              July
            </p>
            <div className="animate-draw mt-4 h-px w-24 bg-sun-soft md:mt-6 md:w-32" />
            <h1 className="animate-rise-delay-1 mt-6 max-w-xl font-display text-2xl font-normal leading-snug text-cream sm:text-3xl md:mt-8 md:text-4xl">
              Long days for deep work.
            </h1>
            <p className="animate-rise-delay-2 mt-4 max-w-md text-base leading-relaxed text-cream/80 md:text-lg">
              A quiet writing space built for uninterrupted focus—when the light
              lasts and the noise falls away.
            </p>
            <div className="animate-rise-delay-3 mt-8 flex flex-wrap items-center gap-4 md:mt-10">
              <a
                href="#start"
                className="inline-flex items-center justify-center bg-cream px-6 py-3 text-sm font-semibold text-ink transition-transform duration-300 hover:-translate-y-0.5"
              >
                Begin writing
              </a>
              <a
                href="#practice"
                className="inline-flex items-center justify-center px-2 py-3 text-sm font-medium text-cream/90 transition-colors hover:text-cream"
              >
                See how it works
              </a>
            </div>
          </div>
        </section>

        <section
          id="practice"
          className="border-t border-line bg-cream px-6 py-24 md:px-10 md:py-32"
        >
          <div className="mx-auto max-w-6xl">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-ink-faint">
              The practice
            </p>
            <h2 className="mt-4 max-w-2xl font-display text-3xl font-medium leading-tight tracking-tight text-ink md:text-5xl">
              One page. One idea. All the daylight you need.
            </h2>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink-soft">
              July strips writing back to what matters: a calm canvas, generous
              typography, and nothing competing for your attention.
            </p>

            <div className="mt-16 grid gap-12 border-t border-line pt-16 md:mt-20 md:grid-cols-3 md:gap-10 md:pt-20">
              <article>
                <span className="font-display text-4xl text-sun">01</span>
                <h3 className="mt-4 font-display text-xl font-medium text-ink">
                  Undistracted canvas
                </h3>
                <p className="mt-3 text-base leading-relaxed text-ink-soft">
                  No sidebars, no feeds, no badges. Just your words and the
                  room to breathe between them.
                </p>
              </article>
              <article>
                <span className="font-display text-4xl text-sky-deep">02</span>
                <h3 className="mt-4 font-display text-xl font-medium text-ink">
                  Seasonal rhythm
                </h3>
                <p className="mt-3 text-base leading-relaxed text-ink-soft">
                  Sessions shaped around long stretches of focus—morning light,
                  afternoon depth, evening review.
                </p>
              </article>
              <article>
                <span className="font-display text-4xl text-field">03</span>
                <h3 className="mt-4 font-display text-xl font-medium text-ink">
                  Kept, not scattered
                </h3>
                <p className="mt-3 text-base leading-relaxed text-ink-soft">
                  Drafts stay in one place, ordered by when you wrote them—not
                  buried under folders you never open.
                </p>
              </article>
            </div>
          </div>
        </section>

        <section
          id="start"
          className="relative overflow-hidden bg-sky-deep px-6 py-24 text-cream md:px-10 md:py-32"
        >
          <div
            className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-sun/20 blur-3xl"
            aria-hidden
          />
          <div
            className="pointer-events-none absolute -bottom-32 -left-16 h-80 w-80 rounded-full bg-field/25 blur-3xl"
            aria-hidden
          />
          <div className="relative mx-auto max-w-6xl">
            <h2 className="max-w-2xl font-display text-3xl font-medium leading-tight tracking-tight md:text-5xl">
              Start while the day is still long.
            </h2>
            <p className="mt-5 max-w-lg text-lg leading-relaxed text-cream/75">
              Open a blank page in July and give your next idea the stretch of
              summer it deserves.
            </p>
            <a
              href="#top"
              className="mt-10 inline-flex items-center justify-center bg-cream px-6 py-3 text-sm font-semibold text-ink transition-transform duration-300 hover:-translate-y-0.5"
            >
              Create your first page
            </a>
          </div>
        </section>
      </main>

      <footer className="border-t border-line bg-bg px-6 py-10 md:px-10">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-display text-lg font-medium text-ink">July</p>
          <p className="text-sm text-ink-faint">
            Built for deep work in the longest days.
          </p>
        </div>
      </footer>
    </div>
  );
}
