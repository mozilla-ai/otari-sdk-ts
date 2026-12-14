import { createRequire } from "node:module";

const { version } = createRequire(import.meta.url)("../package.json") as { version: string };
const USER_AGENT = `otari-ts/${version}`;

/**
 * Identify SDK requests and return redirect responses to the error mapper.
 * Following a redirect can forward the Otari-Key and request body to another origin.
 */
export function gatewayFetch(fetchApi: typeof fetch): typeof fetch {
  return (input, init) => {
    const headers = new Headers(
      init?.headers ?? (input instanceof Request ? input.headers : undefined),
    );
    if (!headers.has("User-Agent")) {
      headers.set("User-Agent", USER_AGENT);
    }
    return fetchApi(input, { ...init, headers, redirect: "manual" });
  };
}
