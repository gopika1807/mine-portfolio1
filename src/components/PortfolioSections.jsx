import { FadeIn } from "./FadeIn";
import { LiveProjectButton } from "./LiveProjectButton";

const EDUCATION = [
  {
    degree: "B.Sc. Computer Science",
    status: "Pursuing",
    institution: "Nachiappa Swamigal Arts and Science College, Koviloor",
    focus: "Core computer science, programming, databases, and web technologies."
  },
  {
    degree: "IIT Madras BS in Data Science",
    status: "Pursuing",
    institution: "Indian Institute of Technology Madras (IIT Madras)",
    focus: "Data Science, Programming, Mathematics, Statistics and Computational Thinking."
  }
];

const WHAT_I_DO = [
  {
    title: "Frontend Development",
    desc: "Responsive websites, modern interfaces, React applications and UI development."
  },
  {
    title: "Data Analytics",
    desc: "Data analysis, statistics, Python and data-driven problem solving."
  },
  {
    title: "Artificial Intelligence",
    desc: "Exploring AI applications, intelligent systems and AI-powered solutions."
  },
  {
    title: "Automation",
    desc: "Workflow automation, form integrations and productivity solutions."
  }
];

const SKILLS = [
  { category: "Frontend", items: ["HTML", "CSS", "JavaScript", "React"] },
  { category: "Backend", items: ["Python", "Flask"] },
  { category: "Database", items: ["MySQL", "Firebase"] },
  { category: "Development", items: ["Vite", "Git", "GitHub", "Postman"] },
  { category: "E-commerce", items: ["Shopify", "WordPress"] },
  { category: "Automation", items: ["n8n", "Activepieces", "Google Sheets"] },
  { category: "Data Science", items: ["Python", "Pandas", "Statistics"] },
  { category: "Other Interests", items: ["AI APIs", "Gemini API", "Power BI"] }
];

const PROJECTS = [
  {
    num: "01",
    type: "Client Project",
    title: "Prarthana Flowers – E-commerce Website",
    subtitle: "Website Development · E-commerce · Order Management",
    description:
      "A flower ordering website designed to simplify customer orders for jasmine, garlands, banana leaves, and other floral products.",
    tech: ["Website development", "Zoho Forms", "Google Sheets", "Automation tools"]
  },
  {
    num: "02",
    type: "Website Project",
    title: "Amrutham Foods – E-commerce Store",
    subtitle: "Shopify · E-commerce · UI Design",
    description:
      "An online food store concept featuring traditional Indian products such as pickles, sweets, masalas, savouries, millets, and rice specialities.",
    tech: ["Shopify", "E-commerce UI design", "Responsive web design"]
  },
  {
    num: "03",
    type: "Development Work",
    title: "Project Management Portal",
    subtitle: "React · Firebase · Web Application",
    description:
      "Working on a project management portal with administrative functionality, project details, and Firebase integration.",
    tech: ["React", "JavaScript", "Firebase", "Git", "Vite"]
  },
  {
    num: "04",
    type: "Personal Project",
    title: "Personal Developer Portfolio",
    subtitle: "React · Frontend Development",
    description:
      "A personal portfolio showcasing technical skills, projects, education, development experience, and professional interests.",
    tech: ["React", "Vite", "HTML", "CSS", "JavaScript"]
  }
];

const LEARNING = [
  "Advanced React and modern frontend development.",
  "Python programming and Data Science.",
  "Data Analytics and visualization.",
  "Artificial Intelligence and AI agents.",
  "Workflow automation using n8n and Activepieces.",
  "Database management and backend integration."
];

