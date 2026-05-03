import React from "react";

const features = [
  {
    title: "Fast development",
    description: "Use Tailwind utility classes to build interfaces quickly without leaving your JSX."
  },
  {
    title: "Responsive by default",
    description: "Easily handle mobile, tablet, and desktop layouts with responsive prefixes."
  },
  {
    title: "Customizable",
    description: "Extend Tailwind's config to match your brand colors, spacing, and typography."
  }
];

export default function App() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      {/* Navbar */}
      <header className="border-b border-slate-800 bg-slate-950/70 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
          <div className="flex items-center gap-2">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-500 text-xl font-bold">
              Z
            </span>
            <span className="text-lg font-semibold tracking-tight">Zaptro</span>
          </div>

          <nav className="hidden items-center gap-6 text-sm text-slate-300 sm:flex">
            <a href="#features" className="hover:text-white">Features</a>
            <a href="#how-it-works" className="hover:text-white">How it works</a>
            <a href="#contact" className="hover:text-white">Contact</a>
          </nav>

          <button className="rounded-full bg-indigo-500 px-4 py-1.5 text-sm font-medium text-white shadow-md shadow-indigo-500/30 hover:bg-indigo-400 focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:ring-offset-2 focus:ring-offset-slate-950">
            Get started
          </button>
        </div>
      </header>

      {/* Hero section */}
      <main className="mx-auto flex max-w-6xl flex-col gap-12 px-4 py-12 lg:flex-row lg:items-center lg:py-20">
        <section className="flex-1 space-y-6">
          <div className="inline-flex items-center rounded-full border border-indigo-500/40 bg-indigo-500/10 px-3 py-1 text-xs font-medium text-indigo-300">
            Built with React + TailwindCSS
          </div>

          <h1 className="text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
            Ship beautiful UIs
            <span className="block bg-linear-to-r from-indigo-400 via-sky-400 to-emerald-400 bg-clip-text text-transparent">
              faster than ever.
            </span>
          </h1>

          <p className="max-w-xl text-sm text-slate-300 sm:text-base">
            This starter layout shows how you can combine React components with Tailwind utility
            classes to build a clean, responsive landing page in minutes.
          </p>

          <div className="flex flex-wrap items-center gap-3">
            <button className="rounded-lg bg-indigo-500 px-5 py-2.5 text-sm font-medium text-white shadow-lg shadow-indigo-500/30 transition hover:bg-indigo-400 focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:ring-offset-2 focus:ring-offset-slate-950">
              Start now
            </button>
            <button className="rounded-lg border border-slate-600 px-5 py-2.5 text-sm font-medium text-slate-100 hover:border-slate-400 hover:bg-slate-900/60">
              View docs
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-xs text-slate-400">
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-emerald-400" />
              <span>No config changes required</span>
            </div>
            <span>•</span>
            <span>Fully responsive layout</span>
          </div>
        </section>

        {/* Right side “card” */}
        <section className="flex-1">
          <div className="relative rounded-2xl border border-slate-800 bg-slate-900/60 p-6 shadow-2xl shadow-indigo-500/20">
            <div className="absolute inset-0 -z-10 rounded-2xl bg-linear-to-br from-indigo-500/20 via-sky-500/10 to-emerald-400/10 blur-3xl" />
            <div className="mb-4 flex items-center gap-2 text-xs text-slate-400">
              <span className="h-2 w-2 rounded-full bg-red-500" />
              <span className="h-2 w-2 rounded-full bg-amber-400" />
              <span className="h-2 w-2 rounded-full bg-emerald-400" />
              <span className="ml-2">App.jsx</span>
            </div>

            <pre className="max-h-72 overflow-auto rounded-xl bg-slate-950/80 p-4 text-xs leading-relaxed text-slate-200">
{`export default function Button() {
  return (
    <button className="rounded-lg bg-indigo-500 px-4 py-2
      text-sm font-medium text-white shadow hover:bg-indigo-400
      focus:outline-none focus:ring-2 focus:ring-indigo-400">
      Click me
    </button>
  );
}`}
            </pre>

            <p className="mt-4 text-xs text-slate-400">
              Tailwind classes live directly in your JSX, so you can iterate on design without
              constantly switching files.
            </p>
          </div>
        </section>
      </main>

      {/* Features section */}
      <section id="features" className="border-t border-slate-800 bg-slate-950/60">
        <div className="mx-auto max-w-6xl px-4 py-12">
          <h2 className="text-xl font-semibold text-slate-50 sm:text-2xl">Key features</h2>
          <p className="mt-2 text-sm text-slate-400">
            A few reasons teams love building React UIs with Tailwind.
          </p>

          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {features.map((feature) => (
              <div
                key={feature.title}
                className="rounded-xl border border-slate-800 bg-slate-900/70 p-5 shadow-sm shadow-slate-950"
              >
                <h3 className="text-sm font-semibold text-slate-50">{feature.title}</h3>
                <p className="mt-2 text-xs text-slate-400">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer id="contact" className="border-t border-slate-800 bg-slate-950/80">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 py-6 text-xs text-slate-500 sm:flex-row">
          <span>© {new Date().getFullYear()} Zaptro. All rights reserved.</span>
          <div className="flex gap-4">
            <a href="#" className="hover:text-slate-300">Privacy</a>
            <a href="#" className="hover:text-slate-300">Terms</a>
            <a href="#" className="hover:text-slate-300">Support</a>
          </div>
        </div>
      </footer>
    </div>
  );
}