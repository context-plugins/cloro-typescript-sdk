import { buildAuthSchemes, type AuthSchemes } from "./auth-schemes.js";
import type { ClientOptions } from "./client-options.js";
import { buildCoreClientOptions } from "./core/client-options.js";
import { RawClient } from "./core/raw-client.js";
import * as host from "./core/runtime-environment.js";
import * as s from "./core/validation/index.js";
import { Async } from "./resources/async.js";
import { Countries } from "./resources/countries.js";
import { CreditsApi } from "./resources/credits-api.js";
import { Monitor } from "./resources/monitor.js";
import { States } from "./resources/states.js";
import { buildServers, type Servers } from "./servers.js";

/**
 * Operations tagged Async from cloro's published OpenAPI definition
 * (https://cloro.dev/docs/api-reference/openapi.json, re-fetched 2026-12-02 after
 * cloro-dev/docs#248). Servers are those of the published definition., Operations tagged Countries
 * from cloro's published OpenAPI definition (https://cloro.dev/docs/api-reference/openapi.json,
 * re-fetched 2026-12-02 after cloro-dev/docs#248). Servers are those of the published definition.,
 * Operations tagged Credits from cloro's published OpenAPI definition
 * (https://cloro.dev/docs/api-reference/openapi.json, re-fetched 2026-12-02 after
 * cloro-dev/docs#248). Servers are those of the published definition., Operations tagged Monitor
 * from cloro's published OpenAPI definition (https://cloro.dev/docs/api-reference/openapi.json,
 * re-fetched 2026-12-02 after cloro-dev/docs#248). Servers are those of the published definition.,
 * Operations tagged States from cloro's published OpenAPI definition
 * (https://cloro.dev/docs/api-reference/openapi.json, re-fetched 2026-12-02 after
 * cloro-dev/docs#248). Servers are those of the published definition.
 */
export class CloroDevClient {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;
  #async?: Async;
  #countries?: Countries;
  #creditsApi?: CreditsApi;
  #monitor?: Monitor;
  #states?: States;

  constructor(options: ClientOptions = {}) {
    this.#rawClient = new RawClient({
      ...buildCoreClientOptions(options, "CLORO_DEV_LOG"),
      defaultHeaders: [
        { name: "User-Agent", value: "CloroDevClient/1.0.0 TypeScript", schema: s.string() },
        { name: "X-APIMatic-Lang", value: "TypeScript", schema: s.string() },
        { name: "X-APIMatic-Package-Version", value: "1.0.0", schema: s.string() },
        { name: "X-APIMatic-Gen-Version", value: "4.0.0", schema: s.string() },
        { name: "X-APIMatic-OS", value: host.operatingSystem(), schema: s.optional(s.string()) },
        { name: "X-APIMatic-Runtime", value: host.runtimeDescription(), schema: s.optional(s.string()) },
      ],
      defaultQuery: [],
      defaultPathParams: [],
    });

    this.#servers = buildServers(options);

    this.#auth = buildAuthSchemes(options);
  }

  get async(): Async {
    return (this.#async ??= new Async(this.#rawClient, this.#servers, this.#auth));
  }

  get countries(): Countries {
    return (this.#countries ??= new Countries(this.#rawClient, this.#servers, this.#auth));
  }

  get creditsApi(): CreditsApi {
    return (this.#creditsApi ??= new CreditsApi(this.#rawClient, this.#servers, this.#auth));
  }

  get monitor(): Monitor {
    return (this.#monitor ??= new Monitor(this.#rawClient, this.#servers, this.#auth));
  }

  get states(): States {
    return (this.#states ??= new States(this.#rawClient, this.#servers, this.#auth));
  }
}
