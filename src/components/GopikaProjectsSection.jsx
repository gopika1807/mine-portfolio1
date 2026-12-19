import { FadeIn } from "./FadeIn";
import { LiveProjectButton } from "./LiveProjectButton";

const GOPIKA_PROJECTS = [
  {
    num: "01",
    category: "Client Website",
    name: "Luxe Thread — Tailoring Website",
    description:
      "Modern digital storefront for a bespoke tailoring business showcasing custom stitching services, craftsmanship, and customer inquiry flows."
  },
  {
    num: "02",
    category: "Active USA Client",
    name: "Prarthana Flowers (USA) — Order Management",
    description:
      "Order management system for a US-based floral client to streamline incoming flower orders, track preparation stages, and coordinate fulfillment."
  }
];

export function GopikaProjectsSection() {
  return (
    <section
      id="projects"
      className="bg-[#0C0C0C] text-[#D7E2EA] px-6 md:px-10 py-20 md:py-28 max-w-6xl mx-auto"
    >
      <FadeIn delay={0} y={30}>
        <h2
          className="hero-heading font-black uppercase leading-none tracking-tight mb-12 md:mb-16"
          style={{ fontSize: "clamp(2.5rem, 8vw, 96px)" }}
        >
          Projects
        </h2>
      </FadeIn>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {GOPIKA_PROJECTS.map((project, i) => (
          <FadeIn key={project.num} delay={i * 0.12} y={24}>
            <article className="h-full flex flex-col justify-between rounded-[32px] border border-[#D7E2EA]/20 bg-[#121214] p-7 md:p-9">
              <div>
                <div className="flex items-center justify-between mb-5">
                  <span className="text-4xl md:text-5xl font-black text-[#D7E2EA]/30">
                    {project.num}
                  </span>
                  <span className="text-xs uppercase tracking-widest px-3 py-1 rounded-full border border-[#D7E2EA]/25 text-[#D7E2EA]/80">
                    {project.category}
                  </span>
                </div>
                <h3 className="text-xl md:text-2xl font-bold uppercase tracking-tight mb-3 text-[#D7E2EA]">
                  {project.name}
                </h3>
                <p className="text-sm md:text-base font-light text-[#D7E2EA]/75 leading-relaxed mb-8">
                  {project.description}
                </p>
              </div>
              <div>
                <LiveProjectButton />
              </div>
            </article>
          </FadeIn>
        ))}
      </div>
    </section>
  );
}
