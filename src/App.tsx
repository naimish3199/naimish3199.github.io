import { useEffect, useRef, useState } from "react";
import { Composer } from "./components/Composer";
import { Hello } from "./components/Hello";
import { MoonIcon, PanelIcon, SunIcon } from "./components/Icons";
import { Sidebar } from "./components/Sidebar";
import { profile } from "./data/profile";
import { go, useRoute } from "./lib/router";
import { BODIES } from "./sections/Bodies";
import { RECENTS, byId, findSection } from "./sections/meta";

const isMobile = () => matchMedia("(max-width: 780px)").matches;

type Theme = "light" | "dark";
const currentTheme = (): Theme =>
  (document.documentElement.dataset.theme as Theme | undefined) ??
  (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");

interface Turn {
  q: string;
  id: number;
}

export default function App() {
  const { route, visit } = useRoute();
  const [closed, setClosed] = useState(isMobile);
  const [turns, setTurns] = useState<Turn[]>([]);
  const [busy, setBusy] = useState(false);
  const [theme, setTheme] = useState<Theme>(currentTheme);
  const scroller = useRef<HTMLDivElement>(null);

  // Each navigation starts a fresh thread at the top, with the "typing" spinner briefly on.
  useEffect(() => {
    setTurns([]);
    scroller.current?.scrollTo({ top: 0 });
    setBusy(true);
    const t = setTimeout(() => setBusy(false), 1000);
    return () => clearTimeout(t);
  }, [route, visit]);

  useEffect(() => {
    if (turns.length) scroller.current?.scrollTo({ top: scroller.current.scrollHeight });
  }, [turns]);

  // Tab title per section, e.g. "Education · Naimish Sharma, AI Engineer".
  useEffect(() => {
    const base = `${profile.name}, AI Engineer`;
    document.title = route === "hello" || route === "about" ? `${base} | LLMs, NLP, Generative AI` : `${byId[route].title} · ${base}`;
  }, [route]);

  const toggleTheme = () => {
    const next: Theme = theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    localStorage.setItem("theme", next);
    setTheme(next);
  };

  const ask = (q: string) => {
    setTurns((t) => [...t, { q, id: Date.now() }]);
    setBusy(true);
    setTimeout(() => setBusy(false), 600);
  };

  const section = route === "hello" ? null : byId[route];
  const Body = section ? BODIES[section.id] : null;
  const showHello = route === "hello" && turns.length === 0;

  return (
    <div className={`app${closed ? " closed" : ""}`}>
      <Sidebar route={route} onClose={() => setClosed(true)} onNavigate={() => isMobile() && setClosed(true)} />
      <div className="scrim" onClick={() => setClosed(true)} />
      <main>
        <header>
          <button className="ib open" onClick={() => setClosed(false)} aria-label="Open sidebar">
            <PanelIcon />
          </button>
          <div className="crumb">
            <b>{profile.handle}</b> <span>/ {section ? section.title : "New chat"}</span>
          </div>
          <button className="ib theme" onClick={toggleTheme} aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}>
            {theme === "dark" ? <SunIcon /> : <MoonIcon />}
          </button>
        </header>

        <div className="scrollr" ref={scroller}>
          <div className={`thread${showHello ? " full" : ""}`} key={`${route}-${visit}`}>
            {showHello && <Hello />}
            {section && Body && (
              <>
                {/* Main page heading for search engines and screen readers; the chat bubble is the visible title. */}
                <h1 className="sr-only">
                  {profile.name}, AI Engineer (LLMs, NLP, Generative AI): {section.title}
                </h1>
                <div className="q in">{section.question}</div>
                <Body />
              </>
            )}
            {turns.map((t) => (
              <Answer key={t.id} q={t.q} />
            ))}
          </div>
        </div>

        <Composer busy={busy} onAsk={ask} />
      </main>
    </div>
  );
}

/** Reply to a typed question: match it to a section by keywords, or list the topics. */
function Answer({ q }: { q: string }) {
  const hit = findSection(q);
  return (
    <>
      <div className="q in">{q}</div>
      <div className="blk in" style={{ animationDelay: "160ms" }}>
        {hit ? (
          <>
            <p>{hit.gist}</p>
            <p>
              <button className="btn" onClick={() => go(hit.id)}>
                Open "{hit.title}"
              </button>
            </p>
          </>
        ) : (
          <>
            <p>I don't have a ready answer for that one. These are the topics I can cover:</p>
            <div className="row">
              {RECENTS.map((id) => (
                <button key={id} className="btn" onClick={() => go(id)}>
                  {byId[id].title}
                </button>
              ))}
            </div>
          </>
        )}
      </div>
    </>
  );
}
