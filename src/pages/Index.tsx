import {
  ArrowDown,
  ArrowRight,
  Blocks,
  Building2,
  CircuitBoard,
  Code2,
  Cpu,
  Globe2,
  Layers3,
  Smartphone,
  Wrench,
} from "lucide-react";
import { Link } from "react-router-dom";
import CategoryGrid from "@/components/CategoryGrid";
import Header from "@/components/Header";
import ServicesSection from "@/components/ServicesSection";

const softwareItems = [
  {
    name: "Web Applications",
    description: "Purpose-built web platforms that help teams serve customers and run operations.",
    icon: Globe2,
    link: "/web-applications",
  },
  {
    name: "Mobile Apps",
    description: "Thoughtful iOS and Android experiences designed around real user needs.",
    icon: Smartphone,
    link: "/mobile-apps",
  },
  {
    name: "Enterprise Software",
    description: "Integrated business systems shaped around your workflows and goals.",
    icon: Building2,
    link: "/enterprise-software",
  },
];

const hardwareItems = [
  {
    name: "IoT Devices",
    description: "Connected products that bring sensing, automation, and useful data together.",
    icon: Cpu,
    link: "/iot-devices",
  },
  {
    name: "Microcontroller Kits",
    description: "Development kits for learning, prototyping, and embedded product work.",
    icon: Blocks,
    link: "/microcontroller-kits",
  },
  {
    name: "Custom Electronics",
    description: "Electronics design and firmware tailored to a specific product or challenge.",
    icon: CircuitBoard,
    link: "/custom-electronics",
  },
];

const capabilityHighlights = [
  { label: "Web platforms", shortLabel: "Web", icon: Globe2 },
  { label: "Mobile products", shortLabel: "Mobile", icon: Smartphone },
  { label: "Business systems", shortLabel: "Business", icon: Building2 },
  { label: "Connected devices", shortLabel: "IoT", icon: Cpu },
];

const processSteps = [
  {
    number: "01",
    title: "Understand the need",
    description: "We begin with your goals, users, constraints, and the problem to solve.",
    icon: Layers3,
  },
  {
    number: "02",
    title: "Plan the solution",
    description: "Shape a practical scope, experience, and technical direction together.",
    icon: Code2,
  },
  {
    number: "03",
    title: "Build and validate",
    description: "Develop in clear stages and test the solution against its requirements.",
    icon: CircuitBoard,
  },
  {
    number: "04",
    title: "Launch and support",
    description: "Prepare for release and plan the right next steps for ongoing support.",
    icon: Wrench,
  },
];

