import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  aiModeMonitorResponseInternalSchema,
  type AiModeMonitorResponse,
} from "../models/ai-mode-monitor-response.js";
import {
  bingAiModeMonitorRequestInternalSchema,
  type BingAiModeMonitorRequest,
} from "../models/bing-ai-mode-monitor-request.js";
import {
  bingAiModeMonitorResponseInternalSchema,
  type BingAiModeMonitorResponse,
} from "../models/bing-ai-mode-monitor-response.js";
import { bingMonitorRequestInternalSchema, type BingMonitorRequest } from "../models/bing-monitor-request.js";
import {
  bingMonitorResponseInternalSchema,
  type BingMonitorResponse,
} from "../models/bing-monitor-response.js";
import { canceledErrorSchema, type CanceledError } from "../models/canceled-error.js";
import {
  chatGptMonitorRequestInternalSchema,
  type ChatGptMonitorRequest,
} from "../models/chat-gpt-monitor-request.js";
import {
  chatGptMonitorResponseInternalSchema,
  type ChatGptMonitorResponse,
} from "../models/chat-gpt-monitor-response.js";
import { concurrentLimitErrorSchema, type ConcurrentLimitError } from "../models/concurrent-limit-error.js";
import { forbiddenErrorSchema, type ForbiddenError } from "../models/forbidden-error.js";
import {
  geminiMonitorRequestInternalSchema,
  type GeminiMonitorRequest,
} from "../models/gemini-monitor-request.js";
import {
  geminiMonitorResponseInternalSchema,
  type GeminiMonitorResponse,
} from "../models/gemini-monitor-response.js";
import {
  googleMonitorResponseInternalSchema,
  type GoogleMonitorResponse,
} from "../models/google-monitor-response.js";
import {
  googleNewsMonitorResponseInternalSchema,
  type GoogleNewsMonitorResponse,
} from "../models/google-news-monitor-response.js";
import {
  googleProductRequestInternalSchema,
  type GoogleProductRequest,
} from "../models/google-product-request.js";
import {
  googleProductResponseInternalSchema,
  type GoogleProductResponse,
} from "../models/google-product-response.js";
import {
  idempotencyConflictErrorSchema,
  type IdempotencyConflictError,
} from "../models/idempotency-conflict-error.js";
import { internalErrorSchema, type InternalError } from "../models/internal-error.js";
import {
  metaAiMonitorRequestInternalSchema,
  type MetaAiMonitorRequest,
} from "../models/meta-ai-monitor-request.js";
import {
  metaAiMonitorResponseInternalSchema,
  type MetaAiMonitorResponse,
} from "../models/meta-ai-monitor-response.js";
import { notFoundErrorSchema, type NotFoundError } from "../models/not-found-error.js";
import { rateLimitErrorSchema, type RateLimitError } from "../models/rate-limit-error.js";
import { rateLimitError1Schema, type RateLimitError1 } from "../models/rate-limit-error1.js";
import {
  v1MonitorAimodeRequestInternalSchema,
  type V1MonitorAimodeRequest,
} from "../models/v1-monitor-aimode-request.js";
import {
  v1MonitorGoogleGotoRequestInternalSchema,
  type V1MonitorGoogleGotoRequest,
} from "../models/v1-monitor-google-goto-request.js";
import {
  v1MonitorGoogleNewsRequestInternalSchema,
  type V1MonitorGoogleNewsRequest,
} from "../models/v1-monitor-google-news-request.js";
import {
  v1MonitorGoogleRequestInternalSchema,
  type V1MonitorGoogleRequest,
} from "../models/v1-monitor-google-request.js";
import { validationErrorSchema, type ValidationError } from "../models/validation-error.js";
import { webhookInternalSchema, type Webhook } from "../models/webhook.js";
import type { Servers } from "../servers.js";

