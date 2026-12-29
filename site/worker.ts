/**
 * Two sites, one Worker, over the static build in out/:
 *   - cut.hermitelabs.com serves the HermiteCut pages (app/(resolve)/cut) at its
 *     root: "/" -> /cut, "/changelog" -> /cut/changelog. Shared pages (legal)
 *     pass straight through.
 *   - www.hermitelabs.com is the Hermite Labs hub. /cut and /flow move to their
 *     subdomains with a 301.
 * Any other host (workers.dev, localhost) is left alone, so /cut still works
 * there for testing.
 */
type Env = { ASSETS: { fetch(request: Request): Promise<Response> } };

const HUB_HOST = "www.hermitelabs.com";
const CUT_HOST = "cut.hermitelabs.com";
const FLOW_HOST = "flow.hermitelabs.com";

/** Hosts that only redirect. */
const ALIASES: Record<string, string> = {
  "hermitelabs.com": HUB_HOST,
  "www.cut.hermitelabs.com": CUT_HOST,
};

/** Pages from the earlier staged plan now live on the HermiteCut site. */
const OLD = /^\/(motion|subs|ai|enterprise|roadmap|docs(\/.*)?)$/;

/** What is under `prefix` ("/cut/x" -> "/x"), or null if the path isn't. */
function under(prefix: string, pathname: string): string | null {
  if (pathname === prefix) return "/";
  return pathname.startsWith(`${prefix}/`) ? pathname.slice(prefix.length) : null;
}

export default {
  fetch(request: Request, env: Env) {
    const url = new URL(request.url);
    const host = url.hostname;
    const to = (origin: string, pathname: string, status: number) => {
      const target = new URL(origin);
      target.pathname = pathname;
      target.search = url.search;
      return Response.redirect(target.toString(), status);
    };

    const alias = ALIASES[host];
    if (alias) return to(`https://${alias}`, url.pathname, 308);

    if (host === CUT_HOST) {
      if (OLD.test(url.pathname)) return to(url.origin, "/", 308);
      // Files under /cut (sounds) are served where they are.
      const rest = under("/cut", url.pathname);
      if (rest !== null && !/\.\w+$/.test(rest) && !rest.startsWith("/opengraph-image")) {
        return to(url.origin, rest, 301);
      }
      if (url.pathname === "/" || url.pathname === "/changelog") {
        url.pathname = url.pathname === "/" ? "/cut" : "/cut/changelog";
        return env.ASSETS.fetch(new Request(url, request));
      }
      return env.ASSETS.fetch(request);
    }

    if (host === HUB_HOST) {
      if (OLD.test(url.pathname)) return to(`https://${CUT_HOST}`, "/", 308);
      const cut = under("/cut", url.pathname);
      if (cut !== null && !cut.startsWith("/opengraph-image")) return to(`https://${CUT_HOST}`, cut, 301);
      const flow = under("/flow", url.pathname);
      if (flow !== null) return to(`https://${FLOW_HOST}`, flow, 301);
    }
    return env.ASSETS.fetch(request);
  },
};
