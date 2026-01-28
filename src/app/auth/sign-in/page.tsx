export const metadata = {
  title: "Sign in – Mario Jackson",
};

export default function SignInPage() {
  return (
    <div className="mx-auto max-w-md rounded-2xl border border-white/10 bg-slate-900/80 p-6 shadow-xl shadow-black/60">
      <h1 className="text-xl font-semibold tracking-tight text-slate-50">
        Welcome back
      </h1>
      <p className="mt-1 text-sm text-slate-400">
        Sign in to your revenue workspace.
      </p>

      <form className="mt-6 space-y-4">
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

        <div className="space-y-1.5">
          <label
            htmlFor="password"
            className="text-xs font-medium uppercase tracking-[0.18em] text-slate-400"
          >
            Password
          </label>
          <input
            id="password"
            type="password"
            placeholder="••••••••"
            className="w-full rounded-xl border border-slate-700/80 bg-slate-950/60 px-3 py-2.5 text-sm text-slate-50 shadow-sm shadow-black/50 outline-none ring-0 placeholder:text-slate-500 focus:border-sky-400 focus:ring-1 focus:ring-sky-500"
          />
          <p className="mt-1 text-[11px] text-slate-400">
            <button className="text-sky-300 underline-offset-2 hover:underline">
              Forgot your password?
            </button>
          </p>
        </div>

        <div className="flex items-center justify-between pt-1">
          <label className="flex items-center gap-2 text-xs text-slate-300">
            <input
              type="checkbox"
              className="h-3.5 w-3.5 rounded border border-slate-600 bg-slate-900 text-sky-500 focus:ring-sky-500"
            />
            Keep me signed in for 14 days
          </label>
        </div>

        <button
          type="submit"
          className="mt-2 inline-flex w-full items-center justify-center rounded-full bg-gradient-to-r from-sky-400 via-indigo-400 to-violet-500 px-4 py-2.5 text-sm font-semibold text-slate-950 shadow-md shadow-sky-500/40 transition hover:brightness-105"
        >
          Sign in
        </button>
      </form>

      <p className="mt-4 text-xs text-slate-400">
        New to the platform?{" "}
        <a
          href="/auth/sign-up"
          className="font-medium text-sky-300 underline-offset-2 hover:underline"
        >
          Create a workspace
        </a>
        .
      </p>
    </div>
  );
}

