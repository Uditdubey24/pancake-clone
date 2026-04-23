import './App.css'

const navItems = [
  { label: 'Projects', href: '#projects' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'About', href: '#about' },
]

const brandImages = [
  {
    src: 'https://cdn.prod.website-files.com/6902dc7719998434bb7239a9/69b5ffc1db6fe979352d11a6_icon-google.svg',
    alt: 'Google logo icon',
  },
  {
    src: 'https://cdn.prod.website-files.com/6902dc7719998434bb7239a9/69b5ffc142e4c015bd31c840_icon-stars.svg',
    alt: 'Five gold stars',
  },
]

const heroProjects = [
  {
    src: 'https://cdn.prod.website-files.com/6902dc7719998434bb7239a9/695dc8abd0ff386652e594b4_Alessia-Institutions-p-800.webp',
    alt: 'Alessia a health tech SaaS project by Pancake',
  },
  {
    src: 'https://cdn.prod.website-files.com/6902dc7719998434bb7239a9/695e57e2e4e58e8903b86830_Deflow-p-800.webp',
    alt: 'Deflow a Web3 project by Pancake',
  },
  {
    src: 'https://cdn.prod.website-files.com/6902dc7719998434bb7239a9/695dc78710609fbe4a626ecd_myLot-p-800.webp',
    alt: 'myLot an AI SaaS project by Pancake',
  },
  {
    src: 'https://cdn.prod.website-files.com/6902dc7719998434bb7239a9/695dcc9681d0a00f1f85fc73_SmileNova-p-800.webp',
    alt: 'SmileNova a beauty and wellness project by Pancake',
  },
]

const serviceCards = [
  {
    title: 'Convert',
    description:
      'The right people land on your site and know exactly what to do next. No confusion, no friction – just a clear path to contacting, booking or buying.',
  },
  {
    title: 'Build Credibility',
    description:
      'Your website becomes what it should have been all along – a confident, clear signal that you’re the real deal. First impressions that work for you, not against you.',
  },
  {
    title: 'Built to Last',
    description:
      'Built on Webflow, your site grows with you. Add pages, expand into new markets, integrate new tools – without starting over and without needing a dev.',
  },
]

const projects = [
  {
    title: 'Turning DeFi complexity into a clear, credible product',
    tags: ['Web3', 'Branding', 'Design', 'Webflow'],
    description:
      'We built DeFlow’s brand and website to make a technical Web3 product feel trustworthy and intuitive.',
    link: 'https://www.deflowlabs.xyz/',
    image:
      'https://cdn.prod.website-files.com/6902dc7719998434bb7239a9/695e57e2e4e58e8903b86830_Deflow-p-800.webp',
  },
  {
    title: 'Bringing clarity and authority to myLot’s suite of AI planning tools',
    tags: ['AI', 'Saas', 'Design', 'Webflow', 'Product Visuals'],
    description:
      'We redesigned myLot’s site with clear, feature-focused content and custom product visuals.',
    link: 'https://www.mylot.ai/',
    image:
      'https://cdn.prod.website-files.com/6902dc7719998434bb7239a9/695dc78710609fbe4a626ecd_myLot-p-800.webp',
  },
  {
    title: 'Building an on-brand conversion machine that helped 4× revenue',
    tags: ['Startup', 'Messaging', 'Design', 'Webflow'],
    description:
      'From 1,000 clicks a month with no conversions to a website that actually drives bookings.',
    link: 'https://www.thesmilenova.com/',
    image:
      'https://cdn.prod.website-files.com/6902dc7719998434bb7239a9/695dcc9681d0a00f1f85fc73_SmileNova-p-800.webp',
  },
]

const pricingPlans = [
  {
    name: 'Small Stack',
    price: 'AUD $4K',
    features: [
      'Strategy session and project plan',
      'Homepage concept design',
      'Clean, scalable build',
      'SEO foundations from day one',
    ],
  },
  {
    name: 'Big Stack',
    price: 'AUD $7K',
    features: [
      'Full brand and messaging alignment',
      'Design preview before development',
      'Webflow development that’s fast and secure',
      'SEO setup and performance optimization',
    ],
  },
]

