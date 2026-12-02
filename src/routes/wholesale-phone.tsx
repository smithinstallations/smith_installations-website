import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowLeft,
  ArrowRight,
  Calculator,
  Check,
  Mail,
  MapPin,
  Phone,
  PhoneCall,
} from "lucide-react";
import logoUrl from "@/assets/smith-installations-horizontal-color.svg?url";
import {
  calculatePhoneBill,
  calculateWholesaleCosts,
} from "@/lib/wholesale-phone";

export const Route = createFileRoute("/wholesale-phone")({
  component: WholesalePhonePage,
  head: () => ({
    meta: [
      { title: "Business Phone Pricing Calculator | Smith Installations LLC" },
      {
        name: "description",
        content:
          "Estimate monthly business phone service in Michigan with a line slider, $40 per-line pricing, taxes, 911 costs, and a separate wholesale minute and DID cost calculator.",
      },
      {
        property: "og:title",
        content: "Business Phone Pricing Calculator | Smith Installations LLC",
      },
      {
        property: "og:description",
        content:
          "Build a monthly Michigan business phone estimate with calling included, one account recovery fee, taxes, and estimated 911 costs.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
});

const currency = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
});
const number = new Intl.NumberFormat("en-US");

function WholesalePhonePage() {
  const [lines, setLines] = useState(5);
  const [minutesPerLine, setMinutesPerLine] = useState(1000);
  const estimate = calculatePhoneBill(lines);
  const wholesale = calculateWholesaleCosts({ lines, minutesPerLine });
  const lineLabel = lines === 1 ? "line" : "lines";
  const emailSubject = encodeURIComponent(
    `Business phone quote for ${lines} ${lineLabel}`,
  );
  const emailBody = encodeURIComponent(
    `Hi Smith Installations,\n\nI used the phone pricing calculator for ${lines} ${lineLabel}. The estimated monthly bill was ${currency.format(estimate.total)}.\n\nI would like an exact quote.\n\nBusiness name:\nService address:\nBest callback number:`,
  );

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <header className="border-b border-border">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-5">
          <Link to="/" aria-label="Smith Installations home">
            <img
              src={logoUrl}
              alt="Smith Installations LLC"
              className="h-10 w-auto sm:h-12"
            />
          </Link>
          <div className="flex items-center gap-4">
            <a
              href="tel:+15175186555"
              className="hidden text-sm font-semibold text-foreground hover:text-primary sm:inline"
            >
              (517) 518-6555
            </a>
            <Link
              to="/"
              hash="contact"
              className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
            >
              Get a quote
            </Link>
          </div>
        </div>
      </header>

      <main className="flex-1">
        <section className="px-6 py-16 sm:py-20">
          <div className="mx-auto max-w-3xl text-center">
            <p className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2 text-sm font-medium text-card-foreground">
              <MapPin className="h-4 w-4 text-primary" aria-hidden="true" />
              Business phone service across Michigan
            </p>
            <h1 className="mt-6 text-4xl font-bold tracking-tight sm:text-5xl">
              A clearer monthly phone bill starts here
            </h1>
            <p className="mt-6 text-lg text-muted-foreground">
              Calling is included at <strong className="text-foreground">$40 per line</strong>.
              Add one $4 recovery fee per account, estimated 911 costs, and Michigan
              telecommunications tax for a straightforward monthly estimate.
            </p>
            <ul className="mt-8 flex flex-wrap justify-center gap-x-5 gap-y-2 text-sm text-muted-foreground">
              <li className="flex items-center gap-1.5">
                <Check className="h-4 w-4 text-primary" aria-hidden="true" />
                Calling included
              </li>
              <li className="flex items-center gap-1.5">
                <Check className="h-4 w-4 text-primary" aria-hidden="true" />
                Local Michigan support
              </li>
              <li className="flex items-center gap-1.5">
                <Check className="h-4 w-4 text-primary" aria-hidden="true" />
                No usage added to the customer estimate
              </li>
            </ul>
          </div>
        </section>

        <section id="estimate" className="border-t border-border px-6 py-16">
          <div className="mx-auto max-w-5xl">
            <div className="mb-8 flex items-center gap-3">
              <span className="rounded-lg bg-accent p-2 text-accent-foreground">
                <Calculator className="h-5 w-5 text-primary" aria-hidden="true" />
              </span>
              <div>
                <h2 className="text-2xl font-semibold tracking-tight">
                  Estimate your monthly bill
                </h2>
                <p className="mt-1 text-sm text-muted-foreground">
                  Move the slider to match the number of phone lines you need.
                </p>
              </div>
            </div>

            <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
              <div className="grid lg:grid-cols-2">
                <div className="p-6 text-card-foreground sm:p-8">
                  <div className="flex items-end justify-between gap-4">
                    <label htmlFor="lines" className="font-semibold">
                      Phone lines
                    </label>
                    <output
                      htmlFor="lines"
                      className="text-3xl font-bold tracking-tight text-primary"
                    >
                      {lines}
                    </output>
                  </div>
                  <input
                    id="lines"
                    type="range"
                    min="1"
                    max="100"
                    step="1"
                    value={lines}
                    onChange={(event) => setLines(Number(event.target.value))}
                    className="mt-6 w-full accent-primary"
                    aria-valuetext={`${lines} ${lineLabel}`}
                  />
                  <div className="mt-2 flex justify-between text-xs text-muted-foreground">
                    <span>1 line</span>
                    <span>100 lines</span>
                  </div>

                  <div className="mt-8 grid grid-cols-3 gap-3">
                    <div className="rounded-lg border border-border bg-background p-3">
                      <p className="text-lg font-semibold">$40</p>
                      <p className="mt-1 text-xs text-muted-foreground">Per line / month</p>
                    </div>
                    <div className="rounded-lg border border-border bg-background p-3">
                      <p className="text-lg font-semibold">$4</p>
                      <p className="mt-1 text-xs text-muted-foreground">Once per account</p>
                    </div>
                    <div className="rounded-lg border border-border bg-background p-3">
                      <p className="text-lg font-semibold">$3.50</p>
                      <p className="mt-1 text-xs text-muted-foreground">Estimated 911 / line</p>
                    </div>
                  </div>

                  <p className="mt-6 text-sm leading-6 text-muted-foreground">
                    The 6% tax estimate is applied to monthly service and the account
                    recovery fee. Estimated 911 charges are then added separately.
                  </p>
                </div>

                <div className="bg-secondary p-6 text-secondary-foreground sm:p-8">
                  <div aria-live="polite">
                    <p className="text-sm font-medium text-secondary-foreground/80">
                      Estimated monthly bill
                    </p>
                    <p className="mt-2 text-4xl font-bold tracking-tight sm:text-5xl">
                      {currency.format(estimate.total)}
                    </p>
                    <p className="mt-2 text-sm text-secondary-foreground/80">
                      {lines} {lineLabel} · {currency.format(estimate.perLine)} effective per line
                    </p>
                  </div>

                  <dl className="mt-8 space-y-4 border-t border-secondary-foreground/20 pt-6 text-sm">
                    <div className="flex justify-between gap-4">
                      <dt className="text-secondary-foreground/80">
                        Phone service ({lines} × $40)
                      </dt>
                      <dd className="font-medium">{currency.format(estimate.service)}</dd>
                    </div>
                    <div className="flex justify-between gap-4">
                      <dt className="text-secondary-foreground/80">
                        Recovery fee (one per account)
                      </dt>
                      <dd className="font-medium">{currency.format(estimate.recoveryFee)}</dd>
                    </div>
                    <div className="flex justify-between gap-4">
                      <dt className="text-secondary-foreground/80">
                        Michigan telecom tax (6%)
                      </dt>
                      <dd className="font-medium">{currency.format(estimate.michiganTax)}</dd>
                    </div>
                    <div className="flex justify-between gap-4">
                      <dt className="text-secondary-foreground/80">
                        Estimated 911 ({lines} × $3.50)
                      </dt>
                      <dd className="font-medium">{currency.format(estimate.estimated911)}</dd>
                    </div>
                  </dl>

                  <a
                    href={`mailto:projects@smithinstallations.com?subject=${emailSubject}&body=${emailBody}`}
                    className="mt-8 inline-flex w-full items-center justify-center gap-2 rounded-md bg-primary px-5 py-3 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
                  >
                    Request an exact quote
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                  <a
                    href="tel:+15175186555"
                    className="mt-4 flex items-center justify-center gap-2 text-sm font-semibold text-secondary-foreground hover:text-primary"
                  >
                    <Phone className="h-4 w-4" aria-hidden="true" />
                    Or call (517) 518-6555
                  </a>
                </div>
              </div>
            </div>

            <p className="mt-4 text-xs leading-5 text-muted-foreground">
              Planning estimate only, not a final invoice or tax advice. Actual taxes and
              surcharges can vary by service address, call mix, and carrier. Equipment,
              number porting, international calling, and one-time charges are not included.
            </p>
          </div>
        </section>

        <section className="border-t border-border px-6 py-16">
          <div className="mx-auto max-w-5xl rounded-2xl border border-border bg-card p-6 text-card-foreground shadow-sm sm:p-8">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
              <div>
                <p className="text-sm font-semibold text-primary">Internal cost check</p>
                <h2 className="mt-2 text-2xl font-semibold tracking-tight">
                  Wholesale minutes and DIDs
                </h2>
                <p className="mt-2 max-w-2xl text-sm leading-6 text-muted-foreground">
                  Estimate your upstream costs separately. This uses one DID per line and
                  does not change the customer bill above.
                </p>
              </div>
              <span className="w-fit rounded-full bg-muted px-3 py-1 text-xs font-medium text-muted-foreground">
                Not added to customer bill
              </span>
            </div>

            <div className="mt-8 grid gap-8 lg:grid-cols-2 lg:items-center">
              <div>
                <div className="flex items-end justify-between gap-4">
                  <label htmlFor="minutes" className="font-semibold">
                    Average minutes per line
                  </label>
                  <output htmlFor="minutes" className="text-xl font-bold text-primary">
                    {number.format(minutesPerLine)}
                  </output>
                </div>
                <input
                  id="minutes"
                  type="range"
                  min="0"
                  max="10000"
                  step="100"
                  value={minutesPerLine}
                  onChange={(event) => setMinutesPerLine(Number(event.target.value))}
                  className="mt-5 w-full accent-primary"
                  aria-valuetext={`${number.format(minutesPerLine)} minutes per line`}
                />
                <div className="mt-2 flex justify-between text-xs text-muted-foreground">
                  <span>0 minutes</span>
                  <span>10,000 minutes</span>
                </div>
                <p className="mt-4 text-sm text-muted-foreground">
                  {number.format(wholesale.totalMinutes)} total monthly minutes across {lines}{" "}
                  {lineLabel}.
                </p>
              </div>

              <dl className="grid grid-cols-3 gap-3">
                <div className="rounded-lg border border-border bg-background p-4">
                  <dt className="text-xs text-muted-foreground">Minutes at $0.003</dt>
                  <dd className="mt-2 text-xl font-semibold">
                    {currency.format(wholesale.minutesCost)}
                  </dd>
                </div>
                <div className="rounded-lg border border-border bg-background p-4">
                  <dt className="text-xs text-muted-foreground">DIDs at $0.50</dt>
                  <dd className="mt-2 text-xl font-semibold">
                    {currency.format(wholesale.didCost)}
                  </dd>
                </div>
                <div className="rounded-lg border border-border bg-accent p-4">
                  <dt className="text-xs text-muted-foreground">Monthly wholesale</dt>
                  <dd className="mt-2 text-xl font-semibold text-primary">
                    {currency.format(wholesale.total)}
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </section>

        <section className="border-t border-border px-6 py-16">
          <div className="mx-auto max-w-3xl text-center">
            <PhoneCall className="mx-auto h-8 w-8 text-primary" aria-hidden="true" />
            <h2 className="mt-4 text-3xl font-semibold tracking-tight">
              Ready to move your business phones?
            </h2>
            <p className="mt-3 text-muted-foreground">
              We will confirm your service address, calling needs, number porting, and exact
              monthly costs before anything is installed.
            </p>
            <div className="mt-7 flex flex-wrap justify-center gap-4">
              <a
                href="tel:+15175186555"
                className="inline-flex items-center justify-center gap-2 rounded-md bg-primary px-5 py-3 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                Call (517) 518-6555
              </a>
              <a
                href="mailto:projects@smithinstallations.com"
                className="inline-flex items-center justify-center gap-2 rounded-md border border-input bg-background px-5 py-3 text-sm font-medium text-foreground transition-colors hover:bg-accent"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                Email projects@smithinstallations.com
              </a>
            </div>
            <Link
              to="/"
              hash="services"
              className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-foreground hover:text-primary"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              Back to all services
            </Link>
          </div>
        </section>
      </main>

      <footer className="border-t border-border px-6 py-8">
        <div className="mx-auto max-w-5xl space-y-2 text-center text-sm text-muted-foreground">
          <p>
            Howell, Michigan · Serving businesses across Michigan ·{" "}
            <a
              href="tel:+15175186555"
              className="font-semibold text-foreground hover:text-primary"
            >
              (517) 518-6555
            </a>{" "}
            ·{" "}
            <a
              href="mailto:projects@smithinstallations.com"
              className="font-semibold text-foreground hover:text-primary"
            >
              projects@smithinstallations.com
            </a>
          </p>
          <p>&copy; {new Date().getFullYear()} Smith Installations LLC. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
