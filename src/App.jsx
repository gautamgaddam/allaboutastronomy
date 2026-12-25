import { sitePath } from './sitePath.js';
import { Component, useEffect, useRef, useState, lazy, Suspense } from 'react';
import GalaxyAtlas from './GalaxyAtlas.jsx';
const SpaceGame = lazy(() => import('./game/SpaceGame.jsx'));
class GameBoundary extends Component {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  render() {
    if (!this.state.failed) return this.props.children;
    return <main role="alert" style={{padding:'10vh 8vw',color:'white',background:'#070b18'}}>
      <h1>VOIDROIT couldn’t open</h1>
      <button onClick={() => location.reload()}>Retry</button>{' '}
      <a style={{color:'#88eaff'}} href="?graphics=compat">Use basic graphics</a>
    </main>;
  }
}

const NOVA_URL = sitePath('/game/');

const CHANNEL = 'https://www.youtube.com/@allaboutastronomy007';
const topics = [
  {
    index: '01 / DEEP SPACE',
    title: 'Worlds beyond ours',
    description: 'Step out to galaxies, planets and the strange places between them.',
    action: 'Explore deep space',
    query: 'galaxies',
    art: 'art-galaxy',
  },
  {
    index: '02 / COSMIC QUESTIONS',
    title: 'Make the mysterious clear',
    description: 'Follow big ideas—from black holes to the forces shaping the universe.',
    action: 'Follow a question',
    query: 'black holes',
    art: 'art-blackhole',
  },
  {
    index: '03 / EXPLORATION',
    title: "Go where we haven't",
    description: 'Meet the missions and instruments helping us look farther.',
    action: 'Explore missions',
    query: 'space missions',
    art: 'art-moon',
  },
  {
    index: "04 / WHAT'S NEXT",
    title: "See what's taking shape",
    description: 'Discover the science and technology changing how we explore.',
    action: 'Explore the future',
    query: 'space technology',
    art: 'art-tech',
  },
];

function ExternalLink({ href, className, children }) {
  return <a className={className} href={href} target="_blank" rel="noopener noreferrer">{children}</a>;
}

function BrandMark({ footer = false }) {
  return (
    <svg viewBox="0 0 40 40" width={footer ? 24 : 35} height={footer ? 24 : 35} fill="none" aria-hidden="true">
      <circle cx="20" cy="20" r="11" stroke="#00bfff" strokeWidth="1.3" />
      <ellipse cx="20" cy="20" rx="17" ry="6.4" stroke="#fff444" strokeWidth="1.2" transform="rotate(-27 20 20)" />
      <circle cx="31.8" cy="12.2" r="2.5" fill="#fff444" />
      {!footer && <circle cx="12.7" cy="16.9" r="1.1" fill="#fff" />}
    </svg>
  );
}

function StarField() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext('2d');
    if (!canvas || !context) return undefined;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let stars = [];
    let frame = 0;
    let width = 0;
    let height = 0;
    let animationFrame;

    const draw = (once = false) => {
      context.clearRect(0, 0, width, height);
      for (const star of stars) {
        const alpha = star.alpha * (reducedMotion ? 1 : 0.68 + 0.32 * Math.sin(frame * star.speed + star.phase));
        context.beginPath();
        context.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
        context.fillStyle = `rgba(204,228,255,${alpha})`;
        context.fill();
      }
      if (!reducedMotion && !once) {
        frame += 1;
        animationFrame = window.requestAnimationFrame(() => draw());
      }
    };

    const resize = () => {
      const bounds = canvas.getBoundingClientRect();
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      width = bounds.width;
      height = bounds.height;
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      const count = Math.min(150, Math.floor((width * height) / 6200));
      stars = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        radius: Math.random() * 1.25 + 0.25,
        alpha: Math.random() * 0.65 + 0.17,
        phase: Math.random() * Math.PI * 2,
        speed: Math.random() * 0.012 + 0.003,
      }));
      window.cancelAnimationFrame(animationFrame);
      draw(true);
      if (!reducedMotion) animationFrame = window.requestAnimationFrame(() => draw());
    };

    resize();
    window.addEventListener('resize', resize, { passive: true });
    return () => {
      window.removeEventListener('resize', resize);
      window.cancelAnimationFrame(animationFrame);
    };
  }, []);

  return <canvas className="star-canvas" ref={canvasRef} aria-hidden="true" />;
}

