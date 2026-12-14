import {
  ArrowDownIcon,
  ArrowUpRightIcon,
  CodeBracketIcon,
  CommandLineIcon,
  MagnifyingGlassIcon,
  CubeTransparentIcon,
  EnvelopeIcon,
} from "@heroicons/react/24/outline";
import Image from "next/image";
import { ContactForm } from "@/components/contact-form";
import { SectionHeading } from "@/components/section-heading";

const skills = [
  {
    title: "Frontend",
    items: ["HTML", "CSS", "JavaScript", "React", "Tailwind CSS"],
  },
  {
    title: "Backend",
    items: [
      "Node.js",
      "Express.js",
      "Next.js",
      "Supabase",
      "REST APIs",
      "Authentication",
    ],
  },
  {
    title: "Tools & workflow",
    items: ["Git", "GitHub", "VS Code", "Postman", "Vercel", "npm"],
  },
];

const projects = [
  {
    number: "01",
    name: "Salon Website & Booking Platform",
    type: "Featured project",
    image: "/images/salon-preview.jpg",
    link: "https://unique-barbershop-site.vercel.app",
    description: `Description:
  The barbershop needed a professional online presence and a reliable appointment management system to simplify bookings, prevent scheduling conflicts, and manage service pricing efficiently.

  My Contribution:
  Designed and developed a responsive website using React, Vite, Tailwind CSS, and Supabase. Implemented service showcases, appointment booking with form validation and availability checks, a 70% deposit payment workflow, and a secure admin dashboard for managing appointments and updating service prices.

  Outcome:
  Delivered a modern, mobile-friendly platform that enhances the brand's online presence, streamlines appointment scheduling, reduces booking conflicts, and gives the business greater control over its daily operations.`,

    stack: [
      "React 19",
      "Vite",
      "React Router",
      "Tailwind CSS",
      "Supabase",
      "Heroicons and React Icons",
    ],
    icon: CubeTransparentIcon,
  },

  {
    number: "02",
    name: "E-commerce Storefront",
    type: "Featured project",
    image: "/images/shoppaz-preview.jpg",
    link: "https://multi-page-e-commerce-storefront.vercel.app",
    description: `Description:
  A responsive multi-page e-commerce storefront built with React and Vite. De Shoppaz lets customers browse products, filter a catalog by category or price, inspect product details, maintain a persistent shopping cart, and review checkout information.

  My Contribution:
Designed and developed the user interface using React, Vite, and Tailwind CSS. Implemented responsive design making the UI feel smooth across all devices.

  Outcome:
The outcome is an eye-catching and responsive UI which lets customers browse products, filter a catalog by category or price, inspect product details, maintain a persistent shopping cart, and review checkout information.

  `,

    stack: [
      "React 19",
      "Vite",
      "React Router",
      "Tailwind CSS",
      "Heroicons and React Icons",
    ],
    icon: CommandLineIcon,
  },
  {
    number: "03",
    name: "Fast React Pizza Ordering Application",
    type: "Featured project",
    image: "/images/pizza-preview.jpg",
    link: "https://pizza-ordering-app-psi.vercel.app",
    description: `Description:
  A responsive pizza ordering application built with React and Vite. Fast React Pizza lets customers browse an API-powered menu, add pizzas to a shopping cart, adjust quantities, place orders, use geolocation for address entry, track existing orders, and upgrade orders to priority delivery.

  My Contribution:
Designed and developed the complete user interface using React, Vite, React Router, Redux Toolkit, and Tailwind CSS. Implemented a responsive layout, reusable components, dynamic menu loading, persistent in-app cart state, quantity controls, checkout validation, address lookup, order searching, and route-based order management.

  Outcome:
The result is a smooth and responsive pizza ordering experience that guides customers from name entry through menu browsing, cart management, checkout, and order tracking. It provides real-time cart totals, API-driven menu and order data, priority pricing, estimated delivery information, and geolocation-assisted address entry.

  `,
    stack: [
      "React 19",
      "Vite",
      "React Router",
      "Tailwind CSS",
      "Heroicons and React Icons",
    ],
    icon: MagnifyingGlassIcon,
  },
];

