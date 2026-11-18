import { useState } from "react";
import { z } from "zod";
import { supabase } from "@/integrations/supabase/client";
import { ArrowRight, CheckCircle2, Loader2 } from "lucide-react";

const schema = z.object({
  nome: z.string().trim().min(1, "Informe seu nome").max(200),
  whatsapp: z.string().trim().min(8, "WhatsApp inválido").max(30),
  email: z.string().trim().email("E-mail inválido").max(255),
  corretora: z.string().trim().min(1, "Informe a corretora").max(200),
  vidas: z.string().min(1, "Selecione uma opção"),
});

const fields = [
  { name: "nome", label: "Nome completo", type: "text" },
  { name: "whatsapp", label: "WhatsApp", type: "tel" },
  { name: "email", label: "E-mail corporativo", type: "email" },
  { name: "corretora", label: "Nome da corretora", type: "text" },
] as const;

export function DemoForm() {
  const [status, setStatus] = useState<"idle" | "loading" | "ok" | "error">("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget));
    const parsed = schema.safeParse(data);
    if (!parsed.success) {
      setErrors(Object.fromEntries(parsed.error.issues.map((i) => [String(i.path[0]), i.message])));
      return;
    }
    setErrors({});
    setStatus("loading");
    const { error } = await supabase.from("demo_requests").insert(parsed.data);
    setStatus(error ? "error" : "ok");
  }

  if (status === "ok")
    return (
      <div className="flex flex-col items-center py-16 text-center">
        <span className="relative mb-6 grid size-16 place-items-center rounded-full bg-cyan-soft text-accent">
          <span className="absolute inset-0 rounded-full bg-accent/30 animate-pulse-ring" />
          <CheckCircle2 className="size-8" />
        </span>
        <p className="text-xl font-semibold text-primary">Recebemos seus dados!</p>
        <p className="mt-2 text-muted-foreground">Nossa equipe entrará em contato.</p>
      </div>
    );

  const input = "w-full rounded-xl border border-input bg-background px-4 py-3.5 text-sm text-foreground outline-none transition focus:border-accent focus:ring-4 focus:ring-accent/15";
  return (
    <form onSubmit={onSubmit} className="space-y-4" noValidate>
      {fields.map((f) => (
        <label key={f.name} className="block">
          <span className="mb-1.5 block text-xs font-medium text-primary">{f.label}</span>
          <input name={f.name} type={f.type} className={input} />
          {errors[f.name] && <span className="mt-1 block text-xs text-destructive">{errors[f.name]}</span>}
        </label>
      ))}
      <label className="block">
        <span className="mb-1.5 block text-xs font-medium text-primary">Quantas vidas você administra atualmente?</span>
        <select name="vidas" defaultValue="" className={input}>
          <option value="" disabled>Selecione</option>
          <option>Até 500</option>
          <option>501 a 2.000</option>
          <option>2.001 a 10.000</option>
          <option>Mais de 10.000</option>
        </select>
        {errors["vidas"] && <span className="mt-1 block text-xs text-destructive">{errors["vidas"]}</span>}
      </label>
      <button disabled={status === "loading"} className="group flex w-full items-center justify-center gap-2 rounded-full bg-brand px-6 py-4 text-sm font-semibold uppercase tracking-wide text-primary-foreground shadow-glow transition hover:scale-[1.02] disabled:opacity-70">
        {status === "loading" ? <Loader2 className="size-4 animate-spin" /> : null}
        Quero agendar minha demonstração
        <ArrowRight className="size-4 transition group-hover:translate-x-1" />
      </button>
      {status === "error" && <p className="text-center text-xs text-destructive">Não foi possível enviar. Tente novamente.</p>}
    </form>
  );
}
