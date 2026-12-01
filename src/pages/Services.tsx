import { ArrowDown, ArrowRight, BadgeCheck, Check, Compass, FileCheck2, Landmark } from 'lucide-react';
import CustomerEnquirySection from '@/components/home/CustomerEnquirySection';
import Footer from '@/components/layout/Footer';
import Header from '@/components/layout/Header';
import PageSeo from '@/components/seo/PageSeo';

const services = [
  {
    number: '01',
    category: 'FINANCING',
    title: 'Bank Loan Facilities',
    image: '/images/services/bank-loan.svg',
    imageAlt: 'Illustration of a home, bank and financing documents',
    description:
      'Buying a property can feel like a financial maze. We help you explore bank-loan pathways and organize the paperwork lenders may request, so you can understand your options and keep your purchase moving. Loan approval and terms are decided by the lender.',
  },
  {
    number: '02',
    category: 'PLANNING',
    title: 'Building Plan Approvals',
    image: '/images/services/building-plan.svg',
    imageAlt: 'Architectural building plan with an approval mark',
    description:
      'Planning to build or sell a property with plans in place? We help you navigate the building-plan approval process and related paperwork. Buyers can better understand building readiness, while sellers can present important plan records clearly.',
  },
  {
    number: '03',
    category: 'LAND & SITE',
    title: 'Survey Reports',
    image: '/images/services/survey-report.svg',
    imageAlt: 'A surveyed land plot with boundary markers and a compass',
    description:
      'A survey report can make a plot easier to understand before you commit. We coordinate survey information that helps buyers assess measurements and boundaries, and gives sellers clearer site details to share with interested parties.',
  },
  {
    number: '04',
    category: 'PROPERTY RECORDS',
    title: 'Link Document Services',
    image: '/images/services/link-documents.svg',
    imageAlt: 'Connected property records showing a document history',
    description:
      'Property ownership history can be confusing. We help gather and organize link documents so buyers have records to discuss during due diligence and sellers can prepare requested ownership paperwork ahead of time.',
  },
  {
    number: '05',
    category: 'TRANSACTION SUPPORT',
    title: 'Documents Preparation & Registration Processing',
    image: '/images/services/registration.svg',
    imageAlt: 'Property papers being prepared for a registration appointment',
    description:
      'From preparing transaction paperwork to getting ready for registration, we help buyers and sellers keep documents organized and understand what comes next. A clear checklist can reduce last-minute back-and-forth.',
  },
  {
    number: '06',
    category: 'DUE DILIGENCE',
    title: 'Legal Verification & Valuation Services',
    image: '/images/services/legal-valuation.svg',
    imageAlt: 'A home being reviewed with a magnifying glass and valuation chart',
    description:
      'Before agreeing on a price, it helps to have a clearer picture. We support document verification and property valuation, helping buyers make informed decisions and sellers respond to enquiries with organized information.',
  },
];

const journeySteps = [
  { icon: Compass, label: 'Understand your options' },
  { icon: FileCheck2, label: 'Get records in order' },
  { icon: Landmark, label: 'Prepare for the next step' },
];

