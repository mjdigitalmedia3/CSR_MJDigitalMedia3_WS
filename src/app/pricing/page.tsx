export const metadata = {
  title: "Pricing – Mario Jackson",
};

export default function PricingPage() {
  return (
    <div className="space-y-6 text-slate-50">
      <div className="space-y-2">
        <p className="text-xs font-semibold uppercase tracking-[0.24em] text-sky-300">
          Pricing
        </p>
        <h1 className="text-2xl font-semibold tracking-tight">
          Simple, seat-based pricing that flexes with revenue
        </h1>
        <p className="max-w-2xl text-sm text-slate-300">
          Start with a small pod, then expand across revenue, sales and CS
          teams as your motion matures. No implementation fees, no surprise
          line items.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <div className="space-y-3 rounded-2xl border border-slate-800 bg-slate-950/80 p-4">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-slate-400">
            Foundation
          </p>
          <p className="flex items-baseline gap-1 text-3xl font-semibold text-slate-50">
            $49
            <span className="text-xs font-normal text-slate-400">
              / seat / month
            </span>
          </p>
          <ul className="space-y-1.5 text-xs text-slate-200">
            <li>Up to 10 GTM seats</li>
            <li>1 live revenue workspace</li>
            <li>Basic health scoring</li>
          </ul>
        </div>

        <div className="relative space-y-3 rounded-2xl border border-sky-500/40 bg-gradient-to-br from-sky-500/20 via-slate-950 to-slate-950 p-4 shadow-xl shadow-sky-900/60">
          <span className="absolute -top-3 right-4 rounded-full bg-sky-400 px-2 py-0.5 text-[10px] font-semibold text-slate-950">
            Most popular
          </span>
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-sky-100">
            Growth
          </p>
          <p className="flex items-baseline gap-1 text-3xl font-semibold text-slate-50">
            $89
            <span className="text-xs font-normal text-slate-200">
              / seat / month
            </span>
          </p>
          <ul className="space-y-1.5 text-xs text-slate-50">
            <li>Unlimited GTM seats</li>
            <li>Pipeline, renewal &amp; expansion workspaces</li>
            <li>Advanced health scoring with playbooks</li>
            <li>SSO &amp; governance controls</li>
          </ul>
        </div>

        <div className="space-y-3 rounded-2xl border border-slate-800 bg-slate-950/80 p-4">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-slate-400">
            Enterprise
          </p>
          <p className="text-3xl font-semibold text-slate-50">Talk to us</p>
          <ul className="space-y-1.5 text-xs text-slate-200">
            <li>Dedicated workspace per segment or region</li>
            <li>Custom data residency</li>
            <li>RevOps co-design sessions with Mario&apos;s team</li>
          </ul>
        </div>
      </div>

      <div className="rounded-2xl border border-slate-800 bg-slate-950/80 p-4 text-xs text-slate-300">
        <p className="font-medium text-slate-100">What&apos;s included?</p>
        <div className="mt-2 grid gap-2 sm:grid-cols-3">
          <p>Unlimited accounts, opportunities and historical snapshots.</p>
          <p>Native CRM sync, SSO, and audit-ready exports.</p>
          <p>Email + Slack support from revenue operators, not bots.</p>
        </div>
      </div>
    </div>
  );
}

