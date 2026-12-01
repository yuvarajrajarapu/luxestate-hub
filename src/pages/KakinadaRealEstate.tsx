import { ArrowRight, Building2, FileCheck2, Home, MapPin, Trees } from 'lucide-react';
import CustomerEnquirySection from '@/components/home/CustomerEnquirySection';
import Footer from '@/components/layout/Footer';
import Header from '@/components/layout/Header';
import PageSeo from '@/components/seo/PageSeo';
import { Link } from 'react-router-dom';

const propertyOptions = [
  {
    icon: Home,
    title: 'Homes and flats',
    description: 'Explore current residential property listings and contact UMY Infra about availability.',
    href: '/properties?category=buy',
    link: 'Browse properties for sale',
  },
  {
    icon: Trees,
    title: 'Plots and land',
    description: 'Review land and plot options, with survey and site information to support your next steps.',
    href: '/land/plot',
    link: 'Explore plots',
  },
  {
    icon: Building2,
    title: 'Commercial property',
    description: 'Find commercial spaces and discuss sale, rent or lease requirements with the team.',
    href: '/properties?categorySlug=commercial-space-for-rent-lease',
    link: 'View commercial listings',
  },
  {
    icon: FileCheck2,
    title: 'Transaction support',
    description: 'Get help with property documents, registration processing, plan approvals and valuation services.',
    href: '/services',
    link: 'See UMY Infra services',
  },
];

const faqs = [
  {
    question: 'Where is UMY Infra located in Kakinada?',
    answer: 'The office is opposite Jampeta Bank, at Ramanayyapeta Market near Sarpavaram Junction, Kakinada - 533005.',
  },
  {
    question: 'Can UMY Infra help me buy, sell or rent a property?',
    answer: 'Yes. Contact the team with the property type, preferred location and whether you want to buy, sell, rent or lease. They can discuss current listings and your requirements.',
  },
  {
    question: 'What property services are available?',
    answer: 'UMY Infra lists support for bank loan facilities, building plan approvals, survey reports, link documents, document preparation, registration processing, legal verification and valuation.',
  },
  {
    question: 'Does UMY Infra only list properties in Kakinada?',
    answer: 'UMY Infra is based in Kakinada and the website also features properties in other Indian markets. Ask the team to confirm availability for the location you are interested in.',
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
      <section className="bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 py-16 md:py-24">
          <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-primary-foreground/20 bg-primary-foreground/10 px-4 py-2 text-sm font-medium">
            <MapPin className="h-4 w-4" aria-hidden="true" />
            Kakinada, Andhra Pradesh
          </p>
          <h1 className="max-w-4xl font-display text-4xl font-bold leading-tight md:text-5xl">
            Real Estate Agents in Kakinada
          </h1>
          <p className="mt-5 max-w-3xl text-lg leading-8 text-primary-foreground/80">
            Buying, selling or renting property is easier when the next steps are clear. UMY Infra helps people explore homes, flats, plots and commercial property, with transaction support from its Kakinada office.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#enquiry"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-white px-6 py-3 font-semibold text-primary transition hover:bg-slate-100"
            >
              Talk to a local agent
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <Link
              to="/properties"
              className="inline-flex min-h-12 items-center justify-center rounded-lg border border-primary-foreground/30 px-6 py-3 font-semibold text-primary-foreground transition hover:bg-primary-foreground/10"
            >
              Browse property listings
            </Link>
          </div>
        </div>
      </section>

      <section className="container mx-auto px-4 py-14 md:py-20" aria-labelledby="local-options-heading">
        <div className="mb-8 max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-wider text-primary">Local property support</p>
          <h2 id="local-options-heading" className="mt-2 text-3xl font-bold text-foreground md:text-4xl">
            Find the right next step in Kakinada
          </h2>
          <p className="mt-4 leading-7 text-muted-foreground">
            Whether you are comparing a home, looking for land or preparing to sell or rent, start with the property type and details that matter to you. Listing availability changes, so contact the team to confirm current options.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          {propertyOptions.map(({ icon: Icon, title, description, href, link }) => (
            <article key={title} className="rounded-xl border border-border bg-card p-6 shadow-sm">
              <span className="mb-4 flex h-11 w-11 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <Icon className="h-5 w-5" aria-hidden="true" />
              </span>
              <h3 className="text-xl font-semibold text-foreground">{title}</h3>
              <p className="mt-2 leading-6 text-muted-foreground">{description}</p>
              <Link to={href} className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline">
                {link}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-slate-50 py-14 md:py-20" aria-labelledby="office-heading">
        <div className="container mx-auto grid gap-8 px-4 md:grid-cols-2 md:items-center">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-primary">Visit or get in touch</p>
            <h2 id="office-heading" className="mt-2 text-3xl font-bold text-foreground">
              Speak with UMY Infra in Kakinada
            </h2>
            <p className="mt-4 leading-7 text-muted-foreground">
              Share what you are looking for and the team can help you understand the available property and transaction-service options.
            </p>
          </div>
          <address className="not-italic rounded-xl border border-border bg-white p-6 shadow-sm">
            <p className="font-semibold text-foreground">UMY Infra</p>
            <p className="mt-3 flex items-start gap-3 text-muted-foreground">
              <MapPin className="mt-1 h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
              <span>Opp. Jampeta Bank, Ramanayyapeta Market, Sarpavaram Junction, Kakinada - 533005</span>
            </p>
            <a className="mt-4 inline-flex font-medium text-primary hover:underline" href="tel:+919059611547">
              +91 90596 11547
            </a>
            <span className="mx-3 text-muted-foreground" aria-hidden="true">·</span>
            <a className="font-medium text-primary hover:underline" href="mailto:info@umyinfra.in">
              info@umyinfra.in
            </a>
          </address>
        </div>
      </section>

      <section className="container mx-auto px-4 py-14 md:py-20" aria-labelledby="kakinada-faq-heading">
        <div className="mx-auto max-w-3xl">
          <h2 id="kakinada-faq-heading" className="mb-6 text-3xl font-bold text-foreground">
            Kakinada property questions
          </h2>
          <div className="divide-y divide-border border-y border-border">
            {faqs.map(({ question, answer }) => (
              <details key={question} className="group py-5">
                <summary className="cursor-pointer list-none pr-6 font-semibold text-foreground marker:hidden">
                  {question}
                </summary>
                <p className="mt-3 leading-7 text-muted-foreground">{answer}</p>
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
