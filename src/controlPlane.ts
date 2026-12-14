/**
 * Typed client for the gateway control-plane (management) endpoints.
 *
 * Rebuilt on the full OpenAPI-generated core in `./_client` (the same core that
 * backs the inference path). These endpoints authenticate with
 * `Authorization: Bearer <admin/master key>`, distinct from the `Otari-Key`
 * virtual key used for inference. Obtain an instance via
 * {@link OtariClient.controlPlane}.
 *
 * Each resource accessor (`keys`, `users`, `budgets`, `pricing`, `usage`)
 * exposes ergonomic aliases (`create`, `get`, `list`, `update`, `delete`, ...)
 * that delegate to the generator-derived methods. The raw generated API stays
 * reachable via the `raw` property on each resource (for example
 * `controlPlane.keys.raw.keysCreateKey(...)`), so the full generated surface
 * remains available as an escape hatch.
 */

import {
  BudgetsApi,
  Configuration,
  type InitOverrideFunction,
  KeysApi,
  PricingApi,
  UsageApi,
  UsersApi,
} from "./_client/index.js";
import {
  Deadline,
  NO_TIMEOUTS,
  type RequestOptions,
  type ResolvedTimeouts,
  resolveTimeouts,
} from "./deadline.js";
import { mapError } from "./mapError.js";
import { gatewayFetch } from "./transport.js";

/**
 * Trailing argument of every control-plane alias: the SDK's
 * {@link RequestOptions} (`signal`, `timeout`), optionally combined with other
 * `RequestInit` fields, or a generated-core `InitOverrideFunction`, which is
 * forwarded as before (the client's default `total` timeout still applies).
 */
export type ControlPlaneRequestOptions = (RequestInit & RequestOptions) | InitOverrideFunction;

/** Replace the generated `initOverrides` parameter with {@link ControlPlaneRequestOptions}. */
type AliasArgs<F> = F extends (...args: infer A) => unknown
  ? A extends [infer P, ...unknown[]]
    ? [params: P, options?: ControlPlaneRequestOptions]
    : [params?: A[0], options?: ControlPlaneRequestOptions]
  : never;

/** Async result type of a generated method. */
type Result<F> = F extends (...args: never[]) => Promise<infer R> ? R : never;

/**
 * Run a generated-core call under the `total` timer and the caller's signal,
 * mapping its `ResponseError` to a typed otari error. Mirrors the
 * inference-path `OtariClient.call` wrapper: a caller abort throws
 * `signal.reason`, the SDK timer throws a `RequestTimeoutError`, and
 * non-`ResponseError` failures (network, etc.) propagate unchanged.
 */
async function translate<T>(
  timeouts: ResolvedTimeouts,
  args: [unknown?, ControlPlaneRequestOptions?],
  fn: (args: unknown[]) => Promise<T>,
): Promise<T> {
  const [params, options] = args;
  let signal: AbortSignal | undefined;
  let timeout: RequestOptions["timeout"];
  let init: RequestInit | undefined;
  if (options && typeof options === "object") {
    const { signal: s, timeout: t, ...rest } = options;
    signal = s ?? undefined;
    timeout = t;
    init = rest;
  }
  const deadline = new Deadline(signal, resolveTimeouts(timeouts, timeout).total, "total");
  let overrides: RequestInit | InitOverrideFunction | undefined;
  if (typeof options === "function") {
    overrides = deadline.signal
      ? async (ctx) => {
          const custom = await options(ctx);
          const signals = [custom.signal, deadline.signal].filter((x): x is AbortSignal => !!x);
          return { ...custom, signal: AbortSignal.any(signals) };
        }
      : options;
  } else if (init || deadline.signal) {
    overrides = { ...init, ...(deadline.signal ? { signal: deadline.signal } : {}) };
  }
  try {
    deadline.throwIfAborted();
    // Keep the caller's arity when there is nothing to override.
    return await fn(overrides === undefined ? args.slice(0, 1) : [params, overrides]);
  } catch (error) {
    throw deadline.classify(error, "total") ?? (await mapError(error));
  } finally {
    deadline.clear();
  }
}

/** Ergonomic aliases for the API-keys management endpoints. */
export class KeysResource {
  constructor(
    readonly raw: KeysApi,
    private readonly timeouts: ResolvedTimeouts = NO_TIMEOUTS,
  ) {}

