import { createFileRoute, Link } from "@tanstack/react-router";
import { UploadSlot } from "@/components/UploadSlot";
import { Linkedin, Mail, ArrowRight, Cpu, Wifi, Bot, Sparkles, Lightbulb, Trophy, Mic2, Leaf, Radio, Wrench, Sigma, Award, CheckCircle2 } from "lucide-react";
import { projects } from "@/lib/projects";
import profilePhoto from "@/assets/priyanshu-profile.jpeg.asset.json";
import healthHerd1 from "@/assets/health-herd-1.jpeg.asset.json";
import healthHerd2 from "@/assets/health-herd-2.jpeg.asset.json";
import healthHerd3 from "@/assets/health-herd-3.jpeg.asset.json";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Priyanshu Anand | Student Innovator Portfolio" },
      { name: "description", content: "Portfolio of Priyanshu Anand showcasing projects in AI, IoT, Robotics, Mathematics, Smart City Concepts, and Real-World Problem Solving." },
      { property: "og:title", content: "Priyanshu Anand | Student Innovator Portfolio" },
      { property: "og:description", content: "Projects in AI, IoT, Robotics, and Smart City Concepts by student innovator Priyanshu Anand." },
      { property: "og:url", content: "/" },
    ],
    links: [{ rel: "canonical", href: "/" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Person",
          name: "Priyanshu Anand",
          jobTitle: "Student Innovator",
          description: "Student innovator working on AI, IoT, Robotics and Mathematics projects.",
          url: "/",
          email: "mailto:priyanshux2012@gmail.com",
          sameAs: ["https://www.linkedin.com/in/priyanshuanand09"],
          knowsAbout: ["Artificial Intelligence", "IoT", "Robotics", "Mathematics", "Smart Cities"],
        }),
      },
    ],
  }),
  component: Index,
});

const LINKEDIN = "https://www.linkedin.com/in/priyanshuanand09";
const EMAIL = "priyanshux2012@gmail.com";

function Nav() {
  const links = [
    ["why", "Why I Build"],
    ["featured", "Health Herd"],
    ["projects", "Projects"],
    ["building", "Building"],
    ["academics", "Academics"],
    ["timeline", "Milestones"],
    ["contact", "Contact"],
  ];
  return (
    <header className="sticky top-0 z-40 backdrop-blur-md bg-background/75 border-b border-border/60">
      <nav className="mx-auto max-w-6xl px-5 h-16 flex items-center justify-between">
        <a href="#top" data-cursor="nav" data-cursor-label="HOME" className="font-display text-lg font-semibold tracking-tight">
          Priyanshu<span className="text-forest">.</span>
        </a>
        <div className="hidden md:flex items-center gap-7 text-sm text-muted-foreground">
          {links.map(([id, label]) => (
            <a key={id} href={`#${id}`} data-cursor="nav" data-cursor-label={label} className="hover:text-foreground transition-colors">{label}</a>
          ))}
        </div>
        <a href={`mailto:${EMAIL}`} data-cursor-label="CONNECT" className="hidden sm:inline-flex items-center gap-2 rounded-full bg-forest text-primary-foreground px-4 py-2 text-sm font-medium hover:opacity-90 transition">
          <Mail className="h-4 w-4" /> Say hi
        </a>
      </nav>
    </header>
  );
}

function Section({ id, eyebrow, title, children, className = "" }: { id?: string; eyebrow?: string; title?: string; children: React.ReactNode; className?: string; }) {
  return (
    <section id={id} className={`mx-auto max-w-6xl px-5 py-20 md:py-28 ${className}`}>
      {eyebrow && (
        <div className="flex items-center gap-3 text-xs uppercase tracking-[0.18em] text-gold font-medium mb-4">
          <span className="h-px w-8 bg-gold/60" />{eyebrow}
        </div>
      )}
      {title && <h2 className="font-display text-3xl md:text-5xl font-semibold text-balance mb-10 max-w-3xl">{title}</h2>}
      {children}
    </section>
  );
}

