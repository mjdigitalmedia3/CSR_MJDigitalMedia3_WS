export const metadata = {
  title: "Create workspace – Mario Jackson",
};

export default function SignUpPage() {
  return (
    <div className="mx-auto max-w-xl space-y-6 rounded-2xl border border-white/10 bg-slate-900/80 p-6 shadow-xl shadow-black/60">
      <div>
        <h1 className="text-xl font-semibold tracking-tight text-slate-50">
          Create your revenue workspace
        </h1>
        <p className="mt-1 text-sm text-slate-400">
          Invite sales, CS and RevOps into a single, clean view of pipeline and
          renewals.
        </p>
      </div>

      <form className="space-y-5">
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-1.5">
            <label
              htmlFor="firstName"
              className="text-xs font-medium uppercase tracking-[0.18em] text-slate-400"
            >
              First name
            </label>
            <input
              id="firstName"
              type="text"
              placeholder="Mario"
              className="w-full rounded-xl border border-slate-700/80 bg-slate-950/60 px-3 py-2.5 text-sm text-slate-50 shadow-sm shadow-black/50 outline-none ring-0 placeholder:text-slate-500 focus:border-sky-400 focus:ring-1 focus:ring-sky-500"
            />
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="lastName"
              className="text-xs font-medium uppercase tracking-[0.18em] text-slate-400"
            >
              Last name
            </label>
            <input
              id="lastName"
              type="text"
              placeholder="Jackson"
              className="w-full rounded-xl border border-slate-700/80 bg-slate-950/60 px-3 py-2.5 text-sm text-slate-50 shadow-sm shadow-black/50 outline-none ring-0 placeholder:text-slate-500 focus:border-sky-400 focus:ring-1 focus:ring-sky-500"
            />
          </div>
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
            placeholder="Jackson Revenue Studio"
            className="w-full rounded-xl border border-slate-700/80 bg-slate-950/60 px-3 py-2.5 text-sm text-slate-50 shadow-sm shadow-black/50 outline-none ring-0 placeholder:text-slate-500 focus:border-sky-400 focus:ring-1 focus:ring-sky-500"
          />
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
              htmlFor="role"
              className="text-xs font-medium uppercase tracking-[0.18em] text-slate-400"
            >
              Role
            </label>
            <select
              id="role"
              className="w-full rounded-xl border border-slate-700/80 bg-slate-950/60 px-3 py-2.5 text-sm text-slate-50 shadow-sm shadow-black/50 outline-none ring-0 focus:border-sky-400 focus:ring-1 focus:ring-sky-500"
            >
              <option>VP Revenue</option>
              <option>Sales Leader</option>
              <option>CS Leader</option>
              <option>RevOps</option>
              <option>Founder</option>
            </select>
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="headcount"
              className="text-xs font-medium uppercase tracking-[0.18em] text-slate-400"
            >
              GTM headcount
            </label>
            <select
              id="headcount"
              className="w-full rounded-xl border border-slate-700/80 bg-slate-950/60 px-3 py-2.5 text-sm text-slate-50 shadow-sm shadow-black/50 outline-none ring-0 focus:border-sky-400 focus:ring-1 focus:ring-sky-500"
            >
              <option>1 – 10</option>
              <option>11 – 25</option>
              <option>26 – 50</option>
              <option>51 – 150</option>
              <option>150+</option>
            </select>
          </div>
        </div>

        <div className="space-y-1.5">
          <label
            htmlFor="crm"
            className="text-xs font-medium uppercase tracking-[0.18em] text-slate-400"
          >
            Primary CRM
          </label>
          <div className="grid gap-2 sm:grid-cols-3">
            {["Salesforce", "HubSpot", "Pipedrive"].map((crm) => (
              <button
                key={crm}
                type="button"
                className="rounded-xl border border-slate-700/80 bg-slate-950/60 px-3 py-2 text-xs font-medium text-slate-100 shadow-sm shadow-black/40 transition hover:border-sky-400 hover:text-sky-100"
              >
                {crm}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-1.5">
          <label className="text-xs font-medium uppercase tracking-[0.18em] text-slate-400">
            Data residency
          </label>
          <div className="grid gap-2 sm:grid-cols-2">
            <label className="flex items-center justify-between gap-2 rounded-xl border border-slate-700/80 bg-slate-950/60 px-3 py-2 text-xs text-slate-100 shadow-sm shadow-black/40">
              <span>US</span>
              <input
                type="radio"
                name="region"
                defaultChecked
                className="h-3.5 w-3.5 border-slate-500 text-sky-500 focus:ring-sky-500"
              />
            </label>
            <label className="flex items-center justify-between gap-2 rounded-xl border border-slate-700/80 bg-slate-950/60 px-3 py-2 text-xs text-slate-100 shadow-sm shadow-black/40">
              <span>EU</span>
              <input
                type="radio"
                name="region"
                className="h-3.5 w-3.5 border-slate-500 text-sky-500 focus:ring-sky-500"
              />
            </label>
          </div>
        </div>

        <div className="space-y-2 border-t border-slate-800 pt-4">
          <label className="flex items-start gap-2 text-xs text-slate-300">
            <input
              type="checkbox"
              className="mt-0.5 h-3.5 w-3.5 rounded border border-slate-600 bg-slate-900 text-sky-500 focus:ring-sky-500"
            />
            <span>
              Share read-only access with Mario&apos;s team so they can help you
              instrument best-practice dashboards for your org.
            </span>
          </label>
        </div>

        <button
          type="submit"
          className="mt-1 inline-flex w-full items-center justify-center rounded-full bg-gradient-to-r from-sky-400 via-indigo-400 to-violet-500 px-4 py-2.5 text-sm font-semibold text-slate-950 shadow-md shadow-sky-500/40 transition hover:brightness-105"
        >
          Create workspace
        </button>
      </form>

      <p className="pt-2 text-xs text-slate-500">
        By continuing, you agree to the{" "}
        <button className="underline-offset-2 hover:underline">
          Customer Terms
        </button>{" "}
        and{" "}
        <button className="underline-offset-2 hover:underline">
          Data Processing Addendum
        </button>
        .
      </p>
    </div>
  );
}

