import { useEffect, useMemo, useRef, useState } from 'react';
import { roadmap } from './roadmap';
import { lessons } from './lessons/registry';
import Simulators from './Simulators';

const read = (key: string, fallback = '') => { try { return localStorage.getItem(key) ?? fallback; } catch { return fallback; } };
const save = (key: string, value: string) => { try { localStorage.setItem(key, value); } catch { /* storage can be disabled */ } };
const readDone = (): string[] => { try { return JSON.parse(read('sdg-completed', '[]')) as string[]; } catch { return []; } };

export default function App() {
  const [dark, setDark] = useState(read('sdg-theme', 'light') === 'dark');
  const [completed, setCompleted] = useState(readDone);
  const [query, setQuery] = useState('');
  const searchRef = useRef<HTMLInputElement>(null);
  const [mobileNav, setMobileNav] = useState(false);
  const [active, setActive] = useState<'lesson' | 'simulators'>('lesson');
  const [activeLessonId, setActiveLessonId] = useState('open-url');
  const activeLesson = lessons.find(lesson => lesson.id === activeLessonId) ?? lessons[0];
  const LessonContent = activeLesson.content;
  const done = completed.includes(activeLesson.id);
  const availableTitles = useMemo(() => new Set(lessons.map(lesson => lesson.title)), []);
  const completedCount = lessons.filter(lesson => completed.includes(lesson.id)).length;
  const activeLevel = roadmap.find(level => level.lessons.includes(activeLesson.title))?.level ?? 'Foundations';

  useEffect(() => { document.documentElement.dataset.theme = dark ? 'dark' : 'light'; save('sdg-theme', dark ? 'dark' : 'light'); }, [dark]);
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') { event.preventDefault(); searchRef.current?.focus(); }
      if (event.key === 'Escape' && document.activeElement === searchRef.current) searchRef.current?.blur();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const matches = useMemo(() => roadmap.map(level => ({
    ...level,
    lessons: level.lessons.filter(lesson => lesson.toLowerCase().includes(query.toLowerCase())),
  })).filter(level => level.lessons.length), [query]);

  const openLesson = (title: string) => {
    const lesson = lessons.find(item => item.title === title);
    if (!lesson) return;
    setActiveLessonId(lesson.id);
    setActive('lesson');
    setMobileNav(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const toggleComplete = () => {
    const next = done ? completed.filter(id => id !== activeLesson.id) : [...completed, activeLesson.id];
    setCompleted(next);
    save('sdg-completed', JSON.stringify(next));
  };

  return <div className="app-shell">
    <header className="mobile-header">
      <button className="icon-button" aria-label="Toggle roadmap" onClick={() => setMobileNav(!mobileNav)}>☰</button>
      <a className="brand" href="#top"><span className="brand-mark">S</span> Systems School</a>
      <button className="icon-button" aria-label="Toggle color theme" onClick={() => setDark(!dark)}>{dark ? '☼' : '◐'}</button>
    </header>
    <aside className={`sidebar ${mobileNav ? 'sidebar-open' : ''}`}>
      <a className="brand desktop-brand" href="#top"><span className="brand-mark">S</span><span>Systems School<small>Learn by building</small></span></a>
      <div className="sidebar-label">YOUR CLASSROOM</div>
      <label className="search-box"><span aria-hidden="true">⌕</span><input ref={searchRef} aria-label="Search lessons" placeholder="Search the roadmap" value={query} onChange={e => setQuery(e.target.value)} /><kbd>⌘ K</kbd></label>
      <nav className="roadmap" aria-label="Learning roadmap">
        {matches.map((level, i) => <details key={level.level} open={Boolean(query) || i === 0}>
          <summary><span className="level-number">0{i + 1}</span><span>{level.level}</span><span className="chevron">⌄</span></summary>
          <ul>{level.lessons.map(title => {
            const lesson = lessons.find(item => item.title === title);
            const isCurrent = lesson?.id === activeLessonId && active === 'lesson';
            return <li key={title}>{availableTitles.has(title) ? <button className={`lesson-link ${isCurrent ? 'selected' : ''}`} onClick={() => openLesson(title)}><span className="lesson-dot">{completed.includes(lesson!.id) ? '✓' : '•'}</span>{title}</button> : <span className="roadmap-item"><span className="lesson-dot muted">○</span>{title}</span>}</li>;
          })}</ul>
        </details>)}
        {matches.length === 0 && <p className="empty-search">No roadmap topics match “{query}”.</p>}
      </nav>
      <div className="sidebar-bottom">
        <div className="progress-copy"><span>Your progress</span><strong>{completedCount} / {lessons.length}</strong></div>
        <div className="progress-track"><span style={{ width: `${completedCount / lessons.length * 100}%` }} /></div>
        <button className="theme-toggle" onClick={() => setDark(!dark)}><span>{dark ? '☼' : '◐'}</span>{dark ? 'Switch to light mode' : 'Switch to dark mode'}</button>
      </div>
    </aside>
    <main id="top" className="main-content">
      <div className="topbar"><div className="breadcrumbs">Roadmap <span>/</span> {active === 'lesson' ? <>{activeLevel} <span>/</span> <b>{activeLesson.title}</b></> : <b>Interactive lab</b>}</div><div className="topbar-status"><span className="status-dot" /> Self-paced course</div></div>
      {active === 'lesson' ? <>
        <div className="lesson-heading"><div className="eyebrow"><span>LEVEL {String(activeLesson.level).padStart(2, '0')}</span><i /> {activeLevel.toUpperCase()}</div><h1>{activeLesson.pageTitle}</h1><p className="subtitle">{activeLesson.subtitle}</p>
          <div className="lesson-meta"><span>◷ {activeLesson.minutes} min read</span><span>◉ Beginner friendly</span><span>✦ 5 questions</span></div>
        </div>
        <div className="content-grid"><article className="lesson-content"><LessonContent />
          <div className="lesson-footer"><span>Level {activeLesson.level} · {activeLevel}</span><button className={`complete-button ${done ? 'is-done' : ''}`} onClick={toggleComplete}>{done ? '✓ Completed' : 'Mark lesson complete'} <span>→</span></button></div>
        </article>
          <aside className="lesson-aside"><div className="aside-card"><span className="card-kicker">ON THIS PAGE</span><a href="#simple-version">The simple version</a><a href="#technical-version">Under the hood</a><a href="#diagram">Diagram</a><a href="#trade-offs">Trade-offs</a><a href="#check-yourself">Quick check</a><a href="#practice">Practice</a></div><button className="lab-card" onClick={() => { setActive('simulators'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}><span className="lab-icon">⌘</span><span className="card-kicker">HANDS-ON LAB</span><strong>Try the simulators</strong><small>Explore load balancing, caching, and hashing</small><span className="lab-arrow">Open lab →</span></button></aside>
        </div>
      </> : <Simulators onBack={() => setActive('lesson')} />}
      <footer className="site-footer"><span>Systems School <span className="footer-dot">·</span> A little more understanding, one system at a time.</span><span>Built for curious minds</span></footer>
    </main>
  </div>;
}
