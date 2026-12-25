import Theme from "./Theme";
import { sitePath } from './sitePath.js';
import Lunar from './Lunar';
import { Component, useState, lazy, Suspense } from 'react';
const Anatomy = lazy(() => import('./anatomy/Anatomy.jsx'));
const GalaxyAtlas = lazy(() => import('./GalaxyAtlas.jsx'));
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

const CHANNEL = 'https://www.youtube.com/@allaboutastronomy007';
const MAP = sitePath('/universe');

const scenes = [
  {
    id: 'saturn',
    name: 'Saturn',
    category: 'Gas giant',
    question: 'Are Saturn’s rings solid?',
    answer:
      'From a distance the rings look like smooth bands. Fly closer and you’d see countless separate pieces of ice and rock, each following its own orbit. Some are as small as dust grains, others as big as houses.',
    source: 'saturn/facts',
  },
  {
    id: 'galaxy',
    name: 'Spiral galaxy',
    category: 'Deep space',
    topic: 'Galaxies',
    question: 'Why do spiral arms glow blue?',
    answer:
      'The arms are rich in gas and dust where new stars form. The hottest young stars shine blue and burn through their fuel so quickly that they rarely travel far from their birthplace.',
    source: 'universe/galaxies/types',
  },
  {
    id: 'blackhole',
    name: 'Black hole',
    category: 'Gravity',
    topic: 'Black holes',
    question: 'If light can’t escape, what’s glowing?',
    answer:
      'The light comes from outside the event horizon. Gas swirling around the black hole heats up and shines. Gravity bends the light so strongly that part of the disk behind the black hole can appear above it.',
    source: 'universe/black-holes/anatomy',
  },
  {
    id: 'mars',
    name: 'Mars',
    category: 'Rocky planet',
    topic: 'Solar system',
    question: 'What makes Mars look red?',
    answer:
      'Much of the dust on Mars contains iron that has reacted with oxygen to form rust. Winds lift that fine dust into the atmosphere, giving even the sky a reddish tint.',
    source: 'mars/facts',
  },
  {
    id: 'nebula',
    name: 'Stellar nursery',
    category: 'Nebula',
    topic: 'Stars & nebulae',
    question: 'How does a cloud become a star?',
    answer:
      'Gravity pulls a dense pocket of cold gas and dust inward. As the material gathers, the center heats up. If it gets hot and dense enough, hydrogen nuclei fuse into helium and a star begins to shine.',
    source: 'universe/stars',
  },
];
function Icon({ name, size = 20 }) {
  const paths = {
    external: <path d="M5 19 19 5M6 5h13v13" />,
    youtube: (
      <>
        <rect x="1" y="5" width="22" height="14" rx="4" fill="currentColor" />
        <path d="M10 9v6l5-3Z" fill="#080e10" stroke="none" />
      </>
    ),
    menu: <path d="M2 8h20M2 16h20" />,
    star: (
      <path
        d="M12 0Q13 11 24 12Q13 13 12 24Q11 13 0 12Q11 11 12 0"
        fill="currentColor"
        stroke="none"
      />
    ),
  };
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {paths[name]}
    </svg>
  );
}