export function PortfolioSections() {
  return (
    <div className="bg-[#0C0C0C] text-[#D7E2EA] px-6 md:px-12 max-w-6xl mx-auto py-24 md:py-32 space-y-28 md:space-y-36">
      {/* About Me & Career Objective */}
      <section id="about" className="space-y-10">
        <FadeIn>
          <h2
            className="hero-heading font-black uppercase leading-none tracking-tight"
            style={{ fontSize: "clamp(2.4rem, 7vw, 84px)" }}
          >
            About Me
          </h2>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-14">
          <FadeIn delay={0.1} className="space-y-5 text-[#D7E2EA]/80 font-light leading-relaxed text-base md:text-lg">
            <p>
              I&apos;m <strong className="text-[#D7E2EA] font-semibold">K. Gopikashree</strong>, a passionate Computer
              Science student with a strong interest in technology, development, and problem-solving.
            </p>
            <p>
              I&apos;m currently pursuing a B.Sc. in Computer Science at Nachiappa Swamigal Arts and Science College,
              Koviloor, alongside the IIT Madras BS Degree in Data Science.
            </p>
            <p>
              My technical journey includes working with React, JavaScript, Python, Flask, MySQL, Firebase, and modern
              development tools.
            </p>
          </FadeIn>

          <FadeIn
            delay={0.2}
            className="rounded-3xl border border-[#D7E2EA]/15 bg-[#121215] p-8 space-y-4 flex flex-col justify-center"
          >
            <span className="text-xs uppercase tracking-widest text-[#D7E2EA]/50">Career Objective</span>
            <p className="text-[#D7E2EA]/85 font-light leading-relaxed text-base md:text-lg">
              To build a successful career in the technology industry, with a long-term focus on Data Analytics —
              combining Computer Science, programming, and Data Science to solve real-world problems.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Education */}
      <section id="education" className="space-y-10">
        <FadeIn>
          <h2
            className="hero-heading font-black uppercase leading-none tracking-tight"
            style={{ fontSize: "clamp(2.4rem, 7vw, 84px)" }}
          >
            Education
          </h2>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {EDUCATION.map((edu, i) => (
            <FadeIn
              key={edu.degree}
              delay={i * 0.12}
              className="rounded-3xl border border-[#D7E2EA]/15 bg-[#121215] p-8 space-y-3"
            >
              <span className="inline-block text-xs uppercase tracking-widest px-3 py-1 rounded-full border border-[#D7E2EA]/25 text-[#D7E2EA]/80">
                {edu.status}
              </span>
              <h3 className="text-xl md:text-2xl font-bold text-[#D7E2EA]">{edu.degree}</h3>
              <p className="text-sm font-medium text-[#BBCCD7]">{edu.institution}</p>
              <p className="text-sm md:text-base font-light text-[#D7E2EA]/70 leading-relaxed">{edu.focus}</p>
            </FadeIn>
          ))}
        </div>
      </section>

      {/* What I Do */}
      <section className="space-y-10">
        <FadeIn>
          <h2
            className="hero-heading font-black uppercase leading-none tracking-tight"
            style={{ fontSize: "clamp(2.4rem, 7vw, 84px)" }}
          >
            What I Do
          </h2>
        </FadeIn>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
          {WHAT_I_DO.map((item, i) => (
            <FadeIn
              key={item.title}
              delay={i * 0.08}
              className="rounded-3xl border border-[#D7E2EA]/15 bg-[#121215] p-8 space-y-3"
            >
              <h3 className="text-lg md:text-xl font-bold uppercase tracking-wide text-[#D7E2EA]">{item.title}</h3>
              <p className="text-sm md:text-base font-light text-[#D7E2EA]/75 leading-relaxed">{item.desc}</p>
            </FadeIn>
          ))}
        </div>
      </section>

      {/* Technical Skills */}
      <section id="skills" className="space-y-10">
        <FadeIn>
          <h2
            className="hero-heading font-black uppercase leading-none tracking-tight"
            style={{ fontSize: "clamp(2.4rem, 7vw, 84px)" }}
          >
            Technical Skills
          </h2>
        </FadeIn>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {SKILLS.map((group, i) => (
            <FadeIn
              key={group.category}
              delay={i * 0.05}
              className="rounded-3xl border border-[#D7E2EA]/15 bg-[#121215] p-6 space-y-4"
            >
              <h3 className="text-sm uppercase tracking-widest text-[#BBCCD7] font-semibold">{group.category}</h3>
              <div className="flex flex-wrap gap-2">
                {group.items.map((skill) => (
                  <span
                    key={skill}
                    className="text-xs px-3 py-1.5 rounded-full bg-[#0C0C0C] border border-[#D7E2EA]/15 text-[#D7E2EA]/85"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </FadeIn>
          ))}
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="space-y-12">
        <FadeIn>
          <h2
            className="hero-heading font-black uppercase leading-none tracking-tight"
            style={{ fontSize: "clamp(2.4rem, 7vw, 84px)" }}
          >
            Projects
          </h2>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {PROJECTS.map((project, i) => (
            <FadeIn
              key={project.num}
              delay={i * 0.1}
              className="rounded-[32px] border border-[#D7E2EA]/20 bg-[#121215] p-8 flex flex-col justify-between gap-8"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-4xl font-black text-[#D7E2EA]/25">{project.num}</span>
                  <span className="text-xs uppercase tracking-widest px-3 py-1 rounded-full border border-[#D7E2EA]/25 text-[#D7E2EA]/80">
                    {project.type}
                  </span>
                </div>
                <h3 className="text-xl md:text-2xl font-bold text-[#D7E2EA]">{project.title}</h3>
                <p className="text-xs uppercase tracking-wider text-[#BBCCD7]/75">{project.subtitle}</p>
                <p className="text-sm md:text-base font-light text-[#D7E2EA]/75 leading-relaxed">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2 pt-2">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="text-xs px-3 py-1 rounded-full bg-[#0C0C0C] border border-[#D7E2EA]/15 text-[#D7E2EA]/80"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
              <div>
                <LiveProjectButton />
              </div>
            </FadeIn>
          ))}
        </div>
      </section>

      {/* Currently Learning */}
      <section className="space-y-8">
        <FadeIn>
          <h2
            className="hero-heading font-black uppercase leading-none tracking-tight"
            style={{ fontSize: "clamp(2rem, 6vw, 68px)" }}
          >
            Currently Learning
          </h2>
        </FadeIn>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5">
          {LEARNING.map((item, i) => (
            <FadeIn
              key={item}
              delay={i * 0.06}
              className="rounded-2xl border border-[#D7E2EA]/15 bg-[#121215] p-6 text-sm md:text-base font-light text-[#D7E2EA]/80"
            >
              {item}
            </FadeIn>
          ))}
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="rounded-[36px] border border-[#D7E2EA]/20 bg-[#121215] p-10 md:p-14 space-y-6">
        <FadeIn>
          <h2
            className="hero-heading font-black uppercase leading-none tracking-tight"
            style={{ fontSize: "clamp(2.2rem, 6vw, 72px)" }}
          >
            Let&apos;s Connect!
          </h2>
        </FadeIn>
        <p className="text-[#D7E2EA]/75 font-light max-w-2xl text-base md:text-lg leading-relaxed">
          I&apos;m always interested in learning new technologies, collaborating on innovative projects, and exploring
          opportunities in the technology industry.
        </p>
        <div className="flex flex-wrap gap-6 pt-2 text-sm md:text-base text-[#D7E2EA]">
          <span>
            <strong className="text-[#BBCCD7]">Location:</strong> Tamil Nadu, India
          </span>
          <a
            href="https://github.com/gopika1807"
            target="_blank"
            rel="noopener noreferrer"
            className="underline underline-offset-4 hover:text-white"
          >
            GitHub: github.com/gopika1807
          </a>
        </div>
      </section>
    </div>
  );
}
