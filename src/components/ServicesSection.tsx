
import React from 'react';
import { Wrench, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';

const services = [
  {
    title: "Installation Service",
    description: "Our expert technicians ensure your hardware and software are set up for optimal performance from day one.",
    icon: Wrench,
    link: "/installation-service"
  },
  {
    title: "Warranty Service",
    description: "We stand by our products with comprehensive warranty plans, providing peace of mind and reliable support.",
    icon: ShieldCheck,
    link: "/warranty-service"
  },
];

const ServicesSection = () => {
  return (
    <section className="mb-14 sm:mb-20">
      <div className="mb-8 text-center">
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-blue-700 dark:text-blue-300">
          Beyond the build
        </p>
        <h2 className="text-3xl font-bold tracking-tight text-slate-950 dark:text-white sm:text-4xl">
          Support for the whole lifecycle
        </h2>
      </div>
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        {services.map((service) => (
          <Link
            to={service.link}
            key={service.title}
            className="glass group flex items-start gap-5 rounded-2xl border border-white/40 p-6 shadow-lg transition-all hover:-translate-y-1 hover:shadow-xl dark:border-white/10"
          >
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-blue-200/60 bg-blue-100/60 text-blue-700 dark:border-blue-300/10 dark:bg-blue-950/60 dark:text-blue-300">
              <service.icon aria-hidden="true" className="h-6 w-6" />
            </span>
            <span>
              <span className="block text-lg font-semibold text-slate-950 dark:text-white">{service.title}</span>
              <span className="mt-2 block leading-7 text-slate-600 dark:text-slate-300">{service.description}</span>
              <span className="mt-4 inline-block text-sm font-semibold text-blue-700 dark:text-blue-300">Learn about this service →</span>
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
};

export default ServicesSection;
