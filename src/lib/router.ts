import { useEffect, useState } from "react";
import { SECTION_IDS, type SectionId } from "../sections/meta";

export type Route = SectionId | "hello";

const read = (): Route => {
  const h = location.hash.slice(1);
  if (h === "hello" || (SECTION_IDS as string[]).includes(h)) return h as Route;
  return "about";
};

/** Navigate to a section. Re-selecting the current one still fires, which resets the thread. */
export const go = (id: Route) => {
  if (location.hash === "#" + id) window.dispatchEvent(new HashChangeEvent("hashchange"));
  else location.hash = id;
};

/** Current route plus a counter that changes on every navigation (used to reset/animate the thread). */
export function useRoute() {
  const [state, setState] = useState({ route: read(), visit: 0 });
  useEffect(() => {
    const onChange = () => setState((s) => ({ route: read(), visit: s.visit + 1 }));
    addEventListener("hashchange", onChange);
    return () => removeEventListener("hashchange", onChange);
  }, []);
  return state;
}
