import { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  Beaker,
  Boxes,
  ChevronRight,
  CircleDollarSign,
  Factory,
  FlaskConical,
  Globe2,
  Leaf,
  LineChart,
  LogIn,
  Menu,
  PackageCheck,
  Play,
  Recycle,
  Sprout,
  Sparkles,
  Timer,
  TrendingUp,
  UserPlus,
  Users,
  X
} from 'lucide-react';
import BoomerangVideoBg from './BoomerangVideoBg';

const BG_VIDEO =
  'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260511_131941_d136af49-e243-493a-be14-6ff3f24e09e6.mp4';

const navLinks = [
  { href: '#problem', label: 'Purpose' },
  { href: '#process', label: 'The Process' },
  { href: '#returns', label: 'Growth' }
];

const stats = [
  { value: '1,369', label: 'tons of styrofoam buried in US landfills every day' },
  { value: '<4%', label: 'of styrofoam is recycled in the United States' },
  { value: '500+', label: 'years for styrofoam to decompose' },
  { value: '31%', label: 'projected US plastic packaging waste growth by 2040' }
];

const processSteps = [
  { title: 'Collect', text: 'Coffee grounds and cardboard are captured from local waste streams.', icon: Recycle },
  { title: 'Pasteurize', text: 'Heat treatment reduces contamination while preserving nutrients.', icon: Beaker },
  { title: 'Inoculate', text: 'Oyster mushroom spawn is mixed into the cooled substrate.', icon: Sprout },
  { title: 'Grow', text: 'Mycelium binds every particle into a rigid molded composite.', icon: Timer },
  { title: 'Finish', text: 'The dried insert becomes protective, lightweight packaging.', icon: PackageCheck }
];

const financials = [
  { year: '2026', revenue: 2500, profit: 1700, clients: 8 },
  { year: '2027', revenue: 18000, profit: 12000, clients: 30 },
  { year: '2028', revenue: 85000, profit: 57000, clients: 80 },
  { year: '2029', revenue: 250000, profit: 175000, clients: 200 },
  { year: '2030', revenue: 600000, profit: 420000, clients: 500 }
];

const founders = [
  { name: 'Jayden Ahn', role: 'CEO', focus: 'Operations, business strategy, and partner outreach' },
  { name: 'Shravan Yogentharan', role: 'CTO', focus: 'Substrate testing, growth process, and quality control' },
  { name: 'Bryan Feng', role: 'CFO', focus: 'Accounting, pricing, projections, and budget discipline' },
  { name: 'Akhil Chakravarthy', role: 'CMO', focus: 'Brand, social media, launch content, and sales funnel' }
];

const sdgs = [
  { number: '9', name: 'Industry & Innovation', color: 'bg-[#c94d78]' },
  { number: '11', name: 'Sustainable Cities', color: 'bg-[#d59b2d]' },
  { number: '12', name: 'Responsible Consumption', color: 'bg-[#b68222]' },
  { number: '13', name: 'Climate Action', color: 'bg-[#336443]' }
];

const proofMetrics = [
  { value: '$314B', label: 'global sustainable packaging market in 2025' },
  { value: '12.3%', label: 'compostable packaging segment CAGR' },
  { value: '$144', label: 'lean prototype-stage startup investment' },
  { value: '500', label: 'target regional clients by 2030' }
];

const operatingPillars = [
  {
    title: 'B2B custom packaging',
    text: 'Custom-molded inserts for local bakeries, candle makers, jewelry brands, Etsy sellers, and boutiques.',
    icon: Boxes
  },
  {
    title: 'DIY grow kits',
    text: 'Consumer and classroom kits that turn substrate, spawn, and molds into a teachable revenue line.',
    icon: PackageCheck
  },
  {
    title: 'Education workshops',
    text: 'Paid sustainability sessions that convert science demos into brand trust and local demand.',
    icon: Users
  }
];

const roadmap = [
  ['Q1 2026', 'R&D, substrate ratios, first growth cycles, and pilot conversations'],
  ['Q2 2026', 'SAGE competition, first local clients, DIY kit launch, and social content engine'],
  ['Q3 2026', 'Farmers markets, e-commerce, grant applications, and school workshops'],
  ['2027+', 'Regional B2B distribution, student licensing model, and patent exploration']
];

