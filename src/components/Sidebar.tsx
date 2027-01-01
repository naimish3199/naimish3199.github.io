import { profile } from "../data/profile";
import { go, type Route } from "../lib/router";
import { byId, RECENTS } from "../sections/meta";
import { MailIcon, NewChatIcon, PanelIcon, PaperIcon, ProjectsIcon } from "./Icons";
import { SocialLinks } from "./SocialLinks";

interface Props {
  route: Route;
  onClose: () => void;
  onNavigate: () => void;
}

export function Sidebar({ route, onClose, onNavigate }: Props) {
  const nav = (id: Route) => {
    go(id);
    onNavigate();
  };
  return (
    <aside className="side" aria-label="Portfolio sections">
      <div className="stop">
        <button className="ib" onClick={onClose} aria-label="Close sidebar">
          <PanelIcon />
        </button>
        <span className="brand">{profile.handle}</span>
      </div>
      <nav className="nav">
        <button onClick={() => nav("hello")}>
          <NewChatIcon />
          New chat
        </button>
        <button onClick={() => nav("projects")}>
          <ProjectsIcon />
          Projects
        </button>
        <button onClick={() => nav("publications")}>
          <PaperIcon />
          Publications
        </button>
        <button onClick={() => nav("contact")}>
          <MailIcon />
          Contact
        </button>
      </nav>
      <div className="rlabel">Sections</div>
      <nav className="nav recents">
        {RECENTS.map((id) => (
          <button key={id} className={route === id ? "on" : ""} aria-current={route === id ? "page" : undefined} onClick={() => nav(id)}>
            <i className="dot" />
            <span>{byId[id].title}</span>
          </button>
        ))}
      </nav>
      <div className="who">
        <img className="av" src={profile.photo} alt="" />
        <b>
          {profile.name}
          <small>{profile.role}</small>
          <SocialLinks className="soc" />
        </b>
      </div>
    </aside>
  );
}
