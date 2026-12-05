"use client";

import { useState } from "react";
import { Search } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export interface FaqEntry {
  q: string;
  a: string;
  topic: "Private Label" | "Products & Leather" | "Orders & Shipping";
}

const TOPICS = [
  "All",
  "Private Label",
  "Products & Leather",
  "Orders & Shipping",
] as const;

export function FaqSearch({ items }: { items: FaqEntry[] }) {
  const [query, setQuery] = useState("");
  const [topic, setTopic] = useState<(typeof TOPICS)[number]>("All");

  const filtered = items.filter((item) => {
    const matchesTopic = topic === "All" || item.topic === topic;
    const term = query.trim().toLowerCase();
    const matchesQuery =
      !term ||
      item.q.toLowerCase().includes(term) ||
      item.a.toLowerCase().includes(term);
    return matchesTopic && matchesQuery;
  });

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row gap-4 justify-between">
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-muted-foreground absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search MOQ, embossing, full-grain, export..."
            className="w-full bg-card border border-border pl-10 pr-4 py-2.5 text-sm focus:outline-none focus:border-primary"
          />
        </div>

        <div className="flex flex-wrap gap-1.5">
          {TOPICS.map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setTopic(t)}
              className={`px-3.5 py-2 text-xs uppercase tracking-wider border transition-colors ${
                topic === t
                  ? "bg-foreground text-background border-foreground"
                  : "border-border bg-card text-muted-foreground hover:text-foreground"
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="border border-border bg-card p-10 text-center text-sm text-muted-foreground">
          No matching questions found. Try another keyword or send us a direct
          enquiry.
        </div>
      ) : (
        <Accordion className="border-t border-border">
          {filtered.map((item, idx) => (
            <AccordionItem
              key={item.q}
              value={`faq-${idx}`}
              className="border-b border-border"
            >
              <AccordionTrigger className="font-serif text-xl sm:text-2xl text-left py-6 hover:text-primary hover:no-underline">
                {item.q}
              </AccordionTrigger>
              <AccordionContent className="text-sm text-muted-foreground leading-relaxed pb-6 max-w-3xl">
                {item.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      )}
    </div>
  );
}
