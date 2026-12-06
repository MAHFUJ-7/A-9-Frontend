"use client";

import { useMemo, useState } from "react";
import { MessageSquarePlus, Star } from "lucide-react";
import { toast } from "sonner";
import { authFetch } from "@/lib/client-api";
import { useApi } from "@/hooks/use-api";
import { formatDate, initials } from "@/lib/format";
import { sizedImage } from "@/lib/image";

function Stars({ rating = 0, className = "size-3.5" }) {
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((star) => (
        <Star
          key={star}
          className={`${className} ${star <= rating ? "fill-amber-400 text-amber-400" : "text-border"}`}
        />
      ))}
    </div>
  );
}

export default function EquipmentReviews({ equipmentId, canWrite = false }) {
  const { data, loading, error, refetch } = useApi(`/api/reviews/equipment/${equipmentId}`);
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");
  const [saving, setSaving] = useState(false);

  const reviews = useMemo(() => (Array.isArray(data?.items) ? data.items : []), [data]);
  const showForm = canWrite && Boolean(data?.canReview);

  const submit = async (event) => {
    event.preventDefault();
    if (comment.trim().length < 10) {
      toast.error("Please write at least 10 characters.");
      return;
    }

    setSaving(true);
    try {
      await authFetch("/api/reviews", {
        method: "POST",
        body: JSON.stringify({ equipmentId, rating, comment: comment.trim() }),
      });
      toast.success("Thanks — your review is live.");
      setComment("");
      setRating(5);
      refetch();
    } catch (err) {
      toast.error(err.message || "Could not publish your review.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <section id="reviews" className="mt-8 scroll-mt-24">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="flex items-center gap-2 font-heading text-[16px] font-semibold">
          <span className="font-mono text-[9px] text-muted-foreground/50">03</span>
          Reviews
        </h2>
        {reviews.length > 0 && (
          <span className="flex items-center gap-2 text-[11px] text-muted-foreground">
            <Stars rating={Math.round(data.average)} />
            <span className="font-heading text-[13px] font-semibold text-foreground">
              {data.average}
            </span>
            ({reviews.length} review{reviews.length === 1 ? "" : "s"})
          </span>
        )}
      </div>

      <div className="mt-3 rounded-xl border border-border bg-card p-5">
        {loading ? (
          <div className="space-y-2">
            <div className="h-3 w-1/3 animate-pulse rounded bg-secondary" />
            <div className="h-3 w-2/3 animate-pulse rounded bg-secondary" />
          </div>
        ) : error ? (
          <p className="text-[12px] text-muted-foreground">
            Reviews are temporarily unavailable. Please try again shortly.
          </p>
        ) : reviews.length === 0 ? (
          <p className="text-[12.5px] leading-6 text-muted-foreground">
            No reviews yet. Renters can review this equipment once a rental is completed.
          </p>
        ) : (
          <div className="divide-y divide-border">
            {reviews.map((review) => (
              <article key={review.id} className="flex gap-3 py-3.5 first:pt-0 last:pb-0">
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
                    initials(review.name)
                  )}
                </span>
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="text-[12px] font-semibold">{review.name}</p>
                    <Stars rating={review.rating} className="size-3" />
                    <span className="text-[10px] text-muted-foreground">
                      {formatDate(review.createdAt)}
                    </span>
                  </div>
                  <p className="mt-1 text-[12px] leading-5 text-foreground/75">{review.comment}</p>
                </div>
              </article>
            ))}
          </div>
        )}

        {showForm && (
          <form onSubmit={submit} className="mt-4 border-t border-border pt-4">
            <p className="flex items-center gap-1.5 font-mono text-[8.5px] uppercase tracking-[0.16em] text-muted-foreground">
              <MessageSquarePlus className="size-3 text-primary" />
              Leave a review
            </p>
            <div className="mt-2.5 flex items-center gap-1">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  type="button"
                  onClick={() => setRating(star)}
                  aria-label={`Rate ${star} out of 5`}
                  className="transition hover:scale-110"
                >
                  <Star
                    className={`size-5 ${star <= rating ? "fill-amber-400 text-amber-400" : "text-border"}`}
                  />
                </button>
              ))}
            </div>
            <textarea
              rows={2}
              value={comment}
              maxLength={600}
              onChange={(event) => setComment(event.target.value)}
              placeholder="How was the equipment and the handover?"
              className="field-input mt-2.5 h-auto py-2.5"
            />
            <div className="mt-2.5 flex items-center justify-between gap-3">
              <p className="text-[10px] text-muted-foreground">Published under your account name.</p>
              <button
                type="submit"
                disabled={saving}
                className="inline-flex h-9 items-center rounded-lg bg-primary px-4 text-[12px] font-semibold text-primary-foreground transition hover:bg-primary/90 disabled:opacity-60"
              >
                {saving ? "Publishing…" : "Publish review"}
              </button>
            </div>
          </form>
        )}
      </div>
    </section>
  );
}
