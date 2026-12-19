import { FadeIn } from "./FadeIn";
import { ContactButton } from "./ContactButton";
import { LivingPortrait } from "./LivingPortrait";

const NAV_LINKS = [
  { label: "About", href: "#about" },
  { label: "Education", href: "#education" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" }
];

export function HeroSection() {
  return (
    <section
      className="relative h-screen flex flex-col justify-between bg-[#0C0C0C]"
      style={{ overflowX: "clip" }}
    >
      <div>
        <FadeIn delay={0} y={-20}>
          <nav className="flex justify-between items-center px-6 md:px-10 pt-6 md:pt-8">
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-[#D7E2EA] font-medium uppercase tracking-wider text-sm md:text-lg lg:text-[1.4rem] transition-opacity duration-200 hover:opacity-70"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </FadeIn>

        <div className="overflow-hidden px-4 md:px-8">
          <FadeIn delay={0.15} y={40}>
            <h1 className="hero-heading text-center font-black uppercase tracking-tight leading-none whitespace-nowrap w-full text-[13vw] sm:text-[14vw] md:text-[15vw] lg:text-[15.5vw] mt-8 sm:mt-10 md:mt-12">
              I&apos;m gopika
            </h1>
          </FadeIn>
        </div>
      </div>

      <LivingPortrait />

      <div className="relative z-20 flex justify-between items-end px-6 md:px-10 pb-7 sm:pb-8 md:pb-10">
        <FadeIn delay={0.35} y={20}>
          <p
            className="text-[#D7E2EA] font-light uppercase tracking-wide leading-snug max-w-[200px] sm:max-w-[280px] md:max-w-[340px]"
            style={{ fontSize: "clamp(0.75rem, 1.3vw, 1.25rem)" }}
          >
            Frontend Developer &middot; Aspiring Data Analyst &middot; AI &amp; Automation Enthusiast
          </p>
        </FadeIn>

        <FadeIn delay={0.5} y={20}>
          <ContactButton />
        </FadeIn>
      </div>
    </section>
  );
}