export default function Home() {
  return (
    <main id="main">
      <section className="hero section-wrap" id="home">
        <div className="hero-copy">
          <div className="eyebrow">
            <span className="availability-dot" /> Available
          </div>
          <p className="hero-overline">Hello, I’m</p>
          <h1>
            Blessed John<span className="accent-dot">.</span>
          </h1>
          <p className="hero-role">
            Frontend Developer <span className="role-divider">/</span> Frontend
            Development
          </p>
          <p className="hero-intro text-left">
            I build intuitive, visually compelling digital experiences that
            communicate brand identities, strengthen online presence, and help
            businesses easily convert visitors into leads.
          </p>
          <div className="hero-actions">
            <a className="button button-primary" href="#projects">
              Explore my work <ArrowUpRightIcon aria-hidden="true" />
            </a>
            <a className="button button-quiet" href="#contact">
              Let’s talk <EnvelopeIcon aria-hidden="true" />
            </a>
          </div>
          <a className="scroll-cue" href="#about">
            <span>Scroll to explore</span>
            <ArrowDownIcon aria-hidden="true" />
          </a>
        </div>

        <div className="my-picture">
          <Image
            src="/images/myPhoto.jpeg"
            alt="Blessed John"
            fill
            sizes="(max-width: 768px) 80vw, 36vw"
            priority
          />
        </div>
      </section>

      <section className="section-wrap section-block" id="about">
        <SectionHeading
          index="01"
          eyebrow="A little about me"
          title="Making the complex feel simple."
        />
        <div className="about-grid">
          <p className="about-lead">
            I’m a <span className="text-white">Frontend Developer,</span>{" "}
            passionate about transforming ideas into intuitive, visually
            engaging, and functionial digital experiences.
          </p>
          <div className="about-detail">
            <p>
              I combine technical thinking with creative problem-solving to
              build responsive, user-centered websites and web applications that
              communicate brand identities, solve real-world problems, and help
              businesses establish a stronger online presence.
            </p>
            <p>
              Beyond writing code, I care about every details that make digital
              experiences meaningful &mdash; from thoughtful design and seamless
              interactions to accessibility, performance, and usability.
            </p>
            <p>
              I believe great digital products are not just built to look good;
              they're built to make impact.
            </p>
            <p className="font-extrabold text-lg">
              Let's create something meaningful.
            </p>
            <a className="text-link" href="#contact">
              More about working together{" "}
              <ArrowUpRightIcon aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      <section className="section-wrap section-block" id="skills">
        <SectionHeading
          index="02"
          eyebrow="What I bring"
          title="Skills & toolkit"
          description="The technologies, tools, and skills I use to design, build, and deploy modern web applications."
        />
        <div className="skills-grid">
          {skills.map((group, i) => (
            <article className="skill-card" key={group.title}>
              <div className="skill-card-head">
                <span>0{i + 1}</span>
                <ArrowUpRightIcon aria-hidden="true" />
              </div>
              <h3>{group.title}</h3>
              <ul>
                {group.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section className="section-wrap section-block" id="projects">
        <div className="section-heading-row">
          <SectionHeading
            index="03"
            eyebrow="Selected work"
            title="Some projects I’ve built."
            description=""
          />
          <a className="text-link all-work" href="#contact">
            Have a project in mind? <ArrowUpRightIcon aria-hidden="true" />
          </a>
        </div>

        <div className="projects-grid">
          {projects.map(
            ({ number, name, type, link, image, description, stack }) => (
              <article className="project-card" key={number}>
                <div
                  className={`project-visual project-visual-${number} relative aspect-video overflow-hidden`}
                >
                  <Image
                    src={image}
                    alt={`${name} website preview`}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover"
                  />

                  <span className="project-number">{number}</span>
                </div>

                <div className="project-info">
                  <div className="project-type">{type}</div>
                  <div className="project-title-row">
                    <h3>
                      <a
                        href={link}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`View ${name} live project`}
                      >
                        {name}
                      </a>
                    </h3>

                    <a
                      className="project-arrow"
                      href={link}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Visit ${name}`}
                    >
                      <ArrowUpRightIcon aria-hidden="true" />
                    </a>
                  </div>
                  <p className="whitespace-pre-line">{description}</p>
                  <div className="tag-list">
                    {stack.map((tag, i) => (
                      <span key={`${tag}-${i}`}>{tag}</span>
                    ))}
                  </div>
                </div>
              </article>
            ),
          )}
        </div>
      </section>

      <section className="section-wrap section-block" id="experience">
        <SectionHeading
          index="04"
          eyebrow="Where I’ve been"
          title="Experience & education"
          description=""
        />
        <div className="timeline">
          <article className="timeline-item">
            <div className="timeline-date">2025 — PRESENT</div>
            <div>
              <h3>
                Founder / Frontend Developer{" "}
                <span>· CodePaszion Technonologies Ltd.</span>
              </h3>
              <p>Lead Frontend Developer, overseeing all frontend roles.</p>
            </div>
            <span className="timeline-marker" />
          </article>
          <article className="timeline-item">
            <div className="timeline-date">2024 — PRESENT</div>
            <div>
              <h3>
                Freelance Frontend Developer <span>· Online Gigs</span>
              </h3>
              <p>Building projects for fun and for profits.</p>
            </div>
            <span className="timeline-marker" />
          </article>
          <article className="timeline-item">
            <div className="timeline-date">2017 — 2023</div>
            <div>
              <h3>
                BSc(hons) in Crop Science{" "}
                <span>· Akwa Ibom State University, Nigeria</span>
              </h3>
              <p>My Web Development journey began right from the University.</p>
            </div>
            <span className="timeline-marker" />
          </article>
        </div>
      </section>

      <section className="section-wrap services-band" id="services">
        <div>
          <div className="section-eyebrow">
            <span>05</span> Ways I can help
          </div>
          <h2>Turning ideas into digital solutions that make a difference.</h2>
          <p className="leading-7 text-left">
            I help brands, businesses, and individuals establish a strong
            digital presence through thoughtfully designed, responsive, and
            user-friendly websites and web applications. <br />
            From building from the ground up to enhancing existing digital
            experiences, I transform ideas and business needs into functional
            solutions that deliver real value.
          </p>
        </div>
        <a className="button button-primary" href="#contact">
          Start a conversation <ArrowUpRightIcon aria-hidden="true" />
        </a>
      </section>

      <section className="section-wrap contact-section" id="contact">
        <div className="contact-copy">
          <div className="section-eyebrow">
            <span>06</span> Get in touch
          </div>
          <h2>Have something to enquire about?</h2>
          <p>
            Tell me a little about it. I’ll get back to you as soon as I can.
          </p>
          <a className="contact-email" href="mailto:blessedjohn.dev@gmail.com">
            blessedjohn.dev@gmail.com <ArrowUpRightIcon aria-hidden="true" />
          </a>
        </div>
        <ContactForm />
      </section>
    </main>
  );
}
