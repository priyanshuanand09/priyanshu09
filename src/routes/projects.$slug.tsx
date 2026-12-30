import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import {
  Activity, ArrowLeft, Bot, Cpu, Leaf, Lightbulb, ListChecks, Mic2, Sparkles, Sun, Trophy,
} from "lucide-react";
import { UploadSlot } from "@/components/UploadSlot";
import { getProject, projects, type Project } from "@/lib/projects";

const projectIcons = { activity: Activity, bot: Bot, leaf: Leaf, sun: Sun };

export const Route = createFileRoute("/projects/$slug")({
  head: ({ params }) => {
    const p = getProject(params.slug);
    const title = p ? `${p.title} | Priyanshu Anand` : "Project | Priyanshu Anand";
    const desc = p?.short ?? "Project by Priyanshu Anand.";
    const url = `https://priyanshu09.lovable.app/projects/${params.slug}`;
    return {
      meta: [
        { title },
        { name: "description", content: desc },
        { property: "og:title", content: title },
        { property: "og:description", content: desc },
        { property: "og:url", content: url },
        { property: "og:type", content: "article" },
      ],
      links: [{ rel: "canonical", href: url }],
      scripts: p
        ? [
            {
              type: "application/ld+json",
              children: JSON.stringify({
                "@context": "https://schema.org",
                "@type": "CreativeWork",
                headline: p.title,
                name: p.title,
                description: p.short,
                datePublished: p.year,
                author: { "@type": "Person", name: "Priyanshu Anand" },
                url,
              }),
            },
          ]
        : undefined,
    };
  },
  loader: ({ params }) => {
    const project = getProject(params.slug);
    if (!project) throw notFound();
    return { project };
  },
  component: ProjectPage,
  notFoundComponent: () => (
    <div className="min-h-screen grid place-items-center p-8 text-center">
      <div>
        <h1 className="font-display text-3xl mb-4">Project not found</h1>
        <Link to="/" className="text-forest underline">Back home</Link>
      </div>
    </div>
  ),
});

function Chip({ children, variant = "beige" }: { children: React.ReactNode; variant?: "beige" | "forest" }) {
  const cls =
    variant === "forest"
      ? "text-forest border border-forest/30"
      : "bg-beige border border-border";
  return <span className={`text-sm rounded-full px-3 py-1.5 ${cls}`}>{children}</span>;
}