  create(...args: AliasArgs<KeysApi["keysCreateKey"]>): Promise<Result<KeysApi["keysCreateKey"]>> {
    return translate(this.timeouts, args, (rest) => this.raw.keysCreateKey(...(rest as [never])));
  }

  get(...args: AliasArgs<KeysApi["keysGetKey"]>): Promise<Result<KeysApi["keysGetKey"]>> {
    return translate(this.timeouts, args, (rest) => this.raw.keysGetKey(...(rest as [never])));
  }

  list(...args: AliasArgs<KeysApi["keysListKeys"]>): Promise<Result<KeysApi["keysListKeys"]>> {
    return translate(this.timeouts, args, (rest) => this.raw.keysListKeys(...(rest as [never])));
  }

  update(...args: AliasArgs<KeysApi["keysUpdateKey"]>): Promise<Result<KeysApi["keysUpdateKey"]>> {
    return translate(this.timeouts, args, (rest) => this.raw.keysUpdateKey(...(rest as [never])));
  }

  delete(...args: AliasArgs<KeysApi["keysDeleteKey"]>): Promise<Result<KeysApi["keysDeleteKey"]>> {
    return translate(this.timeouts, args, (rest) => this.raw.keysDeleteKey(...(rest as [never])));
  }
}

/** Ergonomic aliases for the users management endpoints. */
export class UsersResource {
  constructor(
    readonly raw: UsersApi,
    private readonly timeouts: ResolvedTimeouts = NO_TIMEOUTS,
  ) {}

  create(
    ...args: AliasArgs<UsersApi["usersCreateUser"]>
  ): Promise<Result<UsersApi["usersCreateUser"]>> {
    return translate(this.timeouts, args, (rest) => this.raw.usersCreateUser(...(rest as [never])));
  }

  get(...args: AliasArgs<UsersApi["usersGetUser"]>): Promise<Result<UsersApi["usersGetUser"]>> {
    return translate(this.timeouts, args, (rest) => this.raw.usersGetUser(...(rest as [never])));
  }

  list(
    ...args: AliasArgs<UsersApi["usersListUsers"]>
  ): Promise<Result<UsersApi["usersListUsers"]>> {
    return translate(this.timeouts, args, (rest) => this.raw.usersListUsers(...(rest as [never])));
  }

  update(
    ...args: AliasArgs<UsersApi["usersUpdateUser"]>
  ): Promise<Result<UsersApi["usersUpdateUser"]>> {
    return translate(this.timeouts, args, (rest) => this.raw.usersUpdateUser(...(rest as [never])));
  }

  delete(
    ...args: AliasArgs<UsersApi["usersDeleteUser"]>
  ): Promise<Result<UsersApi["usersDeleteUser"]>> {
    return translate(this.timeouts, args, (rest) => this.raw.usersDeleteUser(...(rest as [never])));
  }

  getUsage(
    ...args: AliasArgs<UsersApi["usersGetUserUsage"]>
  ): Promise<Result<UsersApi["usersGetUserUsage"]>> {
    return translate(this.timeouts, args, (rest) =>
      this.raw.usersGetUserUsage(...(rest as [never])),
    );
  }
}

/** Ergonomic aliases for the budgets management endpoints. */
export class BudgetsResource {
  constructor(
    readonly raw: BudgetsApi,
    private readonly timeouts: ResolvedTimeouts = NO_TIMEOUTS,
  ) {}

  create(
    ...args: AliasArgs<BudgetsApi["budgetsCreateBudget"]>
  ): Promise<Result<BudgetsApi["budgetsCreateBudget"]>> {
    return translate(this.timeouts, args, (rest) =>
      this.raw.budgetsCreateBudget(...(rest as [never])),
    );
  }

  get(
    ...args: AliasArgs<BudgetsApi["budgetsGetBudget"]>
  ): Promise<Result<BudgetsApi["budgetsGetBudget"]>> {
    return translate(this.timeouts, args, (rest) =>
      this.raw.budgetsGetBudget(...(rest as [never])),
    );
  }