const Services = () => (
  <div className="min-h-screen bg-background">
    <PageSeo
      title="Our Services | UMY Infra"
      description="Explore UMY Infra's property loan, plan approval, survey, documentation, registration, legal verification, and valuation support in Kakinada."
      path="/services"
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
              <BadgeCheck className="h-4 w-4 text-amber-300" />
              UMY Infra · Kakinada
            </p>
            <h1 className="font-display text-4xl font-semibold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">
              A clearer path to
              <span className="block text-amber-300">your next property move.</span>
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-7 text-white/75 md:text-lg md:leading-8">
              Buying or selling is more than finding the right property. Get practical support with financing,
              site information, paperwork and the steps that help a transaction move forward.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#services"
                className="inline-flex items-center gap-2 rounded-full bg-amber-300 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-amber-200"
              >
                Explore our services
                <ArrowDown className="h-4 w-4" />
              </a>
              <a
                href="#enquiry"
                className="inline-flex items-center gap-2 rounded-full border border-white/30 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
              >
                Talk to our team
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </div>

          <aside className="mx-auto w-full max-w-xl rounded-[2rem] border border-white/15 bg-slate-950/55 p-6 shadow-2xl shadow-black/20 backdrop-blur-md md:p-8">
            <div className="mb-7 flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-amber-300">
                  Your property journey
                </p>
                <h2 className="mt-2 text-2xl font-semibold leading-tight">
                  Small steps. More clarity.
                </h2>
              </div>
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-amber-300 text-slate-950">
                <Check className="h-5 w-5" />
              </span>
            </div>
            <ol className="space-y-3">
              {journeySteps.map(({ icon: Icon, label }, index) => (
                <li
                  key={label}
                  className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.06] p-4"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10 text-amber-300">
                    <Icon className="h-5 w-5" />
                  </span>
                  <span className="flex-1 text-sm font-medium text-white/90">{label}</span>
                  <span className="text-xs font-semibold tabular-nums text-white/45">0{index + 1}</span>
                </li>
              ))}
            </ol>
            <p className="mt-5 text-xs leading-5 text-white/55">
              Tell us what you are planning, and we will help you find a useful next step.
            </p>
          </aside>
        </div>
        <div aria-hidden="true" className="absolute bottom-0 left-0 h-px w-full bg-gradient-to-r from-transparent via-amber-300/70 to-transparent" />
      </section>

      <section
        id="services"
        className="scroll-mt-20 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-slate-100 via-slate-50 to-white pt-16 pb-8 md:pt-24 md:pb-8"
        aria-labelledby="services-list-heading"
      >
        <div className="container mx-auto px-4">
          <div className="mb-10 flex flex-col gap-5 md:mb-14 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-primary">Support that moves you forward</p>
              <h2 id="services-list-heading" className="mt-3 font-display text-3xl font-semibold tracking-tight text-slate-900 md:text-4xl">
                The details matter.
                <span className="block text-slate-500">We help make them easier.</span>
              </h2>
            </div>
            <p className="max-w-md text-sm leading-6 text-slate-600 md:text-base md:leading-7">
              Explore the services that can help buyers make informed decisions and help sellers get ready for the conversations ahead.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 2xl:grid-cols-3">
            {services.map((service) => (
              <article
                key={service.number}
                className="group overflow-hidden rounded-xl border border-slate-200/80 bg-white shadow-[0_4px_18px_rgba(15,23,42,0.05)] transition duration-300 hover:-translate-y-1 hover:border-slate-300 hover:shadow-[0_16px_38px_rgba(15,23,42,0.1)]"
              >
                <div className="relative overflow-hidden bg-slate-100">
                  <img
                    src={service.image}
                    alt={service.imageAlt}
                    width="640"
                    height="420"
                    loading="lazy"
                    className="aspect-[16/9] w-full object-cover transition duration-500 group-hover:scale-[1.03]"
                  />
                  <span className="absolute left-4 top-4 rounded-full border border-white/70 bg-white/90 px-3 py-1.5 text-[10px] font-bold tracking-[0.16em] text-slate-700 shadow-sm backdrop-blur">
                    {service.category}
                  </span>
                  <span className="absolute bottom-4 right-4 flex h-10 w-10 items-center justify-center rounded-full bg-slate-950/85 text-sm font-semibold tabular-nums text-white backdrop-blur">
                    {service.number}
                  </span>
                </div>
                <div className="p-5 md:p-6">
                  <h3 className="text-lg font-semibold leading-snug tracking-tight text-slate-900">
                    {service.title}
                  </h3>
                  <p className="mt-3 text-sm leading-6 text-slate-600">
                    {service.description}
                  </p>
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
                Tell us what you are buying or selling.
              </h3>
            </div>
            <a
              href="#enquiry"
              className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-white px-6 py-3 text-sm font-semibold text-primary transition hover:bg-slate-100 md:w-auto"
            >
              Request a callback
              <ArrowRight className="h-4 w-4" />
            </a>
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

export default Services;