function ProjectPage() {
  const { project } = Route.useLoaderData() as { project: Project };
  const ProjectIcon = projectIcons[project.icon];

  return (
    <main className="min-h-screen bg-background text-foreground animate-fade-in">
      <header className="sticky top-0 z-40 backdrop-blur-md bg-background/75 border-b border-border/60">
        <div className="mx-auto max-w-5xl px-5 h-16 flex items-center justify-between">
          <Link to="/" className="font-display text-lg font-semibold tracking-tight">
            Priyanshu<span className="text-forest">.</span>
          </Link>
          <Link
            to="/"
            hash="projects"
            className="inline-flex items-center gap-2 rounded-full bg-card border border-border px-4 py-2 text-sm font-medium hover:border-forest/40 transition"
          >
            <ArrowLeft className="h-4 w-4" /> Back to Projects
          </Link>
        </div>
      </header>

      <article className="mx-auto max-w-5xl px-5 py-12 md:py-20">
        <Link
          to="/"
          hash="projects"
          className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors mb-6"
        >
          <ArrowLeft className="h-4 w-4" /> All projects
        </Link>

        <div className="flex items-center gap-3 mb-4">
          <span className="text-xs font-medium bg-forest/10 text-forest px-3 py-1 rounded-full">{project.year}</span>
          <ProjectIcon className="h-5 w-5 text-gold" />
        </div>
        <h1 className="font-display text-4xl md:text-6xl font-semibold text-balance">{project.title}</h1>
        {project.subtitle && (
          <p className="mt-3 text-lg text-muted-foreground">{project.subtitle}</p>
        )}
        <p className="mt-6 text-foreground/85 leading-relaxed text-lg max-w-3xl">{project.overview}</p>

        {/* Images */}
        {project.images && project.images.length > 0 ? (
          <div className={`mt-10 grid gap-5 ${project.images.length === 1 ? "grid-cols-1" : "md:grid-cols-3"}`}>
            {project.images.map((img) => (
              <div
                key={img.url}
                className={`w-full overflow-hidden rounded-2xl border border-border bg-beige ${project.images!.length === 1 ? "aspect-[16/9]" : "aspect-[4/3]"}`}
              >
                <img src={img.url} alt={img.alt} loading="lazy" className="h-full w-full object-cover" />
              </div>
            ))}
          </div>
        ) : (
          <div className={`mt-10 grid gap-5 ${project.imageSlots.length === 1 ? "grid-cols-1" : "md:grid-cols-3"}`}>
            {project.imageSlots.map((slot) => (
              <UploadSlot
                key={slot.storageKey}
                storageKey={slot.storageKey}
                label={slot.label}
                placeholderLabel="Project Image"
                aspect={project.imageSlots.length === 1 ? "aspect-[16/9]" : "aspect-[4/3]"}
              />
            ))}
          </div>
        )}

        <div className="mt-12 grid md:grid-cols-3 gap-6">
          <div className="md:col-span-2 space-y-8">
            <Block icon={Lightbulb} title="Story behind the idea">
              <p className="text-foreground/85 leading-relaxed">{project.story}</p>
            </Block>

            <Block icon={ListChecks} title="Features">
              <ul className="grid sm:grid-cols-2 gap-y-2 gap-x-4 text-sm">
                {project.features.map((f) => (
                  <li key={f} className="flex items-start gap-2">
                    <span className="mt-2 h-1.5 w-1.5 rounded-full bg-gold shrink-0" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </Block>

            <Block icon={Cpu} title="Technologies used">
              <div className="flex flex-wrap gap-2">
                {project.technologies.map((t) => (
                  <Chip key={t} variant="forest">{t}</Chip>
                ))}
              </div>
            </Block>

            <Block icon={Sparkles} title="What I learned">
              <div className="flex flex-wrap gap-2">
                {project.learnings.map((l) => (
                  <Chip key={l}>{l}</Chip>
                ))}
              </div>
            </Block>
          </div>

          <aside className="space-y-5">
            <div className="rounded-3xl bg-card border border-border p-6 shadow-[var(--shadow-card)]">
              <p className="text-xs uppercase tracking-wider text-muted-foreground mb-3">Achievements</p>
              <ul className="space-y-3">
                {project.achievements.map((a, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm">
                    {a.icon === "mic" ? (
                      <Mic2 className="h-4 w-4 text-forest mt-0.5 shrink-0" />
                    ) : (
                      <Trophy className="h-4 w-4 text-gold mt-0.5 shrink-0" />
                    )}
                    <span>
                      <span className="font-medium">{a.label}</span>
                      {a.place && <span className="text-muted-foreground"> · {a.place}</span>}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {project.status && (
              <div className="rounded-3xl bg-forest text-primary-foreground p-6">
                <p className="text-xs uppercase tracking-wider text-gold mb-2">Project status</p>
                <p className="text-sm leading-relaxed text-primary-foreground/90">{project.status}</p>
              </div>
            )}

            <div className="rounded-3xl bg-card border border-border p-6">
              <p className="text-xs uppercase tracking-wider text-muted-foreground mb-3">Other projects</p>
              <ul className="space-y-2">
                {projects
                  .filter((p) => p.slug !== project.slug)
                  .map((p) => {
                    const Icon = projectIcons[p.icon];
                    return (
                      <li key={p.slug}>
                        <Link
                          to="/projects/$slug"
                          params={{ slug: p.slug }}
                          className="text-sm hover:text-forest transition-colors flex items-center gap-2"
                        >
                          <Icon className="h-4 w-4 text-forest/70" />
                          {p.title}
                        </Link>
                      </li>
                    );
                  })}
              </ul>
            </div>
          </aside>
        </div>

        <div className="mt-14 flex justify-center">
          <Link
            to="/"
            hash="projects"
            className="inline-flex items-center gap-2 rounded-full bg-forest text-primary-foreground px-6 py-3 text-sm font-medium hover:opacity-90 transition"
          >
            <ArrowLeft className="h-4 w-4" /> Back to Projects
          </Link>
        </div>
      </article>
    </main>
  );
}

function Block({ icon: Icon, title, children }: { icon: any; title: string; children: React.ReactNode }) {
  return (
    <section>
      <div className="flex items-center gap-2 mb-3">
        <Icon className="h-4 w-4 text-forest" />
        <h2 className="font-display text-xl font-semibold">{title}</h2>
      </div>
      {children}
    </section>
  );
}
