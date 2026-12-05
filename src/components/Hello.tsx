import { profile } from "../data/profile";
import { go } from "../lib/router";
import { RECENTS, byId } from "../sections/meta";

export const Hello = () => (
  <div className="hello">
    <img className="av big in" src={profile.photo} alt={profile.name} />
    <h1 className="in" style={{ animationDelay: "120ms" }}>
      Hi, I'm {profile.name}.
    </h1>
    <p className="in" style={{ animationDelay: "240ms" }}>
      AI Engineer building LLM, RAG and AI-agent products. Ask me anything below, or start with one of these.
    </p>
    <div className="chips in" style={{ animationDelay: "360ms" }}>
      {RECENTS.map((id) => (
        <button key={id} className="chip" onClick={() => go(id)}>
          {byId[id].question}
        </button>
      ))}
    </div>
  </div>
);
