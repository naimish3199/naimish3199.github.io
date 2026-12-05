import { useState, type FormEvent } from "react";
import { profile } from "../data/profile";
import { SendIcon } from "./Icons";

export function Composer({ busy, onAsk }: { busy: boolean; onAsk: (q: string) => void }) {
  const [value, setValue] = useState("");
  const submit = (e: FormEvent) => {
    e.preventDefault();
    const q = value.trim();
    if (!q) return;
    setValue("");
    onAsk(q);
  };
  return (
    <form className="comp" onSubmit={submit} autoComplete="off">
      <label className="box">
        <input
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder="Ask about my projects, papers or experience"
          aria-label="Ask a question"
        />
        <button className="ib" aria-label="Send">
          <SendIcon />
        </button>
      </label>
      <div className={`under${busy ? " busy" : ""}`}>
        {profile.openToRoles && <span className="live">Open to new roles</span>}
        <a className="hide" href={profile.resume} target="_blank" rel="noopener noreferrer">
          Resume (PDF)
        </a>
        <span className="sp">
          {profile.location}, {profile.timezone}
          <i className="spin" aria-hidden="true" />
        </span>
      </div>
      <p className="rights">
        © {new Date().getFullYear()} {profile.name}. All rights reserved.
      </p>
    </form>
  );
}
