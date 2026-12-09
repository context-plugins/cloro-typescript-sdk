<!-- Generated file — do not edit; regenerated with the SDK. -->

# Monitor — operations

Accessor: `client.monitor` · Source: `src/resources/monitor.ts` · 10 operations · Request and error types: namespace `Monitor`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `cloro-dev`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### getGoogleProduct

- **Signature**: `getGoogleProduct(request: Monitor.GetGoogleProductRequest, options?: RequestOptions): ApiPromise<GoogleProductResponse, Monitor.GetGoogleProductError>`
- **Wire**: `POST /v1/monitor/google/product`
- **Auth**: `bearerAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `GoogleProductResponse`
- **Error**: `CloroDevError` with `kind: "api"`, an instance of `Monitor.GetGoogleProductError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"rateLimitError"` [400] `RateLimitError` · `"forbiddenError"` [401] `ForbiddenError` · `"internalError"` [403] `InternalError` · `"validationError"` [404] `ValidationError` · `"validationError2"` [410] `ValidationError` · `"concurrentLimitError"` [429] `ConcurrentLimitError` · `"canceledError"` [499] `CanceledError` · `"idempotencyConflictError"` [500] `IdempotencyConflictError` · `"notFoundError"` [502] `NotFoundError` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Monitor.GetGoogleProductRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `GoogleProductRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GoogleProductRequest` | `googleProductRequestSchema` | `src/models/google-product-request.ts` |
| `GoogleProductResponse` | `googleProductResponseSchema` | `src/models/google-product-response.ts` |
| `RateLimitError` | `rateLimitErrorSchema` | `src/models/rate-limit-error.ts` |
| `ForbiddenError` | `forbiddenErrorSchema` | `src/models/forbidden-error.ts` |
| `InternalError` | `internalErrorSchema` | `src/models/internal-error.ts` |
| `ValidationError` | `validationErrorSchema` | `src/models/validation-error.ts` |
| `ConcurrentLimitError` | `concurrentLimitErrorSchema` | `src/models/concurrent-limit-error.ts` |
| `CanceledError` | `canceledErrorSchema` | `src/models/canceled-error.ts` |
| `IdempotencyConflictError` | `idempotencyConflictErrorSchema` | `src/models/idempotency-conflict-error.ts` |
| `NotFoundError` | `notFoundErrorSchema` | `src/models/not-found-error.ts` |

### monitorAiMode

- **Signature**: `monitorAiMode(request: Monitor.MonitorAiModeRequest, options?: RequestOptions): ApiPromise<AiModeMonitorResponse, Monitor.MonitorAiModeError>`
- **Wire**: `POST /v1/monitor/aimode`
- **Auth**: `bearerAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `AiModeMonitorResponse`
- **Error**: `CloroDevError` with `kind: "api"`, an instance of `Monitor.MonitorAiModeError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"rateLimitError"` [400] `RateLimitError` · `"forbiddenError"` [401] `ForbiddenError` · `"internalError"` [403] `InternalError` · `"concurrentLimitError"` [429] `ConcurrentLimitError` · `"canceledError"` [499] `CanceledError` · `"idempotencyConflictError"` [500] `IdempotencyConflictError` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Monitor.MonitorAiModeRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `V1MonitorAimodeRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `V1MonitorAimodeRequest` | `v1MonitorAimodeRequestSchema` | `src/models/v1-monitor-aimode-request.ts` |
| `AiModeMonitorResponse` | `aiModeMonitorResponseSchema` | `src/models/ai-mode-monitor-response.ts` |
| `RateLimitError` | `rateLimitErrorSchema` | `src/models/rate-limit-error.ts` |
| `ForbiddenError` | `forbiddenErrorSchema` | `src/models/forbidden-error.ts` |
| `InternalError` | `internalErrorSchema` | `src/models/internal-error.ts` |
| `ConcurrentLimitError` | `concurrentLimitErrorSchema` | `src/models/concurrent-limit-error.ts` |
| `CanceledError` | `canceledErrorSchema` | `src/models/canceled-error.ts` |
| `IdempotencyConflictError` | `idempotencyConflictErrorSchema` | `src/models/idempotency-conflict-error.ts` |

### monitorBing

- **Signature**: `monitorBing(request: Monitor.MonitorBingRequest, options?: RequestOptions): ApiPromise<BingMonitorResponse, Monitor.MonitorBingError>`
- **Wire**: `POST /v1/monitor/bing`
- **Auth**: `bearerAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `BingMonitorResponse`
- **Error**: `CloroDevError` with `kind: "api"`, an instance of `Monitor.MonitorBingError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"rateLimitError"` [400] `RateLimitError` · `"forbiddenError"` [401] `ForbiddenError` · `"internalError"` [403] `InternalError` · `"concurrentLimitError"` [429] `ConcurrentLimitError` · `"canceledError"` [499] `CanceledError` · `"idempotencyConflictError"` [500] `IdempotencyConflictError` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Monitor.MonitorBingRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `BingMonitorRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `BingMonitorRequest` | `bingMonitorRequestSchema` | `src/models/bing-monitor-request.ts` |
| `BingMonitorResponse` | `bingMonitorResponseSchema` | `src/models/bing-monitor-response.ts` |
| `RateLimitError` | `rateLimitErrorSchema` | `src/models/rate-limit-error.ts` |
| `ForbiddenError` | `forbiddenErrorSchema` | `src/models/forbidden-error.ts` |
| `InternalError` | `internalErrorSchema` | `src/models/internal-error.ts` |
| `ConcurrentLimitError` | `concurrentLimitErrorSchema` | `src/models/concurrent-limit-error.ts` |
| `CanceledError` | `canceledErrorSchema` | `src/models/canceled-error.ts` |
| `IdempotencyConflictError` | `idempotencyConflictErrorSchema` | `src/models/idempotency-conflict-error.ts` |

### monitorBingAiMode

- **Signature**: `monitorBingAiMode(request: Monitor.MonitorBingAiModeRequest, options?: RequestOptions): ApiPromise<BingAiModeMonitorResponse, Monitor.MonitorBingAiModeError>`
- **Wire**: `POST /v1/monitor/bing/aimode`
- **Auth**: `bearerAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `BingAiModeMonitorResponse`
- **Error**: `CloroDevError` with `kind: "api"`, an instance of `Monitor.MonitorBingAiModeError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"rateLimitError"` [400] `RateLimitError` · `"forbiddenError"` [401] `ForbiddenError` · `"internalError"` [403] `InternalError` · `"concurrentLimitError"` [429] `ConcurrentLimitError` · `"canceledError"` [499] `CanceledError` · `"idempotencyConflictError"` [500] `IdempotencyConflictError` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Monitor.MonitorBingAiModeRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `BingAiModeMonitorRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `BingAiModeMonitorRequest` | `bingAiModeMonitorRequestSchema` | `src/models/bing-ai-mode-monitor-request.ts` |
| `BingAiModeMonitorResponse` | `bingAiModeMonitorResponseSchema` | `src/models/bing-ai-mode-monitor-response.ts` |
| `RateLimitError` | `rateLimitErrorSchema` | `src/models/rate-limit-error.ts` |
| `ForbiddenError` | `forbiddenErrorSchema` | `src/models/forbidden-error.ts` |
| `InternalError` | `internalErrorSchema` | `src/models/internal-error.ts` |
| `ConcurrentLimitError` | `concurrentLimitErrorSchema` | `src/models/concurrent-limit-error.ts` |
| `CanceledError` | `canceledErrorSchema` | `src/models/canceled-error.ts` |
| `IdempotencyConflictError` | `idempotencyConflictErrorSchema` | `src/models/idempotency-conflict-error.ts` |

### monitorChatgpt

- **Signature**: `monitorChatgpt(request: Monitor.MonitorChatgptRequest, options?: RequestOptions): ApiPromise<ChatGptMonitorResponse, Monitor.MonitorChatgptError>`
- **Wire**: `POST /v1/monitor/chatgpt`
- **Auth**: `bearerAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ChatGptMonitorResponse`
- **Error**: `CloroDevError` with `kind: "api"`, an instance of `Monitor.MonitorChatgptError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"rateLimitError"` [400] `RateLimitError` · `"forbiddenError"` [401] `ForbiddenError` · `"internalError"` [403] `InternalError` · `"concurrentLimitError"` [429] `ConcurrentLimitError` · `"canceledError"` [499] `CanceledError` · `"idempotencyConflictError"` [500] `IdempotencyConflictError` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Monitor.MonitorChatgptRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `ChatGptMonitorRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ChatGptMonitorRequest` | `chatGptMonitorRequestSchema` | `src/models/chat-gpt-monitor-request.ts` |
| `ChatGptMonitorResponse` | `chatGptMonitorResponseSchema` | `src/models/chat-gpt-monitor-response.ts` |
| `RateLimitError` | `rateLimitErrorSchema` | `src/models/rate-limit-error.ts` |
| `ForbiddenError` | `forbiddenErrorSchema` | `src/models/forbidden-error.ts` |
| `InternalError` | `internalErrorSchema` | `src/models/internal-error.ts` |
| `ConcurrentLimitError` | `concurrentLimitErrorSchema` | `src/models/concurrent-limit-error.ts` |
| `CanceledError` | `canceledErrorSchema` | `src/models/canceled-error.ts` |
| `IdempotencyConflictError` | `idempotencyConflictErrorSchema` | `src/models/idempotency-conflict-error.ts` |

### monitorGemini

- **Signature**: `monitorGemini(request: Monitor.MonitorGeminiRequest, options?: RequestOptions): ApiPromise<GeminiMonitorResponse, Monitor.MonitorGeminiError>`
- **Wire**: `POST /v1/monitor/gemini`
- **Auth**: `bearerAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `GeminiMonitorResponse`
- **Error**: `CloroDevError` with `kind: "api"`, an instance of `Monitor.MonitorGeminiError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"rateLimitError"` [400] `RateLimitError` · `"forbiddenError"` [401] `ForbiddenError` · `"internalError"` [403] `InternalError` · `"concurrentLimitError"` [429] `ConcurrentLimitError` · `"canceledError"` [499] `CanceledError` · `"idempotencyConflictError"` [500] `IdempotencyConflictError` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Monitor.MonitorGeminiRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `GeminiMonitorRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GeminiMonitorRequest` | `geminiMonitorRequestSchema` | `src/models/gemini-monitor-request.ts` |
| `GeminiMonitorResponse` | `geminiMonitorResponseSchema` | `src/models/gemini-monitor-response.ts` |
| `RateLimitError` | `rateLimitErrorSchema` | `src/models/rate-limit-error.ts` |
| `ForbiddenError` | `forbiddenErrorSchema` | `src/models/forbidden-error.ts` |
| `InternalError` | `internalErrorSchema` | `src/models/internal-error.ts` |
| `ConcurrentLimitError` | `concurrentLimitErrorSchema` | `src/models/concurrent-limit-error.ts` |
| `CanceledError` | `canceledErrorSchema` | `src/models/canceled-error.ts` |
| `IdempotencyConflictError` | `idempotencyConflictErrorSchema` | `src/models/idempotency-conflict-error.ts` |

