import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import * as s from "../core/validation/index.js";
import { authenticationErrorSchema, type AuthenticationError } from "../models/authentication-error.js";
import { forbiddenErrorSchema, type ForbiddenError } from "../models/forbidden-error.js";
import {
  idempotencyConflictErrorSchema,
  type IdempotencyConflictError,
} from "../models/idempotency-conflict-error.js";
import { internalErrorSchema, type InternalError } from "../models/internal-error.js";
import { modelGetCountriesSchema, type ModelGetCountries } from "../models/model-get-countries.js";
import { notFoundErrorSchema, type NotFoundError } from "../models/not-found-error.js";
import type { Servers } from "../servers.js";

export class Countries {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * getCountries
   *
   * @remarks
   * Returns a list of all supported ISO 3166-1 alpha-2 country codes. Can be filtered by model to
   * get countries available for specific AI providers.
   *
   * @returns List of supported country codes
   *
   * @throws {@link Countries.GetCountriesError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link CloroDevError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getCountries(
    request: Countries.GetCountriesRequest = {},
    options?: RequestOptions,
  ): ApiPromise<string[], Countries.GetCountriesError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/countries"),
        auth: this.#auth.bearerAuth,
        pathParams: [],
        query: [
          { name: "model", value: request.model, schema: s.optional(s.lazy(() => modelGetCountriesSchema)) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.array(s.string()) },
        errorFactory: Countries.GetCountriesError,
      },
      options,
    );
  }
}

export namespace Countries {
  export type GetCountriesRequest = {
    /** Filter countries available for a specific model. Omit to return all supported countries. */
    model?: ModelGetCountries;
  };

  export class GetCountriesError extends ApiError {
    declare readonly payload:
      | Declared<"authenticationError", AuthenticationError>
      | Declared<"internalError", InternalError>
      | Declared<"notFoundError", NotFoundError>
      | Declared<"forbiddenError", ForbiddenError>
      | Declared<"idempotencyConflictError", IdempotencyConflictError>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetCountriesError> = [
      { on: 400, kind: "authenticationError", decode: { kind: "json", schema: authenticationErrorSchema } },
      { on: 401, kind: "internalError", decode: { kind: "json", schema: internalErrorSchema } },
      { on: 404, kind: "notFoundError", decode: { kind: "json", schema: notFoundErrorSchema } },
      { on: 429, kind: "forbiddenError", decode: { kind: "json", schema: forbiddenErrorSchema } },
      {
        on: 500,
        kind: "idempotencyConflictError",
        decode: { kind: "json", schema: idempotencyConflictErrorSchema },
      },
    ];
  }
}
