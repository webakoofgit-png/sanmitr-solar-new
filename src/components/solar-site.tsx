import { RoofGuide } from "./roof-guide";
import { CONTACT_EMAIL, SOCIAL_LINKS } from "@/lib/social-links";
import { AboutSolarStory } from "./about-solar-story";
import { HomeSavings } from "./home-savings";
import { starterArticles } from "@/lib/solar-articles";
import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { Link, useLocation, useSearchParams } from "react-router";
import {
  ArrowDown,
  ArrowDownRight,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  Calculator,
  House,
  UtilityPole,
  MessageCircle,
  ChevronDown,
  Menu,
  Pause,
  Play,
  Sun,
  X,
} from "lucide-react";
import { z } from "zod";

import {
  ProjectShowcase,
  InstallationProcess,
  ContactActions,
  CompanyFigures,
  demoProjects,
  usePublished,
  useSiteSettings,
} from "./solar-experience";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { estimateSolarSavings, maxMonthlyUnits, SOLAR_ASSUMPTIONS } from "@/lib/solar-estimates";
import { homeSolar } from "@/lib/solar-images";
import defaultLogo from "@/assets/logo.webp";
import rooftopSolar from "@/assets/solar-rooftop-editorial.webp";
import { LumenRoofHero } from "@/components/lumen-roof-hero";

const navItems = [
  { label: "Our approach", to: "/about" as const },
  { label: "Solar solutions", to: "/services" as const },
  { label: "Projects", to: "/projects" as const },
  { label: "Insights", to: "/blog" as const },
];

function getBrandLogo(settings: ReturnType<typeof useSiteSettings>["data"]) {
  return typeof settings?.["brand"]?.["logo"] === "string" && settings["brand"]["logo"]
    ? String(settings["brand"]["logo"])
    : defaultLogo;
}

