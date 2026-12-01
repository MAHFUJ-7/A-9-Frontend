"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import SectionHeading from "@/components/ui-bits/SectionHeading";
import CategoryIcon from "@/components/ui-bits/CategoryIcon";

export default function CategoryGrid({ categories = [] }) {
  const reduceMotion = useReducedMotion();

  return (
    <section className="border-y border-border bg-card/45 blueprint">
      <div className="container-x py-16 lg:py-20">
        <SectionHeading
          eyebrow="Browse by category"
          title="Every trade has a toolkit."
          description="Jump straight into the category that matches the job. Each listing is reviewed before it goes live."
          action={
            <Link
              href="/all-equipment"
              className="inline-flex h-10 items-center gap-2 rounded-lg border border-border bg-card px-4 text-[12.5px] font-semibold transition hover:border-primary/40 hover:text-primary"
            >
              See everything <ArrowUpRight className="size-3.5" />
            </Link>
          }
        />

        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-60px" }}
          transition={{ staggerChildren: 0.06 }}
          className="mt-10 grid gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-3"
        >
          {categories.map((category, index) => (
            <motion.div
              key={category.name}
              variants={{
                hidden: { opacity: 0, y: reduceMotion ? 0 : 16 },
                show: { opacity: 1, y: 0 },
              }}
              transition={{ duration: 0.4 }}
            >
              <Link
                href={`/all-equipment?category=${encodeURIComponent(category.name)}`}
                className="group relative flex h-full min-h-44 flex-col justify-between overflow-hidden bg-card p-6 transition hover:bg-secondary/50"
              >
                <div
                  className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${category.accent || "from-primary/10 to-transparent"} opacity-0 transition duration-500 group-hover:opacity-100`}
                />
                <div className="relative flex items-start justify-between">
                  <span className="grid size-11 place-items-center rounded-lg border border-border bg-background text-primary transition duration-300 group-hover:-rotate-3 group-hover:border-primary/35">
                    <CategoryIcon name={category.icon} className="size-5" />
                  </span>
                  <span className="font-mono text-[10px] text-muted-foreground/60">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>
                <div className="relative mt-8">
                  <div className="flex items-center justify-between gap-3">
                    <h3 className="font-heading text-[16px] font-semibold tracking-[-0.02em]">
                      {category.short || category.name}
                    </h3>
                    <ArrowUpRight className="size-4 text-muted-foreground transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary" />
                  </div>
                  <p className="mt-1.5 text-[12px] leading-5 text-muted-foreground">{category.blurb}</p>
                  <p className="mt-3 font-mono text-[9.5px] uppercase tracking-[0.16em] text-primary">
                    {category.count > 0 ? `${category.count} listing${category.count === 1 ? "" : "s"}` : "New listings soon"}
                  </p>
                </div>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
