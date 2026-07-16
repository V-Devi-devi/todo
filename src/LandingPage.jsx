import { useState } from 'react';
import './LandingPage.css';

// SVG Icons for clean design and zero external dependencies
const SunIcon = () => (
  <svg viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="5" />
    <line x1="12" y1="1" x2="12" y2="3" />
    <line x1="12" y1="21" x2="12" y2="23" />
    <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
    <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
    <line x1="1" y1="12" x2="3" y2="12" />
    <line x1="21" y1="12" x2="23" y2="12" />
    <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
    <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
  </svg>
);

const MoonIcon = () => (
  <svg viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
  </svg>
);

const ArrowRightIcon = () => (
  <svg viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round">
    <line x1="5" y1="12" x2="19" y2="12" />
    <polyline points="12 5 19 12 12 19" />
  </svg>
);

const ShieldIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
  </svg>
);

const LayoutIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
    <line x1="3" y1="9" x2="21" y2="9" />
    <line x1="9" y1="21" x2="9" y2="9" />
  </svg>
);

const StarIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
  </svg>
);

const ZapIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
  </svg>
);

const ChevronDownIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="6 9 12 15 18 9" />
  </svg>
);

function LandingPage({ onLaunchApp, theme, onToggleTheme }) {
  // Local state for the interactive hero mockup to show app functions
  const [mockTasks, setMockTasks] = useState([
    { id: 1, title: '✨ Design stunning landing page', completed: true, category: 'work', categoryColor: '#3b82f6' },
    { id: 2, title: '🚀 Launch AeroTodo app', completed: false, category: 'ideas', categoryColor: '#f59e0b' },
    { id: 3, title: '🌸 Restock weekly grocery list', completed: false, category: 'shopping', categoryColor: '#10b981' },
    { id: 4, title: '🧠 Review today\'s schedule', completed: true, category: 'personal', categoryColor: '#ec4899' },
  ]);

  const toggleMockTask = (id) => {
    setMockTasks(
      mockTasks.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t))
    );
  };

  // FAQ list accordion control
  const [faqActive, setFaqActive] = useState(null);

  const toggleFaq = (index) => {
    setFaqActive(faqActive === index ? null : index);
  };

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      {/* Background Animated Blobs */}
      <div className="bg-blobs" aria-hidden="true">
        <div className="blob blob-1"></div>
        <div className="blob blob-2"></div>
        <div className="blob blob-3"></div>
      </div>

      <div className="landing-container">
        {/* Navigation Bar */}
        <header className="landing-header">
          <div className="landing-logo" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            <span>⚡</span> AeroTodo
          </div>
          <nav className="landing-nav">
            <ul className="nav-links">
              <li>
                <a href="#features" className="nav-link" onClick={(e) => { e.preventDefault(); scrollToSection('features'); }}>
                  Features
                </a>
              </li>
              <li>
                <a href="#showcase" className="nav-link" onClick={(e) => { e.preventDefault(); scrollToSection('showcase'); }}>
                  Showcase
                </a>
              </li>
              <li>
                <a href="#faq" className="nav-link" onClick={(e) => { e.preventDefault(); scrollToSection('faq'); }}>
                  FAQ
                </a>
              </li>
            </ul>
            <button
              className="icon-btn"
              onClick={onToggleTheme}
              aria-label="Toggle Light/Dark Theme"
              title="Toggle theme"
              style={{ marginRight: '8px' }}
            >
              {theme === 'light' ? <MoonIcon /> : <SunIcon />}
            </button>
            <button className="launch-btn" onClick={onLaunchApp}>
              Launch App <ArrowRightIcon />
            </button>
          </nav>
        </header>

        {/* Hero Section */}
        <section className="hero-section">
          <div className="hero-content">
            <div className="hero-tag">
              <span>🚀</span> Next-Gen Productivity
            </div>
            <h1 className="hero-title">Take Control of Your Day, Elegantly.</h1>
            <p className="hero-subtitle">
              A premium glassmorphic task manager designed to streamline your productivity with dynamic categories, smart prioritization, and local persistence.
            </p>
            <div className="hero-ctas">
              <button className="primary-cta" onClick={onLaunchApp}>
                Get Started Free <ArrowRightIcon />
              </button>
              <button className="secondary-cta" onClick={() => scrollToSection('features')}>
                Explore Features
              </button>
            </div>
          </div>

          <div className="hero-visual">
            <div className="mockup-container">
              <div className="interactive-mockup glass-panel">
                <div className="mockup-header">
                  <span className="mockup-title">⚡ AeroTodo Demo</span>
                  <div style={{ display: 'flex', gap: '5px' }}>
                    <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#ef4444' }}></span>
                    <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#f59e0b' }}></span>
                    <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#10b981' }}></span>
                  </div>
                </div>
                <p style={{ fontSize: '11px', color: 'var(--text-muted)', marginBottom: '14px', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                  Click items below to interact:
                </p>
                <div className="mockup-list">
                  {mockTasks.map((task) => (
                    <div
                      key={task.id}
                      className={`mockup-item ${task.completed ? 'completed' : ''}`}
                      onClick={() => toggleMockTask(task.id)}
                    >
                      <div className="mockup-checkbox">
                        <svg className="mockup-checkmark-svg" viewBox="0 0 24 24">
                          <polyline points="20 6 9 17 4 12" />
                        </svg>
                      </div>
                      <span className="mockup-text">{task.title}</span>
                      <span
                        className="mockup-tag"
                        style={{
                          background: `${task.categoryColor}1f`,
                          color: task.categoryColor,
                          border: `1px solid ${task.categoryColor}3d`
                        }}
                      >
                        {task.category}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Features Grid Section */}
        <section id="features" className="features-section">
          <span className="section-tag">Key Pillars</span>
          <h2 className="section-title">Designed for Visual Excellence</h2>
          <p className="section-subtitle">
            Say goodbye to bland spreadsheets and complex interfaces. AeroTodo brings modern design mechanics directly to your task management routine.
          </p>

          <div className="features-grid">
            <div className="feature-card glass-panel">
              <div className="feature-icon-wrapper">
                <LayoutIcon />
              </div>
              <h3 className="feature-title">Glassmorphic UI</h3>
              <p className="feature-desc">
                Frosted glass structures with beautiful real-time blurs, depth, and ambient glows that adjust natively to dark & light modes.
              </p>
            </div>

            <div className="feature-card glass-panel">
              <div className="feature-icon-wrapper">
                <ZapIcon />
              </div>
              <h3 className="feature-title">Dynamic Categorizing</h3>
              <p className="feature-desc">
                Separate work, personal tasks, shopping lists, and creative ideas into custom-labeled, color-coded layouts.
              </p>
            </div>

            <div className="feature-card glass-panel">
              <div className="feature-icon-wrapper">
                <StarIcon />
              </div>
              <h3 className="feature-title">Urgent Prioritization</h3>
              <p className="feature-desc">
                Identify key tasks instantly with priority tags (High, Medium, Low) and smart overdue markers for upcoming milestones.
              </p>
            </div>

            <div className="feature-card glass-panel">
              <div className="feature-icon-wrapper">
                <ShieldIcon />
              </div>
              <h3 className="feature-title">Local Persistence</h3>
              <p className="feature-desc">
                No logins, no cookies, and no tracking. All data is securely kept in your device browser storage for offline capability.
              </p>
            </div>
          </div>
        </section>

        {/* Productivity Showcase Section */}
        <section id="showcase" className="stats-showcase-section">
          <div className="stats-visual">
            <div className="stats-card-main glass-panel">
              <div className="stats-header-bar">
                <span className="stats-headline">Weekly Progress</span>
                <span className="stats-pill">Efficiency +18%</span>
              </div>
              <div className="mock-chart-container">
                <div className="mock-chart-bar-wrapper">
                  <div className="mock-chart-bar" style={{ height: '40px' }} data-val="3"></div>
                  <span className="mock-chart-label">Mon</span>
                </div>
                <div className="mock-chart-bar-wrapper">
                  <div className="mock-chart-bar" style={{ height: '80px' }} data-val="6"></div>
                  <span className="mock-chart-label">Tue</span>
                </div>
                <div className="mock-chart-bar-wrapper">
                  <div className="mock-chart-bar" style={{ height: '110px' }} data-val="9"></div>
                  <span className="mock-chart-label">Wed</span>
                </div>
                <div className="mock-chart-bar-wrapper">
                  <div className="mock-chart-bar" style={{ height: '60px' }} data-val="5"></div>
                  <span className="mock-chart-label">Thu</span>
                </div>
                <div className="mock-chart-bar-wrapper">
                  <div className="mock-chart-bar" style={{ height: '100px' }} data-val="8"></div>
                  <span className="mock-chart-label">Fri</span>
                </div>
              </div>
              <div className="productivity-meter">
                <div className="productivity-label">
                  <span>Weekly Goal Met</span>
                  <span style={{ fontWeight: '600' }}>82%</span>
                </div>
                <div className="progress-track" style={{ height: '6px' }}>
                  <div className="progress-bar" style={{ width: '82%' }}></div>
                </div>
              </div>
            </div>
            <div className="stats-showcase-grid">
              <div className="stats-highlight glass-panel">
                <div className="stats-number">45%</div>
                <div className="stats-text">Increase in Completion</div>
              </div>
              <div className="stats-highlight glass-panel">
                <div className="stats-number">0s</div>
                <div className="stats-text">Load & Configuration</div>
              </div>
            </div>
          </div>

          <div>
            <span className="section-tag">Analytical Insight</span>
            <h2 className="section-title">Track Productivity Visually</h2>
            <p className="hero-subtitle" style={{ fontSize: '15px' }}>
              Built-in dashboards provide you with live statistics on your tasks. Observe your completed tasks, track active milestones, and view an overall progress timeline right at the top of your workspace.
            </p>
            <p className="hero-subtitle" style={{ fontSize: '15px', marginTop: '-15px' }}>
              Designed to create a seamless feedback loop that rewards you with accomplishments as you tick items off your list.
            </p>
            <button className="primary-cta" onClick={onLaunchApp} style={{ marginTop: '16px' }}>
              Launch Your Dashboard <ArrowRightIcon />
            </button>
          </div>
        </section>

        {/* FAQ Accordion Section */}
        <section id="faq" className="faq-section">
          <div style={{ textAlign: 'center' }}>
            <span className="section-tag">Questions</span>
            <h2 className="section-title" style={{ marginBottom: '48px' }}>Frequently Asked Questions</h2>
          </div>

          <div className="faq-list">
            <div className={`faq-item glass-panel ${faqActive === 0 ? 'active' : ''}`}>
              <button className="faq-trigger" onClick={() => toggleFaq(0)}>
                <span>How does AeroTodo save my tasks?</span>
                <span className="faq-chevron"><ChevronDownIcon /></span>
              </button>
              <div className="faq-content">
                <p>
                  AeroTodo uses your browser's LocalStorage API to save your tasks directly on your device. No task titles or data are sent to external databases or cloud networks, providing you with 100% privacy.
                </p>
              </div>
            </div>

            <div className={`faq-item glass-panel ${faqActive === 1 ? 'active' : ''}`}>
              <button className="faq-trigger" onClick={() => toggleFaq(1)}>
                <span>Is there a mobile version of the app?</span>
                <span className="faq-chevron"><ChevronDownIcon /></span>
              </button>
              <div className="faq-content">
                <p>
                  Yes! AeroTodo is fully responsive and optimized for touch interactions. The glassmorphic design and grid layouts adapt beautifully to smartphones, tablets, and wide-screen displays alike.
                </p>
              </div>
            </div>

            <div className={`faq-item glass-panel ${faqActive === 2 ? 'active' : ''}`}>
              <button className="faq-trigger" onClick={() => toggleFaq(2)}>
                <span>Is AeroTodo free to use?</span>
                <span className="faq-chevron"><ChevronDownIcon /></span>
              </button>
              <div className="faq-content">
                <p>
                  Absolutely. AeroTodo is free to use with all features unlocked. There are no ads, trackers, paywalls, or accounts required to access its productivity tools.
                </p>
              </div>
            </div>

            <div className={`faq-item glass-panel ${faqActive === 3 ? 'active' : ''}`}>
              <button className="faq-trigger" onClick={() => toggleFaq(3)}>
                <span>Can I run AeroTodo offline?</span>
                <span className="faq-chevron"><ChevronDownIcon /></span>
              </button>
              <div className="faq-content">
                <p>
                  Yes, because AeroTodo works client-side and stores details locally, you can use the task manager even without an active internet connection.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Banner Section */}
        <section className="cta-banner-section">
          <div className="cta-banner glass-panel">
            <h2 className="banner-title">Ready to elevate your workflow?</h2>
            <p className="banner-desc">
              Experience tasks with a focus on simplicity, privacy, and visuals. Free and secure forever.
            </p>
            <button className="primary-cta" onClick={onLaunchApp}>
              Launch AeroTodo Now <ArrowRightIcon />
            </button>
          </div>
        </section>

        {/* Footer */}
        <footer className="landing-footer">
          <div className="footer-brand">
            <span>⚡</span> AeroTodo
          </div>
          <div>© {new Date().getFullYear()} AeroTodo. All rights reserved. Crafted for visual excellence.</div>
          <div className="footer-links">
            <a href="#features" className="footer-link" onClick={(e) => { e.preventDefault(); scrollToSection('features'); }}>
              Features
            </a>
            <a href="#faq" className="footer-link" onClick={(e) => { e.preventDefault(); scrollToSection('faq'); }}>
              FAQ
            </a>
          </div>
        </footer>
      </div>
    </>
  );
}

export default LandingPage;
