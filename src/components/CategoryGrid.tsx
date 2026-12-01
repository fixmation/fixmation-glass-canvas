import type { LucideIcon } from 'lucide-react';
import { Link } from 'react-router-dom';

interface CategoryGridProps {
  title: string;
  id?: string;
  items: {
    name: string;
    description: string;
    icon: LucideIcon;
    link: string;
  }[];
  textColor?: string;
}

const CategoryGrid = ({ title, id, items, textColor }: CategoryGridProps) => {
  return (
    <section id={id} className="mb-14 scroll-mt-24 sm:mb-20">
      <div className="mb-8 text-center">
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-blue-700 dark:text-blue-300">
          What we do
        </p>
        <h2 className={`text-3xl font-bold tracking-tight sm:text-4xl ${textColor || "text-slate-950 dark:text-white"}`}>
        {title}
        </h2>
        <p className="mx-auto mt-3 max-w-2xl text-base leading-7 text-slate-600 dark:text-slate-300">
          Practical engineering for digital products, business platforms, and connected devices.
        </p>
      </div>
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
        {items.map((item) => (
          <Link
            to={item.link}
            key={item.name}
            className="glass group flex h-full flex-col rounded-2xl border border-white/40 p-6 shadow-lg transition-all duration-300 hover:-translate-y-1 hover:border-blue-300/60 hover:shadow-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 dark:border-white/10 dark:focus-visible:ring-offset-slate-950"
          >
            <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl border border-blue-200/60 bg-blue-100/60 text-blue-700 transition-colors group-hover:bg-blue-600 group-hover:text-white dark:border-blue-300/10 dark:bg-blue-950/60 dark:text-blue-300">
              <item.icon aria-hidden="true" className="h-6 w-6" />
            </div>
            <h3 className={`text-xl font-semibold tracking-tight ${textColor || "text-slate-950 dark:text-white"}`}>
              {item.name}
            </h3>
            <p className={`mt-2 flex-1 leading-7 ${textColor || "text-slate-600 dark:text-slate-300"}`}>
              {item.description}
            </p>
            <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-blue-700 dark:text-blue-300">
              Explore service
              <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">→</span>
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
};

export default CategoryGrid;
