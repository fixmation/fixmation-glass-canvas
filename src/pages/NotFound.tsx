import { useLocation } from "react-router-dom";
import { useEffect } from "react";
import { Link } from "react-router-dom";
import Header from "@/components/Header";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error(
      "404 Error: User attempted to access non-existent route:",
      location.pathname
    );
  }, [location.pathname]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50/80 to-purple-100/60 dark:from-slate-900 dark:via-purple-900/50 dark:to-indigo-950">
      <Header />
      <main className="mx-auto flex min-h-[70vh] max-w-4xl items-center justify-center px-4 py-16">
        <section className="glass w-full rounded-3xl border border-white/40 p-10 text-center shadow-xl dark:border-white/10">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-700 dark:text-blue-300">404 - Page not found</p>
          <h1 className="mt-4 text-3xl font-bold text-slate-950 dark:text-white sm:text-4xl">
            This page isn't here.
          </h1>
          <p className="mx-auto mt-4 max-w-lg text-slate-700 dark:text-slate-300">
            The link may be outdated, or the page may have moved.
          </p>
          <Link
            to="/"
            className="mt-8 inline-flex items-center justify-center rounded-lg bg-blue-600 px-5 py-3 font-semibold text-white transition-colors hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
          >
            Return to home
          </Link>
        </section>
      </main>
    </div>
  );
};

export default NotFound;
