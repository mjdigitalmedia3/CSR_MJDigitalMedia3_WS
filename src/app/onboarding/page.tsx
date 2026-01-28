"use client";

import { useState } from "react";

const steps = ["Account", "Company", "Workspace", "Confirm"] as const;

export default function OnboardingPage() {
  const [activeStep, setActiveStep] = useState(0);

  return (
    <div className="mx-auto max-w-3xl space-y-6 rounded-2xl border border-white/10 bg-slate-900/80 p-6 shadow-xl shadow-black/60">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-sky-300">
            14-day trial
          </p>
          <h1 className="text-xl font-semibold tracking-tight text-slate-50">
            Guided onboarding with Mario&apos;s workspace
          </h1>
          <p className="mt-1 text-sm text-slate-400">
            Answer a few quick questions and we&apos;ll configure a starting
            point that mirrors how your team sells today.
          </p>
        </div>
        <p className="text-xs text-slate-400">
          Step {activeStep + 1} of {steps.length}
        </p>
      </div>

      <div className="flex items-center gap-2 text-xs text-slate-300">
        {steps.map((label, index) => {
          const isActive = index === activeStep;
          const isCompleted = index < activeStep;
          return (
            <button
              key={label}
              type="button"
              onClick={() => setActiveStep(index)}
              className={`flex-1 rounded-full border px-2 py-1 transition ${
                isActive
                  ? "border-sky-400 bg-sky-500/20 text-sky-100"
                  : isCompleted
                  ? "border-emerald-400/70 bg-emerald-500/10 text-emerald-100"
                  : "border-slate-700 bg-slate-950/60 text-slate-400"
              }`}
            >
              {label}
            </button>
          );
        })}
      </div>

      <form
        className="space-y-6"
        onSubmit={(event) => {
          event.preventDefault();
          if (activeStep < steps.length - 1) {
            setActiveStep((prev) => prev + 1);
          }
        }}
      >
        {activeStep === 0 && (
          <section className="space-y-4 rounded-2xl border border-slate-800 bg-slate-950/80 p-4">
            <h2 className="text-xs font-semibold uppercase tracking-[0.22em] text-slate-400">
              Account details
            </h2>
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
                  className="w-full rounded-xl border border-slate-700/80 bg-slate-950/60 px-3 py-2.5 text-sm text-slate-50 shadow-sm shadow-black/50 outline-none placeholder:text-slate-500 focus:border-sky-400 focus:ring-1 focus:ring-sky-500"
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
                  className="w-full rounded-xl border border-slate-700/80 bg-slate-950/60 px-3 py-2.5 text-sm text-slate-50 shadow-sm shadow-black/50 outline-none placeholder:text-slate-500 focus:border-sky-400 focus:ring-1 focus:ring-sky-500"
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
                className="w-full rounded-xl border border-slate-700/80 bg-slate-950/60 px-3 py-2.5 text-sm text-slate-50 shadow-sm shadow-black/50 outline-none placeholder:text-slate-500 focus:border-sky-400 focus:ring-1 focus:ring-sky-500"
              />
            </div>
          </section>
        )}

        {activeStep === 1 && (
          <section className="space-y-4 rounded-2xl border border-slate-800 bg-slate-950/80 p-4">
            <h2 className="text-xs font-semibold uppercase tracking-[0.22em] text-slate-400">
              Company profile
            </h2>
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
                className="w-full rounded-xl border border-slate-700/80 bg-slate-950/60 px-3 py-2.5 text-sm text-slate-50 shadow-sm shadow-black/50 outline-none placeholder:text-slate-500 focus:border-sky-400 focus:ring-1 focus:ring-sky-500"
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
                  className="w-full rounded-xl border border-slate-700/80 bg-slate-950/60 px-3 py-2.5 text-sm text-slate-50 shadow-sm shadow-black/50 outline-none focus:border-sky-400 focus:ring-1 focus:ring-sky-500"
                >
                  <option>Mid-market</option>
                  <option>Enterprise</option>
                  <option>SMB</option>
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
                  className="w-full rounded-xl border border-slate-700/80 bg-slate-950/60 px-3 py-2.5 text-sm text-slate-50 shadow-sm shadow-black/50 outline-none focus:border-sky-400 focus:ring-1 focus:ring-sky-500"
                >
                  <option>1 – 10</option>
                  <option>11 – 25</option>
                  <option>26 – 50</option>
                  <option>51 – 150</option>
                  <option>150+</option>
                </select>
              </div>
            </div>
          </section>
        )}

        {activeStep === 2 && (
          <section className="space-y-4 rounded-2xl border border-slate-800 bg-slate-950/80 p-4">
            <h2 className="text-xs font-semibold uppercase tracking-[0.22em] text-slate-400">
              Workspace focus
            </h2>
            <div className="space-y-1.5">
              <label className="text-xs font-medium uppercase tracking-[0.18em] text-slate-400">
                What do you want to see first?
              </label>
              <div className="grid gap-2 sm:grid-cols-3">
                {["Pipeline", "Renewals", "Expansion"].map((item) => (
                  <label
                    key={item}
                    className="flex items-center justify-between gap-2 rounded-xl border border-slate-700/80 bg-slate-950/60 px-3 py-2 text-xs text-slate-100 shadow-sm shadow-black/40"
                  >
                    <span>{item}</span>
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
                htmlFor="crm"
                className="text-xs font-medium uppercase tracking-[0.18em] text-slate-400"
              >
                Primary CRM
              </label>
              <select
                id="crm"
                className="w-full rounded-xl border border-slate-700/80 bg-slate-950/60 px-3 py-2.5 text-sm text-slate-50 shadow-sm shadow-black/50 outline-none focus:border-sky-400 focus:ring-1 focus:ring-sky-500"
              >
                <option>Salesforce</option>
                <option>HubSpot</option>
                <option>Pipedrive</option>
                <option>Other</option>
              </select>
            </div>
          </section>
        )}

        {activeStep === 3 && (
          <section className="space-y-4 rounded-2xl border border-emerald-500/40 bg-gradient-to-br from-emerald-500/20 via-slate-950 to-slate-950 p-4">
            <h2 className="text-xs font-semibold uppercase tracking-[0.22em] text-emerald-100">
              You&apos;re ready to start
            </h2>
            <p className="text-sm text-slate-50">
              We&apos;ll create a starter workspace with example accounts,
              opportunities and health rules tuned to your answers. You can
              switch to your live CRM data any time.
            </p>
            <ul className="space-y-1.5 text-xs text-slate-100">
              <li>14 days of full-featured access.</li>
              <li>No credit card required to start.</li>
              <li>Optional 30-minute workspace review with Mario&apos;s team.</li>
            </ul>
          </section>
        )}

        <div className="flex flex-col items-center justify-between gap-3 border-t border-slate-800 pt-4 text-xs text-slate-400 sm:flex-row">
          <button
            type="button"
            disabled={activeStep === 0}
            onClick={() => setActiveStep((prev) => Math.max(prev - 1, 0))}
            className="rounded-full border border-slate-700/80 bg-slate-950/60 px-4 py-2 text-xs font-medium text-slate-200 shadow-sm shadow-black/40 disabled:opacity-40"
          >
            Back
          </button>
          <button
            type="submit"
            className="rounded-full bg-gradient-to-r from-sky-400 via-indigo-400 to-violet-500 px-4 py-2 text-xs font-semibold text-slate-950 shadow-md shadow-sky-500/40 hover:brightness-105"
          >
            {activeStep === steps.length - 1
              ? "Launch my trial workspace"
              : "Continue"}
          </button>
        </div>
      </form>
    </div>
  );
}

