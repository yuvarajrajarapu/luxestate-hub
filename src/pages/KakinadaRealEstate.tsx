import {
  ArrowDown,
  ArrowRight,
  BadgeCheck,
  Building2,
  FileCheck2,
  Home,
  MapPin,
  PhoneCall,
  Plus,
  Trees,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import CustomerEnquirySection from '@/components/home/CustomerEnquirySection';
import Footer from '@/components/layout/Footer';
import Header from '@/components/layout/Header';
import PageSeo from '@/components/seo/PageSeo';

const propertyOptions = [
  {
    number: '01',
    category: 'BUY · SELL',
    icon: Home,
    title: 'Homes and flats',
    description: 'Explore residential listings and talk with the team about the area, budget and details that matter to you.',
    href: '/properties?category=buy',
    link: 'Browse properties for sale',
  },
  {
    number: '02',
    category: 'LAND · PLOTS',
    icon: Trees,
    title: 'Plots and land',
    description: 'Compare land options and ask about site information, surveys and the records to review before you proceed.',
    href: '/land/plot',
    link: 'Explore plots',
  },
  {
    number: '03',
    category: 'COMMERCIAL',
    icon: Building2,
    title: 'Commercial property',
    description: 'Discuss commercial property for sale, rent or lease and confirm current availability with the team.',
    href: '/properties?categorySlug=commercial-space-for-rent-lease',
    link: 'View commercial listings',
  },
  {
    number: '04',
    category: 'PAPERWORK',
    icon: FileCheck2,
    title: 'Documents and next steps',
    description: 'Get practical support with property paperwork, registration processing and other transaction services.',
    href: '/services',
    link: 'See all services',
  },
];

const faqs = [
  {
    question: 'Where is UMY Infra located in Kakinada?',
    answer: 'The office is opposite Jampeta Bank, at Ramanayyapeta Market near Sarpavaram Junction, Kakinada - 533005.',
  },
  {
    question: 'Can UMY Infra help me buy, sell or rent a property?',
    answer: 'Yes. Share the property type, preferred location and whether you want to buy, sell, rent or lease. The team can discuss your requirements and confirm current options.',
  },
  {
    question: 'What property services are available?',
    answer: 'Services include support for bank loan facilities, building plan approvals, survey reports, link documents, document preparation, registration processing, legal verification and valuation.',
  },
  {
    question: 'Does UMY Infra only list properties in Kakinada?',
    answer: 'UMY Infra is based in Kakinada and also features properties in other Indian markets. Contact the team to confirm availability in the location you are interested in.',
  },
];

const KakinadaRealEstate = () => (
  <div className="min-h-screen bg-background">
    <PageSeo
      title="Real Estate Agents in Kakinada | UMY Infra"
      description="Looking for real estate agents in Kakinada? Contact UMY Infra for property buying, selling and renting support, local services and current listings."
      path="/real-estate-agents-kakinada"
    />
    <Header />

    <main className="pt-16">
      <section className="relative isolate overflow-hidden bg-slate-950 text-white">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "linear-gradient(90deg, rgba(9, 24, 43, 0.96) 0%, rgba(12, 31, 51, 0.88) 48%, rgba(12, 31, 51, 0.48) 100%), url('/hero-bg.avif')",
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-36 -top-40 z-0 h-[34rem] w-[34rem] rounded-full border border-white/10"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-20 -top-24 z-0 h-[26rem] w-[26rem] rounded-full border border-white/10"
        />

        <div className="container relative z-10 mx-auto grid gap-10 px-4 py-16 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-12 lg:py-24">
          <div className="max-w-3xl">
            <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-white/85 backdrop-blur">
              <BadgeCheck className="h-4 w-4 text-amber-300" aria-hidden="true" />
              UMY Infra · Kakinada
            </p>
            <h1 className="font-display text-4xl font-semibold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">
              Real Estate Agents in
              <span className="block text-amber-300">Kakinada.</span>
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-7 text-white/75 md:text-lg md:leading-8">
              Buying, selling or renting is more than finding a property. Get local guidance on homes, plots and commercial spaces, plus support with the steps and paperwork around your move.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#local-options"
                className="inline-flex min-h-12 items-center gap-2 rounded-full bg-amber-300 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-amber-200"
              >
                Explore property options
                <ArrowDown className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href="#enquiry"
                className="inline-flex min-h-12 items-center gap-2 rounded-full border border-white/30 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
              >
                Talk to our team
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          <aside className="mx-auto w-full max-w-xl rounded-[2rem] border border-white/15 bg-slate-950/60 p-6 shadow-2xl shadow-black/20 backdrop-blur-md md:p-8">
            <div className="flex items-start gap-4">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-amber-300 text-slate-950">
                <MapPin className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-amber-300">
                  Kakinada office
                </p>
                <h2 className="mt-2 text-2xl font-semibold leading-tight">
                  Local help, one conversation away.
                </h2>
              </div>
            </div>
            <address className="mt-6 border-t border-white/10 pt-5 text-sm not-italic leading-6 text-white/75">
              Opp. Jampeta Bank, Ramanayyapeta Market, Sarpavaram Junction, Kakinada - 533005
            </address>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href="tel:+919059611547"
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-slate-100"
              >
                <PhoneCall className="h-4 w-4" aria-hidden="true" />
                Call UMY Infra
              </a>
              <a
                href="https://www.google.com/maps/search/?api=1&query=UMY+Infra%2C+Opp.+Jampeta+Bank%2C+Ramanayyapeta+Market%2C+Sarpavaram+Jn%2C+Kakinada+533005"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-white/25 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-white/10"
              >
                Get directions
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </aside>
        </div>
        <div aria-hidden="true" className="absolute bottom-0 left-0 h-px w-full bg-gradient-to-r from-transparent via-amber-300/70 to-transparent" />
      </section>

      <section
        id="local-options"
        className="scroll-mt-20 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-slate-100 via-slate-50 to-white py-10 md:py-14"
        aria-labelledby="local-options-heading"
      >
        <div className="container mx-auto px-4">
          <div className="mb-6 grid gap-4 md:mb-8 md:grid-cols-2 md:items-start md:gap-10">
            <div className="min-w-0 max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-primary">
                Your Kakinada property guide
              </p>
              <h2 id="local-options-heading" className="mt-3 font-display text-3xl font-semibold tracking-tight text-slate-900 md:text-4xl">
                Start with what you need.
                <span className="block text-slate-500">We will help with the next step.</span>
              </h2>
            </div>
            <p className="min-w-0 max-w-md text-sm leading-6 text-slate-600 md:mt-8 md:text-base md:leading-7">
              Share what you are looking for and the team can help you understand the available property and service options. Confirm current listing locations directly with UMY Infra.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 2xl:grid-cols-4">
            {propertyOptions.map(({ number, category, icon: Icon, title, description, href, link }) => (
              <article
                key={number}
                className="group overflow-hidden rounded-xl border border-slate-200/80 bg-white shadow-[0_4px_18px_rgba(15,23,42,0.05)] transition duration-300 hover:-translate-y-1 hover:border-slate-300 hover:shadow-[0_16px_38px_rgba(15,23,42,0.1)]"
              >
                <div className="p-5 md:p-6">
                  <div className="mb-3 flex h-12 items-center justify-between gap-3 rounded-xl border border-slate-100 bg-slate-50 px-3">
                    <span className="max-w-full rounded-full border border-white bg-white px-2.5 py-1 text-[10px] font-bold tracking-[0.14em] text-slate-700 shadow-sm">
                      {category}
                    </span>
                    <div className="flex shrink-0 items-center gap-2.5">
                      <span className="text-xs font-semibold tabular-nums text-slate-500">
                        {number} / 04
                      </span>
                      <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-800/80 transition duration-300 group-hover:-translate-y-0.5 group-hover:border-slate-300">
                        <Icon className="h-5 w-5" strokeWidth={1.6} aria-hidden="true" />
                      </span>
                    </div>
                  </div>
                  <h3 className="text-lg font-semibold leading-snug tracking-tight text-slate-900">
                    {title}
                  </h3>
                  <p className="mt-3 text-sm leading-6 text-slate-600">
                    {description}
                  </p>
                  <Link
                    to={href}
                    className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline"
                  >
                    {link}
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-8 grid gap-5 rounded-2xl bg-primary p-6 text-primary-foreground sm:p-8 md:grid-cols-[1fr_auto] md:items-center md:gap-8">
            <div className="space-y-2">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-primary-foreground/65">
                Not sure where to start?
              </p>
              <h3 className="text-xl font-semibold leading-tight md:text-2xl">
                Tell us what you are buying, selling or renting.
              </h3>
            </div>
            <a
              href="#enquiry"
              className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-white px-6 py-3 text-sm font-semibold text-primary transition hover:bg-slate-100 md:w-auto"
            >
              Request a callback
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      <section className="bg-slate-50 py-10 md:py-14" aria-labelledby="kakinada-faq-heading">
        <div className="container mx-auto grid gap-6 px-4 md:grid-cols-[0.9fr_1.1fr] md:items-start md:gap-8 lg:grid-cols-[0.75fr_1.25fr] lg:gap-12">
          <div className="max-w-md">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-primary">A few helpful details</p>
            <h2 id="kakinada-faq-heading" className="mt-3 font-display text-3xl font-semibold tracking-tight text-slate-900 md:text-4xl">
              Kakinada property questions.
            </h2>
            <p className="mt-4 text-sm leading-6 text-slate-600 md:text-base md:leading-7">
              Need a specific answer? Send an enquiry and the UMY Infra team can help you find the right information.
            </p>
          </div>
          <div className="space-y-3">
            {faqs.map(({ question, answer }) => (
              <details
                key={question}
                className="group rounded-xl border border-slate-200 bg-white px-5 py-4 shadow-[0_4px_18px_rgba(15,23,42,0.03)] open:border-slate-300 open:shadow-sm"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-slate-900 marker:hidden">
                  {question}
                  <Plus className="h-5 w-5 shrink-0 text-primary transition-transform group-open:rotate-45" aria-hidden="true" />
                </summary>
                <p className="mt-3 max-w-3xl pr-8 text-sm leading-6 text-slate-600">
                  {answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <div id="enquiry" className="scroll-mt-16">
        <CustomerEnquirySection compact />
      </div>
    </main>

    <Footer />
  </div>
);

export default KakinadaRealEstate;
