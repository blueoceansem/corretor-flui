import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import {
  ArrowRight, ArrowUpRight, Bot, FileText, Users, RefreshCcw, Wallet, BarChart3, Plug,
  HeartPulse, ShieldCheck, Smile, User, Building2, TrendingUp, Clock, Search, CheckCircle2, Sparkles, Zap,
} from "lucide-react";
import logo from "@/assets/flui-logo.png.asset.json";
import { Reveal, Words } from "@/components/landing/Reveal";
import { DemoForm } from "@/components/landing/DemoForm";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Flui — Software de gestão para corretoras de seguros e benefícios" },
      { name: "description", content: "Organize contratos, beneficiários, movimentações e processos financeiros da sua corretora em um só lugar. Agende uma demonstração." },
      { property: "og:title", content: "Flui — Gestão para corretoras de seguros e benefícios" },
      { property: "og:description", content: "Integrações com operadoras, automações e recursos inteligentes para a sua corretora." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const CTA_HREF = "#demonstracao";

function PrimaryCta({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <a href={CTA_HREF} className={`group inline-flex items-center gap-3 rounded-full bg-brand py-2 pl-7 pr-2 text-sm font-semibold uppercase tracking-wide text-primary-foreground shadow-glow transition hover:scale-[1.03] ${className}`}>
      {children}
      <span className="grid size-10 place-items-center rounded-full bg-background/20 transition group-hover:rotate-45">
        <ArrowUpRight className="size-4" />
      </span>
    </a>
  );
}

function Eyebrow({ children, light = false }: { children: React.ReactNode; light?: boolean }) {
  return (
    <span className={`inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-xs font-medium uppercase tracking-[0.18em] ${light ? "border-primary-foreground/20 text-cyan" : "border-accent/30 bg-cyan-soft/60 text-primary"}`}>
      <span className="size-1.5 rounded-full bg-accent" />
      {children}
    </span>
  );
}

function Nav() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const f = () => setScrolled(window.scrollY > 20);
    f(); window.addEventListener("scroll", f);
    return () => window.removeEventListener("scroll", f);
  }, []);
  const links = [["Solução", "#solucao"], ["Para quem é", "#para-quem"], ["Recursos", "#recursos"], ["Diagnóstico", "#diagnostico"]];
  return (
    <header className="fixed inset-x-0 top-4 z-50 px-4">
      <nav className={`mx-auto flex max-w-6xl items-center justify-between rounded-full border px-5 py-2.5 transition-all ${scrolled ? "glass border-border shadow-soft" : "border-transparent"}`}>
        <a href="#top"><img src={logo.url} alt="Flui" className="h-8 w-auto" /></a>
        <div className="hidden items-center gap-8 text-sm font-medium text-primary md:flex">
          {links.map(([l, h]) => <a key={h} href={h} className="transition hover:text-accent">{l}</a>)}
        </div>
        <a href={CTA_HREF} className="rounded-full bg-primary px-5 py-2.5 text-xs font-semibold uppercase tracking-wide text-primary-foreground transition hover:bg-accent">Agendar demonstração</a>
      </nav>
    </header>
  );
}