### monitorGoogle

- **Signature**: `monitorGoogle(request: Monitor.MonitorGoogleRequest, options?: RequestOptions): ApiPromise<GoogleMonitorResponse, Monitor.MonitorGoogleError>`
- **Wire**: `POST /v1/monitor/google`
- **Auth**: `bearerAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `GoogleMonitorResponse`
- **Error**: `CloroDevError` with `kind: "api"`, an instance of `Monitor.MonitorGoogleError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"rateLimitError"` [400] `RateLimitError` · `"forbiddenError"` [401] `ForbiddenError` · `"internalError"` [403] `InternalError` · `"concurrentLimitError"` [429] `ConcurrentLimitError` · `"canceledError"` [499] `CanceledError` · `"idempotencyConflictError"` [500] `IdempotencyConflictError` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Monitor.MonitorGoogleRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `V1MonitorGoogleRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `V1MonitorGoogleRequest` | `v1MonitorGoogleRequestSchema` | `src/models/v1-monitor-google-request.ts` |
| `GoogleMonitorResponse` | `googleMonitorResponseSchema` | `src/models/google-monitor-response.ts` |
| `RateLimitError` | `rateLimitErrorSchema` | `src/models/rate-limit-error.ts` |
| `ForbiddenError` | `forbiddenErrorSchema` | `src/models/forbidden-error.ts` |
| `InternalError` | `internalErrorSchema` | `src/models/internal-error.ts` |
| `ConcurrentLimitError` | `concurrentLimitErrorSchema` | `src/models/concurrent-limit-error.ts` |
| `CanceledError` | `canceledErrorSchema` | `src/models/canceled-error.ts` |
| `IdempotencyConflictError` | `idempotencyConflictErrorSchema` | `src/models/idempotency-conflict-error.ts` |

