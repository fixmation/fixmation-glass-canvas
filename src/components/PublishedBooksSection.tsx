import { useEffect, useState } from "react";
import { ArrowRight, BookOpen } from "lucide-react";
import { Link } from "react-router-dom";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import type { Tables } from "@/integrations/supabase/types";
import { useBookPublishingVisibility } from "@/hooks/useBookPublishingVisibility";

type CatalogBook = Tables<"catalog_items">;

type PublishedBooksSectionProps = {
  showAllLink?: boolean;
};

const PublishedBooksSection = ({ showAllLink = false }: PublishedBooksSectionProps) => {
  const { enabled, loading: visibilityLoading } = useBookPublishingVisibility();
  const [books, setBooks] = useState<CatalogBook[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState(false);
  const [retry, setRetry] = useState(0);

  useEffect(() => {
    if (visibilityLoading || !enabled) {
      setLoading(false);
      return;
    }

    let active = true;
    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 10000);
    setLoading(true);

    const loadBooks = async () => {
      const { data, error } = await supabase
        .from("catalog_items")
        .select("*")
        .eq("kind", "book")
        .eq("status", "published")
        .order("sort_order", { ascending: true })
        .abortSignal(controller.signal);

      window.clearTimeout(timeout);
      if (!active) return;
      if (error) {
        setLoadError(true);
        toast.error("Could not load published books.");
      } else {
        setLoadError(false);
        setBooks(data ?? []);
      }
      setLoading(false);
    };

    void loadBooks();
    return () => {
      active = false;
      window.clearTimeout(timeout);
      controller.abort();
    };
  }, [enabled, retry, visibilityLoading]);

  if (visibilityLoading || !enabled) return null;

  return (
    <section className="mb-14 sm:mb-20">
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-blue-700 dark:text-blue-300">
            Fixmation Press
          </p>
          <h2 className="text-3xl font-bold tracking-tight text-slate-950 dark:text-white sm:text-4xl">
            Book publishing
          </h2>
          <p className="mt-3 max-w-2xl leading-7 text-slate-600 dark:text-slate-300">
            Explore published titles and resources from Fixmation.
          </p>
        </div>
        {showAllLink && (
          <Link
            to="/book-publishing"
            className="inline-flex items-center gap-2 text-sm font-semibold text-blue-700 dark:text-blue-300"
          >
            Publishing information
            <ArrowRight aria-hidden="true" className="h-4 w-4" />
          </Link>
        )}
      </div>

      {loading ? (
        <div className="glass rounded-2xl border border-white/40 p-6 text-sm text-slate-600 dark:border-white/10 dark:text-slate-300">
          Loading published titles...
        </div>
      ) : loadError ? (
        <div role="alert" className="glass rounded-2xl border border-rose-300/60 p-6 text-sm text-rose-900 dark:border-rose-300/20 dark:text-rose-200">
          <p>Published titles could not be loaded. Check your connection and try again.</p>
          <button
            type="button"
            className="mt-3 font-semibold underline underline-offset-4"
            onClick={() => {
              setLoading(true);
              setRetry((current) => current + 1);
            }}
          >
            Try again
          </button>
        </div>
      ) : books.length === 0 ? (
        <div className="glass flex flex-col items-start gap-4 rounded-2xl border border-white/40 p-6 sm:flex-row sm:items-center dark:border-white/10">
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-100/60 text-blue-700 dark:bg-blue-950/60 dark:text-blue-300">
            <BookOpen aria-hidden="true" className="h-6 w-6" />
          </span>
          <div>
            <h3 className="font-semibold text-slate-950 dark:text-white">New titles are on the way</h3>
            <p className="mt-1 text-sm leading-6 text-slate-600 dark:text-slate-300">
              Check back for Fixmation's latest published books and resources.
            </p>
          </div>
        </div>
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {books.map((book) => (
            <article key={book.id} className="glass overflow-hidden rounded-2xl border border-white/40 shadow-lg dark:border-white/10">
              {book.cover_image_url ? (
                <img
                  src={book.cover_image_url}
                  alt={book.title}
                  className="h-48 w-full object-cover"
                  loading="lazy"
                />
              ) : (
                <div className="flex h-48 items-center justify-center bg-gradient-to-br from-blue-200/50 via-indigo-200/40 to-purple-200/50 dark:from-blue-950/50 dark:via-indigo-950/40 dark:to-purple-950/50">
                  <BookOpen aria-hidden="true" className="h-12 w-12 text-blue-700/70 dark:text-blue-300/70" />
                </div>
              )}
              <div className="p-5">
                <p className="text-xs font-semibold uppercase tracking-wider text-blue-700 dark:text-blue-300">
                  {book.category || "Published title"}
                </p>
                <h3 className="mt-2 text-xl font-semibold text-slate-950 dark:text-white">{book.title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">{book.description}</p>
                {book.price_amount !== null && (
                  <p className="mt-4 font-semibold text-slate-900 dark:text-slate-100">
                    {new Intl.NumberFormat(undefined, {
                      style: "currency",
                      currency: book.price_currency,
                    }).format(book.price_amount)}
                  </p>
                )}
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
};

export default PublishedBooksSection;