/* ---------- Mockup dashboard (hero) ---------- */
function DashboardMock() {
  const rows = [
    { n: "Inclusão · Maria S.", op: "Operadora A", s: "Concluído", c: "text-success" },
    { n: "Exclusão · João P.", op: "Operadora B", s: "Em análise", c: "text-accent" },
    { n: "Atualização · Ana L.", op: "Operadora C", s: "Concluído", c: "text-success" },
  ];
  return (
    <div className="relative">
      <div className="absolute -inset-10 -z-10 rounded-full bg-accent/20 blur-3xl animate-blob" />
      <div className="rounded-3xl border border-border bg-card p-5 shadow-soft">
        <div className="mb-4 flex items-center justify-between">
          <div className="flex gap-1.5">{[0, 1, 2].map((i) => <span key={i} className="size-2.5 rounded-full bg-border" />)}</div>
          <span className="rounded-full bg-cyan-soft px-3 py-1 text-[10px] font-semibold text-primary">Painel da corretora</span>
        </div>
        <div className="grid grid-cols-3 gap-3">
          {[["Vidas", "12.480", Users], ["Contratos", "348", FileText], ["Renovações", "27", RefreshCcw]].map(([l, v, I]: any) => (
            <div key={l} className="rounded-2xl bg-muted p-3">
              <I className="mb-2 size-4 text-accent" />
              <p className="text-[10px] text-muted-foreground">{l}</p>
              <p className="text-lg font-bold text-primary">{v}</p>
            </div>
          ))}
        </div>
        <div className="mt-3 flex h-24 items-end gap-1.5 rounded-2xl bg-muted p-3">
          {[40, 55, 48, 62, 58, 70, 66, 80, 76, 88, 84, 96].map((h, i) => (
            <span key={i} className="flex-1 rounded-t-md bg-brand" style={{ height: `${h}%`, opacity: 0.4 + i * 0.05 }} />
          ))}
        </div>
        <div className="mt-3 space-y-2">
          {rows.map((r) => (
            <div key={r.n} className="flex items-center justify-between rounded-xl border border-border px-3 py-2 text-[11px]">
              <span className="font-medium text-primary">{r.n}</span>
              <span className="text-muted-foreground">{r.op}</span>
              <span className={`font-semibold ${r.c}`}>{r.s}</span>
            </div>
          ))}
        </div>
      </div>
      <div className="absolute -left-8 top-10 hidden rounded-2xl border border-border bg-card p-3 shadow-soft animate-float sm:flex sm:items-center sm:gap-3">
        <span className="grid size-9 place-items-center rounded-xl bg-brand text-primary-foreground"><Bot className="size-4" /></span>
        <div><p className="text-[10px] text-muted-foreground">Robô Flui</p><p className="text-xs font-semibold text-primary">Fatura encontrada</p></div>
      </div>
      <div className="absolute -right-6 bottom-14 hidden rounded-2xl border border-border bg-card p-3 shadow-soft animate-float-slow sm:flex sm:items-center sm:gap-3">
        <span className="grid size-9 place-items-center rounded-xl bg-cyan-soft text-accent"><Plug className="size-4" /></span>
        <div><p className="text-[10px] text-muted-foreground">Integração</p><p className="text-xs font-semibold text-primary">Operadora conectada</p></div>
      </div>
    </div>
  );
}

function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-36 pb-24">
      <div className="absolute inset-0 -z-10 bg-grid" />
      <div className="absolute -top-40 right-0 -z-10 size-[520px] rounded-full bg-cyan/15 blur-3xl" />
      <div className="mx-auto grid max-w-6xl items-center gap-16 px-6 lg:grid-cols-[1.1fr_1fr]">
        <div>
          <Reveal><Eyebrow>Software de gestão para corretoras</Eyebrow></Reveal>
          <h1 className="mt-6 text-4xl font-bold leading-[1.1] tracking-tight text-primary md:text-6xl">
            <Words text="Corretor, sua carteira cresce." />
            <span className="text-gradient"><Words text="Sua gestão precisa acompanhar." start={300} className="text-gradient" /></span>
          </h1>
          <Reveal delay={500}>
            <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
              Conheça a Flui, o software de gestão desenvolvido para corretoras de seguros e benefícios que precisam organizar contratos, beneficiários, movimentações e processos financeiros em um só lugar.
            </p>
            <p className="mt-4 leading-relaxed text-muted-foreground">
              Conte com integrações com operadoras, automações e recursos inteligentes para simplificar as tarefas da sua equipe e acompanhar o crescimento da sua carteira.
            </p>
          </Reveal>
          <Reveal delay={650}>
            <p className="mt-6 border-l-2 border-accent pl-4 font-medium text-primary">
              Mais integração entre processos. Menos tarefas manuais. Mais controle para sua corretora.
            </p>
            <PrimaryCta className="mt-8">Agendar uma demonstração</PrimaryCta>
          </Reveal>
        </div>
        <Reveal delay={300}><DashboardMock /></Reveal>
      </div>
    </section>
  );
}

function Marquee() {
  const items = ["Contratos", "Beneficiários", "Movimentações", "Faturas", "Comissões", "Renovações", "Integrações", "BI e relatórios"];
  return (
    <div className="overflow-hidden border-y border-border bg-card py-5">
      <div className="flex w-max animate-marquee gap-12">
        {[...items, ...items].map((t, i) => (
          <span key={i} className="flex items-center gap-12 text-sm font-semibold uppercase tracking-[0.2em] text-primary/70">
            {t}<Sparkles className="size-4 text-accent" />
          </span>
        ))}
      </div>
    </div>
  );
}

