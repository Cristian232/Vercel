import Image from 'next/image';


export default function Home() {
  return (
    <main className="min-h-screen bg-[#fff] text-slate-900">
      {/* Radial brand aura */}
      <div className="pointer-events-none fixed inset-0 -z-10">
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(600px circle at 50% -10%, rgba(255,101,0,0.18), transparent 60%), radial-gradient(400px circle at 80% 20%, rgba(0,53,148,0.10), transparent 55%), radial-gradient(500px circle at 20% 80%, rgba(112,32,130,0.10), transparent 55%)",
          }}
        />
      </div>

      {/* Header / Logo */}
      <header className="mx-auto max-w-5xl px-6 py-10">
        <div className="mx-auto flex w-full items-center justify-between">
          <div className="flex items-center gap-3">
            {/* Inline logo (brand orange) with a subtle pulse */}
            <div className="relative">
              <Image
                src="/customcolor_icon_transparent_background.png" // Replace with the path to your logo
                alt="Company Logo"
                width={150} // Set the desired width
                height={50} // Set the desired height
                priority // Ensures the logo is loaded quickly
              />
            
            </div>
            <span className="text-xl font-semibold tracking-wide">CLOUD ON DEMAND</span>
          </div>

          <span className="rounded-full border border-[#003594]/20 bg-white/70 px-3 py-1 text-xs font-medium text-[#003594] backdrop-blur">
            Microsoft Partner
          </span>
        </div>
      </header>

      {/* Hero */}
      <section className="mx-auto max-w-5xl px-6 pb-10 pt-4">
        <div className="relative overflow-hidden rounded-2xl border border-orange-100 bg-white/90 p-8 shadow-[0_10px_40px_-12px_rgba(255,101,0,0.25)]">
          {/* Animated top border sweep */}
          <span className="absolute inset-x-0 top-0 h-1 animate-[fade_3s_ease-in-out_infinite] bg-gradient-to-r from-[#FF6500] via-[#F6B500] to-[#003594]" />
          <div className="grid items-center gap-2 md:grid-cols-2">
            <div>
              <h1 className="text-xl font-bold leading-tight md:text-2xl">
                We’re building your <br></br>
                <span className="text-[#FF6500]"> modern Microsoft stack</span>
              </h1>
              <p className="mt-2 text-slate-600">
                Cloud on Demand is a boutique partner focused on{" "}
                <strong>Microsoft 365</strong>, <strong>Azure</strong>, and{" "}
                <strong>Power Platform</strong> enablement for SMBs. Site is under
                construction — services are already available.
              </p>

              {/* Status pill */}
              <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2">
                <span className="h-2 w-2 animate-pulse rounded-full bg-[#FF6500]" />
                <span className="text-sm font-medium">Launching soon</span>
              </div>

              {/* CTAs */}
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <a
                  href="mailto:hello@cloudondemand.ro"
                  className="rounded-xl bg-[#FF6500] px-5 py-3 text-sm font-semibold text-white shadow hover:opacity-95 focus:outline-none focus:ring-2 focus:ring-[#FF6500]/40"
                >
                  Contact us
                </a>
                <a
                  href="https://www.linkedin.com/company/cloud-on-demand-srl"
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50"
                >
                  Follow on LinkedIn
                </a>
              </div>
            </div>

            {/* Card with animated logo lockup */}
            <div className="relative">
              <div className="mx-auto w-50">
                    <Image
                      src="/animation_pulse_SingleColorHex1_o96jqay5w.gif" // Replace with the path to your logo
                      alt="Company Logo"
                      width={250} // Set the desired width
                      height={250} // Set the desired height
                      priority // Ensures the logo is loaded quickly
                    />
                  </div>

              {/* floating brand chips */}
              <div className="pointer-events-none absolute -left-1 -top-2 h-7 w-7 animate-[fade_7s_ease-in-out_infinite] rounded-md bg-[#003594]" />
              <div className="pointer-events-none absolute -right-2 bottom-2 h-5 w-5 animate-[fade_5s_ease-in-out_infinite] rounded-md bg-[#F6B500]" />
              <div className="pointer-events-none absolute right-5 -top-2 h-2 w-2 animate-[fade_5s_ease-in-out_infinite] rounded-md bg-[#702082]" />
            </div>
          </div>
        </div>
      </section>

      {/* Value props */}
      <section className="mx-auto max-w-5xl px-6 pb-14">
        <div className="grid gap-4 md:grid-cols-3">
          {[
            {
              t: "Microsoft 365",
              d: "Setup, security baseline, identity & device governance.",
              c: "#003594",
            },
            {
              t: "Power Platform",
              d: "Model-driven apps, automation at scale, Dataverse architecture.",
              c: "#F6B500",
            },
            {
              t: "Azure",
              d: "Landing zones, cost-controlled foundations, secure by design.",
              c: "#702082",
            },
          ].map((x) => (
            <div
              key={x.t}
              className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
            >
              <div
                className="mb-3 h-8 w-8 rounded-md"
                style={{ backgroundColor: x.c }}
              />
              <h3 className="text-base font-semibold">{x.t}</h3>
              <p className="mt-1 text-sm text-slate-600">{x.d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Email capture (no backend, just mailto fallback) */}
      <section className="mx-auto max-w-3xl px-6 pb-24">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 text-center">
          <h4 className="text-lg font-semibold">Be first to know when we launch</h4>
          <p className="mt-1 text-sm text-slate-600">
            Leave your email and we’ll notify you as soon as the site goes live.
          </p>
          <form
            action="mailto:hello@cloudondemand.ro"
            method="post"
            encType="text/plain"
            className="mx-auto mt-5 flex max-w-md gap-2"
          >
            <input
              type="email"
              required
              placeholder="you@company.com"
              className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm outline-none placeholder:text-slate-400 focus:ring-2 focus:ring-[#003594]/30"
            />
            <button
              type="submit"
              className="whitespace-nowrap rounded-xl bg-[#003594] px-5 py-3 text-sm font-semibold text-white hover:opacity-95 focus:outline-none focus:ring-2 focus:ring-[#003594]/40"
            >
              Notify me
            </button>
          </form>
          <p className="mt-3 text-xs text-slate-500">
            We respect your inbox. Unsubscribe anytime.
          </p>
        </div>
      </section>

      {/* Footer with brand palette */}
      <footer className="border-t border-slate-200 bg-white/80">
        <div className="mx-auto max-w-5xl px-6 py-8">
          <div className="flex flex-wrap items-center gap-2">
            {[
              { name: "White", hex: "#FFFFFF" },
              { name: "Orange", hex: "#FF6500" },
              { name: "Blue", hex: "#003594" },
              { name: "Yellow", hex: "#F6B500" },
              { name: "Purple", hex: "#702082" },
            ].map((c) => (
              <div
                key={c.hex}
                className="flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2"
              >
                <span
                  className="h-4 w-4 rounded"
                  style={{ backgroundColor: c.hex }}
                />
                <span className="text-xs font-medium">{c.name}</span>
                <span className="text-[10px] text-slate-500">{c.hex}</span>
              </div>
            ))}
          </div>
          <p className="mt-5 text-xs text-slate-500">
            © {new Date().getFullYear()} Cloud on Demand. All rights reserved.
          </p>
        </div>
      </footer>

      {/* Keyframe helpers (Tailwind arbitrary animations) */}
      <style>{`
        @keyframes fade {
          0%,100% { opacity: .25; transform: translateY(0) scale(1); }
          50% { opacity: 1; transform: translateY(-2px) scale(1.02); }
        }
        @keyframes pulse {
          0%,100% { transform: scale(1); }
          50% { transform: scale(1.04); }
        }
      `}</style>
    </main>
  );
}
