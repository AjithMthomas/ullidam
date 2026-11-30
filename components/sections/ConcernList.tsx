import { Plus } from "lucide-react";
import type { Concern } from "@/data/service-details";
import { curly, splitTerm } from "@/lib/prose";
import { cn } from "@/lib/cn";

/**
 * Long clinical content, one calm line at a time: each topic is a title that
 * opens to its detail ("read more"). Two columns on large screens, filled top
 * to bottom so the reading order never jumps. Native <details>, so it works
 * without JavaScript, by keyboard, and in find-on-page.
 */
export function ConcernList({ items }: { items: readonly Concern[] }) {
  const half = Math.ceil(items.length / 2);
  return (
    <div className="grid lg:grid-cols-2 lg:gap-x-16">
      {[items.slice(0, half), items.slice(half)].map((column, i) => (
        <ul key={i} className={cn("border-line-strong/60 lg:border-t", i === 0 && "border-t")}>
          {column.map((concern) => (
            <li key={concern.title} id={concern.id} className={cn("border-b border-line-strong/60", concern.id && "scroll-mt-28")}>
              <details className="faq-item group" open={concern.open}>
                <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-5 py-4 font-display text-lg leading-snug text-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent">
                  <h3>{curly(concern.title)}</h3>
                  <Plus className="size-5 shrink-0 text-accent transition-transform duration-500 ease-calm group-open:rotate-45" />
                </summary>
                <Detail concern={concern} />
              </details>
            </li>
          ))}
        </ul>
      ))}
    </div>
  );
}

function Detail({ concern }: { concern: Concern }) {
  return (
    <div className="max-w-xl pb-7 leading-relaxed text-pretty text-ink-2">
      {concern.text?.map((paragraph) => (
        <p key={paragraph} className="mt-3 first-letter:uppercase first:mt-0">
          {curly(paragraph)}
        </p>
      ))}

      {concern.items ? (
        <ul className="grid gap-2.5">
          {concern.items.map((item) => {
            const { plain, term } = splitTerm(item);
            return (
              <li key={item} className="flex gap-3">
                <span aria-hidden="true" className="mt-[0.6rem] size-1.5 shrink-0 rounded-full bg-tertiary" />
                <p className="min-w-0 first-letter:uppercase">
                  {curly(plain)}
                  {term ? <span className="text-ink-3"> ({curly(term)})</span> : null}
                </p>
              </li>
            );
          })}
        </ul>
      ) : null}

      {concern.rows ? (
        <dl className="grid gap-4">
          {concern.rows.map((row) => (
            <div key={row.label}>
              <dt className={cn("font-medium", row.urgent ? "text-danger" : "text-ink-1")}>{row.label}</dt>
              <dd className="mt-0.5 first-letter:uppercase">{curly(row.text)}</dd>
            </div>
          ))}
        </dl>
      ) : null}

      {concern.note ? <p className="mt-5 rounded-2xl bg-surface-raised px-5 py-4 text-ink-1 ring-1 ring-line">{curly(concern.note)}</p> : null}
    </div>
  );
}