### monitorGoogleNews

- **Signature**: `monitorGoogleNews(request: Monitor.MonitorGoogleNewsRequest, options?: RequestOptions): ApiPromise<GoogleNewsMonitorResponse, Monitor.MonitorGoogleNewsError>`
- **Wire**: `POST /v1/monitor/google/news`
- **Auth**: `bearerAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `GoogleNewsMonitorResponse`
- **Error**: `CloroDevError` with `kind: "api"`, an instance of `Monitor.MonitorGoogleNewsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"rateLimitError"` [400] `RateLimitError` · `"forbiddenError"` [401] `ForbiddenError` · `"internalError"` [403] `InternalError` · `"concurrentLimitError"` [429] `ConcurrentLimitError` · `"canceledError"` [499] `CanceledError` · `"idempotencyConflictError"` [500] `IdempotencyConflictError` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Monitor.MonitorGoogleNewsRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `V1MonitorGoogleNewsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `V1MonitorGoogleNewsRequest` | `v1MonitorGoogleNewsRequestSchema` | `src/models/v1-monitor-google-news-request.ts` |
| `GoogleNewsMonitorResponse` | `googleNewsMonitorResponseSchema` | `src/models/google-news-monitor-response.ts` |
| `RateLimitError` | `rateLimitErrorSchema` | `src/models/rate-limit-error.ts` |
| `ForbiddenError` | `forbiddenErrorSchema` | `src/models/forbidden-error.ts` |
| `InternalError` | `internalErrorSchema` | `src/models/internal-error.ts` |
| `ConcurrentLimitError` | `concurrentLimitErrorSchema` | `src/models/concurrent-limit-error.ts` |
| `CanceledError` | `canceledErrorSchema` | `src/models/canceled-error.ts` |
| `IdempotencyConflictError` | `idempotencyConflictErrorSchema` | `src/models/idempotency-conflict-error.ts` |

