import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { Scissors } from "lucide-react";
import { ajustesExpiresAt, getActiveWorkshops, getAjustesCourse } from "@/lib/site";
import { useContactChooser } from "./ContactChooser";
import { InfoList, SectionTitle, btn } from "./ui";

const WorkshopsContext = createContext<ReturnType<typeof getActiveWorkshops>>([]);
export const useActiveWorkshops = () => useContext(WorkshopsContext);
const AjustesContext = createContext(getAjustesCourse(new Date(ajustesExpiresAt)));
export const useAjustesCourse = () => useContext(AjustesContext);

export function WorkshopsProvider({ initialNow, children }: { initialNow: string; children: ReactNode }) {
  const [active, setActive] = useState(() => getActiveWorkshops(new Date(initialNow)));
  const [ajustes, setAjustes] = useState(() => getAjustesCourse(new Date(initialNow)));
  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;
    const refresh = () => {
      clearTimeout(timer);
      const now = new Date();
      const next = getActiveWorkshops(now);
      setActive(next);
      setAjustes(getAjustesCourse(now));
      const cutoffs = [...next.map((w) => Date.parse(w.expiresAt)), Date.parse(ajustesExpiresAt)].filter((cutoff) => cutoff > now.getTime());
      if (cutoffs.length) {
        const cutoff = Math.min(...cutoffs);
        timer = setTimeout(refresh, Math.min(cutoff - now.getTime(), 86_400_000));
      }
    };
    refresh();
    // Recheck after a suspended tab resumes, too.
    document.addEventListener("visibilitychange", refresh);
    return () => {
      clearTimeout(timer);
      document.removeEventListener("visibilitychange", refresh);
    };
  }, [initialNow]);
  return <WorkshopsContext.Provider value={active}><AjustesContext.Provider value={ajustes}>{children}</AjustesContext.Provider></WorkshopsContext.Provider>;
}

export function Workshops() {
  const active = useActiveWorkshops();
  const choose = useContactChooser();
  if (!active.length) return null;
  return (
    <section id="oficinas" aria-label="Oficinas de Janeiro" className="bg-secondary/60 py-24">
      <div className="mx-auto max-w-6xl px-4">
        <SectionTitle eyebrow="Oficinas" title="Comece 2027 costurando" />
        <div className="grid gap-8 md:grid-cols-2">
          {active.map((workshop) => (
            <article key={workshop.id} className="flex flex-col rounded-xl border border-border bg-card p-7 shadow-soft">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <Scissors className="h-8 w-8 text-primary" aria-hidden />
                {workshop.badge && <span className="rounded-full bg-secondary px-4 py-1 text-sm font-medium text-primary">{workshop.badge}</span>}
              </div>
              <h3 className="mt-5 text-2xl font-semibold">{workshop.name}</h3>
              <p className="mt-3 text-muted-foreground">{workshop.description}</p>
              <div className="my-6">
                <InfoList items={[["Data", workshop.date], ["Horário", workshop.schedule], ["Investimento", workshop.price], ["Pagamento", workshop.payment], ["Turma", workshop.group], ...(workshop.age ? [["Idade", workshop.age] as [string, string]] : [])]} />
              </div>
              <button type="button" onClick={() => choose(workshop.id)} className={btn("primary", "mt-auto")}>Garantir Vaga</button>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}