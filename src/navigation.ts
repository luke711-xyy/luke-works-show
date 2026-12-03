import { projectIds, type ProjectId } from "./data/projects";
export type NavigationState = {
  page: "pond" | "works";
  selected: ProjectId;
  detail: ProjectId | null;
};
export function isProjectId(
  value: string | null | undefined,
): value is ProjectId {
  return projectIds.includes(value as ProjectId);
}
function projectFromSlug(slug: string | null): ProjectId | null {
  if (slug === "woxel") return "worldmaker";
  return isProjectId(slug) ? slug : null;
}
function projectSlug(id: ProjectId) {
  return id === "worldmaker" ? "woxel" : id;
}
export function parseLocation(path: string, search: string): NavigationState {
  let slug = "";
  try {
    slug = decodeURIComponent(path.split("/")[2] ?? "");
  } catch {}
  const detail = projectFromSlug(slug);
  const focus = projectFromSlug(new URLSearchParams(search).get("focus"));
  return {
    page: path.startsWith("/works") ? "works" : "pond",
    selected: detail ?? focus ?? "mosic",
    detail: path.startsWith("/works/") ? detail : null,
  };
}
export function navigationUrl(state: NavigationState) {
  return state.page === "pond"
    ? "/"
    : state.detail
      ? `/works/${projectSlug(state.detail)}`
      : `/works?focus=${projectSlug(state.selected)}`;
}

export function writeHistorySafely(
  browser: Pick<History, "pushState" | "replaceState">,
  state: unknown,
  url: string,
  replace = false,
) {
  try {
    browser[replace ? "replaceState" : "pushState"](state, "", url);
    return true;
  } catch {
    // History may be rate-limited (notably WebKit), unavailable or sandboxed.
    // URL persistence is optional; it must never block the visible interface.
    return false;
  }
}

export function commitNavigation(
  browser: Pick<History, "pushState" | "replaceState">,
  next: NavigationState,
  scroll: number,
  replace: boolean,
  commit: () => void,
) {
  commit();
  return writeHistorySafely(
    browser,
    {
      folio: true,
      scroll,
      selected: next.selected,
      detailEntry: Boolean(next.detail) && !replace,
    },
    navigationUrl(next),
    replace,
  );
}