function usePageEffects() {
  useEffect(() => {
    const progress = document.querySelector('.progress');
    let requestId = 0;
    const updateProgress = () => {
      requestId = 0;
      const scrollableHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (progress) progress.style.width = `${scrollableHeight > 0 ? (window.scrollY / scrollableHeight) * 100 : 0}%`;
    };
    const onScroll = () => {
      if (!requestId) requestId = window.requestAnimationFrame(updateProgress);
    };
    updateProgress();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    const revealItems = document.querySelectorAll('.reveal');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion || !('IntersectionObserver' in window)) {
      revealItems.forEach((element) => element.classList.add('visible'));
    } else {
      const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      }, { threshold: 0.13 });
      revealItems.forEach((element) => observer.observe(element));
      return () => {
        observer.disconnect();
        window.removeEventListener('scroll', onScroll);
        window.removeEventListener('resize', onScroll);
        window.cancelAnimationFrame(requestId);
      };
    }

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      window.cancelAnimationFrame(requestId);
    };
  }, []);
}

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="topbar">
      <div className="wrap nav">
        <a className="brand" href="#top" aria-label="All About Astronomy home" onClick={closeMenu}>
          <span className="brand-mark"><BrandMark /></span>
          <span><span className="brand-name">ALL ABOUT ASTRONOMY</span><span className="brand-sub">SPACE · SCIENCE · TECHNOLOGY</span></span>
        </a>
        <button className="menu-toggle" type="button" aria-label={menuOpen ? 'Close navigation' : 'Open navigation'} aria-expanded={menuOpen} aria-controls="site-nav" onClick={() => setMenuOpen((open) => !open)}>
          <span /><span />
        </button>
        <nav className={`navlinks${menuOpen ? ' open' : ''}`} id="site-nav" aria-label="Main navigation">
          <a href="#explore" onClick={closeMenu}>Explore</a>
          <a href={sitePath("/universe")} onClick={closeMenu}>Galaxy map</a>
          <a href={NOVA_URL} onClick={closeMenu}>VOIDROIT</a>
          <a href="#watch" onClick={closeMenu}>Watch</a>
          <a href="#about" onClick={closeMenu}>About</a>
          <ExternalLink className="nav-cta" href={`${CHANNEL}?sub_confirmation=1`}>Subscribe</ExternalLink>
        </nav>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="hero" id="top" aria-labelledby="hero-title">
      <StarField />
      <div className="wrap hero-grid">
        <div className="hero-copy">
          <div className="eyebrow">A universe of ideas, one question at a time</div>
          <h1 id="hero-title">Look up.<br /><em>Ask more.</em></h1>
          <p className="hero-lead">Explore astronomy, space science and the technology opening new ways to see the cosmos.</p>
          <div className="hero-actions">
            <a className="button button-primary play-nova" href={NOVA_URL}>
              <svg viewBox="0 0 16 16" aria-hidden="true"><path fill="currentColor" d="M2 1v14l12-7z"/></svg>
              Play VOIDROIT
            </a>
            <ExternalLink className="button button-secondary" href={`${CHANNEL}/videos`}>Watch the channel</ExternalLink>
          </div>
          <div className="hero-note">For curious minds, everywhere</div>
        </div>
        <div className="orbit-stage" role="img" aria-label="Illustration of a blue planet surrounded by orbital paths">
          <div className="orbit-halo" /><div className="orbit orbit-three"><i className="orbit-dot pale" /></div><div className="orbit orbit-two"><i className="orbit-dot" /></div><div className="orbit"><i className="orbit-dot blue" /></div>
          <div className="planet" /><span className="cross-star a">✳</span><span className="cross-star b">✦</span><span className="cross-star c">✧</span>
          <span className="stellar-label one">Curiosity in orbit</span><span className="stellar-label two">Keep looking</span>
        </div>
      </div>
      <div className="scroll-cue" aria-hidden="true">Scroll to explore <i /></div>
    </section>
  );
}

function SubjectTicker() {
  return (
    <div className="ticker" aria-label="Channel subjects">
      <div className="wrap ticker-inner">
        {['Astronomy', 'Space science', 'Technology & the future'].map((subject) => <div className="ticker-item" key={subject}><span className="ticker-mark" />{subject}</div>)}
      </div>
    </div>
  );
}

