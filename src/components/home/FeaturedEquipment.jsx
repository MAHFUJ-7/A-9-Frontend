"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, PackageOpen } from "lucide-react";
import SectionHeading from "@/components/ui-bits/SectionHeading";
import EquipmentCard from "@/components/equipment/EquipmentCard";

export default function FeaturedEquipment({ items = [] }) {
  const reduceMotion = useReducedMotion();

  return (
    <section className="container-x py-16 lg:py-20">
      <SectionHeading
        eyebrow="Featured inventory"
        title="Gear that's ready for the next job."
        description="A rotating selection of approved listings from verified owners — inspected, priced and ready to book."
        action={
          <Link
            href="/all-equipment"
            className="inline-flex h-10 items-center gap-2 rounded-lg border border-border bg-card px-4 text-[12.5px] font-semibold transition hover:border-primary/40 hover:text-primary"
          >
            Browse all equipment <ArrowRight className="size-3.5" />
          </Link>
        }
      />

      {items.length === 0 ? (
        <div className="mt-10 flex flex-col items-center justify-center rounded-xl border border-dashed border-border bg-card px-6 py-16 text-center">
          <span className="grid size-12 place-items-center rounded-xl border border-border bg-secondary text-primary">
            <PackageOpen className="size-5" />
          </span>
          <h3 className="mt-4 font-heading text-base font-semibold">Inventory is being verified</h3>
          <p className="mt-1.5 max-w-sm text-[13px] leading-5 text-muted-foreground">
            New listings appear here as soon as an admin approves them. Check the full
            catalogue in the meantime.
          </p>
          <Link
            href="/all-equipment"
            className="mt-5 inline-flex h-9 items-center gap-1.5 rounded-lg bg-primary px-4 text-[12.5px] font-semibold text-primary-foreground"
          >
            Browse equipment <ArrowRight className="size-3.5" />
          </Link>
        </div>
      ) : (
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          transition={{ staggerChildren: 0.07 }}
          className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
        >
          {items.map((item) => (
            <motion.div
              key={item.id}
              variants={{
                hidden: { opacity: 0, y: reduceMotion ? 0 : 22 },
                show: { opacity: 1, y: 0 },
              }}
              transition={{ duration: 0.45 }}
            >
              <EquipmentCard item={item} />
            </motion.div>
          ))}
        </motion.div>
      )}
    </section>
  );
}