const Index = () => (
  <div className="relative isolate min-h-screen overflow-hidden bg-gradient-to-br from-blue-50 via-indigo-50/80 to-purple-100/60 text-slate-900 dark:from-slate-900 dark:via-purple-900/50 dark:to-indigo-950 dark:text-slate-100">
    <Header />
    <main>
      <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[42rem]">
        <div
          className="absolute inset-0 bg-contain bg-top bg-no-repeat opacity-35 md:bg-cover"
          style={{ backgroundImage: "url('/lovable-uploads/a904247c-c86f-4be8-8e77-c61dccffe3b6.png')" }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-blue-50/40 via-blue-50/75 to-blue-50 dark:from-slate-950/30 dark:via-indigo-950/70 dark:to-indigo-950" />
      </div>

      <section className="mx-auto max-w-7xl px-4 pb-10 pt-6 sm:px-6 sm:pb-20 sm:pt-14 lg:px-8">
        <div className="glass grid items-center gap-6 rounded-3xl border border-white/40 p-5 shadow-2xl sm:gap-8 sm:p-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10 lg:p-12 dark:border-white/10">
          <div className="max-w-2xl">
            <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-blue-300/50 bg-blue-100/50 px-4 py-2 text-sm font-medium text-blue-800 dark:border-blue-300/20 dark:bg-blue-300/10 dark:text-blue-100 sm:mb-6">
              <span className="h-2 w-2 rounded-full bg-blue-500 dark:bg-cyan-300" />
              Software &amp; connected systems
            </p>
            <h1 className="text-3xl font-semibold leading-tight tracking-tight text-slate-950 sm:text-4xl lg:text-6xl dark:text-white">
              Technology that moves your business{" "}
              <span className="text-blue-700 dark:text-blue-300">forward.</span>
            </h1>
            <p className="mt-4 max-w-xl text-base leading-7 text-slate-700 sm:mt-6 sm:text-lg sm:leading-8 dark:text-slate-300">
              We build web and mobile products, business software, and connected
              devices around your needs.
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:mt-9 sm:flex-row">
              <Link
                to="/contact"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white shadow-lg shadow-blue-900/15 transition-colors hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
              >
                Discuss your project
                <ArrowRight aria-hidden="true" className="h-4 w-4" />
              </Link>
              <a
                href="#solutions"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg border border-slate-300/80 bg-white/30 px-6 py-3 font-semibold text-slate-800 transition-colors hover:bg-white/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 dark:border-white/20 dark:bg-white/5 dark:text-white dark:hover:bg-white/10"
              >
                Explore solutions
                <ArrowDown aria-hidden="true" className="h-4 w-4" />
              </a>
            </div>
            <div className="glass mt-5 flex flex-wrap gap-2 rounded-xl border border-white/40 p-3 shadow-sm sm:hidden dark:border-white/10">
              {capabilityHighlights.map((item) => (
                <span
                  key={item.shortLabel}
                  className="inline-flex items-center gap-1.5 rounded-full border border-blue-200/50 bg-blue-100/40 px-2.5 py-1.5 text-xs font-medium text-slate-700 dark:border-white/10 dark:bg-slate-950/30 dark:text-slate-200"
                >
                  <item.icon aria-hidden="true" className="h-3.5 w-3.5 text-blue-700 dark:text-blue-300" />
                  {item.shortLabel}
                </span>
              ))}
            </div>
          </div>

          <div className="relative mx-auto hidden w-full max-w-xl lg:block">
            <div className="absolute -inset-3 rounded-[2rem] bg-blue-400/20 blur-2xl dark:bg-blue-500/10" />
            <div className="glass relative flex min-h-[20rem] flex-col justify-between overflow-hidden rounded-3xl border border-white/40 p-4 shadow-xl sm:min-h-[24rem] sm:p-8 dark:border-white/10">
              <div
                className="absolute inset-0 bg-cover bg-center opacity-25 dark:opacity-20"
                style={{ backgroundImage: "url('/lovable-uploads/a904247c-c86f-4be8-8e77-c61dccffe3b6.png')" }}
                aria-hidden="true"
              />
              <div className="absolute inset-0 bg-gradient-to-br from-white/20 via-transparent to-blue-100/50 dark:from-slate-900/40 dark:to-indigo-950/40" />
              <div className="relative flex flex-col items-start gap-2 sm:flex-row sm:items-center sm:justify-between sm:gap-3">
                <span className="text-sm font-medium text-slate-700 dark:text-slate-300">One team. Connected disciplines.</span>
                <span className="rounded-full border border-emerald-300/50 bg-emerald-100/60 px-3 py-1 text-xs font-medium text-emerald-800 dark:border-emerald-300/20 dark:bg-emerald-300/10 dark:text-emerald-200">
                  Built around your goals
                </span>
              </div>
              <div className="relative">
                <div className="mb-6 grid grid-cols-2 gap-3">
                  {capabilityHighlights.map((item) => (
                    <div
                      key={item.label}
                      className="flex items-center gap-3 rounded-xl border border-white/40 bg-white/40 p-3 backdrop-blur-md dark:border-white/10 dark:bg-slate-950/35"
                    >
                      <item.icon aria-hidden="true" className="h-5 w-5 shrink-0 text-blue-700 dark:text-blue-300" />
                      <span className="text-sm font-medium text-slate-800 dark:text-slate-100">{item.label}</span>
                    </div>
                  ))}
                </div>
                <div className="flex items-center gap-3 border-t border-white/40 pt-5 dark:border-white/10">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full border border-blue-200/50 bg-blue-100/50 text-blue-700 dark:border-blue-300/10 dark:bg-blue-500/15 dark:text-blue-200">
                    <Blocks aria-hidden="true" className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="font-semibold text-slate-950 dark:text-white">From concept to a working solution</p>
                    <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">Clear scope. Thoughtful engineering. Practical outcomes.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section aria-label="Our focus" className="border-y border-white/50 bg-white/25 backdrop-blur-lg dark:border-white/10 dark:bg-slate-950/20">
        <div className="mx-auto grid max-w-7xl grid-cols-3 divide-x divide-slate-300/50 px-2 py-4 sm:px-6 sm:py-5 lg:px-8 dark:divide-white/10">
          {["Software", "Business systems", "Hardware & IoT"].map((label) => (
            <p key={label} className="px-1 py-2 text-center text-xs font-semibold text-slate-700 sm:text-sm dark:text-slate-300">
              {label}
            </p>
          ))}
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-20 lg:px-8">
        <CategoryGrid id="solutions" title="Solutions built for real work" items={softwareItems} />
        <CategoryGrid title="Hardware that connects ideas to the real world" items={hardwareItems} />

        <section className="mb-20">
          <div className="mb-9 max-w-2xl">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-blue-700 dark:text-blue-300">
              How we work
            </p>
            <h2 className="text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl dark:text-white">
              A clear path from idea to release
            </h2>
            <p className="mt-4 leading-7 text-slate-600 dark:text-slate-300">
              Good engineering starts with understanding the problem. We keep the
              work grounded in your needs at every stage.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {processSteps.map((step) => (
              <article
                key={step.number}
                className="glass rounded-2xl border border-white/40 p-5 shadow-lg sm:p-6 dark:border-white/10"
              >
                <div className="mb-6 flex items-center justify-between">
                  <span className="text-sm font-bold tracking-widest text-blue-700 dark:text-blue-300">{step.number}</span>
                  <step.icon aria-hidden="true" className="h-5 w-5 text-slate-500 dark:text-slate-400" />
                </div>
                <h3 className="text-lg font-semibold text-slate-950 dark:text-white">{step.title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-700 dark:text-slate-300">{step.description}</p>
              </article>
            ))}
          </div>
        </section>

        <ServicesSection />

        <section className="relative overflow-hidden rounded-3xl border border-white/20 bg-gradient-to-br from-blue-700/95 via-blue-600/95 to-violet-700/95 px-6 py-12 text-center text-white shadow-xl shadow-blue-950/20 backdrop-blur-xl sm:px-12 sm:py-16">
          <div className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full border border-white/10 bg-white/5 blur-2xl" />
          <p className="relative text-sm font-semibold uppercase tracking-[0.18em] text-blue-100">Start a conversation</p>
          <h2 className="relative mx-auto mt-3 max-w-2xl text-3xl font-bold tracking-tight sm:text-4xl">
            Have a challenge you want to solve?
          </h2>
          <p className="relative mx-auto mt-4 max-w-xl leading-7 text-blue-100">
            Tell us what you are working on. We'll help you explore the right next step.
          </p>
          <Link
            to="/contact"
            className="relative mt-8 inline-flex min-h-12 items-center justify-center gap-2 rounded-lg border border-white/30 bg-white/90 px-6 py-3 font-semibold text-blue-800 shadow-lg backdrop-blur-md transition-colors hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-blue-700"
          >
            Contact our team
            <ArrowRight aria-hidden="true" className="h-4 w-4" />
          </Link>
        </section>
      </div>
    </main>
  </div>
);

export default Index;