function Explore() {
  return (
    <section className="section explore" id="explore" aria-labelledby="explore-title">
      <div className="wrap">
        <div className="explore-head reveal">
          <div><div className="eyebrow">Choose your next rabbit hole</div><h2 className="section-title" id="explore-title">Where will curiosity<br />take you?</h2></div>
          <p className="section-intro">Start with a subject. Follow the question wherever it leads.</p>
        </div>
        <div className="topic-grid">
          {topics.map((topic) => (
            <ExternalLink className="topic-card reveal" href={`${CHANNEL}/search?query=${encodeURIComponent(topic.query)}`} key={topic.index}>
              <span className="topic-index">{topic.index}</span><div className={`topic-art ${topic.art}`} aria-hidden="true" />
              <h3>{topic.title}</h3><p>{topic.description}</p><span className="topic-link">{topic.action}</span>
            </ExternalLink>
          ))}
        </div>
      </div>
    </section>
  );
}

function WatchSection() {
  return (
    <section className="section feature" id="watch" aria-labelledby="watch-title">
      <div className="wrap feature-grid">
        <div className="feature-visual reveal" role="img" aria-label="A blue planet and orbit, illustrating the channel's universe of stories">
          <span className="feature-stamp">ALL ABOUT ASTRONOMY / VIDEO LIBRARY</span><div className="feature-world" /><div className="feature-orbit" />
          <div className="feature-caption"><span>Space · science · technology</span><b>01 — ∞</b></div>
        </div>
        <div className="feature-copy reveal">
          <div className="eyebrow">The next discovery is yours</div><h2 className="section-title" id="watch-title">A universe<br />of stories.</h2>
          <p className="section-intro">From the biggest questions in astronomy to the latest frontiers in space and technology, there’s always another idea worth exploring.</p>
          <div className="feature-meta"><span><i />Explore at your own pace</span><span>On YouTube</span></div>
          <div className="feature-actions">
            <ExternalLink className="button button-primary" href={`${CHANNEL}/videos`}>Browse all videos</ExternalLink>
            <ExternalLink className="button button-secondary" href={`${CHANNEL}/shorts`}>Discover Shorts</ExternalLink>
          </div>
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section className="section about" id="about" aria-labelledby="about-title">
      <div className="wrap about-layout">
        <div className="reveal"><div className="eyebrow">About the channel</div><h2 className="section-title" id="about-title">Wonder is a good place to start.</h2></div>
        <div className="about-copy reveal"><p><strong>All About Astronomy</strong> is for people who look up and want to know more. Explore stories across space, science and technology—told to make the extraordinary easier to follow.</p><p>Bring a question. Leave with a wider view of the universe.</p><div className="about-bottom">Stay curious. Keep exploring.</div></div>
      </div>
    </section>
  );
}

function FinalCallToAction() {
  return (
    <section className="final-cta" aria-labelledby="cta-title">
      <div className="wrap"><div className="cta-box reveal"><div className="cta-content">
        <div className="eyebrow">Your next cosmic question awaits</div><h2 id="cta-title">The universe has<br /><em>more to show you.</em></h2>
        <p>Find your next story on All About Astronomy, then come back ready to ask an even bigger question.</p>
        <div className="hero-actions"><a className="button button-primary" href={sitePath("/universe")}>Explore the galaxy map</a><ExternalLink className="button button-secondary" href={`${CHANNEL}?sub_confirmation=1`}>Subscribe on YouTube</ExternalLink></div>
      </div></div></div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="footer"><div className="wrap footer-inner">
      <a className="footer-brand" href="#top"><BrandMark footer />ALL ABOUT ASTRONOMY</a><div>Space · Science · Technology</div>
      <div className="footer-links"><ExternalLink href={`${CHANNEL}/videos`}>YouTube</ExternalLink><ExternalLink href={`${CHANNEL}?sub_confirmation=1`}>Subscribe</ExternalLink></div>
      <div>© {new Date().getFullYear()}</div>
    </div></footer>
  );
}

export default function App() {
  const isAtlas = window.location.pathname.startsWith(sitePath('/universe'));
  usePageEffects();

  if (window.location.pathname.startsWith(sitePath('/game'))) return <GameBoundary><Suspense fallback={<div role="status" style={{padding:'2rem'}}>Launching VOIDROIT…</div>}><SpaceGame /></Suspense></GameBoundary>;
  if (isAtlas) return <GalaxyAtlas />;

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <div className="progress" aria-hidden="true" /><div className="grain" aria-hidden="true" />
      <Header />
      <main id="main"><Hero /><SubjectTicker /><Explore /><WatchSection /><About /><FinalCallToAction /></main>
      <Footer />
    </>
  );
}