function Hero() {
  const floatingIcons = [
    { Icon: Bot, label: "Robotics", className: "top-4 -left-6 md:-left-10 animate-float", delay: "0s" },
    { Icon: Wifi, label: "IoT", className: "top-1/4 -right-7 md:-right-10 animate-float-alt", delay: "0.6s" },
    { Icon: Cpu, label: "Arduino", className: "bottom-1/3 -left-8 md:-left-12 animate-float-alt", delay: "1.2s" },
    { Icon: Sparkles, label: "AI", className: "bottom-8 -right-5 md:-right-8 animate-float", delay: "1.8s" },
    { Icon: Sigma, label: "Mathematics", className: "-bottom-4 left-1/4 animate-float-alt", delay: "2.4s" },
  ];
  return (
    <section id="top" className="relative overflow-hidden">
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-beige via-background to-background" />
      <div className="absolute -z-10 top-20 -right-32 h-96 w-96 rounded-full bg-forest/5 blur-3xl" />
      <div className="absolute -z-10 top-40 -left-32 h-96 w-96 rounded-full bg-gold/10 blur-3xl" />
      <div className="mx-auto max-w-6xl px-5 pt-16 md:pt-24 pb-20 md:pb-28 grid md:grid-cols-5 gap-10 md:gap-14 items-center">
        <div className="md:col-span-3 animate-fade-in">
          <div className="inline-flex items-center gap-2 rounded-full bg-card border border-border px-3 py-1 text-xs text-muted-foreground mb-6">
            <span className="h-1.5 w-1.5 rounded-full bg-forest animate-pulse" />
            Student. Builder. Learner.
          </div>
          <p className="font-display text-lg md:text-xl text-muted-foreground mb-2">
            <span aria-hidden>👋</span> Hi, I'm
          </p>
          <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-semibold leading-[1.05] text-balance">
            Priyanshu Anand — Student Innovator in AI, IoT &amp; Robotics
          </h1>
          <p className="mt-5 text-base md:text-lg text-muted-foreground leading-relaxed max-w-xl">
            Student Innovator · AI, IoT & Robotics · Building technology for real-world problems · Mathematics enthusiast.
          </p>
          <div className="mt-8 space-y-4 text-foreground/85 max-w-xl leading-relaxed">
            <p>Hi, I'm Priyanshu. I'm a student who enjoys learning by building things.</p>
            <p>My interests include robotics, IoT systems, AI, and mathematics. Most of my projects begin as simple ideas, questions, or problems that make me curious.</p>
            <p>I enjoy experimenting, creating prototypes, and learning through the process.</p>
          </div>
          <div className="mt-10 flex flex-wrap gap-3">
            <a href="#projects" data-cursor-label="EXPLORE" className="inline-flex items-center gap-2 rounded-full bg-forest text-primary-foreground px-5 py-3 text-sm font-medium hover:opacity-90 transition hover-scale">
              View Projects <ArrowRight className="h-4 w-4" />
            </a>
            <a href={LINKEDIN} target="_blank" rel="noreferrer" data-cursor-label="OPEN" className="inline-flex items-center gap-2 rounded-full bg-card border border-border px-5 py-3 text-sm font-medium hover:border-forest/40 transition">
              <Linkedin className="h-4 w-4" /> LinkedIn
            </a>
            <a href={`mailto:${EMAIL}`} data-cursor-label="CONNECT" className="inline-flex items-center gap-2 rounded-full bg-card border border-border px-5 py-3 text-sm font-medium hover:border-forest/40 transition">
              <Mail className="h-4 w-4" /> Email
            </a>
          </div>
        </div>
        <div className="md:col-span-2">
          <div className="relative">
            <div className="absolute -inset-3 rounded-[2rem] bg-gradient-to-br from-gold/30 to-forest/20 blur-xl -z-10" />
            <div className="rounded-[2rem] bg-card p-3 shadow-[var(--shadow-soft)] border border-border">
              <img
                src={profilePhoto.url}
                alt="Priyanshu Anand"
                className="aspect-[4/5] w-full rounded-[1.5rem] object-cover"
                loading="eager"
              />
            </div>
            {/* Floating skill icons around the profile photo */}
            {floatingIcons.map(({ Icon, label, className, delay }) => (
              <div
                key={label}
                aria-label={label}
                title={label}
                style={{ animationDelay: delay }}
                className={`pointer-events-none absolute z-10 h-11 w-11 md:h-12 md:w-12 rounded-2xl bg-card border border-border shadow-[var(--shadow-card)] grid place-items-center text-forest ${className}`}
              >
                <Icon className="h-5 w-5" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function WhyIBuild() {
  return (
    <Section id="why" eyebrow="Why I Build" title="Curiosity is where every project starts.">
      <div className="grid md:grid-cols-3 gap-6">
        {[
          { icon: Lightbulb, title: "It starts with a question", text: "Sometimes I come across a problem and wonder if technology can help solve it." },
          { icon: Wrench, title: "Built to understand", text: "Other times, I build things simply because I want to understand how they work." },
          { icon: Sparkles, title: "Learning by doing", text: "From robots to smart city concepts to IoT-based animal health monitoring — every project has taught me something new." },
        ].map(({ icon: Icon, title, text }) => (
          <div key={title} className="rounded-3xl bg-card border border-border p-7 hover:border-forest/30 hover:-translate-y-1 transition-all duration-300 shadow-[var(--shadow-card)]">
            <div className="h-11 w-11 rounded-2xl bg-forest/10 text-forest grid place-items-center mb-5">
              <Icon className="h-5 w-5" />
            </div>
            <h3 className="font-display text-xl font-semibold mb-2">{title}</h3>
            <p className="text-muted-foreground leading-relaxed text-sm">{text}</p>
          </div>
        ))}
      </div>
      <p className="mt-10 text-foreground/80 max-w-2xl leading-relaxed italic">
        I'm still learning, still experimenting, and still figuring things out — and that's what makes building things exciting.
      </p>
    </Section>
  );
}

function Featured() {
  const features = [
    "Real-Time Temperature Monitoring",
    "Heart Rate Monitoring",
    "Activity Tracking and Movement Analysis",
    "GPS-Based Location Tracking",
    "AI-Assisted Health Insights",
    "SMS Alerts for Critical Notifications",
    "Website-Based Monitoring Dashboard",
  ];
  const tech = [
    "Arduino Uno",
    "Arduino Nano",
    "Temperature Sensor",
    "Heart Rate Sensor",
    "GPS Module",
    "GSM/SIM Module",
    "IoT",
    "Gemini AI",
  ];
  return (
    <Section id="featured" eyebrow="Featured Project" title="Health Herd — IoT for animal wellbeing.">
      <div className="grid lg:grid-cols-5 gap-8">
        <div className="lg:col-span-3 space-y-6">
          <div className="rounded-3xl bg-card border border-border p-7 md:p-9 shadow-[var(--shadow-card)]">
            <div className="flex items-center gap-3 mb-4">
              <span className="text-xs font-medium bg-forest/10 text-forest px-3 py-1 rounded-full">2025</span>
              <span className="text-xs font-medium bg-gold/15 text-[oklch(0.45_0.08_80)] px-3 py-1 rounded-full">Presented at NIT Jamshedpur</span>
            </div>
            <div className="space-y-4 text-foreground/85 leading-relaxed">
              <p className="text-lg">
                Health Herd is an IoT-based animal health monitoring and GPS tracking system designed to improve livestock and pet healthcare through real-time monitoring and intelligent insights.
              </p>
              <p>
                The idea behind Health Herd was to create an affordable solution that helps farmers and pet owners monitor their animals remotely while enabling early detection of health issues.
              </p>
              <p>
                The project combines sensors, IoT systems, GPS tracking, communication modules, and AI-assisted insights to provide real-time information about an animal's health and location.
              </p>
            </div>
            <div className="mt-7">
              <p className="text-xs uppercase tracking-wider text-muted-foreground mb-3">Key Features</p>
              <div className="flex flex-wrap gap-2">
                {features.map(f => (
                  <span key={f} className="text-sm bg-beige border border-border rounded-full px-3 py-1.5">{f}</span>
                ))}
              </div>
            </div>
            <div className="mt-6">
              <p className="text-xs uppercase tracking-wider text-muted-foreground mb-3">Technologies Used</p>
              <div className="flex flex-wrap gap-2">
                {tech.map(t => (
                  <span key={t} className="text-sm text-forest border border-forest/30 rounded-full px-3 py-1.5">{t}</span>
                ))}
              </div>
            </div>
            <div className="mt-7 pt-6 border-t border-border flex items-start gap-3">
              <Mic2 className="h-5 w-5 text-gold mt-0.5" />
              <div>
                <p className="text-xs uppercase tracking-wider text-muted-foreground">Presented at</p>
                <p className="font-medium">Industry Academia Conclave · NIT Jamshedpur</p>
              </div>
            </div>
            <div className="mt-6">
              <Link
                to="/projects/$slug"
                params={{ slug: "health-herd" }}
                data-cursor-label="VIEW PROJECT →"
                className="inline-flex items-center gap-2 rounded-full bg-forest text-primary-foreground px-5 py-2.5 text-sm font-medium hover:opacity-90 transition"
              >
                Read full project <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
        <div className="lg:col-span-2 space-y-4">
          <div className="aspect-[4/3] w-full overflow-hidden rounded-2xl border border-border bg-beige">
            <img src={healthHerd1.url} alt="Health Herd prototype with dashboard" loading="lazy" className="h-full w-full object-cover" />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="aspect-square w-full overflow-hidden rounded-2xl border border-border bg-beige">
              <img src={healthHerd2.url} alt="Health Herd device showing animal detection" loading="lazy" className="h-full w-full object-cover" />
            </div>
            <div className="aspect-square w-full overflow-hidden rounded-2xl border border-border bg-beige">
              <img src={healthHerd3.url} alt="Health Herd wearable belt prototype" loading="lazy" className="h-full w-full object-cover" />
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}

function ProjectCard({ slug, title, subtitle, year, description, achievement, achievementPlace, presentedAt, features, slot }: {
  slug: string; title: string; subtitle?: string; year: string; description: string;
  achievement?: string; achievementPlace?: string; presentedAt?: string; features?: string[]; slot: string;
}) {
  return (
    <article data-cursor="card" data-cursor-label="VIEW PROJECT →" className="group rounded-3xl bg-card border border-border overflow-hidden shadow-[var(--shadow-card)] hover:-translate-y-1 hover:border-forest/30 hover:shadow-[0_0_0_1px_color-mix(in_oklab,var(--primary)_25%,transparent),0_20px_50px_-20px_color-mix(in_oklab,var(--primary)_30%,transparent)] transition-all duration-300 flex flex-col">
      <UploadSlot storageKey={slot} label={`${title} · Upload Image`} placeholderLabel="Project Image" aspect="aspect-[16/10]" className="rounded-none border-0 border-b border-border" />
      <div className="p-7 flex-1 flex flex-col">
        <div className="flex items-start justify-between gap-4 mb-2">
          <div>
            <h3 className="font-display text-2xl font-semibold">{title}</h3>
            {subtitle && <p className="text-sm text-muted-foreground mt-1">{subtitle}</p>}
          </div>
          <span className="shrink-0 text-xs font-medium bg-forest/10 text-forest px-3 py-1 rounded-full">{year}</span>
        </div>
        <p className="text-foreground/80 leading-relaxed text-sm mt-3">{description}</p>
        {features && (
          <ul className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-y-1.5 gap-x-3 text-sm text-muted-foreground">
            {features.map(f => <li key={f} className="flex items-start gap-2"><span className="mt-2 h-1 w-1 rounded-full bg-gold shrink-0" />{f}</li>)}
          </ul>
        )}
        {(achievement || presentedAt) && (
          <div className="mt-5 pt-5 border-t border-border space-y-2">
            {achievement && (
              <div className="flex items-center gap-2 text-sm">
                <Trophy className="h-4 w-4 text-gold" />
                <span className="font-medium">{achievement}</span>
                {achievementPlace && <span className="text-muted-foreground">· {achievementPlace}</span>}
              </div>
            )}
            {presentedAt && (
              <div className="flex items-center gap-2 text-sm">
                <Mic2 className="h-4 w-4 text-forest" />
                <span className="text-muted-foreground">{presentedAt}</span>
              </div>
            )}
          </div>
        )}
        <div className="mt-6 pt-2">
          <Link
            to="/projects/$slug"
            params={{ slug }}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-forest hover:gap-2.5 transition-all"
          >
            View project <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </article>
  );
}

function Projects() {
  return (
    <Section id="projects" eyebrow="Projects" title="Things I've built and learned from.">
      <div className="grid md:grid-cols-2 gap-7">
        <ProjectCard
          slug="oscar" slot="oscar-img"
          title="OSCAR" subtitle="Omni Present Smart Companion and Assistant Robot" year="2024"
          description="A Bluetooth-controlled companion and assistant robot developed for learning, interaction, and robotics experimentation."
          achievement="Runner-Up" achievementPlace="SRIJAN 2024"
        />
        <ProjectCard
          slug="smart-industrial-eco-hub" slot="ecohub-img"
          title="Smart Industrial Eco Hub" year="2024"
          description="A sustainable smart city model integrating renewable energy and environmental technologies."
          features={["Automatic Solar Tracking", "Solar Powered Air Filtration", "Wireless EV Charging Concept", "Piezoelectric Energy Generation", "Renewable Energy Integration"]}
          achievement="Winner" achievementPlace="SRIJAN 2024"
          presentedAt="Industry Academia Conclave 2024"
        />
        <ProjectCard
          slug="smart-eco-plaza" slot="ecoplaza-img"
          title="Smart Eco Plaza" year="2024"
          description="A smart city concept promoting renewable energy, sustainability, and future-ready infrastructure."
          achievement="Second Runner-Up" achievementPlace="OJASS Alpha 2024 · NIT Jamshedpur"
        />
      </div>
      <p className="mt-6 text-sm text-muted-foreground">
        Tip: click view project to read the full story, technologies, and learnings.
      </p>
    </Section>
  );
}

function Building() {
  const items = [
    { icon: Bot, label: "Robotics", text: "Tinkering with motors, sensors, and behaviour." },
    { icon: Wifi, label: "IoT Systems", text: "Connected devices that send useful signals." },
    { icon: Cpu, label: "Arduino", text: "Prototyping ideas on microcontrollers." },
    { icon: Sparkles, label: "AI Applications", text: "Bringing intelligence into real products." },
    { icon: Lightbulb, label: "Future Projects", text: "Notebooks full of ideas waiting their turn." },
  ];
  return (
    <Section id="building" eyebrow="Currently Building" title="Where my curiosity is pointed right now.">
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {items.map(({ icon: Icon, label, text }) => (
          <div key={label} className="group rounded-3xl border border-border bg-card p-6 hover:bg-forest hover:text-primary-foreground hover:border-forest transition-all duration-300 cursor-default">
            <Icon className="h-6 w-6 text-forest group-hover:text-gold transition-colors" />
            <h3 className="font-display text-lg font-semibold mt-4">{label}</h3>
            <p className="text-sm text-muted-foreground group-hover:text-primary-foreground/80 mt-1.5 leading-relaxed">{text}</p>
          </div>
        ))}
      </div>
    </Section>
  );
}
function AcademicMilestones() {
  const items = [
    {
      year: "2026",
      category: "Mathematics Olympiad",
      title: "IOQM 2026",
      subtitle: "Indian Olympiad Qualifier in Mathematics",
      score: "32 Marks",
      summary:
        "Qualified for the Regional Mathematical Olympiad (RMO) and earned the National Merit Certificate.",
      highlights: [
        "Score: 32 Marks",
        "National Merit Certificate",
        "Qualified for RMO",
      ],
    },
  ];

  return (
    <Section
      id="academics"
      eyebrow="Academic Milestones"
      title="Achievements & qualifications."
    >
      <div className="grid gap-6">
        {items.map((item) => (
          <article
            key={item.title}
            data-cursor="milestone"
            data-cursor-label="ACHIEVEMENT"
            className="rounded-3xl bg-card border border-border p-7 md:p-9 shadow-[var(--shadow-card)] hover:border-forest/30 hover:-translate-y-1 transition-all duration-300"
          >
            <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
              <div>
                <div className="flex flex-wrap items-center gap-2 mb-3">
                  <span className="text-xs font-medium bg-forest/10 text-forest px-3 py-1 rounded-full">
                    {item.year}
                  </span>
                  <span className="text-xs font-medium bg-gold/15 text-[oklch(0.45_0.08_80)] px-3 py-1 rounded-full">
                    {item.category}
                  </span>
                </div>
                <h3 className="font-display text-2xl md:text-3xl font-semibold">
                  {item.title}
                </h3>
                <p className="text-sm text-muted-foreground mt-1">
                  {item.subtitle}
                </p>
              </div>

              <div className="inline-flex w-fit shrink-0 items-center gap-2 rounded-full bg-beige border border-border px-4 py-2 text-sm font-semibold text-forest">
                <Award className="h-4 w-4 text-gold" />
                {item.score}
              </div>
            </div>

            <p className="mt-5 text-foreground/85 leading-relaxed max-w-2xl">
              {item.summary}
            </p>

            <ul className="mt-6 pt-5 border-t border-border flex flex-wrap gap-x-6 gap-y-2.5 text-sm">
              {item.highlights.map((h) => (
                <li key={h} className="inline-flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-forest shrink-0" />
                  <span>{h}</span>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </Section>
  );
}
function Timeline() {
  const events = [
    { year: "2025", title: "Health Herd", note: "Presented at Industry Academia Conclave" },
    { year: "2024", title: "OSCAR", note: "Runner-Up · SRIJAN 2024" },
    { year: "2024", title: "Smart Industrial Eco Hub", note: "Winner · SRIJAN 2024" },
    { year: "2024", title: "Smart Industrial Eco Hub", note: "Presented at Industry Academia Conclave" },
    { year: "2024", title: "Smart Eco Plaza", note: "Second Runner-Up · OJASS Alpha 2024" },
  ];
  return (
    <Section id="timeline" eyebrow="Milestones" title="A short timeline of moments.">
      <ol className="relative border-l-2 border-border ml-3 space-y-7">
        {events.map((e, i) => (
          <li key={i} data-cursor="milestone" data-cursor-label="MILESTONE" className="pl-8 relative group/milestone">
            <span className="absolute -left-[11px] top-1.5 h-5 w-5 rounded-full bg-card border-2 border-forest grid place-items-center">
              <span className="h-1.5 w-1.5 rounded-full bg-forest group-hover/milestone:shadow-[0_0_0_6px_color-mix(in_oklab,var(--primary)_25%,transparent)] transition-shadow" />
            </span>
            <div className="rounded-2xl bg-card border border-border p-5 hover:border-forest/30 transition-colors">
              <div className="flex items-baseline gap-3 flex-wrap">
                <span className="font-display text-xl font-semibold text-forest">{e.year}</span>
                <h3 className="font-medium">{e.title}</h3>
              </div>
              <p className="text-sm text-muted-foreground mt-1">{e.note}</p>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}

function Highlights() {
  const items = [
    { icon: Trophy, label: "3 Competition Achievements" },
    { icon: Mic2, label: "Multiple Technical Presentations" },
    { icon: Bot, label: "Robotics Projects" },
    { icon: Leaf, label: "Smart City Projects" },
    { icon: Radio, label: "IoT Projects" },
    { icon: Wrench, label: "Student Builder" },
  ];
  return (
    <Section eyebrow="Highlights" title="A quick snapshot.">
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {items.map(({ icon: Icon, label }) => (
          <div key={label} className="rounded-2xl bg-card border border-border p-5 flex items-center gap-3 hover:border-gold/50 transition-colors">
            <div className="h-10 w-10 rounded-xl bg-gold/15 text-[oklch(0.45_0.08_80)] grid place-items-center shrink-0">
              <Icon className="h-5 w-5" />
            </div>
            <span className="text-sm font-medium">{label}</span>
          </div>
        ))}
      </div>
    </Section>
  );
}

function Contact() {
  return (
    <section id="contact" className="mx-auto max-w-6xl px-5 py-20 md:py-28">
      <div className="relative overflow-hidden rounded-[2rem] bg-forest text-primary-foreground p-10 md:p-16">
        <div className="absolute -top-20 -right-20 h-72 w-72 rounded-full bg-gold/20 blur-3xl" />
        <div className="absolute -bottom-24 -left-16 h-72 w-72 rounded-full bg-primary-foreground/5 blur-3xl" />
        <div className="relative max-w-2xl">
          <p className="text-xs uppercase tracking-[0.18em] text-gold font-medium mb-4">Contact</p>
          <h2 className="font-display text-3xl md:text-5xl font-semibold text-balance">Let's Connect</h2>
          <p className="mt-5 text-primary-foreground/85 leading-relaxed text-lg">
            Open to collaborations, project discussions, and learning opportunities.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <a href={`mailto:${EMAIL}`} data-cursor-label="CONNECT" className="inline-flex items-center gap-2 rounded-full bg-gold text-[oklch(0.2_0_0)] px-5 py-3 text-sm font-medium hover:opacity-90 transition">
              <Mail className="h-4 w-4" /> {EMAIL}
            </a>
            <a href={LINKEDIN} target="_blank" rel="noreferrer" data-cursor-label="OPEN" className="inline-flex items-center gap-2 rounded-full bg-primary-foreground/10 border border-primary-foreground/20 px-5 py-3 text-sm font-medium hover:bg-primary-foreground/15 transition">
              <Linkedin className="h-4 w-4" /> LinkedIn
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto max-w-6xl px-5 py-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-sm text-muted-foreground">
        <p>© {new Date().getFullYear()} Priyanshu Anand. Built with curiosity.</p>
        <div className="flex items-center gap-5">
          <a href={LINKEDIN} target="_blank" rel="noreferrer" className="hover:text-foreground transition-colors">LinkedIn</a>
          <a href={`mailto:${EMAIL}`} className="hover:text-foreground transition-colors">Email</a>
        </div>
      </div>
    </footer>
  );
}

function Index() {
  return (
    <main className="relative z-10 min-h-screen text-foreground">
      <Nav />
      <Hero />
      <WhyIBuild />
      <Featured />
      <Projects />
      <Building />
      <AcademicMilestones />
      <Timeline />
      <Highlights />
      <Contact />
      <Footer />
    </main>
  );
}