function Pain() {
  const tasks = [["Movimentações de beneficiários", Users], ["Inclusões e exclusões", RefreshCcw], ["Busca de faturas", Search], ["Comissões", Wallet], ["Renovações", Clock], ["Atualizações cadastrais", FileText]] as const;
  return (
    <section className="relative py-28">
      <div className="mx-auto grid max-w-6xl gap-14 px-6 lg:grid-cols-2">
        <div>
          <Reveal><Eyebrow>O desafio</Eyebrow></Reveal>
          <Reveal delay={100}>
            <h2 className="mt-6 text-3xl font-bold leading-tight text-primary md:text-5xl">
              Sua carteira cresce, mas a rotina da corretora continua presa a <span className="text-gradient">processos manuais?</span>
            </h2>
          </Reveal>
          <Reveal delay={200}>
            <p className="mt-6 leading-relaxed text-muted-foreground">
              Administrar uma carteira de clientes envolve muito mais do que acompanhar contratos. São movimentações de beneficiários, inclusões, exclusões, atualizações cadastrais, busca de faturas, acompanhamento financeiro, comissões e renovações.Quando essas atividades dependem de consultas e controles manuais em diferentes ambientes, a equipe acaba dedicando muito tempo à operação.
            </p>
            <p className="mt-4 leading-relaxed text-muted-foreground">
              E quanto maior a carteira, maior a necessidade de integração, organização e acompanhamento das informações.
            </p>
          </Reveal>
        </div>
        <div className="grid grid-cols-2 gap-4 self-center">
          {tasks.map(([t, I], i) => (
            <Reveal key={t} delay={i * 80}>
              <div className="group rounded-2xl border border-border bg-card p-5 transition hover:-translate-y-1 hover:border-accent hover:shadow-soft">
                <span className="grid size-11 place-items-center rounded-xl bg-cyan-soft text-accent"><I className="icon-anim size-5" /></span>
                <p className="mt-4 text-sm font-semibold text-primary">{t}</p>
                <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-muted"><div className="h-full rounded-full bg-brand" style={{ width: `${55 + i * 7}%` }} /></div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function BreakBand() {
  return (
    <section className="px-4">
      <div className="relative mx-auto max-w-6xl overflow-hidden rounded-[2.5rem] bg-dark-band px-8 py-20 text-center">
        <div className="absolute inset-0 bg-dots opacity-30" />
        <div className="absolute -left-20 -top-20 size-72 rounded-full border border-primary-foreground/10 animate-spin-slow" />
        <div className="absolute -bottom-24 -right-10 size-80 rounded-full bg-cyan/20 blur-3xl" />
        <Reveal className="relative">
          <Zap className="mx-auto mb-6 size-8 text-cyan animate-float" />
          <p className="mx-auto max-w-3xl text-2xl font-semibold leading-snug text-primary-foreground md:text-4xl">
            Sua atenção precisa estar também no crescimento da corretora, não apenas nas tarefas operacionais.
          </p>
        </Reveal>
      </div>
    </section>
  );
}

function Solution() {
  const items = [
    ["Planos de saúde", "gestão de contratos de planos empresariais.", HeartPulse],
    ["Seguros de vida", "acompanhamento dos contratos de seguro de vida dos clientes.", ShieldCheck],
    ["Planos odontológicos", "gestão de contratos odontológicos.", Smile],
  ] as const;
  return (
    <section id="solucao" className="relative py-28">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mx-auto max-w-3xl text-center">
          <Reveal><Eyebrow>A solução</Eyebrow></Reveal>
          <Reveal delay={100}><h2 className="mt-6 text-3xl font-bold leading-tight text-primary md:text-5xl">Feita para corretoras que atendem empresas e <span className="text-gradient">gerenciam vidas.</span></h2></Reveal>
          <Reveal delay={200}><p className="mt-6 text-lg leading-relaxed text-muted-foreground">A Flui é um software que simplifica a rotina da sua corretora. Cresça a carteira PMEs e entregue um atendimento mais ágil e organizado para os seus clientes. </p></Reveal>
          <Reveal delay={250}><p className="mt-8 text-sm font-semibold uppercase tracking-[0.18em] text-accent">Uma solução para corretores que trabalham com:</p></Reveal>
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {items.map(([t, d, I], i) => (
            <Reveal key={t} delay={i * 120}>
              <div className="group relative h-full overflow-hidden rounded-3xl border border-border bg-card p-8 transition hover:-translate-y-2 hover:shadow-soft">
                <span className="absolute right-6 top-6 text-6xl font-bold text-muted">0{i + 1}</span>
                <span className="relative grid size-14 place-items-center rounded-2xl bg-brand text-primary-foreground shadow-glow"><I className="icon-anim size-6" /></span>
                <h3 className="relative mt-8 text-xl font-semibold text-primary">{t}</h3>
                <p className="relative mt-2 text-muted-foreground">{d}</p>
                <div className="absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 bg-brand transition group-hover:scale-x-100" />
              </div>
            </Reveal>
          ))}
        </div>
        <Reveal className="mt-14 flex flex-col items-center gap-6 text-center">
          <p className="max-w-xl text-lg font-medium text-primary">Conheça uma plataforma pensada para a realidade de quem vive a rotina de uma corretora.</p>
          <PrimaryCta>Conhecer a Flui</PrimaryCta>
        </Reveal>
      </div>
    </section>
  );
}

function Audience() {
  const items = [
    ["Corretor independente", "Para quem administra a própria carteira e precisa manter os contratos organizados.", User],
    ["Corretoras de pequeno porte", "Para quem trabalha com diferentes clientes, contratos e modalidades de seguros e planos.", Building2],
    ["Corretoras em crescimento", "Para quem está ampliando a carteira e busca uma ferramenta especializada para acompanhar sua operação.", TrendingUp],
  ] as const;
  return (
    <section id="para-quem" className="relative overflow-hidden bg-secondary py-28">
      <svg className="absolute -top-px left-0 w-full text-background" viewBox="0 0 1440 80" preserveAspectRatio="none"><path fill="currentColor" d="M0 0h1440v20C1080 80 360 80 0 20z" /></svg>
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <Reveal><Eyebrow>Para quem é a Flui?</Eyebrow></Reveal>
            <Reveal delay={100}><h2 className="mt-6 max-w-2xl text-3xl font-bold leading-tight text-primary md:text-5xl">Do corretor independente à <span className="text-gradient">corretora em crescimento.</span></h2></Reveal>
          </div>
        </div>
        <div className="relative mt-14 grid gap-6 md:grid-cols-3">
          <div className="absolute left-0 right-0 top-10 hidden h-px bg-gradient-to-r from-transparent via-accent to-transparent md:block" />
          {items.map(([t, d, I], i) => (
            <Reveal key={t} delay={i * 150}>
              <div className="group relative rounded-3xl bg-card p-8 shadow-soft transition hover:-translate-y-2">
                <span className="relative grid size-20 place-items-center rounded-full border-4 border-secondary bg-card text-accent">
                  <span className="absolute inset-0 rounded-full bg-accent/20 animate-pulse-ring" style={{ animationDelay: `${i * 0.6}s` }} />
                  <I className="icon-anim size-8" />
                </span>
                <h3 className="mt-6 text-xl font-semibold text-primary">{t}</h3>
                <p className="mt-3 leading-relaxed text-muted-foreground">{d}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function RobotMock() {
  const ops = ["Operadora A", "Operadora B", "Operadora C", "Operadora D"];
  return (
    <div className="relative rounded-3xl border border-primary-foreground/10 bg-primary-foreground/5 p-6 backdrop-blur">
      <div className="mb-5 flex items-center gap-3">
        <span className="relative grid size-12 place-items-center rounded-2xl bg-brand text-primary-foreground">
          <span className="absolute inset-0 rounded-2xl bg-cyan/40 animate-pulse-ring" />
          <Bot className="size-6 animate-float" />
        </span>
        <div><p className="text-sm font-semibold text-primary-foreground">Robô da Flui</p><p className="text-xs text-primary-foreground/60">Busca automática de faturas</p></div>
      </div>
      <div className="relative space-y-3 overflow-hidden">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-12 bg-gradient-to-b from-cyan/30 to-transparent animate-scan" />
        {ops.map((o, i) => (
          <div key={o} className="flex items-center justify-between rounded-xl bg-primary-foreground/10 px-4 py-3 text-sm">
            <span className="flex items-center gap-2 text-primary-foreground"><FileText className="size-4 text-cyan" />{o}</span>
            <span className="flex items-center gap-1 text-xs font-medium text-cyan"><CheckCircle2 className="size-3.5" />Fatura {String(i + 1).padStart(2, "0")}/26</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function Features() {
  const feats = [
    ["Integrações com operadoras", "mais conexão entre a operação da corretora e as operadoras integradas.", Plug],
    ["Busca automática de faturas", "o robô da Flui realiza a busca diretamente nas operadoras.", Bot],
    ["Gestão de movimentações", "organização das inclusões, exclusões e atualizações de beneficiários.", Users],
    ["Controle de contratos e renovações", "acompanhamento das informações da carteira.", RefreshCcw],
    ["Gestão financeira e comissões", "organização dos processos financeiros da operação.", Wallet],
    ["BI e relatórios", "acompanhamento de informações para apoiar a gestão.", BarChart3],
  ] as const;
  return (
    <section id="recursos" className="px-4 py-10">
      <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[2.5rem] bg-dark-band px-6 py-24 md:px-14">
        <div className="absolute inset-0 bg-dots opacity-20" />
        <div className="absolute right-[-10%] top-[-10%] size-[500px] rounded-full bg-cyan/20 blur-3xl animate-blob" />
        <div className="relative grid items-center gap-14 lg:grid-cols-2">
          <div>
            <Reveal><Eyebrow light>Demonstração da plataforma</Eyebrow></Reveal>
            <Reveal delay={100}><h2 className="mt-6 text-3xl font-bold leading-tight text-primary-foreground md:text-5xl">Conheça na prática como as automações da Flui podem simplificar a rotina da sua corretora.</h2></Reveal>
            <Reveal delay={200}>
              <p className="mt-6 leading-relaxed text-primary-foreground/75">Imagine não precisar acessar manualmente diferentes ambientes das operadoras para procurar cada fatura.</p>
              <p className="mt-4 leading-relaxed text-primary-foreground/75">Com o robô da Flui, a busca de faturas é realizada automaticamente nas operadoras integradas, ajudando a reduzir etapas manuais dessa rotina.</p>
            </Reveal>
          </div>
          <Reveal delay={200}><RobotMock /></Reveal>
        </div>

        <Reveal className="relative mt-20"><p className="text-sm font-semibold uppercase tracking-[0.18em] text-cyan">Além disso, conheça outros recursos que apoiam a gestão da sua corretora:</p></Reveal>
        <div className="relative mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {feats.map(([t, d, I], i) => (
            <Reveal key={t} delay={i * 80}>
              <div className="group h-full rounded-3xl border border-primary-foreground/10 bg-primary-foreground/5 p-7 transition hover:-translate-y-1 hover:border-cyan/60 hover:bg-primary-foreground/10">
                <div className="flex items-center justify-between">
                  <span className="grid size-12 place-items-center rounded-2xl bg-brand text-primary-foreground shadow-glow"><I className="icon-anim size-5" /></span>
                  <span className="text-xs font-semibold text-primary-foreground/40">0{i + 1}</span>
                </div>
                <h3 className="mt-6 font-semibold text-primary-foreground">{t}</h3>
                <p className="mt-2 text-sm leading-relaxed text-primary-foreground/65">{d}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Diagnostic() {
  const diag = [
    "Identificação de onde as movimentações e os processos de faturamento estão consumindo mais tempo da equipe.",
    "Avaliação de como o processo de renovação dos contratos está sendo realizado e se está sendo iniciado com a antecedência adequada.",
    "Análise de oportunidades para melhorar a organização da operação e a experiência dos clientes, contribuindo para a retenção da carteira.",
  ];
  return (
    <section id="diagnostico" className="relative py-28">
      <div className="absolute inset-0 -z-10 bg-grid" />
      <div className="mx-auto grid max-w-6xl items-center gap-14 px-6 lg:grid-cols-[1fr_1.1fr]">
        <div>
          <Reveal>
            <div className="inline-flex items-center gap-4 rounded-3xl border border-border bg-card p-4 pr-6 shadow-soft">
              <span className="grid size-16 place-items-center rounded-2xl bg-brand text-2xl font-bold text-primary-foreground">20</span>
              <div><p className="text-xs uppercase tracking-widest text-muted-foreground">minutos</p><p className="font-semibold text-primary">de conversa com o time</p></div>
            </div>
          </Reveal>
          <Reveal delay={100}><p className="mt-8 text-2xl font-semibold leading-snug text-primary md:text-3xl">Converse com o time da Flui e, em 20 minutos, conheça os recursos e entenda como eles podem se encaixar na operação da sua corretora.</p></Reveal>
        </div>
        <div className="rounded-[2rem] border border-border bg-card p-8 shadow-soft md:p-10">
          <Reveal><h3 className="text-xl font-bold text-primary">O que você leva do diagnóstico:</h3></Reveal>
          <ul className="mt-8 space-y-6">
            {diag.map((d, i) => (
              <Reveal as="li" key={i} delay={i * 120} className="group flex gap-4">
                <span className="grid size-10 shrink-0 place-items-center rounded-full bg-cyan-soft text-accent"><CheckCircle2 className="icon-anim size-5" /></span>
                <p className="leading-relaxed text-muted-foreground">{d}</p>
              </Reveal>
            ))}
          </ul>
          <Reveal delay={400}><PrimaryCta className="mt-10">Quero agendar minha demonstração</PrimaryCta></Reveal>
        </div>
      </div>
    </section>
  );
}

function FinalCta() {
  return (
    <section id="demonstracao" className="relative overflow-hidden bg-secondary py-28">
      <svg className="absolute -top-px left-0 w-full text-background" viewBox="0 0 1440 80" preserveAspectRatio="none"><path fill="currentColor" d="M0 0h1440v20C1080 80 360 80 0 20z" /></svg>
      <div className="absolute -left-32 bottom-0 size-96 rounded-full bg-cyan/20 blur-3xl" />
      <div className="relative mx-auto grid max-w-6xl items-center gap-14 px-6 lg:grid-cols-2">
        <div>
          <Reveal><Eyebrow>Conversão final</Eyebrow></Reveal>
          <Reveal delay={100}><h2 className="mt-6 text-3xl font-bold leading-tight text-primary md:text-5xl">Menos complicação na rotina. <span className="text-gradient">Mais atenção ao crescimento da sua corretora.</span></h2></Reveal>
          <Reveal delay={200}>
            <p className="mt-6 text-lg leading-relaxed text-muted-foreground">Se você trabalha com planos de saúde, seguros de vida ou planos odontológicos, conheça uma plataforma desenvolvida para a realidade do seu mercado.</p>
            <p className="mt-4 leading-relaxed text-muted-foreground">Agende uma demonstração e descubra como a Flui pode fazer parte do dia a dia da sua corretora.</p>
          </Reveal>
          <div className="mt-10 flex gap-4">
            {[HeartPulse, ShieldCheck, Smile].map((I, i) => (
              <Reveal key={i} delay={300 + i * 100}>
                <span className="grid size-14 place-items-center rounded-2xl bg-card text-accent shadow-soft animate-float" style={{ animationDelay: `${i * 0.8}s` }}><I className="size-6" /></span>
              </Reveal>
            ))}
          </div>
        </div>
        <Reveal delay={150}>
          <div className="rounded-[2rem] border border-border bg-card p-8 shadow-soft md:p-10">
            <h3 className="text-2xl font-bold text-primary">Agende sua demonstração</h3>
            <p className="mb-8 mt-2 text-sm text-muted-foreground">Preencha seus dados para que nossa equipe entre em contato.</p>
            <DemoForm />
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-navy-deep py-12">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-6 md:flex-row">
        <span className="rounded-2xl bg-card px-4 py-2"><img src={logo.url} alt="Flui" className="h-7 w-auto" /></span>
        <a href={CTA_HREF} className="inline-flex items-center gap-2 text-sm font-medium text-cyan hover:underline">Agendar uma demonstração <ArrowRight className="size-4" /></a>
        <p className="text-xs text-primary-foreground/60">© {new Date().getFullYear()} Flui Tecnologia</p>
      </div>
    </footer>
  );
}

function Index() {
  return (
    <main className="overflow-x-hidden">
      <Nav />
      <Hero />
      <Marquee />
      <Pain />
      <BreakBand />
      <Solution />
      <Audience />
      <Features />
      <Diagnostic />
      <FinalCta />
      <Footer />
    </main>
  );
}
