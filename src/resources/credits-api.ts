import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { creditsResponseSchema, type CreditsResponse } from "../models/credits-response.js";
import {
  idempotencyConflictErrorSchema,
  type IdempotencyConflictError,
} from "../models/idempotency-conflict-error.js";
import { internalErrorSchema, type InternalError } from "../models/internal-error.js";
import { rateLimitError1Schema, type RateLimitError1 } from "../models/rate-limit-error1.js";
import type { Servers } from "../servers.js";

export class CreditsApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * getCredits
   *
   * @remarks
   * Read your organization's current credit balance and billing cycle. Lets you observe your
   * balance programmatically — including from async-only workloads — without making a sync
   * /v1/monitor/* request just to inspect the X-Credits-Remaining header. The balance is cached and
   * can lag by up to 60 seconds. Queued async tasks are re-checked against your live balance when
   * the scheduler picks them up.
   *
   * @returns Current credit balance and billing cycle.
   *
   * @throws {@link CreditsApi.GetCreditsError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link CloroDevError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getCredits(options?: RequestOptions): ApiPromise<CreditsResponse, CreditsApi.GetCreditsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/credits"),
        auth: this.#auth.bearerAuth,
        pathParams: [],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: creditsResponseSchema },
        errorFactory: CreditsApi.GetCreditsError,
      },
      options,
    );
  }
}

export namespace CreditsApi {
  export class GetCreditsError extends ApiError {
    declare readonly payload:
      | Declared<"internalError", InternalError>
      | Declared<"rateLimitError1", RateLimitError1>
      | Declared<"idempotencyConflictError", IdempotencyConflictError>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetCreditsError> = [
      { on: 401, kind: "internalError", decode: { kind: "json", schema: internalErrorSchema } },
      { on: 429, kind: "rateLimitError1", decode: { kind: "json", schema: rateLimitError1Schema } },
      {
        on: 500,
        kind: "idempotencyConflictError",
        decode: { kind: "json", schema: idempotencyConflictErrorSchema },
      },
    ];
  }
}