function External({ href, children, className }) {
  return (
    <a
      href={href}
      className={className}
      target="_blank"
      rel="noopener noreferrer"
    >
      {children}
    </a>
  );
}
function Brand() {
  return (
    <a className="brand" href="#top">
      <svg
        width="49"
        height="46"
        viewBox="0 0 50 46"
        fill="none"
        aria-hidden="true"
      >
        <circle cx="24" cy="24" r="15" stroke="currentColor" strokeWidth="2" />
        <ellipse
          cx="24"
          cy="24"
          rx="25"
          ry="6"
          transform="rotate(-32 24 24)"
          stroke="var(--gold)"
          strokeWidth="2"
        />
        <path
          d="M40 0Q41 7 48 8Q41 9 40 16Q39 9 32 8Q39 7 40 0"
          fill="var(--gold)"
        />
      </svg>
      <span>
        All About
        <br />
        Astronomy
      </span>
    </a>
  );
}
function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header
      onKeyDown={(e) => {
        if (e.key === 'Escape') setOpen(false);
      }}
      onClick={(e) => {
        if (e.target.closest('a')) setOpen(false);
      }}
    >
      <div className="wrap bar">
        <Brand />
        <Theme/>
        <button
          className="menu"
          aria-controls="links"
          aria-expanded={open}
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen(!open)}
        >
          <Icon name={open ? 'close' : 'menu'} />
        </button>
        <nav id="links" aria-label="Main" className={open ? 'open' : ''}>
          <a href="#top" aria-current="page">
            Home
          </a>
          <a href="#explore">Explore</a>
          <a href={sitePath('/anatomy/')}>Anatomy</a>
          <a href={MAP}>Galaxy Map</a>
          <a href="#about">About</a>
        </nav>
        <a className="game-launch" href={sitePath('/game/')}>
          <svg width="23" height="23" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" aria-hidden="true">
            <path d="M8 5h8c3 0 4 2 5 6l1 5c.5 3-2 4-4 2l-3-3H9l-3 3c-2 2-4.5 1-4-2l1-5c1-4 2-6 5-6Z" />
            <path d="M6 10h4m-2-2v4m7-1h.1m2.4-2h.1" />
          </svg>
          Play VOIDROIT <span>Game</span>
        </a>
        <External
          className="pill subscribe"
          href={CHANNEL + '?sub_confirmation=1'}
        >
          <Icon name="youtube" size={18} />
          Subscribe
        </External>
      </div>
    </header>
  );
}
function Landing() {
  return (
    <div className="landing" id="top">
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Header />
      <main id="main">
        <Lunar />
        <section className="wrap topics" id="explore">
          <div className="row">
            <h2>Field notes</h2>
            <External href={CHANNEL + '/videos'}>
              All videos <Icon name="external" size={16} />
            </External>
          </div>
          {scenes.map((scene, i) => (
            <details key={scene.id}>
              <summary>
                <small>
                  0{i + 1} / {scene.name}
                </small>
                {scene.question}
              </summary>
              <div>
                <p>{scene.answer}</p>
                <div className="actions">
                  <External
                    href={'https://science.nasa.gov/' + scene.source + '/'}
                  >
                    Read on NASA <Icon name="external" size={16} />
                  </External>
                  <External
                    href={
                      CHANNEL +
                      '/search?query=' +
                      encodeURIComponent(scene.topic || scene.name)
                    }
                  >
                    Related videos <Icon name="youtube" />
                  </External>
                </div>
              </div>
            </details>
          ))}
        </section>
        <section className="wrap about" id="about">
          <div>
            <div className="kicker">
              <Icon name="star" />
              About the channel
            </div>
            <h2>
              Look up. <em>Ask more.</em>
            </h2>
          </div>
          <div>
            <p>
              All About Astronomy explores the science behind what you see in
              the night sky, the missions taking us farther and the technology
              that makes it possible.
            </p>
            <div className="actions">
              <External href={CHANNEL + '/videos'}>
                Watch on YouTube <Icon name="external" size={16} />
              </External>
              <External href={CHANNEL + '/shorts'}>
                Browse Shorts <Icon name="external" size={16} />
              </External>
            </div>
          </div>
        </section>
      </main>
      <footer className="wrap row">
        <Brand />
        <small>© {new Date().getFullYear()} All About Astronomy</small>
        <a href="#top">Back to top ↑</a>
      </footer>
    </div>
  );
}
export default function App() {
  const path = window.location.pathname;
  if (path.startsWith(sitePath('/game')))
    return (
      <Suspense fallback={<div role="status">Launching VOIDROIT…</div>}>
        <GameBoundary><SpaceGame /></GameBoundary>
      </Suspense>
    );
  if (path === sitePath('/anatomy') || path === sitePath('/anatomy/'))
    return (
      <Suspense fallback={<div role="status">Loading Anatomy of the Universe…</div>}>
        <Anatomy />
      </Suspense>
    );
  if (path.startsWith(MAP))
    return (
      <Suspense fallback={<div role="status">Loading galaxy map…</div>}>
        <GalaxyAtlas />
      </Suspense>
    );
  return <Landing />;
}
