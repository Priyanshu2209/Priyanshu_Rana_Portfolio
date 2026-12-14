import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { sections } from '../data/content';

function Puff() {
  return (
    <svg className="nav-puff" viewBox="0 0 26 16" xmlns="http://www.w3.org/2000/svg" fill="#7dd3fc">
      <ellipse cx="8" cy="11" rx="7" ry="4" />
      <ellipse cx="14" cy="8" rx="6" ry="5" />
      <ellipse cx="19" cy="11" rx="6" ry="4" />
    </svg>
  );
}

function MiniCloud() {
  return (
    <svg className="mobile-puff w-6 h-4 text-sky-400 flex-shrink-0" viewBox="0 0 26 16" fill="currentColor" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <ellipse cx="8" cy="11" rx="7" ry="4" />
      <ellipse cx="14" cy="8" rx="6" ry="5" />
      <ellipse cx="19" cy="11" rx="6" ry="4" />
    </svg>
  );
}

// Theme toggle: dark storm cloud (light theme) <-> shiny cloud (rainy theme)
function ThemeToggle({ rainy, onToggle }) {
  return (
    <button
      onClick={onToggle}
      className="theme-toggle relative flex items-center justify-center w-10 h-10 rounded-full"
      aria-label={rainy ? 'Switch to clear skies' : 'Switch to rainy theme'}
      title={rainy ? 'Clear the skies' : 'Make it rain'}
    >
      {rainy ? (
        /* Shiny cloud with sun — click to go back to the light theme */
        <svg viewBox="0 0 32 32" className="w-6 h-6 theme-toggle-shine" xmlns="http://www.w3.org/2000/svg">
          <g stroke="#fbbf24" strokeWidth="2" strokeLinecap="round">
            <line x1="23" y1="4" x2="23" y2="1" />
            <line x1="29.5" y1="7" x2="31.5" y2="5" />
            <line x1="31" y1="13" x2="34" y2="13" />
          </g>
          <circle cx="23" cy="11" r="4.5" fill="#fbbf24" />
          <g fill="#f1f5f9" stroke="#cbd5e1" strokeWidth="1">
            <ellipse cx="12" cy="22" rx="8" ry="5.5" />
            <ellipse cx="18" cy="18" rx="7" ry="6" />
            <ellipse cx="23" cy="23" rx="6" ry="4.5" />
            <rect x="6" y="20.5" width="22" height="8" rx="4" />
          </g>
        </svg>
      ) : (
        /* Dark storm cloud with rain — click to turn on the rainy theme */
        <svg viewBox="0 0 32 32" className="w-6 h-6" xmlns="http://www.w3.org/2000/svg">
          <g fill="#1f2937">
            <ellipse cx="12" cy="15" rx="9" ry="6" />
            <ellipse cx="19" cy="11" rx="8" ry="7" />
            <ellipse cx="24" cy="16" rx="6.5" ry="5" />
            <rect x="5" y="14" width="24" height="8" rx="4" />
          </g>
          <g stroke="#3b82f6" strokeWidth="1.8" strokeLinecap="round">
            <line x1="12" y1="24" x2="10" y2="28" />
            <line x1="18" y1="24" x2="16" y2="28" />
            <line x1="24" y1="24" x2="22" y2="28" />
          </g>
        </svg>
      )}
    </button>
  );
}

export default function Nav({ rainy = false, onToggleTheme = () => {} }) {
  const [active, setActive] = useState('home');
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const current = sections.find((s) => {
        const el = document.getElementById(s);
        if (!el) return false;
        const r = el.getBoundingClientRect();
        return r.top <= 120 && r.bottom >= 120;
      });
      if (current) setActive(current);
    };
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const go = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    setOpen(false);
  };

  return (
    <nav className="fixed top-0 w-full bg-white/70 backdrop-blur-md z-50 border-b border-sky-100">
      <div className="max-w-content mx-auto px-6 flex justify-between items-center h-16">
        <button onClick={() => go('home')} className="font-display text-lg font-bold text-ink-900">
          Priyanshu Rana
        </button>

        <div className="flex items-center gap-4">
          {/* Desktop nav — cloud puff on hover */}
          <div className="hidden md:flex items-center gap-7">
            {sections.map((s) => (
              <button
                key={s}
                onClick={() => go(s)}
                className={`group/nav relative text-sm capitalize transition-colors py-1 ${
                  active === s ? 'text-sky-600' : 'text-ink-500 hover:text-ink-800'
                }`}
              >
                <Puff />
                {s}
                <span
                  className={`absolute left-0 -bottom-0.5 h-0.5 bg-sky-500 transition-all duration-300 ${
                    active === s ? 'w-full' : 'w-0 group-hover/nav:w-full'
                  }`}
                />
              </button>
            ))}
          </div>

          {/* Theme toggle — visible on all sizes, top right */}
          <ThemeToggle rainy={rainy} onToggle={onToggleTheme} />

          <button className="md:hidden text-ink-600" onClick={() => setOpen(!open)} aria-label="Menu">
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile menu — each item slides in with a little cloud that puffs on tap */}
      {open && (
        <div className="md:hidden bg-white/95 backdrop-blur-md border-t border-sky-100">
          <div className="px-6 py-4 space-y-1">
            {sections.map((s, i) => (
              <button
                key={s}
                onClick={() => go(s)}
                className={`mobile-item flex items-center gap-3 w-full text-left capitalize py-2.5 text-sm transition-colors ${
                  active === s ? 'text-sky-600 font-semibold' : 'text-ink-600 hover:text-sky-600'
                }`}
                style={{ animationDelay: `${i * 60}ms` }}
              >
                <MiniCloud />
                {s}
              </button>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}
