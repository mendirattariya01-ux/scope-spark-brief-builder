import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { ArrowRight, CheckCircle2, CircleDashed, CircleHelp, ClipboardPaste, FileText, MessageCircleQuestion, ScanSearch } from "lucide-react";
import { Logo } from "@/components/Logo";
import { Button } from "@/components/ui/button";
import { SAMPLE_ANALYSIS, SAMPLE_REQUEST } from "@/lib/sample-data";
import { useScope } from "@/lib/scope-store";

const TITLE = "ScopeCraft — Turn unclear ideas into clear project scopes";
const DESCRIPTION =
  "Paste a vague client request and get confirmed, unclear and missing requirements, client questions and an editable project brief.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Landing,
});

const STEPS = [
  { icon: ClipboardPaste, title: "Paste the request", text: "Drop in the client's email, message or call notes exactly as you received them." },
  { icon: ScanSearch, title: "See what's really there", text: "ScopeCraft sorts every requirement into confirmed, unclear or missing." },
  { icon: MessageCircleQuestion, title: "Ask the right questions", text: "Get ready-to-send questions that close each gap before work begins." },
  { icon: FileText, title: "Share a clear brief", text: "Edit the structured project brief and download it as a PDF." },
];

const CATEGORIES = [
  { icon: CheckCircle2, name: "Confirmed", text: "Requirements the client stated explicitly.", tone: "bg-confirmed-soft text-confirmed" },
  { icon: CircleHelp, name: "Unclear", text: "Vague details that need clarification.", tone: "bg-unclear-soft text-unclear" },
  { icon: CircleDashed, name: "Missing", text: "Information the client never provided.", tone: "bg-missing-soft text-missing" },
];

function Landing() {
  const { startSession } = useScope();
  const navigate = useNavigate();
  const viewDemo = () => {
    startSession({ requestText: SAMPLE_REQUEST, source: "demo", analysis: SAMPLE_ANALYSIS });
    void navigate({ to: "/results" });
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="bg-navy text-navy-foreground">
        <header className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
          <Link to="/">
            <Logo onDark />
          </Link>
          <nav className="flex items-center gap-1 sm:gap-2">
            <a href="#how-it-works" className="hidden rounded-md px-3 py-2 text-sm font-medium text-navy-muted hover:text-navy-foreground sm:block">
              How it works
            </a>
            <a href="#categories" className="hidden rounded-md px-3 py-2 text-sm font-medium text-navy-muted hover:text-navy-foreground sm:block">
              What you get
            </a>
            <Button asChild variant="teal" size="sm">
              <Link to="/analyze">Open dashboard</Link>
            </Button>
          </nav>
        </header>

        <section className="mx-auto grid max-w-6xl gap-10 px-4 pb-16 pt-10 sm:px-6 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:items-center lg:pb-24 lg:pt-16">
          <div>
            <p className="text-sm font-medium text-teal-bright">AI-powered project scoping</p>
            <h1 className="mt-4 text-4xl font-extrabold leading-[1.1] sm:text-5xl lg:text-6xl">
              Turn Unclear Ideas Into Clear Project Scopes.
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-navy-muted sm:text-lg">
              ScopeCraft reads a vague client request and shows you what's confirmed, what's unclear and what's missing —
              then writes the questions to ask and a project brief you can share.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button asChild variant="teal" size="lg" className="h-12 px-7 text-base">
                <Link to="/analyze">
                  Get Started <ArrowRight />
                </Link>
              </Button>
              <Button
                variant="outline"
                size="lg"
                onClick={viewDemo}
                className="h-12 border-navy-foreground/25 bg-transparent px-7 text-base text-navy-foreground hover:bg-navy-foreground/10 hover:text-navy-foreground"
              >
                View a demo result
              </Button>
            </div>
          </div>

          <div className="rounded-2xl bg-card p-5 text-card-foreground shadow-card sm:p-6">
            <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">Example · client request</p>
            <p className="mt-2 rounded-lg bg-muted px-4 py-3 text-sm leading-relaxed text-muted-foreground">
              "We need a new website with online booking, maybe memberships too. Hoping to launch before summer."
            </p>
            <div className="mt-4 space-y-2.5">
              {[
                { c: CATEGORIES[0], t: "Website with online booking" },
                { c: CATEGORIES[1], t: "Memberships — in scope or not?" },
                { c: CATEGORIES[2], t: "Budget and exact launch date" },
              ].map(({ c, t }) =>
                c ? (
                  <div key={c.name} className="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-3 rounded-lg border px-3 py-2.5">
                    <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold ${c.tone}`}>
                      <c.icon className="size-3.5" />
                      {c.name}
                    </span>
                    <span className="truncate text-sm font-medium">{t}</span>
                  </div>
                ) : null,
              )}
            </div>
          </div>
        </section>
      </div>

      <section id="how-it-works" className="mx-auto max-w-6xl scroll-mt-8 px-4 py-16 sm:px-6 lg:py-24">
        <p className="text-sm font-semibold text-teal">How ScopeCraft works</p>
        <h2 className="mt-2 max-w-2xl text-3xl font-bold sm:text-4xl">From a messy message to a clear scope in four steps.</h2>
        <ol className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map(({ icon: Icon, title, text }, i) => (
            <li key={title} className="rounded-xl border bg-card p-6 shadow-card">
              <div className="flex items-center justify-between">
                <span className="flex size-10 items-center justify-center rounded-lg bg-teal-soft text-teal">
                  <Icon className="size-5" />
                </span>
                <span className="font-display text-sm font-bold text-muted-foreground">0{i + 1}</span>
              </div>
              <h3 className="mt-5 text-lg font-semibold">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section id="categories" className="scroll-mt-8 border-y bg-card">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-20">
          <p className="text-sm font-semibold text-teal">What you get</p>
          <h2 className="mt-2 max-w-2xl text-3xl font-bold sm:text-4xl">Every requirement, sorted into three clear groups.</h2>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {CATEGORIES.map(({ icon: Icon, name, text, tone }) => (
              <div key={name} className="rounded-xl border bg-background p-6">
                <span className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-sm font-semibold ${tone}`}>
                  <Icon className="size-4" />
                  {name}
                </span>
                <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-20">
        <div className="rounded-2xl bg-navy px-6 py-12 text-center text-navy-foreground sm:px-12">
          <h2 className="text-2xl font-bold sm:text-3xl">Scope your next project with confidence.</h2>
          <p className="mx-auto mt-3 max-w-xl text-navy-muted">Paste a client request and get a clear brief in under a minute.</p>
          <Button asChild variant="teal" size="lg" className="mt-7 h-12 px-7 text-base">
            <Link to="/analyze">
              Get Started <ArrowRight />
            </Link>
          </Button>
        </div>
      </section>

      <footer className="border-t">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-4 py-6 text-sm text-muted-foreground sm:flex-row sm:px-6">
          <Logo />
          <p>© {new Date().getFullYear()} ScopeCraft</p>
        </div>
      </footer>
    </div>
  );
}
