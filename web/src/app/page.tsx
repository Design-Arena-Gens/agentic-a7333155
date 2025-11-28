import {
  ChatBubbleLeftRightIcon,
  ClockIcon,
  LightBulbIcon,
  PlayIcon,
  PresentationChartLineIcon,
  SparklesIcon,
} from "@heroicons/react/24/outline";

export default function Home() {
  const moodboard = [
    {
      label: "Immersive Futures",
      description: "Iridescent surfaces, kinetic light, reflective infinity.",
      swatches: ["#b2a3ff", "#3b3d55", "#0d162b", "#f5f2ff"],
    },
    {
      label: "Human Pulse",
      description: "Organic silhouettes, velvet reds, soft diffused glow.",
      swatches: ["#f87171", "#2c0b16", "#fde1da", "#facc15"],
    },
    {
      label: "Quiet Opulence",
      description: "Brushed brass, smoked glass, whispering shadows.",
      swatches: ["#fcd34d", "#1f1b14", "#9ca3af", "#0f172a"],
    },
  ];

  const narrativeBeats = [
    {
      title: "Arrival",
      focus: "Establish scale, invite awe, reveal the unexpected.",
      prompt:
        "Wide tracking dolly through mirrored corridors blooming into living light sculptures.",
    },
    {
      title: "Connection",
      focus: "Humanity meets innovation, tactile contrast, emotional anchor.",
      prompt:
        "Handheld portrait close-ups intercut with macro shots of interactive surfaces responding to touch.",
    },
    {
      title: "Revelation",
      focus: "Accelerate tempo, heighten energy, crescendo of possibility.",
      prompt:
        "Staccato projection mapping burst synced to musical accents, aerial for climax.",
    },
  ];

  const pitchPipeline = [
    {
      client: "Eclipse Motors",
      scope: "Electric concept launch film & experiential booth",
      status: "Narrative board review",
      due: "Mar 18",
    },
    {
      client: "Muse Hotels",
      scope: "Brand film + sonic identity",
      status: "Soundscape auditions",
      due: "Mar 26",
    },
    {
      client: "Soma Labs",
      scope: "Product reveal choreography",
      status: "Prototype walkthrough",
      due: "Apr 04",
    },
  ];

  const collaborators = [
    {
      name: "Nova Ruiz",
      role: "Experiential Design",
      note: "Wants volumetric fog rigs locked by Friday.",
    },
    {
      name: "Luca Monroe",
      role: "Cinematography",
      note: "Testing anamorphic primes for Eclipse pitch lookbook.",
    },
    {
      name: "Mara Chen",
      role: "Sound Director",
      note: "Iterating layered heartbeats + analog synth bed.",
    },
  ];

  const rituals = [
    {
      title: "Daily Pulse",
      icon: <SparklesIcon className="h-5 w-5 text-violet-300" />,
      detail: "8:30 mood sweep | 12:00 palette sync | 18:00 narrative recap",
    },
    {
      title: "Immersion Hours",
      icon: <PlayIcon className="h-5 w-5 text-sky-300" />,
      detail: "Tues & Thurs | 3-hour uninterrupted exploration blocks",
    },
    {
      title: "Story Lab",
      icon: <ChatBubbleLeftRightIcon className="h-5 w-5 text-amber-200" />,
      detail: "Live pitching forum every Wednesday, open mic style.",
    },
  ];

  return (
    <main className="relative mx-auto flex min-h-screen w-full max-w-6xl flex-col gap-12 px-6 py-16 md:gap-16 md:px-12">
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute left-1/2 top-24 h-72 w-72 -translate-x-1/2 rounded-full bg-violet-500/20 blur-3xl" />
        <div className="absolute right-0 top-52 h-60 w-60 rounded-full bg-cyan-400/10 blur-3xl" />
        <div className="absolute bottom-20 left-12 h-56 w-56 rounded-full bg-amber-400/10 blur-3xl" />
      </div>

      <section className="grid gap-8 rounded-3xl border border-white/10 bg-white/5 p-10 shadow-2xl shadow-indigo-950/50 backdrop-blur-xl md:grid-cols-[1.2fr,1fr]">
        <div className="space-y-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-zinc-900/60 px-4 py-1 text-sm tracking-wide text-zinc-300">
            <SparklesIcon className="h-4 w-4 text-violet-200" />
            Creative Command Hub
          </div>
          <h1 className="text-4xl font-semibold leading-tight text-white md:text-5xl">
            The Creative Director&apos;s Room
          </h1>
          <p className="max-w-xl text-lg leading-relaxed text-zinc-300">
            A living room for vision crafting. Align teams, sculpt narratives,
            and keep momentum charged across every pitch, story beat, and
            sensory experiment.
          </p>
          <div className="flex flex-wrap gap-4">
            <button className="group inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-semibold uppercase tracking-wider text-zinc-900 transition hover:bg-zinc-100">
              <LightBulbIcon className="h-5 w-5 text-violet-500 transition group-hover:scale-110" />
              Start Immersion
            </button>
            <button className="inline-flex items-center gap-2 rounded-full border border-white/20 px-5 py-3 text-sm font-semibold uppercase tracking-wider text-white/80 transition hover:border-white/40">
              <PresentationChartLineIcon className="h-5 w-5 text-cyan-200" />
              Pitch Canvas
            </button>
          </div>
        </div>
        <div className="flex flex-col justify-between gap-6 rounded-3xl border border-white/10 bg-gradient-to-br from-white/10 via-white/5 to-white/10 p-8">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-zinc-400">
              Today&apos;s Pulse
            </p>
            <h2 className="mt-4 text-2xl font-semibold text-white">
              Atmosphere Forecast
            </h2>
          </div>
          <div className="space-y-4 text-sm text-zinc-200">
            <div className="flex items-center justify-between rounded-2xl bg-white/5 px-5 py-3">
              <span className="uppercase tracking-[0.3em] text-xs text-zinc-400">
                Vibe
              </span>
              <span className="font-semibold text-violet-200">Chromatic Storm</span>
            </div>
            <div className="flex items-center justify-between rounded-2xl bg-white/5 px-5 py-3">
              <span className="uppercase tracking-[0.3em] text-xs text-zinc-400">
                Focus
              </span>
              <span className="font-semibold text-cyan-200">
                Sensory storytelling arcs
              </span>
            </div>
            <div className="flex items-center justify-between rounded-2xl bg-white/5 px-5 py-3">
              <span className="uppercase tracking-[0.3em] text-xs text-zinc-400">
                Priority
              </span>
              <span className="font-semibold text-amber-200">
                Eclipse Motors reveal
              </span>
            </div>
          </div>
        </div>
      </section>

      <section className="grid gap-8 md:grid-cols-[2fr,1fr]">
        <div className="rounded-3xl border border-white/10 bg-white/5 p-8 shadow-xl shadow-black/30">
          <header className="flex items-center justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.35em] text-zinc-500">
                Vision Lab
              </p>
              <h2 className="mt-2 text-2xl font-semibold text-white">
                Narrative Beats In Motion
              </h2>
            </div>
            <ClockIcon className="h-6 w-6 text-zinc-400" />
          </header>
          <div className="mt-8 space-y-6">
            {narrativeBeats.map((beat) => (
              <div
                key={beat.title}
                className="group rounded-3xl border border-white/10 bg-zinc-900/60 p-6 transition hover:border-white/20 hover:bg-zinc-900/80"
              >
                <div className="flex items-center justify-between text-sm text-zinc-400">
                  <span className="uppercase tracking-[0.35em]">
                    {beat.title}
                  </span>
                  <span className="text-xs text-zinc-500">Storyframe</span>
                </div>
                <p className="mt-3 text-lg font-medium text-white">
                  {beat.focus}
                </p>
                <p className="mt-4 text-sm leading-relaxed text-zinc-300">
                  {beat.prompt}
                </p>
              </div>
            ))}
          </div>
        </div>

        <aside className="flex flex-col gap-6">
          <div className="rounded-3xl border border-white/15 bg-gradient-to-br from-white/20 via-white/5 to-white/10 p-7 shadow-lg">
            <h2 className="text-sm uppercase tracking-[0.4em] text-zinc-500">
              Rituals
            </h2>
            <div className="mt-5 space-y-5">
              {rituals.map((ritual) => (
                <div
                  key={ritual.title}
                  className="flex items-start gap-3 rounded-2xl bg-zinc-950/70 p-4"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10">
                    {ritual.icon}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-white">
                      {ritual.title}
                    </p>
                    <p className="mt-1 text-xs text-zinc-400">
                      {ritual.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-3xl border border-white/10 bg-white/5 p-7 text-sm text-zinc-300 shadow-lg shadow-indigo-950/40">
            <h2 className="text-sm uppercase tracking-[0.35em] text-zinc-500">
              Collaborator Signals
            </h2>
            <div className="mt-4 space-y-4">
              {collaborators.map((collaborator) => (
                <div
                  key={collaborator.name}
                  className="rounded-2xl border border-white/10 bg-zinc-900/70 p-4"
                >
                  <div className="flex items-center justify-between text-xs text-zinc-400">
                    <span className="font-semibold uppercase tracking-[0.3em] text-white/80">
                      {collaborator.name}
                    </span>
                    <span>{collaborator.role}</span>
                  </div>
                  <p className="mt-3 text-xs text-zinc-300">
                    {collaborator.note}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </aside>
      </section>

      <section className="grid gap-6 rounded-3xl border border-white/10 bg-white/5 p-8 shadow-xl shadow-black/40 md:grid-cols-3">
        <div className="md:col-span-1">
          <p className="text-xs uppercase tracking-[0.35em] text-zinc-500">
            Mood Map
          </p>
          <h2 className="mt-3 text-2xl font-semibold text-white">
            Intention Palette
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-zinc-300">
            Curated chroma sets for tonal direction and sensory alignment across
            narrative, space, and sonic layers.
          </p>
        </div>
        <div className="md:col-span-2 grid gap-4">
          {moodboard.map((entry) => (
            <div
              key={entry.label}
              className="flex flex-col gap-4 rounded-3xl border border-white/10 bg-zinc-950/60 p-6 md:flex-row md:items-center md:justify-between"
            >
              <div>
                <p className="text-xs uppercase tracking-[0.35em] text-zinc-500">
                  {entry.label}
                </p>
                <p className="mt-2 text-sm text-zinc-300">{entry.description}</p>
              </div>
              <div className="flex shrink-0 overflow-hidden rounded-2xl border border-white/10">
                {entry.swatches.map((color) => (
                  <div
                    key={color}
                    className="h-14 w-14"
                    style={{ backgroundColor: color }}
                    title={color}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="rounded-3xl border border-white/10 bg-white/5 p-8 shadow-xl shadow-indigo-950/40">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-[0.35em] text-zinc-500">
              Pipeline
            </p>
            <h2 className="mt-2 text-2xl font-semibold text-white">
              Upcoming Pitch Trajectories
            </h2>
          </div>
          <button className="inline-flex items-center gap-2 rounded-full border border-white/20 px-5 py-2 text-xs font-semibold uppercase tracking-[0.3em] text-white/80 transition hover:border-white/40">
            <PresentationChartLineIcon className="h-4 w-4 text-cyan-200" />
            Export Summary
          </button>
        </div>
        <div className="mt-6 grid gap-4 lg:grid-cols-3">
          {pitchPipeline.map((pitch) => (
            <div
              key={pitch.client}
              className="flex h-full flex-col justify-between rounded-3xl border border-white/10 bg-zinc-950/70 p-6"
            >
              <div>
                <p className="text-xs uppercase tracking-[0.35em] text-zinc-500">
                  {pitch.client}
                </p>
                <p className="mt-3 text-sm font-medium text-white">
                  {pitch.scope}
                </p>
              </div>
              <div className="mt-8 space-y-3 text-xs text-zinc-400">
                <div className="flex items-center justify-between rounded-2xl bg-white/5 px-4 py-2">
                  <span>Status</span>
                  <span className="text-white/80">{pitch.status}</span>
                </div>
                <div className="flex items-center justify-between rounded-2xl bg-white/5 px-4 py-2">
                  <span>Milestone</span>
                  <span className="text-amber-200">{pitch.due}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
