"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Quote, Star } from "lucide-react";
import Link from "next/link";
import SectionHeading from "@/components/ui-bits/SectionHeading";
import { sizedImage } from "@/lib/image";

function Stars({ rating = 5 }) {
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((star) => (
        <Star
          key={star}
          className={`size-3 ${star <= rating ? "fill-amber-400 text-amber-400" : "text-border"}`}
        />
      ))}
    </div>
  );
}

export default function ReviewsSection({ reviews = [] }) {
  const reduceMotion = useReducedMotion();

  return (
    <section className="container-x py-16 lg:py-20">
      <SectionHeading
        eyebrow="Reviews"
        title="Trusted by people who build, shoot and grow."
        description="Real feedback from renters who booked through RentForge. Every review comes from a completed rental."
      />

      <div className="mt-10 grid gap-5 lg:grid-cols-[0.78fr_1.22fr]">
        <motion.div
          initial={{ opacity: 0, y: reduceMotion ? 0 : 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5 }}
          className="relative flex flex-col justify-between overflow-hidden rounded-xl bg-ink p-7 text-white"
        >
          <div>
            <p className="font-mono text-[9px] uppercase tracking-[0.22em] text-white/50">Renter satisfaction</p>
            <p className="mt-6 font-heading text-6xl font-semibold tracking-[-0.05em]">4.9</p>
            <div className="mt-3 flex items-center gap-2">
              <Stars rating={5} />
              <span className="text-[11px] text-white/55">from 132 verified rentals</span>
            </div>
            <p className="mt-6 max-w-xs text-[13px] leading-6 text-white/55">
              Owners respond fast, listings match reality, and payment sits safely
              between both sides until the rental is confirmed.
            </p>
          </div>
          <div className="mt-8 border-t border-white/10 pt-5">
            <div className="grid grid-cols-3 gap-3">
              {[
                { value: "98%", label: "On-time handover" },
                { value: "24h", label: "Avg. response" },
                { value: "0", label: "Hidden fees" },
              ].map((stat) => (
                <div key={stat.label}>
                  <p className="font-heading text-lg font-semibold">{stat.value}</p>
                  <p className="mt-0.5 font-mono text-[8px] uppercase tracking-[0.12em] text-white/50">{stat.label}</p>
                </div>
              ))}
            </div>
            <Link
              href="/all-equipment"
              className="mt-6 inline-flex items-center gap-1.5 text-[11.5px] font-semibold text-primary hover:underline"
            >
              Start your first rental <ArrowRight className="size-3.5" />
            </Link>
          </div>
        </motion.div>

        <div className="grid gap-4 sm:grid-cols-2">
          {reviews.slice(0, 4).map((review, index) => (
            <motion.article
              key={review.id || review.name}
              initial={{ opacity: 0, y: reduceMotion ? 0 : 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.45, delay: index * 0.06 }}
              className="flex flex-col rounded-xl border border-border bg-card p-5"
            >
              <div className="flex items-center justify-between">
                <Stars rating={review.rating || 5} />
                <Quote className="size-5 text-primary/25" />
              </div>
              <p className="mt-4 flex-1 text-[12.5px] leading-6 text-foreground/80">
                &ldquo;{review.comment}&rdquo;
              </p>
              <div className="mt-5 flex items-center gap-2.5 border-t border-border pt-4">
                <span className="grid size-8 shrink-0 place-items-center overflow-hidden rounded-full bg-secondary text-[10px] font-bold text-primary">
                  {review.avatar ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={sizedImage(review.avatar, 96)}
                      alt=""
                      loading="lazy"
                      decoding="async"
                      className="size-full object-cover"
                    />
                  ) : (
                    review.name?.charAt(0)
                  )}
                </span>
                <div className="min-w-0">
                  <p className="truncate text-[12px] font-semibold">{review.name}</p>
                  <p className="truncate text-[10px] text-muted-foreground">{review.role || "Verified renter"}</p>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
