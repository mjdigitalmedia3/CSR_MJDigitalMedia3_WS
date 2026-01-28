export const metadata = {
  title: "Book a live demo – Mario Jackson",
};

export default function DemoPage() {
  return (
    <div className="mx-auto max-w-2xl space-y-6 rounded-2xl border border-white/10 bg-slate-900/80 p-6 shadow-xl shadow-black/60">
      <div>
        <h1 className="text-xl font-semibold tracking-tight text-slate-50">
          Book a live workspace review
        </h1>
        <p className="mt-1 text-sm text-slate-400">
          Share a bit of context and Mario&apos;s team will tailor the session
          to your revenue motion.
        </p>
      </div>

      <form className="space-y-5">
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-1.5">
            <label
              htmlFor="name"
              className="text-xs font-medium uppercase tracking-[0.18em] text-slate-400"
            >
              Full name
            </label>
            <input
              id="name"
              type="text"
              placeholder="Mario Jackson"
              className="w-full rounded-xl border border-slate-700/80 bg-slate-950/60 px-3 py-2.5 text-sm text-slate-50 shadow-sm shadow-black/50 outline-none ring-0 placeholder:text-slate-500 focus:border-sky-400 focus:ring-1 focus:ring-sky-500"
            />
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="company"
              className="text-xs font-medium uppercase tracking-[0.18em] text-slate-400"
            >
              Company
            </label>
            <input
              id="company"
              type="text"
              placeholder="Studio Ventures"
              className="w-full rounded-xl border border-slate-700/80 bg-slate-950/60 px-3 py-2.5 text-sm text-slate-50 shadow-sm shadow-black/50 outline-none ring-0 placeholder:text-slate-500 focus:border-sky-400 focus:ring-1 focus:ring-sky-500"
            />
          </div>
        </div>

        <div className="space-y-1.5">
          <label
            htmlFor="email"
            className="text-xs font-medium uppercase tracking-[0.18em] text-slate-400"
          >
            Work email
          </label>
          <input
            id="email"
            type="email"
            placeholder="you@company.com"
            className="w-full rounded-xl border border-slate-700/80 bg-slate-950/60 px-3 py-2.5 text-sm text-slate-50 shadow-sm shadow-black/50 outline-none ring-0 placeholder:text-slate-500 focus:border-sky-400 focus:ring-1 focus:ring-sky-500"
          />
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-1.5">
            <label
              htmlFor="segment"
              className="text-xs font-medium uppercase tracking-[0.18em] text-slate-400"
            >
              Primary segment
            </label>
            <select
              id="segment"
              className="w-full rounded-xl border border-slate-700/80 bg-slate-950/60 px-3 py-2.5 text-sm text-slate-50 shadow-sm shadow-black/50 outline-none ring-0 focus:border-sky-400 focus:ring-1 focus:ring-sky-500"
            >
              <option>Mid-market</option>
              <option>Enterprise</option>
              <option>SMB</option>
            </select>
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="acv"
              className="text-xs font-medium uppercase tracking-[0.18em] text-slate-400"
            >
              Typical ACV
            </label>
            <select
              id="acv"
              className="w-full rounded-xl border border-slate-700/80 bg-slate-950/60 px-3 py-2.5 text-sm text-slate-50 shadow-sm shadow-black/50 outline-none ring-0 focus:border-sky-400 focus:ring-1 focus:ring-sky-500"
            >
              <option>&lt; $10k</option>
              <option>$10k – $50k</option>
              <option>$50k – $150k</option>
              <option>$150k+</option>
            </select>
          </div>
        </div>

        <div className="space-y-1.5">
          <label
            htmlFor="motion"
            className="text-xs font-medium uppercase tracking-[0.18em] text-slate-400"
          >
            Revenue motion
          </label>
          <div className="grid gap-2 sm:grid-cols-3">
            {["New business", "Renewals", "Expansion"].map((type) => (
              <label
                key={type}
                className="flex items-center justify-between gap-2 rounded-xl border border-slate-700/80 bg-slate-950/60 px-3 py-2 text-xs text-slate-100 shadow-sm shadow-black/40"
              >
                <span>{type}</span>
                <input
                  type="checkbox"
                  className="h-3.5 w-3.5 rounded border-slate-600 bg-slate-900 text-sky-500 focus:ring-sky-500"
                />
              </label>
            ))}
          </div>
        </div>

        <div className="space-y-1.5">
          <label
            htmlFor="goals"
            className="text-xs font-medium uppercase tracking-[0.18em] text-slate-400"
          >
            What should we focus on?
          </label>
          <textarea
            id="goals"
            rows={4}
            placeholder="Example: I want a clean view of renewal risk by segment and a better way to coach live deals with my managers…"
            className="w-full resize-none rounded-xl border border-slate-700/80 bg-slate-950/60 px-3 py-2.5 text-sm text-slate-50 shadow-sm shadow-black/50 outline-none ring-0 placeholder:text-slate-500 focus:border-sky-400 focus:ring-1 focus:ring-sky-500"
          />
        </div>

        <div className="space-y-1.5">
          <label className="text-xs font-medium uppercase tracking-[0.18em] text-slate-400">
            Preferred time
          </label>
          <div className="grid gap-2 sm:grid-cols-3">
            {["This week", "Next week", "Flexible"].map((label) => (
              <button
                key={label}
                type="button"
                className="rounded-xl border border-slate-700/80 bg-slate-950/60 px-3 py-2 text-xs font-medium text-slate-100 shadow-sm shadow-black/40 transition hover:border-sky-400 hover:text-sky-100"
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-3 border-t border-slate-800 pt-4 text-xs text-slate-400 sm:flex-row">
          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              className="h-3.5 w-3.5 rounded border border-slate-600 bg-slate-900 text-sky-500 focus:ring-sky-500"
            />
            Send me a short Loom walkthrough before the call.
          </label>
          <button
            type="submit"
            className="rounded-full bg-gradient-to-r from-sky-400 via-indigo-400 to-violet-500 px-4 py-2 text-xs font-semibold text-slate-950 shadow-md shadow-sky-500/40 hover:brightness-105"
          >
            Request demo
          </button>
        </div>
      </form>
    </div>
  );
}

