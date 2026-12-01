import { BookOpen, Check, Lightbulb, PenLine, Rocket } from "lucide-react";
import { Link } from "react-router-dom";
import Header from "@/components/Header";
import PublishedBooksSection from "@/components/PublishedBooksSection";

const publishingSteps = [
  {
    title: "Shape your idea",
    description: "Clarify the intended readers, format, scope, and publishing goals.",
    icon: Lightbulb,
  },
  {
    title: "Prepare the manuscript",
    description: "Develop, edit, and prepare the content and supporting materials.",
    icon: PenLine,
  },
  {
    title: "Publish and share",
    description: "Prepare the finished title for publication and reader discovery.",
    icon: Rocket,
  },
];

const BookPublishing = () => (
  <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50/80 to-purple-100/60 dark:from-slate-900 dark:via-purple-900/50 dark:to-indigo-950">
    <Header />
    <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-16 lg:px-8">
      <section className="glass mb-14 rounded-3xl border border-white/40 p-6 shadow-2xl sm:p-10 lg:p-14 dark:border-white/10">
        <p className="inline-flex items-center gap-2 rounded-full border border-blue-300/50 bg-blue-100/50 px-4 py-2 text-sm font-medium text-blue-800 dark:border-blue-300/20 dark:bg-blue-300/10 dark:text-blue-100">
          <BookOpen aria-hidden="true" className="h-4 w-4" />
          Fixmation Press
        </p>
        <h1 className="mt-6 max-w-3xl text-4xl font-semibold tracking-tight text-slate-950 sm:text-5xl dark:text-white">
          Ideas worth sharing, published with care.
        </h1>
        <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-700 dark:text-slate-300">
          Discover Fixmation's published books and resources, and learn about our approach to bringing useful ideas to readers.
        </p>
      </section>

      <PublishedBooksSection />

      <section className="mb-14">
        <div className="mb-8">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-blue-700 dark:text-blue-300">
            Our approach
          </p>
          <h2 className="text-3xl font-bold tracking-tight text-slate-950 dark:text-white">From manuscript to publication</h2>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {publishingSteps.map((step, index) => (
            <article key={step.title} className="glass rounded-2xl border border-white/40 p-6 shadow-lg dark:border-white/10">
              <div className="mb-5 flex items-center justify-between">
                <span className="text-sm font-bold tracking-wider text-blue-700 dark:text-blue-300">0{index + 1}</span>
                <step.icon aria-hidden="true" className="h-5 w-5 text-blue-700 dark:text-blue-300" />
              </div>
              <h3 className="text-lg font-semibold text-slate-950 dark:text-white">{step.title}</h3>
              <p className="mt-2 leading-7 text-slate-700 dark:text-slate-300">{step.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="glass flex flex-col gap-4 rounded-2xl border border-white/40 p-6 shadow-lg sm:flex-row sm:items-center dark:border-white/10">
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-100/60 text-blue-700 dark:bg-blue-950/60 dark:text-blue-300">
          <Check aria-hidden="true" className="h-5 w-5" />
        </span>
        <div>
          <h2 className="font-semibold text-slate-950 dark:text-white">Interested in a publishing conversation?</h2>
          <p className="mt-1 text-sm leading-6 text-slate-700 dark:text-slate-300">
            Contact our team to discuss your manuscript or publishing enquiry.
          </p>
        </div>
        <Link
          to="/contact"
          className="inline-flex shrink-0 items-center justify-center rounded-lg bg-blue-600 px-5 py-3 font-semibold text-white transition-colors hover:bg-blue-700"
        >
          Contact Fixmation
        </Link>
      </section>
    </main>
  </div>
);

export default BookPublishing;