function currency(value: number) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0
  }).format(value);
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const maxRevenue = useMemo(() => Math.max(...financials.map((item) => item.revenue)), []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  useEffect(() => {
    const elements = Array.from(document.querySelectorAll<HTMLElement>('.reveal'));
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.18, rootMargin: '0px 0px -8% 0px' }
    );

    elements.forEach((element, index) => {
      element.style.setProperty('--reveal-delay', `${Math.min(index % 6, 5) * 80}ms`);
      observer.observe(element);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <main className="min-h-screen overflow-hidden bg-cream text-forest">
      <section className="grain relative min-h-screen overflow-hidden bg-[#ecdfc8] sm:h-screen">
        <div className="absolute inset-0">
          <BoomerangVideoBg src={BG_VIDEO} className="absolute inset-0 h-full w-full opacity-80" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_12%,rgba(247,241,230,0.86),rgba(247,241,230,0.58)_32%,rgba(239,228,207,0.24)_62%,rgba(31,42,29,0.38)_100%)]" />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(247,241,230,0.34),rgba(247,241,230,0.12)_48%,rgba(31,42,29,0.18))]" />
        </div>

        <nav className="absolute left-0 right-0 top-0 z-30 flex items-center justify-between px-4 py-4 sm:px-6 sm:py-6 md:px-10">
          <a href="#" className="flex items-center gap-2 text-[#2d3a2a]">
            <span className="text-lg font-semibold tracking-tight sm:text-xl md:text-2xl">
              Mycoform<sup className="text-[10px] font-medium sm:text-xs">TM</sup>
            </span>
          </a>

          <div className="hidden items-center gap-1 rounded-full border border-white/60 bg-white/70 py-1 pl-6 pr-1 shadow-sm backdrop-blur-md lg:flex">
            {navLinks.map((link, i) => (
              <a
                key={link.href}
                href={link.href}
                className={`px-3 py-2 text-sm transition-colors ${
                  i === 0 ? 'font-semibold text-forest' : 'font-medium text-bodygreen hover:text-forest'
                }`}
              >
                {link.label}
              </a>
            ))}
            <a
              href="#returns"
              className="ml-2 rounded-full bg-forest px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#2a3827]"
            >
              View Returns
            </a>
          </div>

          <div className="flex items-center gap-3 text-[#2d3a2a] sm:gap-6">
            <a href="#team" className="hidden items-center gap-2 text-sm font-medium transition-opacity hover:opacity-80 sm:flex">
              <UserPlus className="h-4 w-4" />
              Team
            </a>
            <a href="#contact" className="hidden items-center gap-2 text-sm font-medium transition-opacity hover:opacity-80 sm:flex">
              <LogIn className="h-4 w-4" />
              Contact
            </a>
            <button
              onClick={() => setMenuOpen((v) => !v)}
              className="relative flex h-10 w-10 items-center justify-center rounded-full border border-white/70 bg-white/70 text-forest backdrop-blur-md transition-all duration-300 hover:bg-white/90 lg:hidden"
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={menuOpen}
            >
              <Menu className={`absolute h-5 w-5 transition-all duration-300 ${menuOpen ? 'rotate-90 scale-50 opacity-0' : 'rotate-0 scale-100 opacity-100'}`} />
              <X className={`absolute h-5 w-5 transition-all duration-300 ${menuOpen ? 'rotate-0 scale-100 opacity-100' : '-rotate-90 scale-50 opacity-0'}`} />
            </button>
          </div>
        </nav>

        <div
          className={`fixed inset-0 z-20 transition-opacity duration-300 lg:hidden ${
            menuOpen ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'
          }`}
          onClick={() => setMenuOpen(false)}
        >
          <div className="absolute inset-0 bg-forest/40 backdrop-blur-sm" />
        </div>
        <div
          className={`fixed bottom-0 right-0 top-0 z-20 w-[85%] max-w-sm bg-white/95 shadow-2xl backdrop-blur-xl transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] lg:hidden ${
            menuOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          <div className="flex h-full flex-col px-8 pb-8 pt-24">
            {navLinks.map((link, i) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className={`border-b border-forest/10 py-4 text-2xl font-semibold text-forest transition-all duration-500 ${
                  menuOpen ? 'translate-x-0 opacity-100' : 'translate-x-8 opacity-0'
                }`}
                style={{ transitionDelay: menuOpen ? `${150 + i * 70}ms` : '0ms' }}
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setMenuOpen(false)}
              className="mt-8 rounded-full bg-forest px-5 py-3 text-center text-sm font-semibold text-white"
            >
              Contact Mycoform
            </a>
          </div>
        </div>

        <div className="hero-copy relative z-10 flex min-h-screen flex-col items-center px-4 pt-24 text-center sm:pt-28 md:pt-32">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/70 bg-white/60 px-4 py-2 text-sm font-semibold text-[#3d5638] shadow-sm backdrop-blur-md">
            <SparkDot />
            Centennial High School | Ellicott City, Maryland
          </div>
          <h1
            className="max-w-6xl text-[2.55rem] font-normal leading-[0.94] text-moss sm:text-6xl md:text-7xl lg:text-[5.45rem] xl:text-[6.15rem]"
            style={{ letterSpacing: '-0.035em' }}
          >
            Packaging that grows
            <br />
            <span className="text-leaf">from waste to soil</span>
          </h1>
          <p className="mt-6 max-w-xl px-2 text-sm leading-relaxed text-bodygreen sm:mt-8 sm:text-base md:text-lg">
            Mycoform transforms coffee grounds, cardboard, and mushroom mycelium into protective packaging that replaces styrofoam.
          </p>
        </div>

        <div className="absolute bottom-6 left-4 right-4 z-10 max-w-sm sm:bottom-8 sm:left-6 sm:right-auto md:bottom-10 md:left-10">
          <div className="mb-3 flex items-center gap-2 text-white drop-shadow-sm">
            <Sparkles className="h-4 w-4" />
            <span className="text-sm font-semibold sm:font-medium">
              BioPack Engine<sup className="text-[10px]">TM</sup>
            </span>
          </div>
          <p className="mb-6 max-w-xs text-xs font-medium leading-relaxed text-white/88 drop-shadow-sm sm:font-normal">
            Local waste becomes molded, shock-absorbing packaging in 5 to 7 days, then composts back into soil in 45 days.
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <a className="rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-forest shadow-sm transition-colors hover:bg-white/90 sm:px-6 sm:py-3" href="#process">
              See Process
            </a>
            <a className="text-sm font-semibold text-white transition-opacity hover:opacity-80 sm:font-medium" href="#impact">
              Know More.
            </a>
          </div>
        </div>

        <div className="hidden absolute bottom-8 right-6 z-10 items-center gap-2 text-sm text-white/90 sm:flex md:bottom-10 md:right-10">
          <a href="#science" className="flex h-6 w-6 items-center justify-center rounded-full bg-white/20 backdrop-blur-sm transition-colors hover:bg-white/30">
            <Play className="ml-0.5 h-3 w-3 fill-white text-white" />
          </a>
          <span className="font-medium">How we build?</span>
          <span className="text-white/60">5 steps</span>
        </div>
      </section>

      <section className="grain bg-cream py-20">
        <div className="section-shell">
          <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
            <div className="reveal">
              <p className="mb-4 text-sm font-semibold uppercase tracking-normal text-moss">The product</p>
              <h2 className="text-4xl font-normal leading-tight tracking-normal text-forest sm:text-6xl">
                A grown material with an industrial job.
              </h2>
              <p className="mt-6 max-w-xl text-base leading-8 text-bodygreen">
                Mycoform is not a decorative eco concept. It is molded packaging designed to cushion fragile goods, insulate shipments,
                and give small businesses a credible replacement for EPS styrofoam.
              </p>
              <div className="mt-8 grid gap-3 sm:grid-cols-3">
                {[
                  ['45 days', 'home composting timeline'],
                  ['9x', 'published EPS strength comparison'],
                  ['$0', 'fossil fuel feedstock in growth']
                ].map(([value, label]) => (
                  <div key={value} className="rounded-3xl bg-white/80 p-5 shadow-sm backdrop-blur">
                    <div className="text-3xl font-semibold text-moss">{value}</div>
                    <p className="mt-2 text-xs leading-5 text-bodygreen">{label}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="reveal relative mx-auto w-full max-w-xl">
              <div className="overflow-hidden rounded-[2rem] border border-white/70 bg-white/60 p-3 shadow-soft backdrop-blur-md">
                <img src="/assets/mycoform-product.png" alt="Mycoform mycelium packaging protecting fragile goods" className="h-[520px] w-full rounded-[1.5rem] object-cover" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#ecdfc8] pb-20">
        <div className="section-shell">
          <div className="reveal grid gap-4 rounded-[2rem] border border-white/70 bg-white/65 p-4 shadow-soft backdrop-blur-xl md:grid-cols-4">
            {proofMetrics.map((metric) => (
              <div key={metric.value} className="rounded-3xl bg-[#f7f1e6] p-5">
                <div className="text-3xl font-semibold text-moss">{metric.value}</div>
                <p className="mt-2 text-sm leading-6 text-bodygreen">{metric.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="problem" className="bg-forest py-20 text-white">
        <div className="section-shell">
          <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
            <div className="reveal">
              <p className="mb-4 text-sm font-semibold uppercase tracking-normal text-leaf">The problem</p>
              <h2 className="text-4xl font-normal leading-tight tracking-normal sm:text-6xl">
                Styrofoam works for shipping. It fails everything after.
              </h2>
              <p className="mt-6 max-w-xl text-base leading-8 text-white/72">
                The report frames the core need clearly: local businesses need protective packaging that cushions and insulates, but
                the affordable default is petroleum-based EPS that rarely gets recycled and persists for centuries.
              </p>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {stats.map((item) => (
                <div key={item.value} className="reveal stat-tile rounded-3xl border border-white/10 bg-white/[0.06] p-6">
                  <div className="text-5xl font-semibold text-leaf">{item.value}</div>
                  <p className="mt-4 text-sm leading-6 text-white/72">{item.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="process" className="grain bg-cream py-24">
        <div className="section-shell">
          <div className="grid gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
            <div className="reveal premium-media overflow-hidden rounded-[2rem] bg-white p-3 shadow-soft">
              <img src="/assets/mycoform-growth.png" alt="Mycelium growing through coffee grounds and cardboard in a mold" className="h-[520px] w-full rounded-[1.45rem] object-cover" />
            </div>
            <div className="reveal">
              <p className="mb-4 text-sm font-semibold uppercase tracking-normal text-moss">The process</p>
              <h2 className="text-4xl font-normal leading-tight tracking-normal text-forest sm:text-6xl">
                The fungus does the manufacturing.
              </h2>
              <p className="mt-5 max-w-2xl text-base leading-8 text-bodygreen">
                Mycoform converts a linear packaging model into a circular growth model. Waste becomes substrate, mycelium becomes
                structure, and the finished packaging returns to soil instead of landfill.
              </p>
              <div className="mt-8 grid gap-3">
                {processSteps.map((step, index) => {
                  const Icon = step.icon;
                  return (
                    <div key={step.title} className="reveal group grid grid-cols-[auto_1fr_auto] items-center gap-4 rounded-2xl bg-white p-4 shadow-sm transition-transform hover:-translate-y-1 hover:shadow-lift">
                      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#e0edd9] text-moss">
                        <Icon className="h-5 w-5" />
                      </div>
                      <div>
                        <div className="text-sm font-semibold text-forest">{index + 1}. {step.title}</div>
                        <p className="mt-1 text-sm leading-6 text-bodygreen">{step.text}</p>
                      </div>
                      <ChevronRight className="h-5 w-5 text-leaf transition-transform group-hover:translate-x-1" />
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="science" className="bg-[#f2e6d3] py-24">
        <div className="section-shell">
          <div className="reveal mb-12 max-w-3xl">
            <p className="mb-4 text-sm font-semibold uppercase tracking-normal text-moss">Material proof</p>
            <h2 className="text-4xl font-normal leading-tight tracking-normal text-forest sm:text-6xl">
              Built to compete with EPS, not just look sustainable.
            </h2>
          </div>
          <div className="grid gap-5 lg:grid-cols-3">
            {[
              { value: '2.49 MPa', label: 'published mycelium composite compressive strength', Icon: FlaskConical },
              { value: '5 to 7 days', label: 'oyster mushroom colonization cycle on cellulose-rich substrate', Icon: Timer },
              { value: '0 chemicals', label: 'no synthetic additives, no petroleum feedstock, no toxic byproducts', Icon: Leaf }
            ].map(({ value, label, Icon }) => (
              <div key={value} className="reveal premium-card rounded-3xl bg-white p-7 shadow-lift">
                <Icon className="h-7 w-7 text-moss" />
                <div className="mt-8 text-4xl font-semibold text-forest">{value}</div>
                <p className="mt-3 text-sm leading-6 text-bodygreen">{label}</p>
              </div>
            ))}
          </div>

          <div className="reveal mt-6 overflow-hidden rounded-[2rem] bg-white shadow-soft">
            <div className="grid grid-cols-4 bg-forest px-5 py-4 text-sm font-semibold text-white sm:grid-cols-5">
              <div>Property</div>
              <div>Mycoform</div>
              <div>EPS</div>
              <div>Molded pulp</div>
              <div className="hidden sm:block">PLA</div>
            </div>
            {[
              ['Home compostable', 'Yes', 'No', 'Yes', 'Industrial only'],
              ['Shock absorbent', 'Yes', 'Yes', 'Limited', 'No'],
              ['Insulating', 'Yes', 'Yes', 'No', 'No'],
              ['Made from waste', '100%', 'Petroleum', 'Partial', 'Corn starch'],
              ['Custom moldable', 'Yes', 'Yes', 'Limited', 'Yes']
            ].map((row) => (
              <div key={row[0]} className="grid grid-cols-4 border-b border-forest/10 px-5 py-4 text-sm text-bodygreen last:border-b-0 sm:grid-cols-5">
                <div className="font-semibold text-forest">{row[0]}</div>
                <div className="font-semibold text-moss">{row[1]}</div>
                <div>{row[2]}</div>
                <div>{row[3]}</div>
                <div className="hidden sm:block">{row[4]}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="grain bg-cream py-24">
        <div className="section-shell">
          <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
            <div className="reveal sticky top-28">
              <p className="mb-4 text-sm font-semibold uppercase tracking-normal text-moss">Go-to-market engine</p>
              <h2 className="text-4xl font-normal leading-tight tracking-normal text-forest sm:text-6xl">
                Three ways to turn the science into revenue.
              </h2>
              <p className="mt-6 max-w-xl text-base leading-8 text-bodygreen">
                This is not just a school project page. The business model is built around practical buyers, repeatable production,
                and a brand story that makes the material easy to understand.
              </p>
            </div>
            <div className="grid gap-5">
              {operatingPillars.map((pillar, index) => {
                const Icon = pillar.icon;
                return (
                  <div key={pillar.title} className="reveal premium-card grid gap-5 rounded-[2rem] bg-white p-6 shadow-lift sm:grid-cols-[auto_1fr_auto] sm:items-center">
                    <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#e0edd9] text-moss">
                      <Icon className="h-7 w-7" />
                    </div>
                    <div>
                      <div className="text-sm font-semibold uppercase tracking-normal text-bodygreen">Revenue stream 0{index + 1}</div>
                      <h3 className="mt-1 text-2xl font-semibold text-forest">{pillar.title}</h3>
                      <p className="mt-2 text-sm leading-6 text-bodygreen">{pillar.text}</p>
                    </div>
                    <div className="hidden text-5xl font-semibold text-[#d8c8ad] sm:block">0{index + 1}</div>
                  </div>
                );
              })}
              <div className="reveal rounded-[2rem] bg-forest p-6 text-white shadow-soft">
                <div className="grid gap-5 md:grid-cols-3">
                  <div>
                    <CircleDollarSign className="h-7 w-7 text-leaf" />
                    <div className="mt-5 text-3xl font-semibold">$15-25</div>
                    <p className="mt-2 text-sm leading-6 text-white/70">target DIY grow kit price range</p>
                  </div>
                  <div>
                    <Factory className="h-7 w-7 text-leaf" />
                    <div className="mt-5 text-3xl font-semibold">B2B first</div>
                    <p className="mt-2 text-sm leading-6 text-white/70">custom inserts for businesses with real shipping needs</p>
                  </div>
                  <div>
                    <TrendingUp className="h-7 w-7 text-leaf" />
                    <div className="mt-5 text-3xl font-semibold">Scaleable</div>
                    <p className="mt-2 text-sm leading-6 text-white/70">repeatable molds, local feedstock, and low startup cost</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="returns" className="bg-forest py-24 text-white">
        <div className="section-shell">
          <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
            <div className="reveal">
              <p className="mb-4 text-sm font-semibold uppercase tracking-normal text-leaf">Future returns</p>
              <h2 className="text-4xl font-normal leading-tight tracking-normal sm:text-6xl">
                A small pilot can become a regional packaging supplier.
              </h2>
              <p className="mt-6 max-w-xl text-base leading-8 text-white/72">
                The financial model follows the report: local pilots first, DIY grow kits second, then regional B2B distribution.
                By year five, the target is 500 clients, $600K revenue, and $420K profit.
              </p>
              <div className="mt-8 grid gap-4 sm:grid-cols-3">
                {[
                  ['$600K', 'Year 5 revenue'],
                  ['$420K', 'Year 5 profit'],
                  ['70%', 'Projected margin']
                ].map(([value, label]) => (
                  <div key={value} className="rounded-3xl border border-white/10 bg-white/[0.06] p-5">
                    <div className="text-4xl font-semibold text-leaf">{value}</div>
                    <div className="mt-2 text-sm text-white/70">{label}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="reveal rounded-[2rem] bg-white p-6 text-forest shadow-soft">
              <div className="mb-5 flex items-center justify-between">
                <div>
                  <div className="text-sm font-semibold uppercase tracking-normal text-moss">Revenue trajectory</div>
                  <div className="mt-1 text-2xl font-semibold">2026 to 2030</div>
                </div>
                <LineChart className="h-8 w-8 text-moss" />
              </div>
              <div className="flex h-72 items-end gap-3 rounded-3xl bg-[#f6efe3] p-5">
                {financials.map((item, index) => (
                  <div key={item.year} className="flex h-full flex-1 flex-col justify-end gap-2 text-center">
                    <div className="relative flex flex-1 items-end justify-center">
                      <div
                        className="chart-bar w-full max-w-16 rounded-t-2xl bg-moss"
                        style={{ height: `${Math.max(10, (item.revenue / maxRevenue) * 100)}%`, animationDelay: `${index * 90}ms` }}
                      />
                      <div
                        className="chart-bar absolute bottom-0 w-full max-w-16 rounded-t-2xl bg-leaf/70"
                        style={{ height: `${Math.max(8, (item.profit / maxRevenue) * 100)}%`, animationDelay: `${index * 120}ms` }}
                      />
                    </div>
                    <div className="text-xs font-semibold text-forest">{item.year}</div>
                    <div className="text-[11px] text-bodygreen">{currency(item.revenue)}</div>
                  </div>
                ))}
              </div>
              <div className="mt-5 grid gap-3 sm:grid-cols-5">
                {financials.map((item) => (
                  <div key={item.year} className="rounded-2xl bg-[#f6efe3] p-3 text-center">
                    <div className="text-xs font-semibold text-bodygreen">{item.year}</div>
                    <div className="mt-1 text-sm font-semibold text-forest">{currency(item.profit)}</div>
                    <div className="mt-1 text-[11px] text-bodygreen">{item.clients} clients</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div className="mt-10 grid gap-4 md:grid-cols-4">
            {roadmap.map(([period, text], index) => (
              <div key={period} className="reveal rounded-3xl border border-white/10 bg-white/[0.06] p-5">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-semibold text-leaf">{period}</span>
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-xs font-semibold">0{index + 1}</span>
                </div>
                <p className="mt-5 text-sm leading-6 text-white/72">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="impact" className="grain bg-cream py-24">
        <div className="section-shell">
          <div className="grid gap-12 lg:grid-cols-[1fr_0.9fr] lg:items-center">
            <div className="reveal">
              <p className="mb-4 text-sm font-semibold uppercase tracking-normal text-moss">Impact at scale</p>
              <h2 className="text-4xl font-normal leading-tight tracking-normal text-forest sm:text-6xl">
                Three waste streams. One circular system.
              </h2>
              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                {[
                  ['500K tons', 'EPS packaging Mycoform can displace annually at scale'],
                  ['4.2M metric tons', 'CO2 emissions avoided by replacing petroleum EPS'],
                  ['12M+ tons', 'coffee waste and cardboard redirected from landfill'],
                  ['100%', 'compostable with zero microplastics in the lifecycle']
                ].map(([value, label]) => (
                  <div key={value} className="reveal premium-card rounded-3xl bg-white p-6 shadow-sm">
                    <div className="text-3xl font-semibold text-moss">{value}</div>
                    <p className="mt-3 text-sm leading-6 text-bodygreen">{label}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="reveal premium-media overflow-hidden rounded-[2rem] bg-white p-3 shadow-soft">
              <img src="/assets/mycoform-compost.png" alt="Mycelium packaging composting into soil with seedlings" className="h-[520px] w-full rounded-[1.45rem] object-cover" />
            </div>
          </div>

          <div className="mt-16 grid gap-5 lg:grid-cols-4">
            {sdgs.map((sdg) => (
              <div key={sdg.number} className="reveal premium-card overflow-hidden rounded-3xl bg-white shadow-lift">
                <div className={`${sdg.color} flex h-24 items-center justify-between px-6 text-white`}>
                  <span className="text-5xl font-semibold">{sdg.number}</span>
                  <Globe2 className="h-7 w-7" />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-forest">{sdg.name}</h3>
                  <p className="mt-3 text-sm leading-6 text-bodygreen">
                    {sdg.number === '9' && 'Bio-based local manufacturing that replaces petroleum-derived materials.'}
                    {sdg.number === '11' && 'Lower landfill burden by diverting local waste and replacing non-recyclable EPS.'}
                    {sdg.number === '12' && 'Waste inputs, compostable outputs, no fossil fuels, and no synthetic chemicals.'}
                    {sdg.number === '13' && 'Avoids petroleum production emissions and reduces methane from organic landfill waste.'}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="team" className="bg-[#f2e6d3] py-24">
        <div className="section-shell">
          <div className="reveal mb-12 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <p className="mb-4 text-sm font-semibold uppercase tracking-normal text-moss">The company</p>
              <h2 className="max-w-3xl text-4xl font-normal leading-tight tracking-normal text-forest sm:text-6xl">
                Built by four students with defined ownership.
              </h2>
            </div>
            <p className="max-w-md text-sm leading-7 text-bodygreen">
              The team structure follows the report exactly, covering strategy, production, finance, and market execution.
            </p>
          </div>
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {founders.map((founder) => (
              <div key={founder.name} className="reveal premium-card rounded-3xl bg-white p-6 shadow-lift">
                <div className="mb-8 flex h-14 w-14 items-center justify-center rounded-full bg-forest text-2xl font-semibold text-leaf">
                  {founder.name[0]}
                </div>
                <h3 className="text-2xl font-semibold text-forest">{founder.name}</h3>
                <div className="mt-2 inline-flex rounded-full bg-[#e0edd9] px-3 py-1 text-xs font-semibold text-moss">{founder.role}</div>
                <p className="mt-5 text-sm leading-6 text-bodygreen">{founder.focus}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="bg-forest px-4 py-10 text-white">
        <div className="reveal mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 rounded-[2rem] border border-white/10 bg-white/[0.06] p-6 sm:p-8 lg:flex-row lg:items-center">
          <div>
            <div className="text-3xl font-semibold">Mycoform</div>
            <p className="mt-2 text-sm text-white/70">Growing the future of packaging. From waste, by nature.</p>
          </div>
          <div className="flex flex-wrap gap-3 text-sm text-white/80">
            <span className="rounded-full bg-white/10 px-4 py-2">@mycoform</span>
            <span className="rounded-full bg-white/10 px-4 py-2">contact@mycoform.co</span>
            <span className="rounded-full bg-white/10 px-4 py-2">Centennial High School</span>
          </div>
        </div>
      </section>
    </main>
  );
}

function SparkDot() {
  return (
    <span className="relative flex h-3 w-3">
      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-leaf opacity-75" />
      <span className="relative inline-flex h-3 w-3 rounded-full bg-moss" />
    </span>
  );
}

export default App;