  list(
    ...args: AliasArgs<BudgetsApi["budgetsListBudgets"]>
  ): Promise<Result<BudgetsApi["budgetsListBudgets"]>> {
    return translate(this.timeouts, args, (rest) =>
      this.raw.budgetsListBudgets(...(rest as [never])),
    );
  }

  update(
    ...args: AliasArgs<BudgetsApi["budgetsUpdateBudget"]>
  ): Promise<Result<BudgetsApi["budgetsUpdateBudget"]>> {
    return translate(this.timeouts, args, (rest) =>
      this.raw.budgetsUpdateBudget(...(rest as [never])),
    );
  }

  delete(
    ...args: AliasArgs<BudgetsApi["budgetsDeleteBudget"]>
  ): Promise<Result<BudgetsApi["budgetsDeleteBudget"]>> {
    return translate(this.timeouts, args, (rest) =>
      this.raw.budgetsDeleteBudget(...(rest as [never])),
    );
  }
}

/** Ergonomic aliases for the model-pricing management endpoints. */
export class PricingResource {
  constructor(
    readonly raw: PricingApi,
    private readonly timeouts: ResolvedTimeouts = NO_TIMEOUTS,
  ) {}

  list(
    ...args: AliasArgs<PricingApi["pricingListPricing"]>
  ): Promise<Result<PricingApi["pricingListPricing"]>> {
    return translate(this.timeouts, args, (rest) =>
      this.raw.pricingListPricing(...(rest as [never])),
    );
  }

  get(
    ...args: AliasArgs<PricingApi["pricingGetPricing"]>
  ): Promise<Result<PricingApi["pricingGetPricing"]>> {
    return translate(this.timeouts, args, (rest) =>
      this.raw.pricingGetPricing(...(rest as [never])),
    );
  }

  set(
    ...args: AliasArgs<PricingApi["pricingSetPricing"]>
  ): Promise<Result<PricingApi["pricingSetPricing"]>> {
    return translate(this.timeouts, args, (rest) =>
      this.raw.pricingSetPricing(...(rest as [never])),
    );
  }

  delete(
    ...args: AliasArgs<PricingApi["pricingDeletePricing"]>
  ): Promise<Result<PricingApi["pricingDeletePricing"]>> {
    return translate(this.timeouts, args, (rest) =>
      this.raw.pricingDeletePricing(...(rest as [never])),
    );
  }

  getHistory(
    ...args: AliasArgs<PricingApi["pricingGetPricingHistory"]>
  ): Promise<Result<PricingApi["pricingGetPricingHistory"]>> {
    return translate(this.timeouts, args, (rest) =>
      this.raw.pricingGetPricingHistory(...(rest as [never])),
    );
  }
}

/** Ergonomic aliases for the usage-log management endpoints. */
export class UsageResource {
  constructor(
    readonly raw: UsageApi,
    private readonly timeouts: ResolvedTimeouts = NO_TIMEOUTS,
  ) {}

  list(
    ...args: AliasArgs<UsageApi["usageListUsage"]>
  ): Promise<Result<UsageApi["usageListUsage"]>> {
    return translate(this.timeouts, args, (rest) => this.raw.usageListUsage(...(rest as [never])));
  }
}

export class ControlPlane {
  readonly keys: KeysResource;
  readonly users: UsersResource;
  readonly budgets: BudgetsResource;
  readonly pricing: PricingResource;
  readonly usage: UsageResource;

  constructor(
    baseUrl: string,
    bearerToken: string,
    fetchApi?: typeof fetch,
    timeouts: ResolvedTimeouts = NO_TIMEOUTS,
  ) {
    const config = new Configuration({
      // The generated operation paths already include the `/api/v1` prefix, so the
      // control-plane targets the gateway origin.
      basePath: baseUrl,
      headers: { Authorization: `Bearer ${bearerToken}` },
      fetchApi: gatewayFetch(fetchApi ?? globalThis.fetch),
    });
    this.keys = new KeysResource(new KeysApi(config), timeouts);
    this.users = new UsersResource(new UsersApi(config), timeouts);
    this.budgets = new BudgetsResource(new BudgetsApi(config), timeouts);
    this.pricing = new PricingResource(new PricingApi(config), timeouts);
    this.usage = new UsageResource(new UsageApi(config), timeouts);
  }
}