export function SiteHeader({ inverse = false }: { inverse?: boolean }) {
  const { data: settings } = useSiteSettings();
  const logo = getBrandLogo(settings);
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 32);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  return (
    <header
      className={`site-header fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${scrolled ? "is-scrolled" : inverse ? "is-inverse" : ""}`}
    >
      <div className="site-wrap flex h-[112px] items-center justify-between gap-6">
        <Link
          to="/"
          aria-label="Sanmitra Solar home"
          className="group inline-flex items-center gap-2.5"
        >
          <img
            src={logo}
            width={172}
            height={96}
            alt="Sanmitra Solar"
            className="max-h-24 max-w-72 object-contain"
          />
        </Link>
        <nav aria-label="Main navigation" className="hidden items-center gap-8 lg:flex">
          {navItems.map((item) => (
            <Link key={item.to} to={item.to} className="nav-link">
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="hidden items-center gap-5 lg:flex">
          <Link to="/calculator" className="nav-link">
            Savings estimate <ArrowDownRight size={14} />
          </Link>
          <Button asChild className="nav-quote h-11 rounded-sm px-5">
            <Link to="/contact">
              Start a conversation <ArrowRight size={15} />
            </Link>
          </Button>
        </div>
        <Button
          variant="ghost"
          size="icon"
          className="mobile-menu-button lg:hidden"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X /> : <Menu />}
        </Button>
      </div>
      {menuOpen && (
        <nav aria-label="Mobile navigation" className="mobile-nav lg:hidden">
          {[
            ...navItems,
            { label: "Savings estimate", to: "/calculator" as const },
            { label: "Contact", to: "/contact" as const },
          ].map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="mobile-nav-link"
              onClick={() => setMenuOpen(false)}
            >
              {item.label}
              <ArrowRight size={16} />
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}

export function SiteFooter() {
  const { data: settings } = useSiteSettings();
  const logo = getBrandLogo(settings);
  return (
    <footer className="site-footer">
      <div className="site-wrap">
        <div className="grid grid-cols-2 gap-x-5 gap-y-8 py-10 md:pr-14 lg:grid-cols-[1.5fr_1fr_1fr_1.1fr] lg:gap-8 lg:py-14">
          <div className="col-span-2 md:col-span-1">
            <Link to="/" className="inline-block overflow-hidden align-top">
              <img
                src={logo}
                alt="Sanmitra Solar"
                className={
                  logo === defaultLogo ? "footer-logo" : "max-h-20 max-w-48 object-contain"
                }
              />
            </Link>
            <p className="mt-4 max-w-68 text-sm leading-6">
              Rooftop solar for homes, businesses and industrial sites.
            </p>
            <div className="flex flex-wrap gap-x-4 text-sm font-medium empty:hidden">
              {Object.entries(settings?.["social"] ?? {})
                .filter(([, value]) => typeof value === "string" && /^https:\/\//.test(value))
                .map(([name, url]) => (
                  <a
                    key={name}
                    href={String(url)}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-3 capitalize"
                  >
                    {name}
                  </a>
                ))}
            </div>
          </div>
          <nav aria-label="Company" className="footer-links">
            <h2>Company</h2>
            <Link to="/about">Our approach</Link>
            <Link to="/projects">Projects</Link>
            <Link to="/gallery">Gallery</Link>
            <Link to="/blog">Insights</Link>
            <Link to="/privacy">Privacy policy</Link>
          </nav>
          <nav aria-label="Solar solutions" className="footer-links">
            <h2>Solar solutions</h2>
            <Link to="/solutions/residential">Residential</Link>
            <Link to="/solutions/commercial">Commercial</Link>
            <Link to="/solutions/industrial">Industrial</Link>
            <Link to="/services">All services</Link>
          </nav>
          <nav aria-label="Plan your project" className="footer-links col-span-2 md:col-span-1">
            <h2>Plan your project</h2>
            <Link to="/calculator">
              <Calculator size={17} />
              Estimate savings
            </Link>
            <Link to="/contact">
              <MessageCircle size={17} />
              Contact us
            </Link>
          </nav>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-brand-ink/15 py-5 text-xs">
          <span>© {new Date().getFullYear()} Sanmitra Solar</span>
          <button
            type="button"
            className="flex items-center gap-2 py-2 font-semibold"
            onClick={() => window.scrollTo({ top: 0 })}
          >
            Back to top <ArrowUp size={15} />
          </button>
        </div>
      </div>
    </footer>
  );
}

function PageFrame({ children, inverse = false }: { children: ReactNode; inverse?: boolean }) {
  return (
    <>
      <SiteHeader inverse={inverse} />
      <main id="main-content">{children}</main>
      <SiteFooter />
      <ContactActions />
    </>
  );
}

const homeServices = [
  {
    title: "EPC",
    description:
      "We manage engineering, procurement and construction for solar and wind projects, from design to commissioning.",
    options: [
      {
        label: "Solar EPC",
        caption: "Solar",
        image: "solar",
        alt: "Solar panels on an industrial rooftop",
      },
      {
        label: "Wind EPC",
        caption: "Wind",
        image: "wind",
        alt: "Wind turbines on a green hillside",
      },
    ],
  },
  {
    title: "AMC",
    description: "Annual maintenance contracts cover routine inspections and servicing.",
    options: [
      {
        label: "AMC maintenance",
        caption: "Maintenance",
        image: "maintenance",
        alt: "Technician inspecting solar panels",
      },
    ],
  },
  {
    title: "Battery inverters",
    description: "Keep essential appliances running during outages with battery backup.",
    options: [
      {
        label: "Battery inverter",
        caption: "Power backup",
        image: "inverter",
        alt: "Wall-mounted inverter and backup battery",
      },
    ],
  },
];

function HomeServices() {
  return (
    <section
      id="services"
      aria-labelledby="services-title"
      className="site-wrap py-14 min-[641px]:max-w-[calc(100%-10rem)] md:py-20"
    >
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h2 id="services-title" className="section-heading">
          Our services<span className="heading-highlight">.</span>
        </h2>
        <Link
          to="/contact"
          className="inline-flex items-center gap-3 border-b border-brand-teal pb-1 text-sm font-semibold text-brand-teal hover:text-foreground"
        >
          Get in touch <ArrowUpRight size={17} />
        </Link>
      </div>
      <div className="mt-8 grid gap-x-6 gap-y-10 sm:grid-cols-2 min-[70rem]:grid-cols-4 md:mt-11">
        {homeServices.map(({ title, description, options }, index) => (
          <article key={title} className={options.length > 1 ? "sm:col-span-2" : ""}>
            <div
              className={`grid overflow-hidden rounded-xl ${options.length > 1 ? "grid-cols-2 gap-0.5" : ""}`}
            >
              {options.map(({ label, caption, image, alt }) => (
                <Link
                  key={label}
                  to={{
                    pathname: "/contact",
                    search: new URLSearchParams({ service: label }).toString(),
                  }}
                  aria-label={`${caption} - Enquire about ${label}`}
                  className="group relative isolate flex h-56 items-end overflow-hidden bg-primary p-3 text-white focus-visible:outline-4 focus-visible:-outline-offset-4 focus-visible:outline-brand-orange sm:h-64 sm:p-4 min-[70rem]:h-[clamp(260px,22vw,330px)]"
                >
                  <img
                    src={`/services/${image}.jpg`}
                    alt={alt}
                    loading="lazy"
                    className="absolute inset-0 -z-20 size-full object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-105"
                  />
                  <span className="absolute inset-0 -z-10 bg-linear-to-t from-brand-night/95 via-brand-night/0 via-50% to-transparent" />
                  <span className="flex w-full items-center justify-between gap-1 font-display text-lg font-semibold sm:text-lg">
                    {caption}
                    <span className="grid size-8 shrink-0 place-items-center rounded-full border border-white/60 transition-colors group-hover:border-white group-hover:bg-white group-hover:text-foreground sm:size-9">
                      <ArrowUpRight size={18} />
                    </span>
                  </span>
                </Link>
              ))}
            </div>
            <div className="mt-5 flex items-center gap-3">
              <span
                aria-hidden="true"
                className="text-xs font-semibold tracking-widest text-brand-teal"
              >
                0{index + 1}
              </span>
              <span className="h-5 w-px bg-border" />
              <h3 className="font-display text-2xl font-semibold tracking-tight">{title}</h3>
            </div>
            <p className="mt-2 max-w-lg text-[15px] leading-6 text-muted-foreground">
              {description}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}

const enquiryEndpoint = "https://formsubmit.co/" + CONTACT_EMAIL;

export function HomePage() {
  const solutionsRef = useRef<HTMLElement>(null);
  const hasOpenedSolutionsEnquiry = useRef(false);
  const [solutionsEnquiryOpen, setSolutionsEnquiryOpen] = useState(false);
  const [popupError, setPopupError] = useState<{ field: string; message: string } | null>(null);
  useEffect(() => {
    const section = solutionsRef.current;
    if (!section) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting || hasOpenedSolutionsEnquiry.current) return;
        hasOpenedSolutionsEnquiry.current = true;
        setSolutionsEnquiryOpen(true);
        observer.disconnect();
      },
      { rootMargin: "0px 0px -30% 0px", threshold: 0.08 },
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  function submitSolutionsEnquiry(event: FormEvent<HTMLFormElement>) {
    const form = event.currentTarget;
    const units = form.elements.namedItem("monthlyUnits") as HTMLInputElement;
    const result = popupSchema.safeParse({
      ...Object.fromEntries(new FormData(form)),
      monthlyUnits: units.validity.valid,
    });
    if (result.success) return prepareWhatsapp(form, result.data.whatsapp);
    const issue = result.error.issues[0];
    if (issue) {
      event.preventDefault();
      const field = String(issue.path[0]);
      setPopupError({ field, message: issue.message });
      (form.elements.namedItem(field) as HTMLElement).focus();
    }
  }

  function validationProps(field: string) {
    if (popupError?.field !== field) return {};
    return {
      "aria-invalid": true,
      "aria-describedby": "popup-error",
      onInput: () => setPopupError(null),
    };
  }

  function fieldError(field: string) {
    return (
      popupError?.field === field && (
        <p id="popup-error" className="mt-1 text-sm text-destructive" role="alert">
          {popupError.message}
        </p>
      )
    );
  }

  return (
    <PageFrame inverse>
      <LumenRoofHero />

      <AboutSolarStory />

      <section ref={solutionsRef} className="site-wrap py-12 md:py-16">
        <div className="grid items-end gap-5 md:grid-cols-[1fr_auto]">
          <div>
            <p className="eyebrow">OUR SOLAR SOLUTIONS</p>
            <h2 className="section-heading mt-4 max-w-[660px]">
              Solar for the place you live. And the place you work.
            </h2>
          </div>
          <Link
            to="/services"
            className="inline-flex items-center gap-2 pb-2 text-sm font-semibold text-brand-teal"
          >
            View all pathways <ArrowRight size={16} />
          </Link>
        </div>
        <div className="solutions-grid mt-10" data-stagger>
          <SolutionPanel
            number="01"
            title="For your home"
            desc="Explore rooftop solar for the place you call home."
            image={homeSolar}
            to="/solutions/residential"
          />
          <SolutionPanel
            number="02"
            title="For your business"
            desc="Consider what on-site solar could mean for your workplace."
            image={rooftopSolar}
            to="/solutions/commercial"
          />
          <div className="solution-note">
            <span className="eyebrow eyebrow-light">LET’S START WITH YOUR CONTEXT</span>
            <h3 className="mt-5 font-display text-2xl font-semibold leading-tight">
              Have a larger site in mind?
            </h3>
            <p className="mt-4 max-w-sm text-sm leading-6 text-white">
              Share your roof area, electricity use and plans. We’ll help you work out what to
              explore next.
            </p>
            <Button
              asChild
              variant="outline"
              className="mt-6 rounded-sm border-primary-foreground/45 bg-transparent text-primary-foreground hover:bg-primary-foreground/10"
            >
              <Link to="/contact">
                Share your plans <ArrowRight size={15} />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      <Dialog open={solutionsEnquiryOpen} onOpenChange={setSolutionsEnquiryOpen}>
        <DialogContent className="max-h-[calc(100vh-2rem)] w-[calc(100%-2rem)] max-w-xl overflow-y-auto rounded-md border-0 bg-[#f4f9fc] p-0">
          <div className="px-7 py-8 sm:px-9">
            <DialogHeader>
              <DialogTitle className="text-left font-display text-2xl leading-tight">
                Let’s talk solar.
              </DialogTitle>
              <DialogDescription className="text-left text-base leading-6">
                Share a few details and we’ll help you explore the next step.
              </DialogDescription>
            </DialogHeader>
            <form
              className="mt-7 space-y-5"
              action={enquiryEndpoint}
              method="post"
              encType="multipart/form-data"
              onSubmit={submitSolutionsEnquiry}
              noValidate
            >
              <input type="hidden" name="_subject" value="Sanmitra Solar | Homepage enquiry" />
              <div>
                <label className="field-label" htmlFor="popup-name">
                  Your name
                </label>
                <input
                  id="popup-name"
                  name="name"
                  className="form-control mt-2"
                  autoComplete="name"
                  {...validationProps("name")}
                  maxLength={100}
                  required
                />
                {fieldError("name")}
              </div>
              <div>
                <label className="field-label" htmlFor="popup-email">
                  Email address
                </label>
                <input
                  id="popup-email"
                  name="email"
                  className="form-control mt-2"
                  type="email"
                  autoComplete="email"
                  {...validationProps("email")}
                  onBlur={(event) => {
                    if (popupError && popupError.field !== "email") return;
                    const result = popupSchema.shape.email.safeParse(event.currentTarget.value);
                    const issue = result.error?.issues[0];
                    if (issue) setPopupError({ field: "email", message: issue.message });
                  }}
                  maxLength={254}
                  required
                />
                {fieldError("email")}
              </div>
              <div>
                <label className="field-label" htmlFor="popup-whatsapp">
                  WhatsApp number <span>(optional)</span>
                </label>
                <input
                  id="popup-whatsapp"
                  name="whatsapp"
                  className="form-control mt-2"
                  type="tel"
                  autoComplete="tel"
                  {...validationProps("whatsapp")}
                  placeholder="+91 98765 43210"
                />
                {fieldError("whatsapp")}
              </div>
              <div>
                <label className="field-label" htmlFor="popup-units">
                  Monthly consumption (kWh) <span>(optional)</span>
                </label>
                <input
                  id="popup-units"
                  name="monthlyUnits"
                  {...validationProps("monthlyUnits")}
                  className="form-control mt-2"
                  type="number"
                  inputMode="decimal"
                  min="0"
                  step="any"
                  placeholder="e.g. 350"
                />
                {fieldError("monthlyUnits")}
              </div>
              <div>
                <label className="field-label" htmlFor="popup-message">
                  What would you like to discuss?
                </label>
                <textarea
                  id="popup-message"
                  name="message"
                  className="form-control mt-2 min-h-24 resize-y py-3"
                  {...validationProps("message")}
                  maxLength={3000}
                  required
                />
                {fieldError("message")}
              </div>
              <p className="text-xs leading-5 text-muted-foreground">
                FormSubmit sends these details to Sanmitra Solar.{" "}
                <Link className="underline" to="/privacy" target="_blank" rel="noopener noreferrer">
                  Privacy policy
                </Link>
              </p>
              <Button type="submit" size="lg" className="w-full rounded-sm">
                Send enquiry
              </Button>
            </form>
          </div>
        </DialogContent>
      </Dialog>

      <HomeSavings />
      <CompanyFigures />
      <EnergyStory />
      <HomeServices />
      <InstallationProcess />

      <section className="site-wrap grid gap-10 py-12 md:grid-cols-[0.75fr_1.25fr] md:gap-16 md:py-16">
        <div>
          <p className="eyebrow">A clearer picture</p>
          <h2 className="section-heading mt-4">Questions worth asking before you switch.</h2>
          <p className="mt-5 leading-7 text-muted-foreground">
            A little context can make your first solar conversation more useful.
          </p>
          <Button asChild variant="link" className="mt-5 h-auto p-0 text-brand-teal">
            <Link to="/services">
              Explore solar pathways <ArrowRight size={15} />
            </Link>
          </Button>
        </div>
        <Accordion type="single" collapsible className="w-full">
          <FAQItem value="cost" question="How much does a rooftop solar system cost?">
            It depends on the size and design of the system, your roof and the equipment selected.
            This site’s calculator uses illustrative assumptions only; request a property-specific
            quote for a real estimate.
          </FAQItem>
          <FAQItem value="roof" question="What should I know about my rooftop?">
            Usable roof area, shade, orientation, structure and local weather all affect a system
            design. A qualified site review is needed before confirming suitability.
          </FAQItem>
          <FAQItem value="maintenance" question="What maintenance might solar panels need?">
            Solar systems generally benefit from periodic inspection and cleaning suited to local
            conditions. Follow the maintenance guidance supplied with your installed equipment.
          </FAQItem>
          <FAQItem value="timeline" question="How long does installation take?">
            Timing depends on the site survey, design, approvals, equipment and grid connection. A
            project-specific schedule can only be confirmed after those details are reviewed.
          </FAQItem>
          <FAQItem value="life" question="How should I compare panel lifespan and warranties?">
            Ask for the specific equipment datasheets and written product and performance warranty
            terms. The panel, inverter and other components may have different cover and maintenance
            requirements.
          </FAQItem>
          <FAQItem value="weather" question="What affects solar performance?">
            Shade, orientation, weather, temperature, equipment and system losses affect generation.
            A property-specific design should explain these assumptions and how output will be
            monitored.
          </FAQItem>
          <FAQItem value="subsidy" question="Are government subsidies available?">
            Eligibility and subsidy rules can change. Check the current official programme for your
            location; no subsidy amount is included in this estimate.
          </FAQItem>
        </Accordion>
      </section>

      <section className="cta-band" id="home-contact-cta">
        <div className="site-wrap flex flex-col items-start justify-between gap-8 py-10 md:flex-row md:items-center md:py-14">
          <div>
            <p className="eyebrow eyebrow-light">A thoughtful next step</p>
            <h2 className="mt-4 max-w-3xl font-display text-4xl font-semibold leading-tight text-primary-foreground md:text-5xl">
              Ready for a property-specific solar conversation?
            </h2>
            <p className="mt-4 max-w-xl text-primary-foreground/75">
              Share your electricity bill and property type so the first discussion starts with
              useful context.
            </p>
          </div>
          <Button
            asChild
            size="lg"
            className="shrink-0 rounded-sm bg-brand-orange px-6 text-brand-ink hover:bg-brand-orange/90"
          >
            <Link to="/contact">
              Start a conversation <ArrowRight size={16} />
            </Link>
          </Button>
        </div>
      </section>
    </PageFrame>
  );
}

function SolutionPanel({
  number,
  title,
  desc,
  image,
  to,
}: {
  number: string;
  title: string;
  desc: string;
  image: string;
  to: "/solutions/residential" | "/solutions/commercial";
}) {
  return (
    <Link to={to} className="solution-panel group">
      <picture>
        <source
          media="(max-width: 640px)"
          type="image/avif"
          srcSet={image === homeSolar ? "/home-solar-900.avif" : "/rooftop-900.avif"}
        />
        <img
          src={image}
          srcSet={
            image === homeSolar
              ? "/home-solar-640.webp 640w, " + image + " 1280w"
              : "/rooftop-640.webp 640w, " + image + " 1280w"
          }
          sizes="(max-width: 680px) 92vw, 42vw"
          fetchPriority="low"
          alt=""
          width={1536}
          height={1024}
          loading="lazy"
          className="solution-image"
        />
      </picture>
      <div className="solution-overlay" />
      <div className="solution-copy">
        <div className="flex items-center justify-between text-xs font-medium text-primary-foreground/75">
          <span>{number} / SOLAR PATHWAY</span>
          <ArrowDownRight className="solution-arrow" size={19} />
        </div>
        <h3 className="mt-5 font-display text-3xl font-semibold text-primary-foreground">
          {title}
        </h3>
        <p className="mt-2 max-w-xs text-sm leading-6 text-primary-foreground/80">{desc}</p>
      </div>
    </Link>
  );
}

function EnergyStory() {
  return (
    <section className="energy-band overflow-hidden py-12 md:py-20">
      <div className="site-wrap grid items-center gap-10 lg:grid-cols-[0.72fr_1.28fr] lg:gap-16">
        <div className="max-w-lg">
          <p className="eyebrow">Home energy flow</p>
          <h2 className="section-heading mt-4">Where does your solar power go?</h2>
          <ol className="energy-explainer">
            {energyRoutes.map(({ name, icon: Icon, title, description }) => (
              <li key={name} className={`energy-route-${name}`}>
                <span>
                  <Icon size={21} aria-hidden="true" />
                </span>
                <div>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
        <EnergyDiagram />
      </div>
    </section>
  );
}

const energyRoutes = [
  {
    name: "solar",
    icon: Sun,
    title: "Sunlight becomes electricity",
    description:
      "Your panels generate electricity. The inverter converts it into power your home can use.",
    label: "Solar output",
    power: "4.8",
    path: "M388 105 V207",
    arrows: 4,
    seconds: 1.6,
  },
  {
    name: "home",
    icon: House,
    title: "Your home uses it first",
    description:
      "Appliances running during the day draw solar power first, reducing what you buy from the grid.",
    label: "Home use",
    power: "3.6",
    path: "M406 230 H555",
    arrows: 5,
    seconds: 1.9,
  },
  {
    name: "grid",
    icon: UtilityPole,
    title: "Surplus power can go to the grid",
    description:
      "With net metering, your meter records any surplus electricity sent back to the grid.",
    label: "Grid export",
    power: "1.2",
    path: "M370 230 H302 V309 Q302 322 289 322 H71 Q58 322 58 309 V168",
    arrows: 14,
    seconds: 6,
  },
];

function EnergyDiagram() {
  const monitor = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setVisible(!!entry?.isIntersecting), {
      rootMargin: "200px 0px",
    });
    if (monitor.current) observer.observe(monitor.current);
    return () => observer.disconnect();
  }, []);
  const [selected, setSelected] = useState<string | null>(null);
  const [paused, setPaused] = useState(false);
  return (
    <div
      className="energy-monitor"
      ref={monitor}
      data-paused={paused || !visible}
      data-selected={selected}
      aria-label="Illustrative solar energy dashboard"
    >
      <div className="energy-monitor-head">
        <h3>Power distribution</h3>
        <div className="energy-weather">
          <Sun size={17} aria-hidden="true" />
          <span>Daylight example</span>
          <button
            type="button"
            aria-label={paused ? "Resume energy flow" : "Pause energy flow"}
            onClick={() => setPaused(!paused)}
          >
            {paused ? <Play size={16} /> : <Pause size={16} />}
          </button>
        </div>
      </div>

      <svg
        className="energy-home-diagram"
        viewBox="0 0 680 390"
        role="img"
        aria-label="Solar panels send 4.8 kW to the inverter. The home uses 3.6 kW and the meter records 1.2 kW exported to the grid."
      >
        <defs>
          <linearGradient id="energy-sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#dff3ff" />
            <stop offset="1" stopColor="#f7fbfd" />
          </linearGradient>
        </defs>

        <rect width="680" height="390" rx="24" fill="url(#energy-sky)" />
        <circle cx="607" cy="40" r="34" fill="#f9a800" opacity=".14" />
        <circle cx="607" cy="40" r="18" fill="#f9a800" />
        <ellipse cx="384" cy="306" rx="275" ry="12" fill="#8ca2ab" opacity=".16" />

        {visible && (
          <image
            href="/lumen/bungalow-small.webp"
            x="110"
            y="22"
            width="550"
            height="309"
            preserveAspectRatio="xMidYMid meet"
          />
        )}

        <g aria-hidden="true">
          <g fill="none" stroke="#526d80" strokeLinecap="round">
            <path d="M58 134V328" strokeWidth="8" />
            <path d="M24 147H92 M33 166H83 M32 147L58 169L84 147" strokeWidth="4" />
            <path d="M29 139V147 M87 139V147 M38 158V166 M78 158V166" strokeWidth="5" />
          </g>
          {energyRoutes.map(({ name, path, arrows, seconds }) => (
            <g
              key={name}
              className={`energy-route energy-route-${name}`}
              data-dimmed={selected !== null && selected !== name}
            >
              <path d={path} className="energy-wire" />
              <path d={path} pathLength="1" className="energy-current" />
              <mask
                id={`arrows-${name}`}
                maskUnits="userSpaceOnUse"
                x="0"
                y="0"
                width="680"
                height="390"
              >
                <path d={path} pathLength="1" className="energy-reveal" />
              </mask>
              <g mask={`url(#arrows-${name})`}>
                {Array.from({ length: arrows }, (_, index) => (
                  <path
                    key={index}
                    className="energy-arrow"
                    d="M-3 -4L2 0L-3 4"
                    style={{
                      offsetPath: `path("${path}")`,
                      animationDuration: `${seconds}s`,
                      animationDelay: `${(-seconds * index) / arrows}s`,
                    }}
                  />
                ))}
              </g>
            </g>
          ))}
          <circle cx="388" cy="105" r="6" fill="#008be5" stroke="white" strokeWidth="2" />
          <circle cx="555" cy="230" r="6" fill="#00ae67" stroke="white" strokeWidth="2" />
          <g fill="white" stroke="#334c5c" strokeWidth="2">
            <rect x="370" y="207" width="36" height="46" rx="7" />
            <rect x="287" y="212" width="30" height="36" rx="4" />
          </g>
          <rect x="374" y="235" width="28" height="13" rx="3" fill="#163347" />
          <circle cx="388" cy="241" r="3" fill="#43e6a2" />
          <rect x="292" y="218" width="20" height="10" rx="1" fill="#94b8a3" />
          <path d="M294 236H311" stroke="#506879" strokeWidth="4" strokeDasharray="3 2" />
          <path
            d="M388 99V52 M555 237V337 M402 207L418 193 M302 212V194"
            stroke="#496477"
            strokeWidth="1.5"
            strokeDasharray="4 4"
          />
          <g className="energy-labels">
            {[
              { label: "Panels", x: 388, y: 35, width: 96 },
              { label: "Grid", x: 58, y: 108, width: 74 },
              { label: "Home", x: 555, y: 354, width: 88 },
              { label: "Inverter", x: 453, y: 181, width: 108 },
              { label: "Meter", x: 302, y: 178, width: 88 },
            ].map(({ label, x, y, width }) => (
              <g key={label} transform={`translate(${x} ${y})`}>
                <rect x={-width / 2} y="-16" width={width} height="32" rx="16" />
                <text y="6">{label}</text>
              </g>
            ))}
          </g>
        </g>
      </svg>

      <div className="energy-metrics" role="group" aria-label="Highlight a power route">
        {energyRoutes.map(({ name, label, power }) => (
          <button
            type="button"
            key={name}
            className={`energy-route-${name}`}
            aria-pressed={selected === name}
            onClick={() => setSelected(selected === name ? null : name)}
          >
            <span>{label}</span>
            <strong>
              {power} <small>kW</small>
            </strong>
          </button>
        ))}
      </div>
      <p className="energy-hint" aria-live="polite">
        {selected ? "Select again to show all paths." : "Select a reading to trace its path."}
      </p>
      <div className="energy-summary">
        <span>
          Daily generation <b>22.4 kWh</b>
        </span>
        <span>
          Estimated bill offset <b>80%</b>
        </span>
      </div>
    </div>
  );
}

function FAQItem({
  value,
  question,
  children,
}: {
  value: string;
  question: string;
  children: ReactNode;
}) {
  return (
    <AccordionItem value={value} className="faq-item">
      <AccordionTrigger className="py-5 text-left font-display text-base font-semibold hover:no-underline md:text-lg">
        {question}
      </AccordionTrigger>
      <AccordionContent className="max-w-[740px] text-sm leading-7 text-muted-foreground">
        {children}
      </AccordionContent>
    </AccordionItem>
  );
}

export function ContentHero({
  kicker,
  title,
  description,
  image,
}: {
  kicker: string;
  title: string;
  description: string;
  image?: string | undefined;
}) {
  return (
    <section className={`content-hero ${image ? "content-hero-image" : ""}`}>
      {image && (
        <img
          src={image}
          alt=""
          width={1536}
          height={1024}
          className="absolute inset-0 h-full w-full object-cover"
        />
      )}
      {image && <div className="content-hero-shade absolute inset-0" />}
      <div
        className={`site-wrap relative z-10 pb-14 pt-36 md:pb-20 md:pt-44 ${image ? "text-primary-foreground" : ""}`}
      >
        <p className={`eyebrow ${image ? "eyebrow-light" : ""}`}>{kicker}</p>
        <h1 className="mt-4 max-w-4xl font-display text-4xl font-semibold leading-tight md:text-6xl">
          {title}
        </h1>
        <p
          className={`mt-5 max-w-2xl text-base leading-7 md:text-lg md:leading-8 ${image ? "text-primary-foreground/80" : "text-muted-foreground"}`}
        >
          {description}
        </p>
      </div>
    </section>
  );
}

const teamMembers = [
  {
    name: "Shubham Abhang",
    role: "Owner",
    bio: "Shubham leads Sanmitra Solar and oversees the team’s work from the first conversation through installation.",
  },
  {
    name: "Prathamesh Abhang",
    role: "Sales Head",
    bio: "With an MBA in Marketing, Prathamesh helps customers compare solar options against their electricity use and budget.",
  },
  {
    name: "Prasad Abhang",
    role: "Senior Consultant",
    bio: "Prasad draws on his background in electronics engineering to explain equipment choices and system design.",
  },
];

function TeamSection() {
  return (
    <section
      aria-labelledby="team-title"
      className="site-wrap border-b border-border py-12 min-[641px]:max-w-[calc(100%-10rem)] md:py-16"
    >
      <p className="eyebrow">
        <span />
        Sanmitra Solar
      </p>
      <h2 id="team-title" className="section-heading mt-4">
        Meet the team<span className="heading-highlight">.</span>
      </h2>
      <ul className="mt-8 grid gap-8 md:mt-10 md:grid-cols-3 md:gap-5 lg:gap-8">
        {teamMembers.map(({ name, role, bio }) => (
          <li key={name}>
            <div
              aria-hidden="true"
              className="grid size-16 place-items-center rounded-full bg-brand-night font-display text-xl font-semibold text-white"
            >
              {name
                .split(" ")
                .map((part) => part[0])
                .join("")}
            </div>
            <h3 className="mt-5 font-display text-xl font-semibold tracking-tight lg:text-2xl">
              {name}
            </h3>
            <p className="mt-1 text-sm font-semibold text-brand-teal">{role}</p>
            <p className="mt-3 text-sm leading-6 text-muted-foreground">{bio}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function PrivacyPage() {
  return (
    <PageFrame>
      <ContentHero
        kicker="Your information"
        title="Privacy policy"
        description="How Sanmitra Solar handles enquiries and solar estimates."
      />
      <article className="site-wrap max-w-3xl space-y-5 py-12 leading-7">
        <h2 className="font-display text-2xl font-semibold">Using the calculator</h2>
        <p>
          The calculator runs in your browser. When you ask for a personalized assessment, the site
          carries your estimate into the contact form. You can review or change the message before
          sending it. Your browser may retain form values and navigation history.
        </p>
        <h2 className="font-display text-2xl font-semibold">Sending an enquiry</h2>
        <p>
          We use your name, email, optional WhatsApp number, message and any property or electricity
          details you provide to answer your questions, assess your requirements and follow up about
          solar services. Please leave out passwords, payment details and identification numbers.
        </p>
        <p>
          When you submit a form,{" "}
          <a className="underline" href="https://formsubmit.co/privacy.pdf">
            FormSubmit
          </a>{" "}
          processes the submission and sends it to our email inbox. Messages may remain in our email
          records. Contact us to ask how long we keep a specific enquiry or to request a copy,
          correction or deletion.
        </p>
        <h2 className="font-display text-2xl font-semibold">Other services</h2>
        <p>
          Our hosting provider receives technical information such as your IP address and requested
          page. If you open Instagram or WhatsApp, the service you choose handles your activity
          under its own privacy policy.
        </p>
        <h2 className="font-display text-2xl font-semibold">Contact us</h2>
        <p>
          Send privacy questions or requests to{" "}
          <a className="break-all text-brand-teal underline" href={"mailto:" + CONTACT_EMAIL}>
            {CONTACT_EMAIL}
          </a>
          . Include the email address you used for your enquiry so we can find it.
        </p>
      </article>
    </PageFrame>
  );
}

export function AboutPage() {
  return (
    <PageFrame>
      <ContentHero
        kicker="About Sanmitra Solar"
        title="Good energy starts with good questions."
        description="A considered approach to solar begins by understanding the people, property and everyday energy needs behind each decision."
      />
      <section className="site-wrap grid gap-12 py-12 md:grid-cols-[1fr_1fr] md:gap-16 md:py-14">
        <div>
          <p className="eyebrow">A more thoughtful way to start</p>
          <h2 className="section-heading mt-4">
            Energy decisions should feel clear, not complicated.
          </h2>
        </div>
        <div className="space-y-5 text-base leading-8 text-muted-foreground">
          <p>
            Sanmitra Solar is here to help people explore solar with a clearer view of their
            options. Every property has its own context—from how it uses electricity to the shape
            and shade of its roof.
          </p>
          <p>
            We believe a useful conversation begins with listening, transparent assumptions and a
            careful look at what will work for you.
          </p>
          <Button asChild className="rounded-sm">
            <Link to="/contact">
              Tell us what you’re exploring <ArrowRight size={15} />
            </Link>
          </Button>
        </div>
      </section>
      <section className="brand-surface-band py-10 md:py-16">
        <div className="site-wrap">
          <p className="eyebrow">Our point of view</p>
          <h2 className="section-heading mt-4 max-w-3xl">
            A solar decision should be personal, practical and grounded in your property.
          </h2>
          <div className="mt-12 grid gap-8 border-t border-border pt-8 md:grid-cols-3">
            {[
              [
                "01",
                "Start with listening",
                "Understand the way you use energy before talking about a system.",
              ],
              [
                "02",
                "Make the assumptions visible",
                "Separate an early estimate from a property-specific recommendation.",
              ],
              [
                "03",
                "Keep the conversation open",
                "Give you a useful next step, with room to ask better questions.",
              ],
            ].map(([n, title, body]) => (
              <div key={n} className="border-t-2 border-brand-teal pt-5">
                <p className="stat-mark">{n}</p>
                <h3 className="mt-5 font-display text-xl font-semibold">{title}</h3>
                <p className="mt-3 text-sm leading-6 text-muted-foreground">{body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <TeamSection />
      <section className="site-wrap grid gap-10 py-10 md:grid-cols-[0.8fr_1.2fr] md:py-16">
        <div>
          <p className="eyebrow">The journey</p>
          <h2 className="section-heading mt-4">A typical project, step by step.</h2>
          <p className="mt-4 text-sm leading-6 text-muted-foreground">
            The exact steps and timing depend on your property and the approvals it needs.
          </p>
        </div>
        <div className="grid gap-0">
          {[
            "Consultation",
            "Site survey",
            "System design",
            "Installation",
            "Testing and handover",
          ].map((step, i) => (
            <div key={step} className="process-row">
              <span className="font-display text-sm font-bold text-brand-teal">0{i + 1}</span>
              <span className="font-display text-lg font-semibold">{step}</span>
              <ChevronDown className="rotate-[-90deg] text-muted-foreground" size={16} />
            </div>
          ))}
        </div>
      </section>
    </PageFrame>
  );
}

const pathways = [
  {
    slug: "residential",
    title: "Residential solar",
    description: "Explore rooftop solar for the place you call home.",
    image: homeSolar,
    items: [
      "Understand your monthly energy use",
      "Consider your roof's usable area and shade",
      "Build an early estimate before a site review",
    ],
  },
  {
    slug: "commercial",
    title: "Commercial solar",
    description: "Consider what on-site solar could mean for your workplace.",
    image: rooftopSolar,
    items: [
      "Review operating hours and daytime demand",
      "Consider roof area and facility requirements",
      "Discuss a property-specific system assessment",
    ],
  },
  {
    slug: "industrial",
    title: "Industrial solar",
    description: "Start a conversation about a larger site's energy needs.",
    image: rooftopSolar,
    items: [
      "Map the site's electricity demand",
      "Discuss the available installation area",
      "Explore design requirements with a project expert",
    ],
  },
];

export function ServicesPage() {
  const { data: services } = usePublished("services");
  const listed = services?.length
    ? services.map((item) => ({ slug: item.slug, title: item.title, description: item.summary }))
    : pathways;
  return (
    <PageFrame>
      <ContentHero
        kicker="Solar solutions"
        title="A better place to begin is the one that fits you."
        description="Choose a conversation that matches your property and the questions on your mind."
      />
      <section className="site-wrap grid gap-0 pb-16 md:pb-24">
        {listed.map((item, i) => (
          <Link
            key={item.slug}
            to={`/solutions/${encodeURIComponent(item.slug)}`}
            className="pathway-row"
          >
            <span className="pathway-number">0{i + 1}</span>
            <span className="pathway-title">{item.title}</span>
            <span className="pathway-description">{item.description}</span>
            <ArrowRight className="pathway-arrow" size={19} />
          </Link>
        ))}
      </section>
      <CTASection
        title="Not sure where your project fits?"
        body="Tell us a little about your property and what you’re hoping to learn."
      />
    </PageFrame>
  );
}

export function ServiceDetailPage({ slug }: { slug: string }) {
  const { data: services } = usePublished("services");
  const published = services?.find((item) => item.slug === slug);
  const solution = published
    ? {
        title: published.title,
        description: published.summary,
        image: published.image_url || rooftopSolar,
        items: published.body.split("\n").filter(Boolean),
      }
    : pathways.find((item) => item.slug === slug);
  if (!solution)
    return (
      <PageFrame>
        <ContentHero
          kicker="Solar solutions"
          title="This solution is not available."
          description="Explore our current solar pathways or speak with our team."
        />
        <div className="site-wrap py-12">
          <Link to="/services">View all solutions</Link>
        </div>
      </PageFrame>
    );
  return (
    <PageFrame>
      <ContentHero
        kicker={`Solar solutions / ${solution.title}`}
        title={solution.title}
        description={solution.description}
        image={solution.image}
      />
      <section className="site-wrap grid gap-12 py-10 md:grid-cols-[0.75fr_1.25fr] md:gap-16 md:py-16">
        <div>
          <p className="eyebrow">A useful starting point</p>
          <h2 className="section-heading mt-4">Every property deserves a closer look.</h2>
        </div>
        <div>
          <p className="text-base leading-8 text-muted-foreground">
            Your energy use, the property and its location all shape a solar conversation. These
            prompts can help you prepare for a more useful first discussion.
          </p>
          <ul className="mt-8 grid gap-5">
            {solution.items.map((item, i) => (
              <li className="flex items-start gap-4 border-t border-border pt-4" key={item}>
                <span className="font-display text-xs font-bold text-brand-teal">0{i + 1}</span>
                <span className="text-sm leading-6">{item}</span>
              </li>
            ))}
          </ul>
          <Button asChild className="mt-8 rounded-sm">
            <Link
              to={{
                pathname: "/contact",
                search: new URLSearchParams({ service: solution.title }).toString(),
              }}
            >
              Ask about {solution.title.toLowerCase()} <ArrowRight size={15} />
            </Link>
          </Button>
        </div>
      </section>
      <section className="brand-surface-band">
        <div className="site-wrap grid gap-10 py-10 md:grid-cols-2 md:py-14">
          <div>
            <p className="eyebrow">Try an early estimate</p>
            <h2 className="mt-4 font-display text-3xl font-semibold">
              Bring your monthly bill into focus.
            </h2>
          </div>
          <div className="flex items-center">
            <p className="leading-7 text-muted-foreground">
              The solar calculator uses clear, illustrative assumptions to help you explore. It is
              not a quote or a guarantee of savings.
            </p>
            <Button asChild variant="link" className="shrink-0 text-brand-teal">
              <Link to="/calculator">
                Open calculator <ArrowRight size={15} />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </PageFrame>
  );
}

export function ProjectsPage() {
  return (
    <PageFrame>
      <ContentHero
        kicker="Planning examples"
        title="See how different properties shape a solar brief."
        description="These clearly labelled concepts show the questions a residential, commercial or industrial project may need to answer."
        image={rooftopSolar}
      />
      <section className="site-wrap py-10 md:py-14">
        <ProjectShowcase />
      </section>
    </PageFrame>
  );
}

export function ProjectDetailPage({ slug }: { slug: string }) {
  const { data, isPending, isError, refetch } = usePublished("projects");
  const project =
    data?.find((item) => item.slug === slug) ?? demoProjects.find((item) => item.slug === slug);
  if (!project && isPending)
    return (
      <PageFrame>
        <div className="site-wrap py-36" role="status">
          Loading project story?
        </div>
      </PageFrame>
    );
  if (!project && isError)
    return (
      <PageFrame>
        <ContentHero
          kicker="Project journal"
          title="We could not load this project."
          description="Please try again or explore the project journal."
        />
        <div className="site-wrap py-12">
          <button onClick={() => void refetch()} className="mr-6 underline">
            Try again
          </button>
          <Link to="/projects">Back to projects</Link>
        </div>
      </PageFrame>
    );
  if (!project)
    return (
      <PageFrame>
        <ContentHero
          kicker="Project journal"
          title="This project story isn’t available yet."
          description="Published project details will appear here as they are verified."
        />
        <div className="site-wrap pb-20">
          <Button asChild variant="outline">
            <Link to="/projects">
              <ArrowLeft size={15} /> Back to projects
            </Link>
          </Button>
        </div>
      </PageFrame>
    );
  return (
    <PageFrame>
      <ContentHero
        kicker={`${project.category} / ${project.location}`}
        title={project.name}
        description={project.description}
        image={project.image_url ?? undefined}
      />
      <div className="site-wrap grid gap-8 py-12 sm:grid-cols-2">
        {project.location && (
          <p>
            Location <strong>{project.location}</strong>
          </p>
        )}
        {project.capacity_kw !== null && (
          <p>
            Installed capacity <strong>{project.capacity_kw} kW</strong>
          </p>
        )}
      </div>
    </PageFrame>
  );
}

export function GalleryPage() {
  const { data, isPending, isError, refetch } = usePublished("gallery_items");
  const [category, setCategory] = useState("All");
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [selected, setSelected] = useState<{
    image_url: string;
    title: string;
    alt_text: string;
  } | null>(null);
  useEffect(() => {
    if (selected) dialogRef.current?.showModal();
    else dialogRef.current?.close();
  }, [selected]);
  const images = data?.length
    ? data
    : [
        {
          id: "concept-home",
          title: "A home with a brighter outlook",
          category: "Residential",
          image_url: homeSolar,
          alt_text: "Illustrative home with rooftop solar",
        },
        {
          id: "concept-business",
          title: "Space for smarter energy",
          category: "Commercial",
          image_url: rooftopSolar,
          alt_text: "Illustrative commercial solar rooftop",
        },
      ];
  useEffect(() => {
    if (!selected) return;
    const handle = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelected(null);
    };
    document.addEventListener("keydown", handle);
    return () => document.removeEventListener("keydown", handle);
  }, [selected]);
  return (
    <PageFrame>
      <ContentHero
        kicker="The solar perspective"
        title="A little sunshine. A different outlook."
        description="Explore solar spaces and installation ideas. Concept imagery is illustrative and does not document completed Sanmitra Solar projects."
      />
      <section className="site-wrap py-12 pb-20">
        <div className="filter-row">
          {["All", ...new Set(images.map((image) => image.category))].map((item) => (
            <button key={item} aria-pressed={category === item} onClick={() => setCategory(item)}>
              {item}
            </button>
          ))}
        </div>
        {isPending && (
          <p role="status" className="mb-5 text-sm">
            Loading gallery?
          </p>
        )}
        {isError && (
          <p className="mb-5 text-xs text-muted-foreground">
            Published gallery unavailable. Showing concept imagery.{" "}
            <button className="underline" onClick={() => void refetch()}>
              Retry
            </button>
          </p>
        )}
        <div className="gallery-grid">
          {images
            .filter((image) => category === "All" || image.category === category)
            .map((image) => (
              <figure key={image.id}>
                <button
                  onClick={() => setSelected(image)}
                  className="w-full"
                  aria-label={"Enlarge " + image.title}
                >
                  <img
                    src={image.image_url}
                    alt={image.alt_text || image.title}
                    width={1000}
                    height={700}
                    loading="lazy"
                    className="aspect-[4/3] w-full object-cover"
                  />
                </button>
                <figcaption className="pt-4">
                  <span className="eyebrow">
                    {image.id.startsWith("concept") ? "Illustrative concept" : image.category}
                  </span>
                  <p className="mt-2 font-display text-xl font-semibold">{image.title}</p>
                </figcaption>
              </figure>
            ))}
        </div>
      </section>
      {selected && (
        <dialog
          ref={dialogRef}
          className="gallery-modal"
          aria-label={selected.title}
          onCancel={() => setSelected(null)}
          onClick={(event) => {
            if (event.target === event.currentTarget) setSelected(null);
          }}
        >
          <button
            autoFocus
            className="gallery-close"
            aria-label="Close enlarged image"
            onClick={() => setSelected(null)}
          >
            <X />
          </button>
          <figure onClick={(event) => event.stopPropagation()}>
            <img src={selected.image_url} alt={selected.alt_text || selected.title} />
            <figcaption>{selected.title}</figcaption>
          </figure>
        </dialog>
      )}
    </PageFrame>
  );
}

export function BlogPage() {
  const { data, isPending, isError, refetch } = usePublished("blog_posts");
  const posts = data?.length ? data : starterArticles;
  return (
    <PageFrame>
      <ContentHero
        kicker="The solar journal"
        title="Good questions. Brighter decisions."
        description="Practical reading for your next energy conversation. Start with the details that matter to your property."
      />
      <section className="site-wrap py-12 pb-20">
        {isPending && (
          <p role="status" className="mb-5 text-xs">
            Loading the latest journal?
          </p>
        )}
        {isError && (
          <p className="mb-5 text-xs text-muted-foreground">
            Latest articles unavailable. Introductory guides shown below.{" "}
            <button className="underline" onClick={() => void refetch()}>
              Retry
            </button>
          </p>
        )}
        <div className="editorial-grid">
          {posts.map((post) => (
            <Link
              key={post.id}
              to={`/blog/${encodeURIComponent(post.slug)}`}
              className="editorial-post"
            >
              <img
                src={post.cover_image_url || rooftopSolar}
                alt={post.title}
                width={1000}
                height={700}
                loading="lazy"
                className="aspect-[1.4] w-full object-cover"
              />
              <p className="eyebrow mt-5">
                {post.published_at
                  ? new Date(post.published_at).toLocaleDateString("en-IN", { dateStyle: "long" })
                  : "Introductory solar guide"}
              </p>
              <h2 className="mt-3 font-display text-2xl font-semibold leading-snug">
                {post.title}
              </h2>
              <p className="mt-3 text-sm leading-7 text-muted-foreground">{post.excerpt}</p>
              <span className="mt-5 inline-flex items-center gap-3 text-xs font-semibold text-brand-teal">
                Read the story <ArrowRight size={15} />
              </span>
            </Link>
          ))}
        </div>
      </section>
    </PageFrame>
  );
}

export function BlogPostPage({ slug }: { slug: string }) {
  const { data, isPending, isError, refetch } = usePublished("blog_posts");
  const post =
    data?.find((item) => item.slug === slug) ?? starterArticles.find((item) => item.slug === slug);
  if (!post)
    return (
      <PageFrame>
        <ContentHero
          kicker="Solar journal"
          title={isPending ? "Loading your story?" : "This story is unavailable."}
          description="Explore the journal for more practical solar guidance."
        />
        <div className="site-wrap py-12">
          {isError && (
            <button className="mr-6 underline" onClick={() => void refetch()}>
              Retry loading
            </button>
          )}
          <Link to="/blog">Back to the journal</Link>
        </div>
      </PageFrame>
    );
  return (
    <PageFrame>
      <ContentHero
        kicker="Solar journal / A considered read"
        title={post.title}
        description={post.excerpt}
        image={post.cover_image_url || rooftopSolar}
      />
      <article className="site-wrap max-w-3xl py-10 md:py-16">
        {post.content.split("\n\n").map((paragraph, index) => {
          const [heading, ...body] = paragraph.split("\n");
          return (
            <section key={index} className="mb-9">
              {body.length ? (
                <>
                  <h2 className="mb-3 font-display text-2xl font-semibold">{heading}</h2>
                  <p className="whitespace-pre-wrap text-base leading-8 text-muted-foreground">
                    {body.join("\n")}
                  </p>
                </>
              ) : (
                <p className="text-base leading-8 text-muted-foreground">{heading}</p>
              )}
            </section>
          );
        })}
        <Link to="/blog" className="mt-8 inline-flex items-center gap-3 text-sm text-brand-teal">
          <ArrowLeft size={16} />
          Back to the journal
        </Link>
      </article>
      <CTASection
        title="Put your questions into context."
        body="Share your property details and take a useful next step."
      />
    </PageFrame>
  );
}

export function CalculatorPage() {
  const initialBill = useLocation().state?.bill;
  const [params] = useSearchParams();
  const [bill, setBill] = useState(() => {
    const amount = Number(initialBill ?? params.get("bill"));
    return amount > 0 && amount <= 100_000_000 ? amount : 5_000;
  });
  const [tariff, setTariff] = useState(8);
  const [property, setProperty] = useState("Home");
  const [area, setArea] = useState(0);
  const [location, setLocation] = useState("");
  const sliderMax = maxMonthlyUnits * (tariff > 0 ? tariff : SOLAR_ASSUMPTIONS.tariff);
  const actual = estimateSolarSavings(bill, tariff, area);
  const size = actual?.systemSizeKw ?? 0;
  const reviewReason =
    bill <= 0 || tariff <= 0
      ? "Enter a positive bill and tariff."
      : area < 0
        ? "Enter a positive roof area or leave it blank."
        : area > 0 && area < 70
          ? "Below 70 sq ft, request a site assessment."
          : bill / tariff > maxMonthlyUnits
            ? "Above 800 units per month, request a site assessment for sizing."
            : null;
  return (
    <PageFrame>
      <ContentHero
        kicker="Solar savings estimate"
        title="Discover what solar could save you."
        description="A first look at system size, generation and potential savings, using assumptions you can inspect."
      />
      <section className="site-wrap grid gap-12 py-10 pb-20 md:grid-cols-[1fr_0.8fr] md:gap-16">
        <div className="calculator-controls">
          <label className="field-label" htmlFor="monthly-bill">
            Monthly electricity bill <span>(INR)</span>
          </label>
          <div className="input-prefix">
            <span>₹</span>
            <input
              id="monthly-bill"
              type="number"
              min="1"
              max="100000000"
              step="any"
              value={bill || ""}
              onChange={(e) => setBill(Number(e.target.value))}
            />
          </div>
          <input
            className="range-input"
            type="range"
            min="0"
            max={sliderMax}
            step="any"
            value={Math.min(Math.max(bill, 0), sliderMax)}
            aria-label="Monthly electricity bill range"
            onChange={(e) => setBill(Number(e.target.value))}
          />
          <div className="range-hints">
            <span>₹0</span>
            <span>₹{sliderMax.toLocaleString("en-IN")}</span>
          </div>
          <label className="field-label mt-9" htmlFor="property-type">
            Property type
          </label>
          <select
            id="property-type"
            className="form-control"
            value={property}
            onChange={(e) => setProperty(e.target.value)}
          >
            <option>Home</option>
            <option>Business</option>
            <option>Industrial site</option>
          </select>
          <label className="field-label mt-7" htmlFor="tariff">
            Electricity tariff <span>(optional, INR per kWh)</span>
          </label>
          <div className="input-prefix">
            <span>₹</span>
            <input
              id="tariff"
              type="number"
              min="1"
              max="100"
              step="0.5"
              value={tariff}
              onChange={(e) => setTariff(Number(e.target.value))}
            />
          </div>
          {
            <>
              <label className="field-label mt-7" htmlFor="rooftop-area">
                Usable rooftop area <span>(square feet, optional)</span>
              </label>
              <div className="input-prefix">
                <input
                  id="rooftop-area"
                  type="number"
                  min="0"
                  max="1000000"
                  step="1"
                  value={area || ""}
                  onChange={(e) => setArea(Number(e.target.value))}
                />
                <span>sq ft</span>
              </div>
            </>
          }
          <RoofGuide area={area} />
          <label className="field-label mt-7" htmlFor="solar-location">
            Location <span>(optional)</span>
          </label>
          <input
            id="solar-location"
            className="form-control"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            type="text"
            placeholder="City or PIN code"
            maxLength={80}
          />
          <p className="mt-7 border-l-2 border-brand-orange pl-4 text-xs leading-6 text-muted-foreground">
            This is an illustrative estimate, not a quote. It excludes government subsidy, tariff
            changes, financing, maintenance and property-specific design.
          </p>
        </div>
        <aside className="estimate-panel">
          <div className="flex items-center justify-between">
            <p className="eyebrow eyebrow-light">Your first look</p>
            <span className="estimate-sun">
              <Sun size={17} />
            </span>
          </div>
          <p className="mt-9 text-sm text-primary-foreground/65">Estimated system size</p>
          <p className="mt-2 font-display text-5xl font-semibold text-primary-foreground">
            {actual ? size.toFixed(1) : "—"}
            {actual && <span className="ml-2 text-lg font-medium">kW</span>}
          </p>
          <p className="mt-3 text-sm text-white/80" aria-live="polite">
            {actual ? "Roof area needed: " + actual.roofLabel + "." : reviewReason}
            {actual?.roofLimited && " The available roof area limits this estimate."}
            {actual?.provisional && " Confirm sizing with a site survey."}
          </p>
          {actual && (
            <>
              <div
                className="savings-chart"
                role="img"
                aria-label={`Illustrative annual cost before solar ${bill * 12} rupees and after solar ${Math.max(0, bill * 12 - (actual?.annualSavingsInr ?? 0))} rupees`}
              >
                <div style={{ height: "100%" }} />
                <div
                  style={{
                    height: `${Math.max(1, 100 * (1 - (actual?.annualSavingsInr ?? 0) / (bill * 12 || 1)))}%`,
                  }}
                />
              </div>
              <p className="mt-2 text-[10px] text-white/60">
                Annual electricity spend: before / after estimated solar offset
              </p>
              <div className="estimate-divider" />
              <div className="estimate-result">
                <div>
                  <span>Monthly energy generation</span>
                  <strong>
                    {Number.isFinite(actual?.monthlyGenerationKwh)
                      ? Math.round(actual?.monthlyGenerationKwh ?? 0).toLocaleString("en-IN")
                      : "—"}{" "}
                    <small>kWh</small>
                  </strong>
                </div>
                <div>
                  <span>Potential annual savings</span>
                  <strong>
                    ₹
                    {Number.isFinite(actual?.annualSavingsInr)
                      ? Math.round(actual?.annualSavingsInr ?? 0).toLocaleString("en-IN")
                      : "—"}
                  </strong>
                </div>
                <div>
                  <span>Illustrative payback</span>
                  <strong>
                    {Number.isFinite(actual?.estimatedPaybackYears)
                      ? `${actual?.estimatedPaybackYears.toFixed(1)} years`
                      : "—"}
                  </strong>
                </div>
                <div>
                  <span>Estimated annual CO₂ avoided</span>
                  <strong>
                    {Number.isFinite(actual?.annualCarbonReductionKg)
                      ? `${Math.round(actual?.annualCarbonReductionKg ?? 0).toLocaleString("en-IN")} kg`
                      : "—"}
                  </strong>
                </div>
              </div>
            </>
          )}
          <Button
            asChild
            className="mt-7 w-full rounded-sm bg-brand-orange text-brand-ink hover:bg-brand-orange/90"
          >
            <Link
              to="/contact"
              state={{
                bill: String(bill),
                service:
                  property === "Home"
                    ? "Residential solar"
                    : property === "Business"
                      ? "Commercial solar"
                      : "Industrial solar",
                estimate: [
                  location.trim() && "Location: " + location.trim(),
                  area > 0 && "Usable roof: " + area + " sq ft",
                  tariff > 0 && "Tariff: ₹" + tariff + " per kWh",
                  actual && "System size: " + actual.systemSizeKw + " kW",
                  actual && "Roof required: " + actual.roofLabel,
                  actual &&
                    "Estimated generation: " + actual.monthlyGenerationKwh + " kWh per month",
                  actual &&
                    "Estimated annual savings: ₹" +
                      Math.round(actual.annualSavingsInr).toLocaleString("en-IN"),
                  reviewReason,
                ]
                  .filter(Boolean)
                  .join("\n"),
              }}
            >
              Get a personalized assessment <ArrowRight size={15} />
            </Link>
          </Button>
          <p className="mt-4 text-[11px] leading-5 text-primary-foreground/50">
            Estimates use a simplified model and are not guaranteed. A site assessment and local
            tariff are needed for an accurate proposal.
          </p>
        </aside>
      </section>
      <section className="brand-surface-band">
        <div className="site-wrap py-10 md:py-14">
          <h2 className="font-display text-2xl font-semibold">Assumptions behind this estimate</h2>
          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {[
              ["Generation", `${SOLAR_ASSUMPTIONS.monthlyKwhPerKw} kWh per kW per month`],
              [
                "Bill offset",
                `${Math.round(SOLAR_ASSUMPTIONS.targetBillOffset * 100)}% of monthly spend`,
              ],
              [
                "Installed cost",
                `₹${SOLAR_ASSUMPTIONS.estimatedInstalledCostPerKw.toLocaleString("en-IN")} per kW`,
              ],
              [
                "Grid emissions",
                `${SOLAR_ASSUMPTIONS.estimatedGridEmissionsKgPerKwh} kg CO₂ per kWh`,
              ],
              ["Tariff", `₹${tariff} per kWh (editable above)`],
            ].map(([name, value]) => (
              <div className="assumption-row" key={name}>
                <span>{name}</span>
                <strong>{value}</strong>
              </div>
            ))}
          </div>
          <p className="mt-6 text-xs leading-5 text-muted-foreground">
            Assumptions are illustrative placeholders, not Sanmitra Solar pricing or a performance
            promise. Confirm current assumptions before relying on an estimate.
          </p>
        </div>
      </section>
    </PageFrame>
  );
}

const whatsappSchema = z
  .string()
  .trim()
  .max(40, "Check your WhatsApp number.")
  .transform((value) => value.replace(/[ ()-]/g, ""))
  .refine((number) => {
    if (!number) return true;
    if (number.startsWith("+91")) return /^\+91[6-9]\d{9}$/.test(number);
    return /^[6-9]\d{9}$/.test(number) || /^\+[1-9]\d{7,14}$/.test(number);
  }, "Enter a 10-digit Indian WhatsApp number or an international number starting with +.");

function prepareWhatsapp(form: HTMLFormElement, number: string) {
  form.addEventListener(
    "formdata",
    (event) => {
      event.formData.set("whatsapp", number);
    },
    { once: true },
  );
}

const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, "Please enter your name.")
    .max(100, "Name must be 100 characters or fewer.")
    .regex(/\p{L}/u, "Enter a name containing letters."),
  email: z
    .string()
    .trim()
    .min(1, "Please enter your email address.")
    .email("Enter a valid email address.")
    .max(254, "Email must be 254 characters or fewer.")
    .refine((email) => {
      const [local = "", domain] = email.split("@");
      return (
        local.length <= 64 &&
        domain?.split(".").every((part) => part.length <= 63 && !part.endsWith("-"))
      );
    }, "Enter a valid email address, such as name@example.com."),
  whatsapp: whatsappSchema,
  service_interest: z.string().max(80),
  monthly_bill: z.number().min(0).max(100_000_000).nullable(),
  message: z
    .string()
    .trim()
    .min(1, "Please share what you’d like to discuss.")
    .max(3000, "Message must be 3,000 characters or fewer."),
});

const popupSchema = z.object({
  name: contactSchema.shape.name,
  email: contactSchema.shape.email,
  whatsapp: whatsappSchema,
  monthlyUnits: z.boolean().refine((valid) => valid, "Enter 0 kWh or more."),
  message: contactSchema.shape.message,
});

export function ContactPage({
  service,
  bill,
  estimate,
}: {
  service?: string | undefined;
  bill?: string | undefined;
  estimate?: string | undefined;
}) {
  const { data: settings } = useSiteSettings();
  const publicContact = settings?.["contact"];
  const [formError, setFormError] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [serviceInterest, setServiceInterest] = useState(service ?? "");
  const [monthlyBill, setMonthlyBill] = useState(bill ?? "");
  const [message, setMessage] = useState(
    estimate ? `I would like a personalized quote based on this estimate.\n\n${estimate}` : "",
  );

  function submit(event: FormEvent<HTMLFormElement>) {
    setFormError("");
    const parsed = contactSchema.safeParse({
      name,
      email,
      whatsapp,
      service_interest: serviceInterest,
      monthly_bill: monthlyBill ? Number(monthlyBill) : null,
      message,
    });
    if (!parsed.success) {
      event.preventDefault();
      setFormError(parsed.error.issues[0]?.message ?? "Please review the form.");
      if (parsed.error.issues[0]?.path[0] === "whatsapp") {
        (event.currentTarget.elements.namedItem("whatsapp") as HTMLInputElement).focus();
      }
      return;
    }
    prepareWhatsapp(event.currentTarget, parsed.data.whatsapp);
  }

  return (
    <PageFrame>
      <ContentHero
        kicker="Get in touch"
        title="Let’s make your first conversation useful."
        description="Share what you’re exploring and the Sanmitra Solar team will have a little more context for the conversation."
      />
      <section className="site-wrap grid gap-12 py-10 pb-20 md:grid-cols-[0.7fr_1.3fr] md:gap-16">
        <div>
          <p className="eyebrow">Tell us a little about it</p>
          {publicContact && (
            <address className="mt-7 space-y-3 text-sm not-italic leading-7">
              {Boolean(publicContact["phone"]) && (
                <a
                  className="block text-brand-teal"
                  href={`tel:${String(publicContact["phone"]).replace(/[^+0-9]/g, "")}`}
                >
                  {String(publicContact["phone"])}
                </a>
              )}
              {Boolean(publicContact["email"]) && (
                <a
                  className="block break-words text-brand-teal"
                  href={`mailto:${String(publicContact["email"])}`}
                >
                  {String(publicContact["email"])}
                </a>
              )}
              <a
                className="block text-brand-teal"
                href={"https://wa.me/" + SOCIAL_LINKS.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
              >
                WhatsApp +91 {SOCIAL_LINKS.whatsapp.slice(2)}
              </a>
              {Boolean(publicContact["address"]) && <p>{String(publicContact["address"])}</p>}
            </address>
          )}
          <p className="mt-5 leading-7 text-muted-foreground">
            Property type, energy costs or a question on your mind—start wherever you are.
          </p>
          <div className="mt-8 border-t border-border pt-5">
            <p className="text-xs font-semibold uppercase tracking-normal text-brand-teal">
              Your enquiry
            </p>
            <p className="mt-3 text-sm leading-6 text-muted-foreground">
              Your enquiry goes to Sanmitra Solar through FormSubmit. You may be asked to verify
              that you are human.
            </p>
          </div>
        </div>
        <form
          className="contact-form"
          action={enquiryEndpoint}
          method="post"
          encType="multipart/form-data"
          onSubmit={submit}
          noValidate
        >
          <input
            type="hidden"
            name="_subject"
            value={
              estimate
                ? "Sanmitra Solar | Calculator assessment"
                : "Sanmitra Solar | Contact enquiry"
            }
          />
          <div className="form-grid">
            <div>
              <label className="field-label" htmlFor="contact-name">
                Your name
              </label>
              <input
                id="contact-name"
                name="name"
                className="form-control"
                autoComplete="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                maxLength={100}
              />
            </div>
            <div>
              <label className="field-label" htmlFor="contact-email">
                Email address
              </label>
              <input
                id="contact-email"
                name="email"
                className="form-control"
                type="email"
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                maxLength={254}
              />
            </div>
          </div>
          <div className="form-grid mt-6">
            <div>
              <label className="field-label" htmlFor="contact-whatsapp">
                WhatsApp number <span>(optional)</span>
              </label>
              <input
                id="contact-whatsapp"
                name="whatsapp"
                className="form-control"
                type="tel"
                autoComplete="tel"
                value={whatsapp}
                onChange={(e) => setWhatsapp(e.target.value)}
                placeholder="+91 98765 43210"
              />
            </div>
            <div>
              <label className="field-label" htmlFor="contact-service">
                What are you exploring?
              </label>
              <select
                id="contact-service"
                name="service_interest"
                className="form-control"
                value={serviceInterest}
                onChange={(e) => setServiceInterest(e.target.value)}
              >
                <option value="">Select an option</option>
                <option>Residential solar</option>
                <option>Commercial solar</option>
                <option>Industrial solar</option>
                {homeServices.flatMap(({ options }) =>
                  options.map(({ label }) => <option key={label}>{label}</option>),
                )}
                <option>Maintenance or service</option>
                <option>Something else</option>
              </select>
            </div>
          </div>
          <div className="mt-6">
            <label className="field-label" htmlFor="contact-bill">
              Monthly electricity bill <span>(INR, optional)</span>
            </label>
            <input
              id="contact-bill"
              step="any"
              name="monthly_bill_inr"
              className="form-control"
              type="number"
              min="0"
              max="100000000"
              value={monthlyBill}
              onChange={(e) => setMonthlyBill(e.target.value)}
            />
          </div>
          <div className="mt-6">
            <label className="field-label" htmlFor="contact-message">
              What would you like to discuss?
            </label>
            <textarea
              id="contact-message"
              name="message"
              className="form-control min-h-36 resize-y py-3"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              maxLength={3000}
              required
            />
          </div>
          {formError && (
            <p className="mt-4 text-sm text-destructive" role="alert">
              {formError}
            </p>
          )}
          <Button type="submit" size="lg" className="mt-7 rounded-sm px-6">
            Send enquiry <ArrowRight size={15} />
          </Button>
          <p className="mt-4 text-xs leading-5 text-muted-foreground">
            By submitting, you agree to share your details with Sanmitra Solar via FormSubmit.{" "}
            <Link className="underline" to="/privacy" target="_blank" rel="noopener noreferrer">
              Privacy policy
            </Link>
          </p>
        </form>
      </section>
    </PageFrame>
  );
}

export function CTASection({ title, body }: { title: string; body: string }) {
  return (
    <section className="cta-band">
      <div className="site-wrap flex flex-col items-start justify-between gap-7 py-12 md:flex-row md:items-center md:py-16">
        <div>
          <p className="eyebrow eyebrow-light">A good next step</p>
          <h2 className="mt-3 font-display text-3xl font-semibold text-primary-foreground md:text-4xl">
            {title}
          </h2>
          <p className="mt-3 text-primary-foreground/75">{body}</p>
        </div>
        <Button
          asChild
          className="shrink-0 rounded-sm bg-brand-orange px-6 text-brand-ink hover:bg-brand-orange/90"
        >
          <Link to="/contact">
            Get in touch <ArrowRight size={15} />
          </Link>
        </Button>
      </div>
    </section>
  );
}

function EmptyCollection({ title, body }: { title: string; body: string }) {
  return (
    <div className="empty-journal">
      <span className="empty-journal-icon">
        <Sun size={22} />
      </span>
      <h2 className="mt-4 font-display text-2xl font-semibold">{title}</h2>
      <p className="mt-3 max-w-lg text-sm leading-6 text-muted-foreground">{body}</p>
    </div>
  );
}