export class Monitor {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * getGoogleProduct
   *
   * @remarks
   * Return the product panel that a Google Search or Google AI Mode product opens: merchant offers,
   * description, specifications, reviews, images and related products. Send the
   * `productResultToken` from a Google Search `result.shoppingCards` card or
   * `result.aioverview.inlineProducts` entry, or from a Google AI Mode `result.shoppingCards` or
   * `result.inlineProducts` entry.
   *
   * Costs 1 credit, plus the 2-credit sync surcharge, and only when the request succeeds. A token
   * expires five minutes after the scrape that issued it. If you send the request async, set a high
   * `priority`, so that the token does not expire in the queue.
   *
   * @returns The product panel for the token
   *
   * @throws {@link Monitor.GetGoogleProductError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link CloroDevError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getGoogleProduct(
    request: Monitor.GetGoogleProductRequest,
    options?: RequestOptions,
  ): ApiPromise<GoogleProductResponse, Monitor.GetGoogleProductError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/v1/monitor/google/product"),
        auth: this.#auth.bearerAuth,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: googleProductRequestInternalSchema },
      },
      {
        success: { kind: "json", schema: googleProductResponseInternalSchema },
        errorFactory: Monitor.GetGoogleProductError,
      },
      options,
    );
  }

  /**
   * monitorAiMode
   *
   * @remarks
   * Extract structured data from AI Mode about your brand, products, or any topic across various
   * regions
   *
   * @returns successful AI Mode monitoring response
   *
   * @throws {@link Monitor.MonitorAiModeError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link CloroDevError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  monitorAiMode(
    request: Monitor.MonitorAiModeRequest,
    options?: RequestOptions,
  ): ApiPromise<AiModeMonitorResponse, Monitor.MonitorAiModeError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/v1/monitor/aimode"),
        auth: this.#auth.bearerAuth,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: v1MonitorAimodeRequestInternalSchema },
      },
      {
        success: { kind: "json", schema: aiModeMonitorResponseInternalSchema },
        errorFactory: Monitor.MonitorAiModeError,
      },
      options,
    );
  }

  /**
   * monitorBing
   *
   * @remarks
   * Extract the organic results, the ads and the AI Overview (Bing's AI summary) from a Bing
   * results page (bing.com/search), in the country you select. This is not Bing AI Mode: for the AI
   * answer page at bing.com/copilotsearch, use `POST /v1/monitor/bing/aimode`.
   *
   * @returns successful Bing Search monitoring response
   *
   * @throws {@link Monitor.MonitorBingError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link CloroDevError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  monitorBing(
    request: Monitor.MonitorBingRequest,
    options?: RequestOptions,
  ): ApiPromise<BingMonitorResponse, Monitor.MonitorBingError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/v1/monitor/bing"),
        auth: this.#auth.bearerAuth,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: bingMonitorRequestInternalSchema },
      },
      {
        success: { kind: "json", schema: bingMonitorResponseInternalSchema },
        errorFactory: Monitor.MonitorBingError,
      },
      options,
    );
  }

  /**
   * monitorBingAiMode
   *
   * @remarks
   * Extract the answer, sources, citation pills, places and ads from Bing AI Mode
   * (bing.com/copilotsearch) for a prompt, in the country you select.
   *
   * @returns successful Bing AI Mode monitoring response
   *
   * @throws {@link Monitor.MonitorBingAiModeError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link CloroDevError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  monitorBingAiMode(
    request: Monitor.MonitorBingAiModeRequest,
    options?: RequestOptions,
  ): ApiPromise<BingAiModeMonitorResponse, Monitor.MonitorBingAiModeError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/v1/monitor/bing/aimode"),
        auth: this.#auth.bearerAuth,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: bingAiModeMonitorRequestInternalSchema },
      },
      {
        success: { kind: "json", schema: bingAiModeMonitorResponseInternalSchema },
        errorFactory: Monitor.MonitorBingAiModeError,
      },
      options,
    );
  }

  /**
   * monitorChatgpt
   *
   * @remarks
   * Extract structured data from ChatGPT — answer text, cited sources, shopping cards, brand
   * entities, and ads — for any prompt across supported regions
   *
   * @returns successful ChatGPT monitoring response
   *
   * @throws {@link Monitor.MonitorChatgptError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link CloroDevError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  monitorChatgpt(
    request: Monitor.MonitorChatgptRequest,
    options?: RequestOptions,
  ): ApiPromise<ChatGptMonitorResponse, Monitor.MonitorChatgptError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/v1/monitor/chatgpt"),
        auth: this.#auth.bearerAuth,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: chatGptMonitorRequestInternalSchema },
      },
      {
        success: { kind: "json", schema: chatGptMonitorResponseInternalSchema },
        errorFactory: Monitor.MonitorChatgptError,
      },
      options,
    );
  }

  /**
   * monitorGemini
   *
   * @remarks
   * Extract structured data from Google Gemini — generated answer text and cited sources for any
   * prompt, with Markdown and HTML export formats
   *
   * @returns successful Gemini monitoring response
   *
   * @throws {@link Monitor.MonitorGeminiError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link CloroDevError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  monitorGemini(
    request: Monitor.MonitorGeminiRequest,
    options?: RequestOptions,
  ): ApiPromise<GeminiMonitorResponse, Monitor.MonitorGeminiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/v1/monitor/gemini"),
        auth: this.#auth.bearerAuth,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: geminiMonitorRequestInternalSchema },
      },
      {
        success: { kind: "json", schema: geminiMonitorResponseInternalSchema },
        errorFactory: Monitor.MonitorGeminiError,
      },
      options,
    );
  }

  /**
   * monitorGoogle
   *
   * @remarks
   * Extract structured data from Google Search including organic results, People Also Ask, related
   * searches, and optional AI Overview
   *
   * @returns successful Google monitoring response
   *
   * @throws {@link Monitor.MonitorGoogleError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link CloroDevError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  monitorGoogle(
    request: Monitor.MonitorGoogleRequest,
    options?: RequestOptions,
  ): ApiPromise<GoogleMonitorResponse, Monitor.MonitorGoogleError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/v1/monitor/google"),
        auth: this.#auth.bearerAuth,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: v1MonitorGoogleRequestInternalSchema },
      },
      {
        success: { kind: "json", schema: googleMonitorResponseInternalSchema },
        errorFactory: Monitor.MonitorGoogleError,
      },
      options,
    );
  }

  /**
   * monitorGoogleNews
   *
   * @remarks
   * Extract structured news articles from Google News including titles, links, snippets, sources,
   * dates, and thumbnails
   *
   * @returns successful Google News monitoring response
   *
   * @throws {@link Monitor.MonitorGoogleNewsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link CloroDevError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  monitorGoogleNews(
    request: Monitor.MonitorGoogleNewsRequest,
    options?: RequestOptions,
  ): ApiPromise<GoogleNewsMonitorResponse, Monitor.MonitorGoogleNewsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/v1/monitor/google/news"),
        auth: this.#auth.bearerAuth,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: v1MonitorGoogleNewsRequestInternalSchema },
      },
      {
        success: { kind: "json", schema: googleNewsMonitorResponseInternalSchema },
        errorFactory: Monitor.MonitorGoogleNewsError,
      },
      options,
    );
  }

  /**
   * monitorMetaAi
   *
   * @remarks
   * Extract the answer, sources and citation pills from Meta AI (meta.ai, logged out) for a prompt,
   * in the country you select.
   *
   * @returns successful Meta AI monitoring response
   *
   * @throws {@link Monitor.MonitorMetaAiError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link CloroDevError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  monitorMetaAi(
    request: Monitor.MonitorMetaAiRequest,
    options?: RequestOptions,
  ): ApiPromise<MetaAiMonitorResponse, Monitor.MonitorMetaAiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/v1/monitor/meta-ai"),
        auth: this.#auth.bearerAuth,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: metaAiMonitorRequestInternalSchema },
      },
      {
        success: { kind: "json", schema: metaAiMonitorResponseInternalSchema },
        errorFactory: Monitor.MonitorMetaAiError,
      },
      options,
    );
  }

  /**
   * resolveGoogleGoto
   *
   * @remarks
   * Resolve one Google redirect link to its destination URL. Send the `redirectLink` that ships
   * beside a link on a [Google Search](/api-reference/endpoint/monitor-google), [Google
   * News](/api-reference/endpoint/monitor-google-news), or [AI
   * Mode](/api-reference/endpoint/monitor-aimode) response, and the response gives you the URL it
   * points to.
   *
   * Costs 0 credits for paying customers (an active subscription or bought credits), with no sync
   * surcharge. Each request resolves one link. If the link does not resolve, the call returns
   * `502`, and you can retry it later.
   *
   * @returns The destination the redirect link points to
   *
   * @throws {@link Monitor.ResolveGoogleGotoError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link CloroDevError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  resolveGoogleGoto(
    request: Monitor.ResolveGoogleGotoRequest,
    options?: RequestOptions,
  ): ApiPromise<Webhook, Monitor.ResolveGoogleGotoError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/v1/monitor/google/goto"),
        auth: this.#auth.bearerAuth,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: v1MonitorGoogleGotoRequestInternalSchema },
      },
      {
        success: { kind: "json", schema: webhookInternalSchema },
        errorFactory: Monitor.ResolveGoogleGotoError,
      },
      options,
    );
  }
}

export namespace Monitor {
  export type GetGoogleProductRequest = {
    /** The token from a Google Search shopping card */
    body: GoogleProductRequest;
  };

  export class GetGoogleProductError extends ApiError {
    declare readonly payload:
      | Declared<"rateLimitError", RateLimitError>
      | Declared<"forbiddenError", ForbiddenError>
      | Declared<"internalError", InternalError>
      | Declared<"validationError", ValidationError>
      | Declared<"validationError2", ValidationError>
      | Declared<"concurrentLimitError", ConcurrentLimitError>
      | Declared<"canceledError", CanceledError>
      | Declared<"idempotencyConflictError", IdempotencyConflictError>
      | Declared<"notFoundError", NotFoundError>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetGoogleProductError> = [
      { on: 400, kind: "rateLimitError", decode: { kind: "json", schema: rateLimitErrorSchema } },
      { on: 401, kind: "forbiddenError", decode: { kind: "json", schema: forbiddenErrorSchema } },
      { on: 403, kind: "internalError", decode: { kind: "json", schema: internalErrorSchema } },
      { on: 404, kind: "validationError", decode: { kind: "json", schema: validationErrorSchema } },
      { on: 410, kind: "validationError2", decode: { kind: "json", schema: validationErrorSchema } },
      { on: 429, kind: "concurrentLimitError", decode: { kind: "json", schema: concurrentLimitErrorSchema } },
      { on: 499, kind: "canceledError", decode: { kind: "json", schema: canceledErrorSchema } },
      {
        on: 500,
        kind: "idempotencyConflictError",
        decode: { kind: "json", schema: idempotencyConflictErrorSchema },
      },
      { on: 502, kind: "notFoundError", decode: { kind: "json", schema: notFoundErrorSchema } },
    ];
  }

  export type MonitorAiModeRequest = {
    /** Request parameters for monitoring AI Mode responses */
    body: V1MonitorAimodeRequest;
  };

  export class MonitorAiModeError extends ApiError {
    declare readonly payload:
      | Declared<"rateLimitError", RateLimitError>
      | Declared<"forbiddenError", ForbiddenError>
      | Declared<"internalError", InternalError>
      | Declared<"concurrentLimitError", ConcurrentLimitError>
      | Declared<"canceledError", CanceledError>
      | Declared<"idempotencyConflictError", IdempotencyConflictError>
      | Undeclared;

    static readonly errors: ErrorDecoders<MonitorAiModeError> = [
      { on: 400, kind: "rateLimitError", decode: { kind: "json", schema: rateLimitErrorSchema } },
      { on: 401, kind: "forbiddenError", decode: { kind: "json", schema: forbiddenErrorSchema } },
      { on: 403, kind: "internalError", decode: { kind: "json", schema: internalErrorSchema } },
      { on: 429, kind: "concurrentLimitError", decode: { kind: "json", schema: concurrentLimitErrorSchema } },
      { on: 499, kind: "canceledError", decode: { kind: "json", schema: canceledErrorSchema } },
      {
        on: 500,
        kind: "idempotencyConflictError",
        decode: { kind: "json", schema: idempotencyConflictErrorSchema },
      },
    ];
  }

  export type MonitorBingRequest = {
    /** Request parameters for monitoring Bing search results */
    body: BingMonitorRequest;
  };

  export class MonitorBingError extends ApiError {
    declare readonly payload:
      | Declared<"rateLimitError", RateLimitError>
      | Declared<"forbiddenError", ForbiddenError>
      | Declared<"internalError", InternalError>
      | Declared<"concurrentLimitError", ConcurrentLimitError>
      | Declared<"canceledError", CanceledError>
      | Declared<"idempotencyConflictError", IdempotencyConflictError>
      | Undeclared;

    static readonly errors: ErrorDecoders<MonitorBingError> = [
      { on: 400, kind: "rateLimitError", decode: { kind: "json", schema: rateLimitErrorSchema } },
      { on: 401, kind: "forbiddenError", decode: { kind: "json", schema: forbiddenErrorSchema } },
      { on: 403, kind: "internalError", decode: { kind: "json", schema: internalErrorSchema } },
      { on: 429, kind: "concurrentLimitError", decode: { kind: "json", schema: concurrentLimitErrorSchema } },
      { on: 499, kind: "canceledError", decode: { kind: "json", schema: canceledErrorSchema } },
      {
        on: 500,
        kind: "idempotencyConflictError",
        decode: { kind: "json", schema: idempotencyConflictErrorSchema },
      },
    ];
  }

  export type MonitorBingAiModeRequest = {
    /** Request parameters for monitoring Bing AI Mode responses */
    body: BingAiModeMonitorRequest;
  };

  export class MonitorBingAiModeError extends ApiError {
    declare readonly payload:
      | Declared<"rateLimitError", RateLimitError>
      | Declared<"forbiddenError", ForbiddenError>
      | Declared<"internalError", InternalError>
      | Declared<"concurrentLimitError", ConcurrentLimitError>
      | Declared<"canceledError", CanceledError>
      | Declared<"idempotencyConflictError", IdempotencyConflictError>
      | Undeclared;

    static readonly errors: ErrorDecoders<MonitorBingAiModeError> = [
      { on: 400, kind: "rateLimitError", decode: { kind: "json", schema: rateLimitErrorSchema } },
      { on: 401, kind: "forbiddenError", decode: { kind: "json", schema: forbiddenErrorSchema } },
      { on: 403, kind: "internalError", decode: { kind: "json", schema: internalErrorSchema } },
      { on: 429, kind: "concurrentLimitError", decode: { kind: "json", schema: concurrentLimitErrorSchema } },
      { on: 499, kind: "canceledError", decode: { kind: "json", schema: canceledErrorSchema } },
      {
        on: 500,
        kind: "idempotencyConflictError",
        decode: { kind: "json", schema: idempotencyConflictErrorSchema },
      },
    ];
  }

  export type MonitorChatgptRequest = {
    /** Request parameters for monitoring ChatGPT responses */
    body: ChatGptMonitorRequest;
  };

  export class MonitorChatgptError extends ApiError {
    declare readonly payload:
      | Declared<"rateLimitError", RateLimitError>
      | Declared<"forbiddenError", ForbiddenError>
      | Declared<"internalError", InternalError>
      | Declared<"concurrentLimitError", ConcurrentLimitError>
      | Declared<"canceledError", CanceledError>
      | Declared<"idempotencyConflictError", IdempotencyConflictError>
      | Undeclared;

    static readonly errors: ErrorDecoders<MonitorChatgptError> = [
      { on: 400, kind: "rateLimitError", decode: { kind: "json", schema: rateLimitErrorSchema } },
      { on: 401, kind: "forbiddenError", decode: { kind: "json", schema: forbiddenErrorSchema } },
      { on: 403, kind: "internalError", decode: { kind: "json", schema: internalErrorSchema } },
      { on: 429, kind: "concurrentLimitError", decode: { kind: "json", schema: concurrentLimitErrorSchema } },
      { on: 499, kind: "canceledError", decode: { kind: "json", schema: canceledErrorSchema } },
      {
        on: 500,
        kind: "idempotencyConflictError",
        decode: { kind: "json", schema: idempotencyConflictErrorSchema },
      },
    ];
  }

  export type MonitorGeminiRequest = {
    /** Request parameters for monitoring Gemini responses */
    body: GeminiMonitorRequest;
  };

  export class MonitorGeminiError extends ApiError {
    declare readonly payload:
      | Declared<"rateLimitError", RateLimitError>
      | Declared<"forbiddenError", ForbiddenError>
      | Declared<"internalError", InternalError>
      | Declared<"concurrentLimitError", ConcurrentLimitError>
      | Declared<"canceledError", CanceledError>
      | Declared<"idempotencyConflictError", IdempotencyConflictError>
      | Undeclared;

    static readonly errors: ErrorDecoders<MonitorGeminiError> = [
      { on: 400, kind: "rateLimitError", decode: { kind: "json", schema: rateLimitErrorSchema } },
      { on: 401, kind: "forbiddenError", decode: { kind: "json", schema: forbiddenErrorSchema } },
      { on: 403, kind: "internalError", decode: { kind: "json", schema: internalErrorSchema } },
      { on: 429, kind: "concurrentLimitError", decode: { kind: "json", schema: concurrentLimitErrorSchema } },
      { on: 499, kind: "canceledError", decode: { kind: "json", schema: canceledErrorSchema } },
      {
        on: 500,
        kind: "idempotencyConflictError",
        decode: { kind: "json", schema: idempotencyConflictErrorSchema },
      },
    ];
  }

  export type MonitorGoogleRequest = {
    /** Request parameters for monitoring Google search results */
    body: V1MonitorGoogleRequest;
  };

  export class MonitorGoogleError extends ApiError {
    declare readonly payload:
      | Declared<"rateLimitError", RateLimitError>
      | Declared<"forbiddenError", ForbiddenError>
      | Declared<"internalError", InternalError>
      | Declared<"concurrentLimitError", ConcurrentLimitError>
      | Declared<"canceledError", CanceledError>
      | Declared<"idempotencyConflictError", IdempotencyConflictError>
      | Undeclared;

    static readonly errors: ErrorDecoders<MonitorGoogleError> = [
      { on: 400, kind: "rateLimitError", decode: { kind: "json", schema: rateLimitErrorSchema } },
      { on: 401, kind: "forbiddenError", decode: { kind: "json", schema: forbiddenErrorSchema } },
      { on: 403, kind: "internalError", decode: { kind: "json", schema: internalErrorSchema } },
      { on: 429, kind: "concurrentLimitError", decode: { kind: "json", schema: concurrentLimitErrorSchema } },
      { on: 499, kind: "canceledError", decode: { kind: "json", schema: canceledErrorSchema } },
      {
        on: 500,
        kind: "idempotencyConflictError",
        decode: { kind: "json", schema: idempotencyConflictErrorSchema },
      },
    ];
  }

  export type MonitorGoogleNewsRequest = {
    /** Request parameters for monitoring Google News results */
    body: V1MonitorGoogleNewsRequest;
  };

  export class MonitorGoogleNewsError extends ApiError {
    declare readonly payload:
      | Declared<"rateLimitError", RateLimitError>
      | Declared<"forbiddenError", ForbiddenError>
      | Declared<"internalError", InternalError>
      | Declared<"concurrentLimitError", ConcurrentLimitError>
      | Declared<"canceledError", CanceledError>
      | Declared<"idempotencyConflictError", IdempotencyConflictError>
      | Undeclared;

    static readonly errors: ErrorDecoders<MonitorGoogleNewsError> = [
      { on: 400, kind: "rateLimitError", decode: { kind: "json", schema: rateLimitErrorSchema } },
      { on: 401, kind: "forbiddenError", decode: { kind: "json", schema: forbiddenErrorSchema } },
      { on: 403, kind: "internalError", decode: { kind: "json", schema: internalErrorSchema } },
      { on: 429, kind: "concurrentLimitError", decode: { kind: "json", schema: concurrentLimitErrorSchema } },
      { on: 499, kind: "canceledError", decode: { kind: "json", schema: canceledErrorSchema } },
      {
        on: 500,
        kind: "idempotencyConflictError",
        decode: { kind: "json", schema: idempotencyConflictErrorSchema },
      },
    ];
  }

  export type MonitorMetaAiRequest = {
    /** Request parameters for monitoring Meta AI responses */
    body: MetaAiMonitorRequest;
  };

  export class MonitorMetaAiError extends ApiError {
    declare readonly payload:
      | Declared<"rateLimitError", RateLimitError>
      | Declared<"forbiddenError", ForbiddenError>
      | Declared<"internalError", InternalError>
      | Declared<"concurrentLimitError", ConcurrentLimitError>
      | Declared<"canceledError", CanceledError>
      | Declared<"idempotencyConflictError", IdempotencyConflictError>
      | Undeclared;

    static readonly errors: ErrorDecoders<MonitorMetaAiError> = [
      { on: 400, kind: "rateLimitError", decode: { kind: "json", schema: rateLimitErrorSchema } },
      { on: 401, kind: "forbiddenError", decode: { kind: "json", schema: forbiddenErrorSchema } },
      { on: 403, kind: "internalError", decode: { kind: "json", schema: internalErrorSchema } },
      { on: 429, kind: "concurrentLimitError", decode: { kind: "json", schema: concurrentLimitErrorSchema } },
      { on: 499, kind: "canceledError", decode: { kind: "json", schema: canceledErrorSchema } },
      {
        on: 500,
        kind: "idempotencyConflictError",
        decode: { kind: "json", schema: idempotencyConflictErrorSchema },
      },
    ];
  }

  export type ResolveGoogleGotoRequest = {
    /** The Google redirect link to resolve */
    body: V1MonitorGoogleGotoRequest;
  };

  export class ResolveGoogleGotoError extends ApiError {
    declare readonly payload:
      | Declared<"rateLimitError", RateLimitError>
      | Declared<"forbiddenError", ForbiddenError>
      | Declared<"internalError", InternalError>
      | Declared<"rateLimitError1", RateLimitError1>
      | Declared<"idempotencyConflictError", IdempotencyConflictError>
      | Declared<"notFoundError", NotFoundError>
      | Undeclared;

    static readonly errors: ErrorDecoders<ResolveGoogleGotoError> = [
      { on: 400, kind: "rateLimitError", decode: { kind: "json", schema: rateLimitErrorSchema } },
      { on: 401, kind: "forbiddenError", decode: { kind: "json", schema: forbiddenErrorSchema } },
      { on: 403, kind: "internalError", decode: { kind: "json", schema: internalErrorSchema } },
      { on: 429, kind: "rateLimitError1", decode: { kind: "json", schema: rateLimitError1Schema } },
      {
        on: 500,
        kind: "idempotencyConflictError",
        decode: { kind: "json", schema: idempotencyConflictErrorSchema },
      },
      { on: 502, kind: "notFoundError", decode: { kind: "json", schema: notFoundErrorSchema } },
    ];
  }
}