### monitorMetaAi

- **Signature**: `monitorMetaAi(request: Monitor.MonitorMetaAiRequest, options?: RequestOptions): ApiPromise<MetaAiMonitorResponse, Monitor.MonitorMetaAiError>`
- **Wire**: `POST /v1/monitor/meta-ai`
- **Auth**: `bearerAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `MetaAiMonitorResponse`
- **Error**: `CloroDevError` with `kind: "api"`, an instance of `Monitor.MonitorMetaAiError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"rateLimitError"` [400] `RateLimitError` · `"forbiddenError"` [401] `ForbiddenError` · `"internalError"` [403] `InternalError` · `"concurrentLimitError"` [429] `ConcurrentLimitError` · `"canceledError"` [499] `CanceledError` · `"idempotencyConflictError"` [500] `IdempotencyConflictError` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Monitor.MonitorMetaAiRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `MetaAiMonitorRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `MetaAiMonitorRequest` | `metaAiMonitorRequestSchema` | `src/models/meta-ai-monitor-request.ts` |
| `MetaAiMonitorResponse` | `metaAiMonitorResponseSchema` | `src/models/meta-ai-monitor-response.ts` |
| `RateLimitError` | `rateLimitErrorSchema` | `src/models/rate-limit-error.ts` |
| `ForbiddenError` | `forbiddenErrorSchema` | `src/models/forbidden-error.ts` |
| `InternalError` | `internalErrorSchema` | `src/models/internal-error.ts` |
| `ConcurrentLimitError` | `concurrentLimitErrorSchema` | `src/models/concurrent-limit-error.ts` |
| `CanceledError` | `canceledErrorSchema` | `src/models/canceled-error.ts` |
| `IdempotencyConflictError` | `idempotencyConflictErrorSchema` | `src/models/idempotency-conflict-error.ts` |

### resolveGoogleGoto

- **Signature**: `resolveGoogleGoto(request: Monitor.ResolveGoogleGotoRequest, options?: RequestOptions): ApiPromise<Webhook, Monitor.ResolveGoogleGotoError>`
- **Wire**: `POST /v1/monitor/google/goto`
- **Auth**: `bearerAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Webhook`
- **Error**: `CloroDevError` with `kind: "api"`, an instance of `Monitor.ResolveGoogleGotoError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"rateLimitError"` [400] `RateLimitError` · `"forbiddenError"` [401] `ForbiddenError` · `"internalError"` [403] `InternalError` · `"rateLimitError1"` [429] `RateLimitError1` · `"idempotencyConflictError"` [500] `IdempotencyConflictError` · `"notFoundError"` [502] `NotFoundError` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Monitor.ResolveGoogleGotoRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `V1MonitorGoogleGotoRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `V1MonitorGoogleGotoRequest` | `v1MonitorGoogleGotoRequestSchema` | `src/models/v1-monitor-google-goto-request.ts` |
| `Webhook` | `webhookSchema` | `src/models/webhook.ts` |
| `RateLimitError` | `rateLimitErrorSchema` | `src/models/rate-limit-error.ts` |
| `ForbiddenError` | `forbiddenErrorSchema` | `src/models/forbidden-error.ts` |
| `InternalError` | `internalErrorSchema` | `src/models/internal-error.ts` |
| `RateLimitError1` | `rateLimitError1Schema` | `src/models/rate-limit-error1.ts` |
| `IdempotencyConflictError` | `idempotencyConflictErrorSchema` | `src/models/idempotency-conflict-error.ts` |
| `NotFoundError` | `notFoundErrorSchema` | `src/models/not-found-error.ts` |