function App() {
  return (
    <div className="page-shell">
      <header className="site-header">
        <a className="brand-link" href="#top">
          <img
            src="https://cdn.prod.website-files.com/6902dc7719998434bb7239a9/695cfc0260453dd4006a2d7e_icon-logo.svg"
            alt="Pancake logo"
            className="brand-icon"
          />
          Pancake Web Studio
        </a>
        <nav className="site-nav" aria-label="Primary navigation">
          {navItems.map((item) => (
            <a key={item.href} href={item.href} className="nav-link">
              {item.label}
            </a>
          ))}
        </nav>
        <a className="nav-cta" href="/contact">
          Book a call
        </a>
      </header>

      <main>
        <section className="hero" id="top">
          <div className="hero-copy">
            <div className="hero-badge">
              <span>Flippin&apos; good websites, built to work as hard as you do</span>
              <img
                src="https://cdn.prod.website-files.com/6902dc7719998434bb7239a9/6927ea96bd443e817dd68e3b_emoji2.webp"
                alt="Flame icon"
              />
            </div>
            <h1>
              Your website should be bringing in clients, building trust, and
              telling the right story. We&apos;re the Webflow agency in Australia that makes that happen,
              helping established businesses with websites that <em>actually</em>
              convert and keep working as their business grows.
            </h1>
            <div className="hero-actions">
              <a className="primary-button" href="/contact">
                Book a call
              </a>
              <a className="secondary-button" href="/free-website-audit">
                Start with a FREE site audit
              </a>
            </div>
            <p className="hero-note">Free and instant insights, with no sign-ups.</p>
          </div>
          <div className="hero-media">
            <ul className="hero-brand-list">
              {brandImages.map((item) => (
                <li key={item.alt}>
                  <img src={item.src} alt={item.alt} />
                </li>
              ))}
            </ul>
            <div className="hero-gallery">
              {heroProjects.map((project) => (
                <img
                  key={project.alt}
                  src={project.src}
                  alt={project.alt}
                  loading="lazy"
                />
              ))}
            </div>
          </div>
        </section>

        <section className="section section-contrast">
          <div className="section-grid">
            <div>
              <span className="eyebrow">the problem</span>
              <h2>Business is moving forward, but your website hasn&apos;t kept up</h2>
              <p>
                You&apos;ve put in the hard yards, and the business is growing. But
                sending someone to your website? ...yeah, nah. It was built when
                you just needed <strong>something.</strong> It was fine then, but
                now it&apos;s holding you back.
              </p>
              <p>
                You&apos;ve earned a website that represents you properly.
                Businesses doing genuinely good work shouldn&apos;t be losing out
                to competitors who are simply better presented.
              </p>
              <p>
                Every month with the wrong website is another month of giving the
                wrong impression, costing you clients you almost won, and work that
                went elsewhere.
              </p>
            </div>
            <aside className="audit-card">
              <p className="eyebrow">Not sure if your site is the problem?</p>
              <p>
                Save hours of time and find out in just minutes with our free,
                AI-powered website audit. No cost, no catch.
              </p>
              <a className="audit-link" href="/free-website-audit">
                Get a FREE site audit
              </a>
              <p className="audit-note">Free and instant insights, with no sign-ups.</p>
            </aside>
          </div>
        </section>

        <section className="section">
          <div className="section-heading">
            <span className="eyebrow">we know exactly what your site needs to do</span>
            <h2>We know exactly what your site needs to do</h2>
            <p>
              We&apos;re a strategy-to-build Webflow agency. Every project starts
              with what your site needs to do, not what it should look like.
            </p>
          </div>
          <div className="feature-grid">
            {serviceCards.map((card) => (
              <article key={card.title} className="feature-card">
                <h3>{card.title}</h3>
                <p>{card.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="section" id="projects">
          <div className="section-heading">
            <span className="eyebrow">recent projects</span>
            <h2>Websites we built to do their job, and designed to grow</h2>
            <p>
              Every project has started with a business that has outgrown what it had.
              Here’s what happens when we fix that.
            </p>
            <a className="primary-button" href="/contact">
              Book a free strategy call
            </a>
          </div>
          <div className="project-grid">
            {projects.map((project) => (
              <article key={project.title} className="project-card">
                <img src={project.image} alt={project.title} loading="lazy" />
                <div className="project-meta">
                  <h3>{project.title}</h3>
                  <div className="project-tags">
                    {project.tags.map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </div>
                  <p>{project.description}</p>
                  <a href={project.link} target="_blank" rel="noreferrer">
                    See the live site
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="section section-testimonial">
          <div className="testimonial-card">
            <span className="eyebrow">wall of love</span>
            <h2>Real words from the people we’ve partnered with</h2>
            <blockquote>
              “Pancake was incredible to work with! They took our website from dud to stud!
              They put so much effort into the project and we couldn’t be happier.
              They are great listeners and know how to execute. 10/10 recommend!”
            </blockquote>
            <p>
              <strong>Brandon & Alyssa Love</strong>
              <span>Co-Founders, SmileNova</span>
            </p>
          </div>
        </section>

        <section className="section section-about" id="about">
          <div className="section-heading">
            <span className="eyebrow">why choose us</span>
            <h2>The humans behind your next growth-stage website</h2>
          </div>
          <div className="about-grid">
            <div>
              <p>
                Yep, we’re humans. That’s a good start right?! As a husband-and-wife duo,
                we handle strategy, design, and development together.
              </p>
              <p>
                You’ll partner directly with us – meaning faster decisions, lower costs,
                and a website that’s actually built around your business.
              </p>
            </div>
            <div>
              <a className="primary-button" href="/contact">
                Book a free strategy call
              </a>
            </div>
          </div>
        </section>

        <section className="section section-pricing" id="pricing">
          <div className="section-heading">
            <span className="eyebrow">Web Design Pricing</span>
            <h2>An investment that pays for itself</h2>
            <p>
              Webflow website design packages for businesses that have outgrown their
              first site. Know what to expect, with no surprises and no bloated agency fees.
            </p>
          </div>
          <div className="pricing-grid">
            {pricingPlans.map((plan) => (
              <article key={plan.name} className="pricing-card">
                <h3>{plan.name}</h3>
                <p className="price">{plan.price}</p>
                <ul>
                  {plan.features.map((feature) => (
                    <li key={feature}>{feature}</li>
                  ))}
                </ul>
                <a className="secondary-button" href="/contact">
                  Book a free strategy call
                </a>
              </article>
            ))}
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="footer-top">
          <p>
            Pancake is a Webflow agency in Australia. Working with businesses worldwide
            to build websites that convert.
          </p>
          <nav className="footer-nav" aria-label="Footer navigation">
            <a href="#projects">Projects</a>
            <a href="#pricing">Pricing</a>
            <a href="#about">About</a>
            <a href="/contact">Contact</a>
          </nav>
        </div>
        <div className="footer-bottom">
          <span>© Pancake Web Studio 2026. All rights reserved.</span>
          <a href="/terms">Terms</a>
        </div>
      </footer>
    </div>
  )
}

export default App
